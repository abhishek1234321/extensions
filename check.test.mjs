import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  copyFileSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { problemsOf } from './check.mjs';

const page = (text) => ({
  file: 'privacy/made-up.md',
  mode: '100644',
  text: `---\ntitle: "Made Up: privacy policy"\npermalink: /privacy/made-up/\n---\n\n${text}\n`,
});
const bad = (text) => problemsOf(page(text)).length > 0;

test('a policy passes', () => {
  assert.deepEqual(
    problemsOf(
      page(
        '# Privacy\n\nWe use `storage`. Support: abhishek1234321@gmail.com\n\n| A | B |\n|---|---|\n| 1 | 2 |',
      ),
    ),
    [],
  );
});

test('files that are not on the list are refused', () => {
  for (const file of [
    '.env',
    'src/index.ts',
    'privacy/notes.txt',
    'privacy/a/b.md',
    'notes.md',
    'README.md',
    'x.zip',
  ]) {
    assert.equal(problemsOf({ file, mode: '100644', text: 'Words' }).length, 1, file);
  }
});

test('secrets are refused, also in the files of the site', () => {
  /* Joined here, so that no scanner takes them for real ones. */
  const secrets = [
    ['ph', 'c_', 'madeup1234567890'],
    ['gh', 'p_', 'madeup1234567890madeup'],
    ['AK', 'IA', 'MADEUP1234567890'],
    ['-----BEGIN ', 'RSA PRIVATE', ' KEY-----'],
    ['api_', 'key', ' = madeup-value'],
    ['a1b2c3d4e5f6', 'a1b2c3d4e5f6', 'a1b2c3d4e5f6'],
    ['/Us', 'ers/someone/Work'],
    ['someone', '@', 'example.com'],
  ].map((parts) => parts.join(''));
  for (const secret of secrets) {
    assert.ok(bad(`Words ${secret} words`), secret);
    const [problem] = problemsOf({ file: '_config.yml', mode: '100644', text: secret });
    assert.ok(problem, secret);
    assert.ok(!problem.includes(secret), 'the message does not repeat it');
  }
});

test('code and other settings are refused in a page', () => {
  for (const code of [
    '```js\nx\n```',
    '<script>x</script>',
    '{{ site.github }}',
    'const a = 1',
    "import a from 'b'",
    'run(() => 1)',
  ]) {
    assert.ok(bad(code), code);
  }
  assert.ok(
    problemsOf({ file: 'index.md', mode: '100644', text: '---\ntitle: A\nnote: private\n---\n' })
      .length,
  );
  assert.ok(problemsOf({ ...page('Words'), mode: '120000' }).length);
});

test('the hooks stop a commit and a push, also when a later commit removes the file', () => {
  const folder = mkdtempSync(path.join(tmpdir(), 'policy-check-'));
  const work = path.join(folder, 'work');
  const env = { ...process.env };
  for (const name of Object.keys(env)) {
    if (name.startsWith('GIT_')) {
      delete env[name];
    }
  }
  const git = (...args) => spawnSync('git', args, { cwd: work, env, encoding: 'utf8' });
  execFileSync('git', ['init', '-q', '--bare', path.join(folder, 'remote.git')], { env });
  mkdirSync(path.join(work, 'privacy'), { recursive: true });
  cpSync(path.join(import.meta.dirname, '.githooks'), path.join(work, '.githooks'), {
    recursive: true,
  });
  copyFileSync(path.join(import.meta.dirname, 'check.mjs'), path.join(work, 'check.mjs'));
  writeFileSync(path.join(work, 'privacy/made-up.md'), page('Words').text);
  git('init', '-q', '-b', 'main');
  for (const [name, value] of [
    ['user.name', 'Made Up'],
    ['user.email', '1+made-up@users.noreply.github.com'],
    ['commit.gpgsign', 'false'],
    ['core.hooksPath', '.githooks'],
  ]) {
    git('config', name, value);
  }
  git('remote', 'add', 'origin', path.join(folder, 'remote.git'));
  const commit = (...options) => {
    git('add', '-A');
    return git('commit', '-qm', 'Words', ...options).status;
  };
  const push = () => git('push', '-q', 'origin', 'main').status;

  assert.equal(commit(), 0);
  assert.equal(push(), 0);
  writeFileSync(path.join(work, 'private.ts'), 'Words');
  assert.notEqual(commit(), 0, 'the commit is stopped');
  assert.equal(commit('--no-verify'), 0);
  rmSync(path.join(work, 'private.ts'));
  assert.equal(commit(), 0);
  assert.notEqual(push(), 0, 'the push is stopped');
  git('reset', '-q', '--hard', 'origin/main');
  git('config', 'user.email', ['made-up', 'example.com'].join('@'));
  symlinkSync('check.mjs', path.join(work, 'index.md'));
  const stopped = (git('add', '-A'), git('commit', '-qm', 'Words'));
  assert.notEqual(stopped.status, 0);
  assert.match(stopped.stderr, /real email address/);
  assert.match(stopped.stderr, /not a normal file/);
});

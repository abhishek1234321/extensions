/**
 * This repository is public and may hold only privacy policies. This stops anything else.
 * Usage: node check.mjs staged            what the next commit would hold (pre-commit)
 *        node check.mjs history [commit]  every commit up to this one (pre-push and GitHub)
 * A file that is deleted later stays readable in the history, so every commit is checked, not only the last.
 * Once per copy of the repository: git config core.hooksPath .githooks
 */
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const PAGE = /^(index|privacy\/[a-z-]+)\.md$/;
const FILES = new Set([
  '_config.yml',
  'check.mjs',
  'check.test.mjs',
  '.githooks/pre-commit',
  '.githooks/pre-push',
  '.github/workflows/check.yml',
]);
const LARGEST = 40_000;
const ADDRESSES =
  /^(abhishek1234321@gmail\.com|[\w.+-]+@users\.noreply\.github\.com|noreply@(github|anthropic)\.com)$/;
/* Written in pieces where needed, so that this file passes its own check. */
const SECRETS = {
  'a private key': /-----BEGIN [A-Z ]*PRIVATE KEY/,
  'a key of a known service':
    /\b(ph[cx]_[A-Za-z0-9]{8}|gh[a-z]_[A-Za-z0-9]{16}|github_pat_\w{16}|AKIA[A-Z0-9]{12}|AIza[\w-]{20}|sk-[\w-]{16}|xox[a-z]-[\w-]{8}|eyJ[\w-]{12,}\.)/,
  'a password or key with its value':
    /\b(api[_-]?key|secret|token|password)\b["'`]?\s*[:=]\s*["'`]?[\w/+.-]{8}/i,
  'a folder of a computer': /(\/Users\/|\/home\/|[A-Z]:\\)\w/,
};
const CODE = {
  'a block of code': /^\s*(```|~~~)/m,
  'HTML or a script': /<\/?[a-zA-Z!]/,
  'a template command': /\{[{%]/,
  'a line of code':
    /^\s*(import .* from|export |const |let |function |class \w+ \{|#!)|=>|\);\s*$/m,
};

/** A long run of letters and digits, as keys have. */
const looksRandom = (text) =>
  (text.match(/[A-Za-z0-9_-]{28,}/g) ?? []).some(
    (word) => /\d/.test(word) && /[A-Za-z]/.test(word),
  );

/** What is wrong with one file, as a list of sentences. Never repeats the text it found. */
export const problemsOf = ({ file, mode, text }) => {
  if (!PAGE.test(file) && !FILES.has(file)) {
    return [`${file} is not on the list of files that may be public.`];
  }
  const found = [];
  if (!['100644', '100755'].includes(mode)) {
    found.push('something that is not a normal file');
  }
  if (text.length > LARGEST) {
    found.push(`more than ${LARGEST} characters`);
  }
  if (text.includes('\0')) {
    found.push('something other than text');
  }
  const rules = PAGE.test(file) ? { ...SECRETS, ...CODE } : SECRETS;
  /* The tests of these rules hold made-up secrets. They are joined from pieces, so they pass too. */
  for (const [what, pattern] of Object.entries(rules)) {
    if (pattern.test(text)) {
      found.push(what);
    }
  }
  if (looksRandom(text)) {
    found.push('a long random text, as a key has');
  }
  if ((text.match(/[\w.+-]+@[\w-]+\.[\w.-]*\w/g) ?? []).some((email) => !ADDRESSES.test(email))) {
    found.push('an unknown email address');
  }
  if (PAGE.test(file) && !/^---\n(title: .+\n)(permalink: \/[a-z/-]+\/\n)?---\n/.test(text)) {
    found.push('no title at the top, or other settings beside it');
  }
  return found.map((what) => `${file} has ${what}.`);
};

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1e8 });

const problemsOfTree = (tree) =>
  git('ls-tree', '-r', '-z', tree)
    .split('\0')
    .filter(Boolean)
    .flatMap((line) => {
      const [, mode, type, id, file] = /^(\d+) (\w+) (\w+)\t([\s\S]+)$/.exec(line);
      return problemsOf({ file, mode, text: type === 'blob' ? git('cat-file', 'blob', id) : '' });
    });

const problemsOfPerson = (email) =>
  /@users\.noreply\.github\.com$|^noreply@github\.com$/.test(email)
    ? []
    : ['The commit has a real email address. Use the noreply address of GitHub.'];

export const problemsOfStaged = () => [
  ...problemsOfTree(git('write-tree').trim()),
  ...['GIT_AUTHOR_IDENT', 'GIT_COMMITTER_IDENT'].flatMap((who) =>
    problemsOfPerson(/<(.*)>/.exec(git('var', who))[1]),
  ),
];

export const problemsOfHistory = (until = 'HEAD') =>
  git('rev-list', until)
    .split('\n')
    .filter(Boolean)
    .flatMap((commit) => {
      const [author, committer, ...message] = git(
        'show',
        '-s',
        '--format=%ae%n%ce%n%B',
        commit,
      ).split('\n');
      const inMessage = Object.entries(SECRETS)
        .filter(([, pattern]) => pattern.test(message.join('\n')))
        .map(([what]) => `The message has ${what}.`);
      return [
        ...problemsOfTree(commit),
        ...problemsOfPerson(author),
        ...problemsOfPerson(committer),
        ...inMessage,
      ].map((problem) => `${commit.slice(0, 7)}: ${problem}`);
    });

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [what, until] = process.argv.slice(2);
  if (!['staged', 'history'].includes(what)) {
    console.error('Usage: node check.mjs <staged|history> [commit]');
    process.exit(2);
  }
  const problems = new Set(what === 'staged' ? problemsOfStaged() : problemsOfHistory(until));
  if (problems.size > 0) {
    console.error(`Stopped. This repository is public:\n- ${[...problems].join('\n- ')}`);
    process.exit(1);
  }
  console.log('Only privacy policies and the files of this site. Nothing secret found.');
}

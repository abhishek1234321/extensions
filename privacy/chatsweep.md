---
title: "ChatSweep for ChatGPT: privacy policy"
permalink: /privacy/chatsweep/
---

# Privacy Policy: ChatSweep for ChatGPT

_This policy is for version 1.4.0 and later. Versions 1.3.0 and earlier do not report errors in the extension's own code, do not ask which features are paused, and never ask "Did this work for you?". Their feedback and uninstall pages are Google Forms, which get nothing from the extension. Only 1.4.1 and later can report the problem "list repeats itself"._

**Last updated:** January 2, 2027

## Summary

ChatSweep has no accounts, and never sends your chats, titles or searches to the developer.

**Anonymous usage sharing is on by default.** ChatSweep tells its developer which features are
used, how big a cleanup was and what went wrong. A notice in the panel says so the
first time you open it, and you can turn it off there or in the panel's menu at any time. See "Anonymous usage sharing" below for the
complete list.

## What ChatSweep reads

While the panel is open, ChatSweep asks ChatGPT for the list of your chats and projects. From
it ChatSweep uses titles and names, identifiers, dates (created and last used), which project a
chat is in, and whether it is pinned or archived. This is held in memory only and is gone when
the panel closes. (If you hide the panel while a run is going, it closes later.)

In Cleanup Mode, the checkboxes in ChatGPT's own sidebar and search, ChatSweep works on the
rows ChatGPT already shows you: sidebar chat rows, project rows, archived chats in Settings, and
search results. It reads the titles on them, so it can show you what you have selected, match a
project row to the right project, and tell you what it did.

ChatSweep does **not** open your conversations or read your messages, with one exception: when
you press **Export**. It then asks ChatGPT for the chats you picked, and only those, turns them
into files inside your browser and saves them as a ZIP on your computer. They are held in memory
until the file is saved, and are never sent to the developer or anyone else.

One thing to know: on a list of 500 or more chats, ChatSweep checks that the list is complete
by sending single letters to ChatGPT's own search, and "Look for the rest" does the same.
ChatGPT's answers can include short snippets of messages. ChatSweep ignores them and does not
keep them.

Titles and names stay in your browser. They are not stored, and not sent to the developer.

To act on an item, ChatSweep needs ChatGPT's internal identifier for it. It gets that in one
of two ways:

- **From the page.** For most rows the identifier is already present in ChatGPT's own page
  data, and ChatSweep reads it directly. No network request is involved.
- **From ChatGPT's API.** The panel's lists come with identifiers. The panel also asks for your
  project list when it opens, and so does Cleanup Mode when a project row has no
  identifier in the page or you use "Move to project". It explicitly requests zero conversations
  per project, and fetches page by page, so it covers the projects you own, including any not
  visible in the sidebar. The panel keeps the list until it closes; Cleanup Mode keeps it for at
  most five minutes. It is never written to disk and never sent to the developer.

## Your ChatGPT session token

To call ChatGPT's API as you, ChatSweep reads your ChatGPT access token from
`chatgpt.com/api/auth/session`, the same session your browser already uses.

The token is held **in memory only**. It is re-read from that endpoint at most once a minute
while you are using ChatSweep (and again if ChatGPT refuses it), it is sent only to `chatgpt.com`, and it is gone as soon as you
close or reload the tab. It is never written to disk, never logged, and never sent anywhere
else.

The same answer names the signed-in account. ChatSweep keeps that account's identifier in
memory only, so that it can stop if you switch accounts.

## What ChatSweep sends, and where

Apart from anonymous usage sharing, described below, ChatSweep contacts only ChatGPT at
`chatgpt.com`, on your behalf, using your existing session. This is the complete list:

| Request | When | Purpose |
|---|---|---|
| `GET /api/auth/session` | When a list loads and before an action, at most once a minute | Read the session token your browser already holds |
| `GET /backend-api/conversations` | While the panel loads your chats or archived chats, and before deleting chats | List chats, 100 at a time; keep chats you used just now |
| `GET /backend-api/gizmos/snorlax/sidebar` | When the panel opens, "Move to project" in Cleanup Mode, or when the page lacks project identifiers | List your project names and identifiers |
| `GET /backend-api/gizmos/{id}/conversations` | Opening a project in the panel, archiving, moving or exporting the chats of whole projects, or pressing "Look for the rest" | List the chats in those projects |
| `POST /backend-api/projects/conversation-memberships` | A search in the panel, or "Look for the rest", finds chats that were not in the list yet | Find out which project those chats are in. It changes nothing |
| `GET /backend-api/global/search` | You type two or more letters in the search box on Chats, a list of 500 or more chats has loaded, or you press "Look for the rest" | Find the chats that mention what you typed, check that the list is complete, and find missing chats |
| `GET /backend-api/conversation/{id}` | Export | Read one chat you picked, to save it on your computer |
| `PATCH /backend-api/conversation/{id}` | Delete, archive, unarchive, move to project, remove from project, and Undo | Apply the action you chose, to one chat |
| `DELETE /backend-api/gizmos/{id}` | Delete projects | Delete one project you selected |

Each one follows from opening the panel or from an action you started. ChatSweep attaches no
extra information about you, your device, or your browsing to any of them, and sends no message
text.

## Anonymous usage sharing

This is on by default. It starts when ChatSweep first shows its notice, the first time you
open the panel, and nothing is recorded before that. To turn it off, press "Turn off" in the
notice or choose "Share anonymous usage" in the panel's menu. The menu says whether it is on.

In Firefox, it follows the technical and interaction data box in Firefox's own install window.
If that box was unticked, or you switch the setting off in Firefox later, nothing is shared.

While it is on, this and the next section are everything that can be sent:

| Event | What it says |
|---|---|
| Sharing turned on | Whether that was by the notice or in the menu |
| Cleanup opened | The panel, chats or projects, and where: a panel tab, the sidebar, a project page, the archived chats page or search |
| Feature used | One of: search, select all, select a range, select the others, change scope, filter, sort, pause, retry, undo, look for the rest |
| Confirmation answered | The action, and whether you confirmed or cancelled |
| Run finished | The action, where it ran, whether it completed, stopped or failed, and ranges for how many items were selected, how many were done and how long it took |
| Problem | One of a fixed list, such as "no chats found", "request refused", "list failed", "list incomplete", "list repeats itself" or "rate limited", with the HTTP status number |
| Error | The kind of error, such as TypeError, sometimes one of a fixed list of the browser's own phrases, such as "is not a function", and the names of the extension's own functions and files with the line where it happened. Never the full message |

The same error is sent at most once a day, and at most five errors a day.

Each event also carries the time, a random install ID, and the names of the extension, its
version, your browser and your operating system. Amounts are ranges such as 6-20, never exact
counts.

**Never sent:** chat titles, project names, messages, searches, chat or project identifiers,
page addresses, your ChatGPT account or session, or the full text of an error. Nobody is told if you
turn sharing off.

The install ID is a random value made on your device. It is not linked to your name, account or device
details. Turning sharing off deletes it, along with anything not yet sent. Turning it on
again makes a new one. Events sent earlier are not deleted.

Events go to PostHog, an analytics provider that processes them for the developer in the United
States. The developer's other extensions use the same PostHog project, but each has its own
install ID and they are never linked. As with any request, PostHog's servers see your IP address
when an event arrives. The project is set not to store it, and ChatSweep asks PostHog not to work
out your location from it. The data is used only to improve ChatSweep. It is not sold, shared or
used for advertising. PostHog deletes events after one year.

## Paused features and a short question

If ChatGPT changes and a feature of ChatSweep breaks, we can pause that feature until it is fixed. For this, while sharing is on, the extension asks PostHog at most every six hours which features are paused. The request names the extension, its version, your browser, and whether it is a test copy. It carries no install ID and is the same for everyone. PostHog's servers see your IP address, as with any request. With sharing off the extension never asks, and nothing is paused for you.

After a cleanup, the panel may ask "Did this work for you?", at most once in 90 days, and only while sharing is on. PostHog is told that the question was shown or closed. "Yes" or "No" is sent when you press it. If you say what went wrong, your text is sent only when you press "Send". These carry the same details as the events above. You need no account. Please leave private information out of the text, such as chat titles.

## What ChatSweep stores on your device

Kept in `chrome.storage.local`:

- whether you have dismissed the first-use tip
- how many cleanups finished without a failure, counted only until ChatSweep asks for a store rating
- whether it has asked, so that it asks only once
- whether usage sharing is on
- while chats are being deleted: which chats those are, when each was last used, and your ChatGPT
  account's ID, so that a delete cut off by closing the tab can go on. No titles. It is removed when
  the delete ends, when you press "Forget it", or the next time you open the panel after a week
- only while sharing is on: the install ID, up to 100 events waiting to be sent, which errors were sent today, and which features are paused
- when "Did this work for you?" was last shown

That is everything. No chat content, no titles, no browsing history, no copy of your session.

## Feedback pages

ChatSweep contains no advertising. It connects you to two survey pages hosted by PostHog:

- **Feedback page**: opened in a new tab only when you choose "Send feedback" in the panel's
  menu.
- **Uninstall page**: registered with Chrome as ChatSweep's uninstall URL. If you uninstall
  ChatSweep, Chrome opens this page for you. This is the one page ChatSweep can cause to load
  without you clicking a link, and it happens only at uninstall.

Both are ordinary web pages in a normal tab. The link names the extension, its version and your
browser, and nothing else: no install ID, no usage data, nothing about your chats. PostHog counts
that the page was opened and, like any website, sees your IP address and browser details. It gets
your answers, and your email address if you add one, only when you send them. You can close either
tab without sending anything. This works the same when usage sharing is off.

## Permissions

| Permission | Why |
|---|---|
| `activeTab` | Reach the ChatGPT tab you are looking at, and only when you click the ChatSweep icon |
| `scripting` | Add ChatSweep (the panel, checkboxes and toolbar) to the ChatGPT page when you click the icon, and read the item identifiers already present there |
| `storage` | Save the items listed under "What ChatSweep stores on your device" |
| `power` | Chrome and Edge only: keep your computer awake while a cleanup or an export runs |

ChatSweep requests **no host permissions**, so it holds no standing access to any website. It
does nothing on ChatGPT until you click its icon there.

One small script runs in the ChatGPT page's own JavaScript context, for a single purpose:
reading the project identifiers ChatGPT already holds for the rows on screen, so ChatSweep can
act on the right project without downloading your whole project list. It reads those
identifiers and writes nothing else.

All of ChatSweep's code is bundled inside the extension. None of it is downloaded or executed
from a remote server.

## Questions and changes

If anything here is unclear, the feedback form, under "Send feedback" in the panel's menu, is the way to
reach the developer. Material changes to this policy will appear here with a new
"Last updated" date.

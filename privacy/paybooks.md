---
title: "Paybooks Payslip Downloader: privacy policy"
permalink: /privacy/paybooks/
---

# Privacy Policy: Paybooks Payslip Downloader

_This policy is for version 0.3.0 and later. Versions 0.2.0 and earlier do not report errors in the extension's own code, do not ask which features are paused, and never ask "Did this work for you?". They also have the permissions `activeTab` and `scripting`. Version 0.1.0 in Chrome sends no usage data, and its feedback pages are Google Forms._

**Last updated:** 2027-01-01

## Overview

Paybooks Payslip Downloader is a browser extension that downloads payslip PDF files from the Paybooks ESS portal (ess.paybooks.in) directly to your computer.

## Data Collection

**The extension never collects your payslips or anything that identifies you.** It shares anonymous usage data, such as roughly how many payslips a download had. This is on by default and you can turn it off. See "Anonymous Usage Data" below.

- No personal information is collected or transmitted
- No cookies or advertising
- No user accounts or sign-up

## Data Usage

The extension accesses the following data solely within your browser:

- **Session token:** Read from the Paybooks portal's session storage to authenticate API requests. This token is never stored by the extension or sent anywhere other than the Paybooks API.
- **Payslip data:** Payslip lists and PDF files are fetched from the Paybooks API and saved directly to your Downloads folder. No payslip content is stored, cached, or transmitted by the extension.
- **Download history:** The extension stores a list of filenames you have previously downloaded (e.g., "2025-2026/Payslip-2026-02.pdf") in local browser storage so it can skip re-downloading them. This data never leaves your browser.

## Third-Party Services

The extension communicates only with:

- `ess.paybooks.in`: The Paybooks ESS portal (to read session state)
- `apislip.paybooks.in`: The Paybooks API (to fetch payslip lists and PDFs)

- `us.i.posthog.com`: PostHog, for the anonymous usage data, the question about paused features and your answers to "Did this work for you?", unless you turn it off

An imported payslip is fetched from the file address that Paybooks returns for it. The feedback pages below open in a normal tab.

## Anonymous Usage Data

This is on by default. It starts when the popup first shows its notice, and nothing is recorded before that. Press "Turn off" in the notice, or untick "Share anonymous usage" at the bottom of the popup, to stop it. In Firefox it also follows the usage data setting in Firefox itself.

While it is on, this and the next section are everything that can be sent:

| Event | What it says |
|-------|--------------|
| Popup opened | Whether you were elsewhere, signed out, signed out by Paybooks, or signed in |
| Sharing turned on | By the notice or by the switch |
| Download started | All payslips or selected ones, and a range for how many |
| Download finished | Completed, some failed, failed, signed out or cancelled, with ranges for how many payslips and how long it took |
| Problem | The list could not be loaded, the Paybooks page did not answer, or the page or its answer had a form the extension does not know |
| Error | The kind of error, such as TypeError, sometimes one of a fixed list of the browser's own phrases, such as "is not a function", and the names of the extension's own functions and files with the line where it happened. Never the full message |

The same error is sent at most once a day, and at most five errors a day.

Each event also carries the time, a random install ID, and the names of the extension, its version, your browser and your operating system. Amounts are ranges such as 6-20, never exact counts.

**Never sent:** your name, employer or employee ID, the months, amounts or contents of your payslips, file names, your Paybooks sign-in, page addresses, or the full text of an error.

The install ID is a random value made on your device and is not linked to you. Turning sharing off deletes it, along with anything not yet sent.

Events go to PostHog, an analytics provider that processes them for the developer in the United States. PostHog's servers see your IP address when an event arrives, as with any request. The project is set not to store it, and the extension asks PostHog not to work out your location. The data is used only to improve the extension. It is not sold, shared or used for advertising. PostHog deletes events after one year.

## Paused Features and a Short Question

If a website changes and a feature of the extension breaks, we can pause that feature until it is fixed. For this, while sharing is on, the extension asks PostHog at most every six hours which features are paused. The request names the extension, its version, your browser, and whether it is a test copy. It carries no install ID and is the same for everyone. PostHog's servers see your IP address, as with any request. With sharing off the extension never asks, and nothing is paused for you.

After a download, the popup may ask "Did this work for you?", at most once in 90 days, and only while sharing is on. PostHog is told that the question was shown or closed. "Yes" or "No" is sent when you press it. If you say what went wrong, your text is sent only when you press "Send". These carry the same details as the events above. You need no account. Please leave private information out of the text, such as names and amounts.

## Feedback Pages

The Feedback link, and the page that opens after you uninstall, are surveys hosted by PostHog. The link names the extension, its version and your browser. PostHog counts that the page was opened and, like any website, sees your IP address and browser details. Answers, and an email address if you add one, are sent only when you submit them. Nothing about your payslips or your Paybooks account is in the link.

## Permissions

The extension requests these browser permissions:

| Permission | Purpose |
|------------|---------|
| `tabs` | Query active tab URL and send messages to content scripts |
| `downloads` | Save PDF files to your Downloads folder, and ask the browser whether those files are still there |
| `storage` | Track download progress and history locally in the browser, and keep your choice about usage data, the random install ID and events waiting to be sent |

## Changes to This Policy

If this policy changes, the updated version will be posted with a new "Last updated" date.

---
title: "Amazon Order Extractor: privacy policy"
permalink: /privacy/amazon-orders/
---

# Privacy Policy: Amazon Order Extractor

_This policy is for version 0.4.0 and later. Versions 0.3.0 and earlier do not report errors in the extension's own code, do not ask which features are paused, and never ask "Did this work for you?". In version 0.2.0 and earlier in Chrome, usage data is off unless you turn it on, and the feedback pages are Google Forms._

Amazon Order Extractor processes your orders in your browser. Your orders, the CSV files and the invoices are never sent to us or anyone else.
There is no advertising. The extension shares anonymous usage data, which is on by default and which you can turn off.

## Anonymous usage data

It starts when the popup first shows its notice, and nothing is recorded before that. Press "Turn off" in the notice, or untick "Share anonymous usage" at the bottom of the popup or side panel, to stop it. In Firefox it also follows the usage data setting in Firefox itself. If you said no to anonymous stats in version 0.2.0 or earlier, it stays off.

While it is on, this and the next section are everything that can be sent:

| Event             | What it says                                                                                                                                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Popup opened      | Whether you were on an Amazon orders page or elsewhere                                                                                                                                                                                          |
| Sharing turned on | By the notice or by the switch                                                                                                                                                                                                                  |
| Export started    | The Amazon store (IN, US, CA or UK), a recent period or a whole year, and whether invoices were wanted                                                                                                                                          |
| Export finished   | The store; completed, limit reached, stopped or failed; with ranges for how many orders and how long it took                                                                                                                                    |
| Invoices finished | The store; completed, some failed, failed or cancelled; with a range for how many were saved                                                                                                                                                    |
| Problem           | Its kind only: a timeout, a permission, a closed tab, a page that did not answer, or which part of the orders page could not be read                                                                                                            |
| Error             | The kind of error, such as TypeError, sometimes one of a fixed list of the browser's own phrases, such as "is not a function", and the names of the extension's own functions and files with the line where it happened. Never the full message |

The same error is sent at most once a day, and at most five errors a day.

Each event also carries the time, a random install ID, and the names of the extension, its version, your browser and your operating system. Counts are ranges such as 11-100, never exact.

**Never sent:** order numbers, items, prices, buyers, names, addresses, which year you exported, page or invoice addresses, diagnostics, or the full text of an error.

The install ID is a random value made on your device and is not linked to you. Turning sharing off deletes it, along with anything not yet sent.

Events go to PostHog, an analytics provider that processes them for the developer in the United States. PostHog's servers see your IP address when an event arrives, as with any request. The project is set not to store it, and the extension asks PostHog not to work out your location. The data is used only to improve the extension. It is not sold, shared or used for advertising. PostHog deletes events after one year.

## Paused Features and a Short Question

If a website changes and a feature of the extension breaks, we can pause that feature until it is fixed. For this, while sharing is on, the extension asks PostHog at most every six hours which features are paused. The request names the extension, its version, your browser, and whether it is a test copy. It carries no install ID and is the same for everyone. PostHog's servers see your IP address, as with any request. With sharing off the extension never asks, and nothing is paused for you.

After an export, the popup may ask "Did this work for you?", at most once in 90 days, and only while sharing is on. PostHog is told that the question was shown or closed. "Yes" or "No" is sent when you press it. If you say what went wrong, your text is sent only when you press "Send". These carry the same details as the events above. You need no account. Please leave private information out of the text, such as names, addresses and order numbers.

## Feedback and diagnostics

If you choose “Share diagnostics,” the extension generates a small, non-sensitive diagnostic summary (version, counts, error context) and lets you copy it, download it, open the feedback page, or email support. You control whether you submit or share it.

The feedback page, and the page that opens after you uninstall, are surveys hosted by PostHog. The link names the extension, its version and your browser. PostHog counts that the page was opened and, like any website, sees your IP address and browser details. Answers, and an email address if you add one, are sent only when you submit them.

## Permissions

Optional permissions are requested only when you enable related features:

- Downloads: used to save invoices when you choose to download them.
- Notifications: used to notify you when an export completes if you enable notifications.

Support: abhishek1234321@gmail.com

---
title: "Amazon Reviews to CSV Exporter: privacy policy"
permalink: /privacy/amazon-reviews/
---

# Privacy Policy: Amazon Reviews to CSV Exporter

_This policy is for version 1.2.0 and later. Versions 1.1.0 and earlier do not report errors in the extension's own code, do not ask which features are paused, and never ask "Did this work for you?". Version 1.0.0 in Chrome sends no usage data, and its feedback pages are Google Forms._

**Last Updated:** January 1, 2027

## Overview

Amazon Reviews to CSV Exporter is a browser extension that exports Amazon product reviews to CSV.

Reviews are read, and CSV files made, on your computer. The extension never sends reviews or products to us or anyone else. It does share anonymous usage data, which you can turn off.

## Data We Access

The extension only accesses data needed to perform review export on supported Amazon domains (`amazon.com`, `amazon.in`, `amazon.co.uk`, `amazon.ca`):

- Amazon review page content (review text, rating, title, date, reviewer display name, helpful votes, media URLs)
- Page URL/ASIN needed to build export context
- Extension state stored locally (selected filters, scraping progress, temporary collected reviews)

## Anonymous Usage Data

Anonymous usage data is **on by default**. The popup says so the first time you open it, and nothing is recorded before that. Turn it off in that notice, or at any time with "Share anonymous usage" at the bottom of the popup or side panel. In Firefox it also follows the usage data setting in Firefox itself.

While it is on, the extension sends the following, and what the next section describes:

- that the popup or side panel was opened, and the kind of page: product, reviews, other Amazon page, unsupported Amazon site, or elsewhere
- that an export started: the Amazon store (US, India, UK or Canada), the mode and speed, and whether "Maximize reviews" or any filter was used
- how an export ended: completed, empty, stopped or failed, with the number of reviews and the time as ranges, such as "11-100"
- the kind of problem: CAPTCHA, sign-in, unreadable page, download failed or other
- an error in the extension's own code: the kind of error, such as TypeError, sometimes one of a fixed list of the browser's own phrases, such as "is not a function", and the names of the extension's own functions and files with the line where it happened. Never the full message. The same error is sent at most once a day, and at most five errors a day.
- that you turned sharing on
- with each of these: the extension version, browser, operating system, time, and a random ID made for this installation

It never sends products, reviews, reviewer names, keywords, page addresses, files, the full text of an error or anything about your Amazon account.

The data goes to PostHog, a product analytics service, which stores it in the United States for us. It is used only to see which features are used and what fails. PostHog's servers see your IP address when an event arrives, as with any request, but the project is set not to store it, and your location is not looked up from it. No profile of you is made. PostHog deletes events after one year. Turning sharing off deletes the random ID and everything not yet sent, and stops all sending.

## Paused Features and a Short Question

If a website changes and a feature of the extension breaks, we can pause that feature until it is fixed. For this, while sharing is on, the extension asks PostHog at most every six hours which features are paused. The request names the extension, its version, your browser, and whether it is a test copy. It carries no install ID and is the same for everyone. PostHog's servers see your IP address, as with any request. With sharing off the extension never asks, and nothing is paused for you.

After an export, the popup or side panel may ask "Did this work for you?", at most once in 90 days, and only while sharing is on. PostHog is told that the question was shown or closed. "Yes" or "No" is sent when you press it. If you say what went wrong, your text is sent only when you press "Send". These carry the same details as the events above. You need no account. Please leave private information out of the text.

## Feedback Pages

"Send feedback" and "Tell us what happened", and the page that opens after you uninstall, are surveys hosted by PostHog. The link names the extension, its version and your browser. PostHog counts that the page was opened and, like any website, sees your IP address and browser details. Answers, and an email address if you add one, are sent only when you submit them. No product, review or Amazon address is in the link.

## Data We Do Not Collect

We do not collect or transmit:

- Amazon login credentials
- Payment details
- Personal contacts
- Browsing data outside supported Amazon domains
- Advertising identifiers

## How Data Is Used

Data is used only to:

- Parse reviews from Amazon pages you choose
- Paginate/filter through Amazon review pages during export
- Generate a CSV file
- Save progress locally so the popup can resume status

If auto-download is available, the CSV is saved directly to your device using the browser downloads API.

## Data Sharing and Selling

- No data is sold
- Only the anonymous usage data and the answers above go to a third party, PostHog, which processes them for us
- No data is used for advertising
- No data is used for creditworthiness or lending decisions

## Storage and Retention

The extension may store temporary export state in browser extension storage (`storage.session` / `storage.local`).

You control retention:

- Delete downloaded CSV files from your device
- Clear extension data in browser settings
- Uninstall the extension to remove extension storage
- Turn off "Share anonymous usage" to delete the random ID

## Permissions and Why They Are Needed

- `activeTab`: Detect and access the current page after user interaction
- `tabs`: Navigate and coordinate scraping tabs during export
- `storage`: Save local state and progress, and your choice about usage data
- `power` (Chrome and Edge): Keep the computer awake during an export
- `downloads`: Download the generated CSV automatically
- Amazon host permissions: run content scripts only on supported Amazon domains for review parsing

## Security

The extension does not upload exported data. Usage data is sent over HTTPS.

## Changes to This Policy

When this policy changes, the "Last Updated" date will be revised.

## Contact

Send questions or requests through "Send feedback" in the popup. Add your email address there if you want a reply.

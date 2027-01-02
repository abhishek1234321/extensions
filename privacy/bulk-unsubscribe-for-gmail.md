---
title: "Bulk Unsubscribe for Gmail: privacy policy"
permalink: /privacy/bulk-unsubscribe-for-gmail/
---

# Privacy Policy: Bulk Unsubscribe for Gmail

_This policy is for version 1.3.0 and later. Versions 1.2.0 and earlier do not report errors in the extension's own code, do not ask which features are paused, and never ask "Did this work for you?". In version 1.1.0 and earlier in Chrome, the feedback pages are Google Forms._

_Last updated: January 2027_

## Overview

Bulk Unsubscribe for Gmail helps users unsubscribe from mailing lists directly
inside Gmail. Unsubscribe processing happens locally in the browser. The
extension includes usage and reliability analytics that are enabled by default
when a telemetry-enabled release runs on Gmail.

## Default and Control

Analytics are enabled by default without an in-product banner. This collection
is disclosed in the store listing before installation and in this policy. Users
can turn analytics off from the extension's inline **Options** section. In
Firefox it also follows the usage data setting in Firefox itself. Turning
analytics off does not limit unsubscribe functionality.

## Information Collected While Enabled

If analytics are enabled, the extension sends a narrow set of operational
events:

- a randomly generated installation identifier;
- the extension version;
- enumerated feature context and failure-reason codes;
- subscription, selection, and outcome counts or count ranges;
- coarse run-duration ranges;
- errors in the extension's own code: the kind of error, such as TypeError, sometimes one of a fixed list of the browser's own phrases, such as "is not a function", and the names of the extension's own functions and files with the line where it happened. The same error at most once a day,
  and at most five errors a day; and
- whether a run completed or was stopped.

PostHog receives ordinary HTTPS request metadata, such as the source IP address
and user agent, when the request reaches its servers.

The developer's PostHog project is set not to store that address. Events from
before 26 December 2026 can still hold one, until they are deleted as described
below. The extension also instructs PostHog not to create a person profile and
not to derive location from the address.

Because the request is sent by a Gmail content script, the browser also supplies
the fixed origin `https://mail.google.com`; it does not supply the Gmail account
route, path, hash, or referrer.

The extension never sends:

- Gmail account identifiers or email addresses;
- sender or subscription names;
- message bodies, subjects, or other email content;
- Gmail account routes, URL paths or hashes, referrers, DOM, HTML, selectors,
  or screenshots;
- the full message of an error, or typed text before you press "Send"; or
- advertising or cross-product identifiers.

The list under "Information Collected While Enabled" is complete, together with
the next section.

## Paused Features and a Short Question

If a website changes and a feature of the extension breaks, we can pause that feature until it is fixed. For this, while analytics are on, the extension asks PostHog at most every six hours which features are paused. The request names the extension, its version, your browser, and whether it is a test copy. It carries no install ID and is the same for everyone. PostHog's servers see your IP address, as with any request. With analytics off the extension never asks, and nothing is paused for you.

After a run, the toolbar may ask "Did this work for you?", at most once in 90 days, and only while analytics are on. PostHog is told that the question was shown or closed. "Yes" or "No" is sent when you press it. If you say what went wrong, your text is sent only when you press "Send". These carry the same details as the events above. You need no account. Please leave private information out of the text, such as names and addresses.

## Purpose

Analytics are used only to understand whether the extension's disclosed
features work reliably and to prioritize improvements to bulk-unsubscribe
functionality. Analytics are not used for advertising, profiling, credit,
marketing, or sale.

## Storage and Retention

The analytics preference, settings-schema version, random installation
identifier, which errors were sent today, which features are paused, and when the
short question was last shown are stored locally in the extension's IndexedDB database. Turning
analytics off deletes the local installation identifier and stops future
collection.

The extension uses a PostHog Free project, which retains product-analytics
events for up to one year. The developer will delete data sooner when it is no longer needed for the operational purposes described above. A move to a
longer-retention plan requires updating this policy before the change.

## Sharing and Processing

Enabled telemetry is transmitted over HTTPS to a PostHog Cloud project shared
by the developer's extensions. Event names, a fixed product key, and random
identifiers are namespaced for Bulk Unsubscribe for Gmail; identities are never
joined across extensions. PostHog processes the data in the selected project
region. Data is not shared with any other analytics provider, advertising
platform, data broker, or reseller.

The extension uses PostHog's public Capture and feature flag APIs directly. Feature
flags only pause a feature, and the only survey is the short question above. It does
not use autocapture, session replay, PostHog's automatic exception capture, or person
profiles.

## Optional Feedback Pages

The extension links to a feedback page hosted by PostHog. The browser also opens an
uninstall page there after the extension is removed. The link names the
extension, its version and the browser. PostHog counts that the page was opened
and, like any website, sees the IP address and browser details. Answering is
optional and separate from runtime analytics. Answers, and an email address if
you add one, are used only to review feedback, reply and improve the extension.

## User Controls

Users can turn analytics off from the extension's inline **Options** section on
Gmail > More (left sidebar) > Manage subscriptions. The control is hidden until
Options is expanded. Turning analytics off does not affect core features.

## Chrome Web Store Limited Use

User data is used only to provide or improve the extension's disclosed
bulk-unsubscribe purpose. It is not sold, used for advertising, credit, or
unrelated profiling. Runtime analytics are transferred only to PostHog for the
processing described above or when legally required; optional survey answers
are sent there only when a user submits them. The extension's data
handling follows the Chrome Web Store User Data Policy, including its Limited
Use requirements.

## Changes

If collection or use changes, this policy and the store disclosures
will be updated before the new practice begins.

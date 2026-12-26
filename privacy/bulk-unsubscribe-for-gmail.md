---
title: "Bulk Unsubscribe for Gmail: privacy policy"
permalink: /privacy/bulk-unsubscribe-for-gmail/
---

# Privacy Policy — Bulk Unsubscribe for Gmail

_Last updated: August 2026_

## Overview

Bulk Unsubscribe for Gmail helps users unsubscribe from mailing lists directly
inside Gmail. Unsubscribe processing happens locally in the browser. The
extension includes usage and reliability analytics that are enabled by default
when a telemetry-enabled release runs on Gmail.

## Default and Control

Analytics are enabled by default without an in-product banner. This collection
is disclosed in the Chrome Web Store listing before installation and in this
policy. Users can turn analytics off from the extension's inline **Options**
section. Turning analytics off does not limit unsubscribe functionality.

The settings migration that introduced this model enables analytics once for
all installations, including installations with a legacy disabled preference.
An opt-out made after that migration remains stored across extension updates.

## Information Collected While Enabled

If analytics are enabled, the extension sends a narrow set of operational
events:

- a randomly generated installation identifier;
- the extension version;
- enumerated feature context and failure-reason codes;
- subscription, selection, and outcome counts or count ranges;
- coarse run-duration ranges; and
- whether a run completed or was stopped.

PostHog receives ordinary HTTPS request metadata, such as the source IP address
and user agent, when the request reaches its servers. The extension instructs
PostHog not to create a person profile and not to enrich events with GeoIP
location. Because the request is sent by a Gmail content script, the browser
also supplies the fixed origin `https://mail.google.com`; it does not supply the
Gmail account route, path, hash, or referrer.

The extension never sends:

- Gmail account identifiers or email addresses;
- sender or subscription names;
- message bodies, subjects, or other email content;
- Gmail account routes, URL paths or hashes, referrers, DOM, HTML, selectors,
  or screenshots;
- typed feedback or free-form error messages; or
- advertising or cross-product identifiers.

The complete event and parameter allowlist is documented in
`docs/telemetry.md`.

## Purpose

Analytics are used only to understand whether the extension's disclosed
features work reliably and to prioritize improvements to bulk-unsubscribe
functionality. Analytics are not used for advertising, profiling, credit,
marketing, or sale.

Collection does not require an affirmative in-product opt-in.

## Storage and Retention

The analytics preference, settings-schema version, and random installation
identifier are stored locally in the extension's IndexedDB database. Turning
analytics off deletes the local installation identifier and stops future
collection.

The extension uses a PostHog Free project, which retains product-analytics
events for up to one year. The developer will delete data sooner when it is no
longer needed for the operational purposes described above. A move to a
longer-retention plan requires updating this policy before the change.

## Sharing and Processing

Enabled telemetry is transmitted over HTTPS to a PostHog Cloud project shared
by the developer's extensions. Event names, a fixed product key, and random
identifiers are namespaced for Bulk Unsubscribe for Gmail; identities are never
joined across extensions. PostHog processes the data in the selected project
region. Data is not shared with any other analytics provider, advertising
platform, data broker, or reseller.

The extension uses PostHog's public Capture API directly. It does not use
autocapture, session replay, exception capture, surveys, feature flags, or
person profiles.

## Optional Feedback Forms

The extension includes user-opened links to Google Forms for feedback and an
uninstall survey. Opening or submitting these forms is optional and separate
from runtime analytics. Information submitted in a form is processed by Google
and used only to review feedback and improve the extension.

## User Controls

Users can turn analytics off from the extension's inline **Options** section on
Gmail > More (left sidebar) > Manage subscriptions. The control is hidden until
Options is expanded. Turning analytics off does not affect core features.

## Chrome Web Store Limited Use

The use of information received from Google APIs will adhere to the Chrome Web
Store User Data Policy, including the Limited Use requirements.

## Changes

If collection or use changes, this policy and the Chrome Web Store disclosures
will be updated before the new practice begins.

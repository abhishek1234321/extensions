---
title: "Paybooks Payslip Downloader: privacy policy"
permalink: /privacy/paybooks/
---

# Privacy Policy — Paybooks Payslip Downloader

**Last updated:** 2026-03-24

## Overview

Paybooks Payslip Downloader is a Chrome extension that downloads payslip PDF files from the Paybooks ESS portal (ess.paybooks.in) directly to your computer.

## Data Collection

**We do not collect any data.** Specifically:

- No personal information is collected, stored, or transmitted
- No analytics or telemetry of any kind
- No cookies or tracking
- No user accounts or sign-up
- No crash reports

## Data Usage

The extension accesses the following data solely within your browser:

- **Session token:** Read from the Paybooks portal's session storage to authenticate API requests. This token is never stored by the extension or sent anywhere other than the Paybooks API.
- **Payslip data:** Payslip lists and PDF files are fetched from the Paybooks API and saved directly to your Downloads folder. No payslip content is stored, cached, or transmitted by the extension.
- **Download history:** The extension stores a list of filenames you have previously downloaded (e.g., "2025-2026/Payslip-2026-02.pdf") in local browser storage so it can skip re-downloading them. This data never leaves your browser.

## Third-Party Services

The extension communicates only with:

- `ess.paybooks.in` — The Paybooks ESS portal (to read session state)
- `apislip.paybooks.in` — The Paybooks API (to fetch payslip lists and PDFs)

No other third-party services, servers, or APIs are contacted.

## Permissions

The extension requests these Chrome permissions:

| Permission | Purpose |
|------------|---------|
| `activeTab` | Detect if user is on the Paybooks portal |
| `tabs` | Query active tab URL and send messages to content scripts |
| `scripting` | Inject content scripts to access page context |
| `downloads` | Save PDF files to your Downloads folder |
| `storage` | Track download progress and history locally in the browser |

## Changes to This Policy

If this policy changes, the updated version will be posted with a new "Last updated" date.

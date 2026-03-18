# ASA State Legislative Tracker

A web application for **Americans for Safe Aerospace (ASA)** that tracks UAP and airspace anomaly reporting legislation across US states.

## Overview

This tracker provides a centralized view of state-level bills related to pilot UAP reporting, airspace anomaly transparency, and aviation safety — core issues in ASA's mission as a 501(c)(3) nonprofit.

## Features

- **Searchable bill table** — filter by state name, abbreviation, or bill number
- **Status filtering** — view bills by status (Introduced, Committee, Passed, Signed, Dead)
- **Summary statistics** — at-a-glance counts of total bills, passage rates, and active states
- **CSV export** — download filtered results for analysis or reporting
- **Mobile responsive** — works on desktop and mobile devices

## Usage

No build tools or dependencies required. Open `index.html` in any modern browser.

To deploy, serve the three files (`index.html`, `style.css`, `app.js`) from any static hosting provider (GitHub Pages, Netlify, S3, etc.).

### Updating Bill Data

Edit the `bills` array at the top of `app.js`. Each bill entry has these fields:

| Field | Description |
|-------|-------------|
| `state` | Full state name |
| `stateAbbr` | Two-letter abbreviation |
| `billNumber` | Official bill number |
| `title` | Bill title |
| `status` | One of: Introduced, Committee, Passed, Signed, Dead |
| `lastUpdated` | Date in YYYY-MM-DD format |
| `notes` | Brief description |

## Tech Stack

Plain HTML, CSS, and vanilla JavaScript. No frameworks, no build steps.

## License

For use by Americans for Safe Aerospace.

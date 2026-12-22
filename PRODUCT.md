# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **HR admin** (primary). Works at a desk on a laptop, in office daylight, often with a spreadsheet open beside the app. Handles tens to thousands of employees. Uses the app most working days and is interrupted often.
- **Manager.** Decides leave requests in passing, usually on a phone. Has a few minutes at most.
- **Employee.** Opens the app a few times a month, usually on a phone, to check a balance or request leave. Never gets training.
- **Operator.** Runs the installation from the command line. Has no screens in v1.

## Product Purpose

open-hris keeps employee records, the organisation structure, public holidays and leave for many companies in one installation. It succeeds when HR stops keeping a second spreadsheet, and when an employee trusts the leave balance without asking HR.

It is also a portfolio project: a stranger should be able to read it, run it and understand it quickly.

## Positioning

Every leave balance explains itself. A balance is the sum of ledger rows that nobody can edit, so any number on screen can show how it came to be. Companies share one installation, and two separate locks keep their data apart.

## Operating Context

- HR admin work is desktop first: finding people, reading tables, filling forms, checking an import.
- Requesting and deciding leave is phone first.
- HR moves data in from CSV files. The import shows every error by row before anything saves.
- One person can belong to several companies, so the current company must always be visible.
- Some work happens once a year, such as entering public holidays. Some happens daily, such as looking someone up.

## Capabilities and Constraints

- Rails 8.1 renders the HTML. Hotwire, Tailwind CSS 4 and importmap. No Node build and no admin framework.
- Two stored roles: `employee` and `hr_admin`. A manager is anyone with a current direct report.
- Employees can number about 5,000 per company. Names run from one word to five or more, because many Indonesians have a single name.
- Personal data is encrypted. Name search filters in Rails, so results arrive after a server round trip.
- Managers see work details of direct reports, never their personal data.
- All interface text lives in locale files. English first; Bahasa Indonesia may follow, and its strings are often longer.
- Terms are fixed by the wiki Glossary. Use them exactly.
- Undecided: status names for employees, what posts the yearly leave grant, and who approves leave for an HR admin with no manager.

## Brand Commitments

- Name: open-hris, always lower case.
- Personality: calm, plain, exact. Like a well-made official form: clear words and no surprises.
- Must not feel like old enterprise HR software: crowded forms, tiny grey text, menus inside menus, jargon.
- Must not feel too empty: HR must see a useful number of people without scrolling and clicking for them.

## Evidence on Hand

- Specifications: https://github.com/TjandraD/open-hris/wiki
- Decisions: `docs/adr/`
- No users, customers, testimonials or usage figures exist. Do not invent any. All sample people and companies are fake and must read as sample data.

## Product Principles

1. **Show the reason beside the number.** A balance, a status or a refusal always leads to its cause.
2. **Say what will happen before it happens.** Approval, import and termination state their effect first.
3. **Dense where HR works, simple where staff visit.** The same system, two paces.
4. **The company in view is never in doubt.** Someone with several memberships must not act in the wrong one.
5. **Plain words carry the design.** If a label needs a tooltip, change the label.

## Accessibility & Inclusion

WCAG 2.2 AA. Every task works by keyboard. Colour never carries meaning alone. Touch targets on phone screens are at least 44 px.

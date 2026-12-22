# 0005. Leave balance as a ledger

Date: 2026-12-22

## Status

Accepted, not yet implemented

## Context

An employee needs to know how many leave days remain, and HR needs to explain the number. A single balance column is easy to read, but it loses the history. A bug or a manual edit can change it without a trace.

## Decision

The application never stores a balance. A balance is the sum of the days in the leave ledger for one employee, leave type and leave year. A leave year is a calendar year.

Each ledger row has a signed number of days and a kind:

| Kind | Sign | When |
|---|---|---|
| grant | + | posted up front for the year |
| usage | - | a leave request is approved |
| reversal | + | approved leave is cancelled |
| adjustment | + or - | HR corrects a balance, with a note |

Nobody edits or deletes a row. A new row fixes a mistake.

The day count covers the company's working days, minus public holidays. It is fixed at approval. A range that crosses a year posts one usage row for each year.

## Consequences

- Every balance has a full explanation.
- A later change to public holidays does not alter approved leave.
- Reading a balance needs a sum, which is cheap at this size.
- Checking a new request must also count the pending requests, and two requests at the same moment must not both pass.

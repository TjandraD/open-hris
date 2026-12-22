# 0003. One login with a membership for each company

Date: 2026-12-22

## Status

Accepted, not yet implemented

## Context

One person can work with more than one company. An HR consultant is one example. A separate login for each company would give that person several passwords.

A login and an HR record also have different lifetimes. A former employee must lose access, but the company must keep the record.

## Decision

A user is a login only. An employee is an HR record. They live in separate tables.

A membership joins a user to a company. It holds the role and can point to an employee. A user with one membership goes straight in. A user with several chooses a company first. The session holds the chosen membership, and the tenant comes from it. We use no subdomains.

We store two roles: `employee` and `hr_admin`. "Manager" is never stored. A manager is anyone with at least one current direct report. Pundit checks permissions.

We use the authentication that Rails 8 provides. People join by invitation only, and there is no public sign-up. The operator creates a company with a command that also invites the first HR admin.

## Consequences

- One password serves every company that a person belongs to.
- Removing a membership ends access to one company and keeps the employee.
- `users` and `sessions` are global tables, outside the company scope.
- The application needs a company picker.
- Permission checks must read the job assignments to know who is a manager.

# 0002. Shared tables with company_id and row-level security

Date: 2026-12-22

## Status

Accepted, not yet implemented

## Context

Many companies share one installation. No company may ever see another company's data. A database or a schema for each company gives strong separation, but it makes migrations and operations heavier.

A filter in Rails alone depends on every query being right.

## Decision

All companies share the same tables. Every tenant table has a non-null `company_id`. Foreign keys between tenant tables include `company_id`, so a row cannot point at another company's row.

Rails scopes each query to the current company and fails closed: a tenant query without a current company raises.

PostgreSQL row-level security is the second lock. Each policy compares `company_id` with the setting `app.current_company_id`. An unset value returns no rows. `memberships` has a second policy on the current user, because the application lists memberships before a company is chosen.

We use two database roles. The owner role owns the tables and runs migrations and operator commands. The application role is restricted and serves requests. Superusers bypass row-level security, and table owners bypass it by default.

The setting must not leak to the next request through the connection pool. Issue 1 chooses the mechanism.

## Consequences

- A forgotten scope in Rails does not expose another company.
- `db/structure.sql` replaces `schema.rb`, which cannot store policies.
- A test must check that every tenant table has `company_id` and a policy.
- Local setup, Compose and continuous integration must create both roles.
- Background jobs must set the current company before any work.

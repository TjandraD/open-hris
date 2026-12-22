# 0001. Record architecture decisions

Date: 2026-12-22

## Status

Accepted

## Context

open-hris is a public project that a stranger should be able to read. The code shows what the system does. It seldom shows why one option won over another.

Several early choices are expensive to change later. Tenancy and encryption are two examples. A contributor who does not know the reasons may undo a choice by accident.

Coding agents also work on this repository. They need the same reasons in a place they can read.

## Decision

We record each significant engineering decision as an architecture decision record in `docs/adr`.

Each record has a number, a date and four parts: status, context, decision and consequences. A record stays short.

We do not rewrite an accepted record. When a decision changes, we add a new record and mark the old one as replaced.

The status "Accepted, not yet implemented" means that the decision stands but the code does not exist. The pull request that builds it changes the status to "Accepted".

Product behaviour does not belong here. It lives in the wiki, as [ADR 0007](0007-product-documents-in-the-wiki.md) explains.

## Consequences

- A reader can learn why the system has its shape without reading the git history.
- A pull request can change code and its decision record together.
- Writing a record takes a little time for each significant choice.
- The records can go stale if a pull request changes a decision and adds no record. Reviewers must watch for this.

# 0006. Hotwire instead of a separate front end

Date: 2026-12-22

## Status

Accepted

## Context

The product is a set of screens for HR admins, managers and employees. Most of them are forms, lists and approval steps.

A separate JavaScript application would need its own build, its own tests and an API between the two halves. That is much to read and run for a small project. A stranger should be able to start it quickly.

An admin framework such as ActiveAdmin would give screens fast. However, the HR screens are the product, so we want to design them ourselves.

## Decision

Rails renders HTML on the server. Hotwire (Turbo and Stimulus) adds interaction where a screen needs it. Tailwind CSS provides the styles. Importmap loads JavaScript without a Node.js build. Propshaft serves the assets.

We use no admin framework.

## Consequences

- One application, one test suite and no Node.js.
- Authorisation and translation live in one place.
- There is no public API. A mobile client would need one, and that needs a new decision.
- Screens that need heavy client-side state are harder to build.
- JavaScript packages must work with importmap.

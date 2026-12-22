# 0007. Product documents in the wiki

Date: 2026-12-22

## Status

Accepted

## Context

The project has two kinds of document. Product documents describe what the system should do. Engineering documents describe how to work on the code and why it has its shape.

The owner wants product documents to be easy to browse for a reader who does not read code. GitHub provides a wiki for each repository.

The GitHub wiki is a separate git repository. A pull request cannot change code and a specification together.

## Decision

The wiki holds the product documents: vision, specifications, glossary, roadmap and data model.

The repository holds `README.md`, `CONTRIBUTING.md`, `LICENSE`, `CLAUDE.md` and the architecture decision records in `docs/adr`.

The repository links to wiki pages with full URLs.

## Consequences

- Readers browse the specifications without searching the code tree.
- A specification change gets no pull request review.
- A specification can fall behind the code. The pull request template asks the author to update the wiki when behaviour changes.
- Someone who clones the repository does not get the wiki. They clone `open-hris.wiki.git` separately.

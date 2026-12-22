# Contributing

## Setup

Follow [Local setup](README.md#local-setup) or [Quick start with Docker Compose](README.md#quick-start-with-docker-compose).

## Workflow

1. Pick or open a GitHub issue.
2. Create a branch named `{issue}-short-description`, for example `12-leave-types`.
3. Commit your work.
4. Open one pull request for the issue.

## Commit format

```
type(scope): short description (#issue)
```

Write one line, under 70 characters. Common types are `feat`, `fix`, `docs`, `test`, `refactor`, `ci` and `chore`.

Example: `feat(leave): add leave types (#12)`

## Pull request rules

- One pull request handles one issue.
- Put `Closes #n` in the description.
- Continuous integration must pass.
- Line coverage must stay at 100%.
- Put all interface text in `config/locales`.
- Use only fake data in code, tests, seeds and screenshots.

## Checks

Run `bin/ci` before you push. It runs:

- RuboCop for code style
- Brakeman for security problems in the code
- bundler-audit for known problems in gems
- `importmap audit` for known problems in JavaScript packages
- the tests, with the coverage gate
- the seeds

## Wiki or repository

| Document | Place |
|---|---|
| Vision, specifications, glossary, roadmap, data model | [Wiki](https://github.com/TjandraD/open-hris/wiki) |
| README, CONTRIBUTING, LICENSE, CLAUDE.md | Repository |
| Architecture decision records | [docs/adr](docs/adr/README.md) |
| Screens and design system | [design/](design), [DESIGN.md](DESIGN.md) |
| Screenshots of the screens | Wiki |

The wiki is a separate git repository. A pull request cannot change the code and a specification together. Update the wiki page when your change alters behaviour, and say so in the pull request.

The screens live in `design/`, and [DESIGN.md](DESIGN.md) holds the design rules. The wiki shows a screenshot of each screen in `images/`. When you change a screen, replace its screenshot in the wiki.

Write in simple English. Use the terms in the [Glossary](https://github.com/TjandraD/open-hris/wiki/Glossary).

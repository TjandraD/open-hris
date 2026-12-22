# Guidance for coding agents

open-hris is an HR information system that many companies share. Today the code is a skeleton: one home page.

## Commands

| Command | Purpose |
|---|---|
| `bin/setup` | Install gems, prepare the database, start the server |
| `bin/dev` | Start the server and the Tailwind watcher |
| `bin/ci` | Run every check that continuous integration runs |
| `bin/rails test` | Run the tests with the coverage gate |
| `bin/rubocop` | Check code style |
| `docker compose up --build` | Run the application in containers |

PostgreSQL 18 and the version 18 client tools are required. The schema lives in `db/structure.sql`.

## Rules that apply now

- Keep line coverage at 100%. Do not exclude files to reach it.
- Put all interface text in `config/locales`. A missing translation raises in development and test.
- Use only fake data.
- Never read, print or commit `config/master.key` or `.env` files.
- Keep `docker compose up` working on a fresh clone without a master key.

## Architecture rules for code that does not exist yet

No tenant table, login or encrypted column exists today. Follow these rules when you build them. Do not break them.

- Every tenant table has a non-null `company_id`. Foreign keys between tenant tables include `company_id`.
- Tenancy fails closed. A tenant query without a current company raises.
- PostgreSQL row-level security is the second lock. The application role must not own tables or be a superuser. Today, local and Compose setups connect with a superuser.
- The current company setting must not leak to the next request through the connection pool.
- A background job receives the company id and sets the current company before any work.
- Encrypt these values with `encrypts`: name, email, phone, address, date of birth, national ID number and emergency contact. Only the login email (`users`, `invitations`) uses deterministic encryption.
- Leave reason stays plain. The owner chose this exception.
- Job arguments hold record ids. Never put personal data in job arguments, logs or error messages.

## Where to read more

- Decisions: [docs/adr](docs/adr/README.md)
- Specifications: [wiki](https://github.com/TjandraD/open-hris/wiki). Start with [Glossary](https://github.com/TjandraD/open-hris/wiki/Glossary) and use its terms exactly.
- Workflow: [CONTRIBUTING.md](CONTRIBUTING.md)

## Commits

`type(scope): short description (#issue)`. One line, under 70 characters.

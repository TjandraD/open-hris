# open-hris

An open-source HR information system (HRIS) that many companies can share.

**Status: project skeleton only. No HR features work yet.** The application serves one home page.

## Version 1 features (planned)

None of these exist yet.

- Separate data for each company
- Login by invitation, memberships and roles
- Employee records and job history, with encrypted personal data
- Departments and positions
- Employee import from a CSV file
- Public holidays and the working week
- Leave types, leave requests, approval and leave balances

Attendance and overtime are planned for version 2. Payroll is planned for version 3. The [Roadmap](https://github.com/TjandraD/open-hris/wiki/Roadmap) has the details.

All sample data in this project is fake.

## Stack

Ruby 4.0.10, Rails 8.1, PostgreSQL 18, Hotwire, Tailwind CSS, importmap, Solid Queue and Minitest.

## Quick start with Docker Compose

You need Docker with the Compose plugin. You do not need a master key or any other setup.

```sh
git clone https://github.com/TjandraD/open-hris.git
cd open-hris
docker compose up
```

Open <http://localhost:3000>.

The image holds a copy of the code. Run `docker compose up --build` after you change a file or pull new commits. Run `docker compose down -v` to remove the containers and the database.

## Local setup

You need:

- Ruby 4.0.10
- PostgreSQL 18, with the version 18 client tools (`psql` and `pg_dump`) on your `PATH`

Then run:

```sh
bin/setup
```

The script installs the gems, prepares the database and starts the server at <http://localhost:3000>. Add `--skip-server` to stop before the server starts.

By default the application connects to PostgreSQL on `localhost:5432` as your own user, without a password. Set these variables to change that:

| Variable | Default |
|---|---|
| `DB_HOST` | `localhost` |
| `DB_PORT` | `5432` |
| `DB_USERNAME` | your operating system user |
| `DB_PASSWORD` | none |

## Checks

```sh
bin/ci          # everything that continuous integration runs
bin/rails test  # tests only
```

The tests fail below 100% line coverage. A run of one test file therefore reports low coverage and exits with an error. Read the test results, then run the full suite before you push.

## Documents

Product documents live in the [wiki](https://github.com/TjandraD/open-hris/wiki):

- [Vision and Scope](https://github.com/TjandraD/open-hris/wiki/Vision-and-Scope)
- [Roadmap](https://github.com/TjandraD/open-hris/wiki/Roadmap)
- [Glossary](https://github.com/TjandraD/open-hris/wiki/Glossary)
- [Tenancy](https://github.com/TjandraD/open-hris/wiki/Tenancy)
- [Roles and Permissions](https://github.com/TjandraD/open-hris/wiki/Roles-and-Permissions)
- [Data Model](https://github.com/TjandraD/open-hris/wiki/Data-Model)
- [Employee Records](https://github.com/TjandraD/open-hris/wiki/Employee-Records)
- [Organisation Structure](https://github.com/TjandraD/open-hris/wiki/Organisation-Structure)
- [Employee Import](https://github.com/TjandraD/open-hris/wiki/Employee-Import)
- [Leave](https://github.com/TjandraD/open-hris/wiki/Leave)
- [Public Holidays](https://github.com/TjandraD/open-hris/wiki/Public-Holidays)

Engineering decisions live in [docs/adr](docs/adr/README.md). Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request.

## License

[MIT](LICENSE)

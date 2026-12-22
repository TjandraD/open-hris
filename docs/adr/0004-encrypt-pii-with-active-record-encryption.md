# 0004. Encrypt personal data with Active Record Encryption

Date: 2026-12-22

## Status

Accepted, not yet implemented

## Context

An HR system stores personally identifiable information (PII). A leaked database dump must not expose it.

We considered the `attr_encrypted` gem. Its continuous integration stops at Rails 8.0 and Ruby 3.4, its secure mode has no exact lookup, and it has no key rotation.

## Decision

We use Rails Active Record Encryption (`encrypts`).

We encrypt name, email, phone, address, date of birth, national ID number and emergency contact. The login email (on `users` and `invitations`) uses deterministic encryption, so login can find it. All other values are non-deterministic, including the email on an employee record.

Employee number, department, position, manager, employment dates and status stay plain. So do leave dates, type and status.

Leave reason also stays plain. The owner chose this exception knowingly: people may write health details there.

The database cannot search an encrypted name. For name search, Rails loads the company's employees, decrypts them, then filters and sorts in memory. Partial matches work. The design target is about 5,000 employees for each company.

The `audited` gem records who changed what, and filters the encrypted attributes.

## Consequences

- A database dump alone does not reveal the encrypted values.
- Leave reasons are readable by anyone who can read the database.
- Name search cost grows with the number of employees. A much larger company needs another design.
- Losing the encryption keys loses the data.
- Development and test need keys that do not require the master key.

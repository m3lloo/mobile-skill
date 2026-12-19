# Database

> Part of the `mobile` skill (core engineering rules). Read this file for schemas, queries, migrations, indexes,
> backups, and any stored data. It works with any database (PostgreSQL, MySQL, SQLite,
> SQL Server, MongoDB, and others) and any ORM or query builder; use the project's own.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. Schema design

- Model the domain first; normalise to avoid duplicated facts, and denormalise only for a
  measured reason.
- Every table has a primary key, `created_at`, and `updated_at` (UTC). Add `deleted_at`
  only when soft delete is a real requirement (and see section 8).
- Enforce rules in the database, not only in code: `NOT NULL`, `UNIQUE`, `CHECK`, and
  **foreign keys** with a deliberate `ON DELETE` choice.
- Pick correct types: exact decimals or integer minor units for money (never floats),
  timestamps with time zone, booleans as booleans, enums or lookup tables for fixed sets,
  `uuid` or sortable ids when ids are exposed or merged across systems.
- Name consistently (one case convention, singular or plural throughout, `<table>_id` for
  foreign keys). Avoid reserved words and abbreviations.
- Keep JSON columns for truly flexible data, not as a way to skip modelling.
- Many-to-many uses a join table with a composite key and its own constraints.
- Multi-tenant data carries a tenant id on every row and is filtered in one enforced place
  (a query layer or row-level security), never relying on each query to remember.

## 2. Migrations

- Every schema change is a **versioned migration file** in the repo. Never edit the database
  by hand or edit a migration that has already run anywhere; add a new one.
- Keep migrations small, one purpose each, and make them reversible when possible. Test them
  forward and back on a copy of realistic data, and in CI from an empty database.
- Zero-downtime changes use **expand, migrate, contract**: add the new column or table
  (nullable or defaulted), deploy code that writes both, backfill in batches, switch reads,
  then remove the old one in a later release.
- Avoid long locks: add indexes concurrently where supported, backfill in batches, never
  rewrite a huge table in one transaction.
- **Ask before** any destructive migration (drop table or column, truncate, lossy type
  change), and confirm a backup first. Flag irreversible ones in the report.
- Run migrations as a separate deploy step before the code that needs them (`deploy.md`),
  and make old and new code work against the schema during the rollout.

## 3. Queries and performance

- Parameterise every query (prepared statements); never build SQL by string concatenation.
- Select only the columns needed; avoid `SELECT *` in application code.
- Kill **N+1** queries: join, batch, or eager-load. Check query counts in tests for hot paths.
- Index for the queries you run: columns in `WHERE`, `JOIN`, and `ORDER BY`; composite
  indexes in the right order; partial indexes where they fit. Don't index everything; each
  index slows writes.
- Use the database's explain tool (`EXPLAIN ANALYZE`) before and after changing a slow query,
  and measure on realistic data volume.
- Paginate with keyset (cursor) pagination for large tables; offset pagination gets slow.
- Never return unbounded result sets; set limits and timeouts.
- Use connection pooling with sensible limits, and close connections on shutdown.

## 4. Transactions and consistency

- Wrap multi-step writes that must succeed together in a transaction; keep transactions
  short and free of network calls.
- Know the isolation level and the race you are guarding against; use row locks
  (`SELECT ... FOR UPDATE`), optimistic versioning, or unique constraints to prevent lost
  updates and double-spends.
- Make operations idempotent with unique keys. Use the outbox pattern when a database write
  and a message must both happen.

## 5. Data safety

- **Backups:** automated, off-site, encrypted, with a retention policy, and a **restore test**
  on a schedule. An untested backup is not a backup. Know your recovery point and time goals.
- Never run destructive statements without a `WHERE` check and a backup; review the affected
  row count first. Do dangerous data fixes in a transaction.
- **Seed data is fake:** demo data only, no real people, emails, or secrets; separate seeds
  for dev, test, and demo.
- Don't copy production data into dev or test. If you must, anonymise it first.
- Least privilege: the app uses a limited database user (no superuser, no DDL at runtime);
  migrations use a separate, privileged one. Rotate credentials; keep them in secrets.
- Encrypt in transit (TLS) and at rest; encrypt or hash sensitive columns (password hashes
  with Argon2 or bcrypt, never reversible).

## 6. Personal data

- Mark columns that hold personal data and keep the list in `docs/` (feeds `legal.md`).
- Collect and keep only what is needed; set retention and delete or anonymise on schedule.
- Support export and deletion of one user's data across all tables and backups' schedules.
- Never log full rows containing personal data.

## 7. Choosing and using the engine

- Default to a relational database (PostgreSQL is a safe choice) unless the project has a
  real reason for something else; keep one primary store.
- Use a document, key-value, search, or analytics store only for the job it is best at, and
  keep the relational store as the source of truth. Ask before adding a new datastore.
- Full-text search, queues, and caches may live in the main database at small scale; move
  them out only when measured need appears.
- Use the ORM for ordinary work and raw SQL for complex reports, always parameterised and
  covered by tests.

## 8. Deleting data

- Decide per entity: hard delete, soft delete, or anonymise. Soft delete needs every query
  to exclude deleted rows and a real purge schedule, especially for personal data.
- Cascade deletes deliberately; prefer restricting deletes of referenced rows.

## 9. Sync rules to record

- When a column or table is added, renamed, or removed → also update the migration, models,
  serializers and API schema, validation, forms, exports and reports, search indexes, seeds,
  fixtures and factories, tests, docs, and the personal-data inventory.
- When a query becomes slow or a new filter or sort is added → also add or adjust the index
  and check the query plan.
- When a new kind of personal data is stored → also update the privacy policy, retention,
  and export and delete features (`legal.md`).

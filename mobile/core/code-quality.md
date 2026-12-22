# Code quality, structure, and cleanup

> Part of the `mobile` skill (core engineering rules). Read this file when you create files or folders, refactor,
> organise a project, or clean up unused code.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. No spaghetti code

- One job per function, one responsibility per file or module. If you need "and" to
  describe it, split it.
- Keep functions short (aim under ~30 lines) and nesting shallow (max ~3 levels). Use
  early returns and guard clauses instead of deep `if`/`else` chains.
- Separate concerns into layers: UI/routes, business logic, data access, utilities.
  UI never talks to the database directly; business logic never knows about HTTP.
- No duplicated logic: tolerate a second copy, extract on the third (rule of three), and
  never leave three copies.
- No god files, god classes, or giant `utils` dumps. If a file passes ~300 lines, ask
  whether it is doing more than one job.
- No hidden coupling: avoid globals and circular imports, and pass dependencies in explicitly.
- No magic numbers or strings: use named constants or config.
- Make the data flow readable top to bottom. A new reader should follow it without jumping
  across ten files.

## 2. Project and file structure

- Follow the project's existing structure first. Only impose a new one on a new project
  or when asked.
- Organize by feature/domain (`orders/`, `auth/`) when the project is large; by layer
  (`routes/`, `services/`, `models/`) when it is small. Don't mix both styles randomly.
- Put every file where a newcomer would look for it. Keep related files close together
  (code, tests, styles for one feature).
- Names reflect purpose: `invoice-service`, not `helper2` or `stuff`. Use one naming
  convention (kebab-case, snake_case, etc.) across the whole project.
- Keep the root clean: config and docs at the top, source in `src/`, tests in `tests/`
  or next to the code, assets in `assets/` or `public/`.
- Don't create deep folder trees for a handful of files, and don't leave 30 files in one
  flat folder. Split when a folder gets crowded.
- Keep secrets, build output, and dependencies out of version control (`.gitignore`,
  `.env.example`); see `docs.md` for the full `.gitignore` rule.
- Before creating a file, check that an existing one doesn't already fit.

### Keep the project clean
- Remove what is not used or not relevant: unused files, folders, components, assets,
  dependencies, imports, exports, dead code, stale scripts, leftover temp, debug, backup
  and `.orig`/`copy` files, empty folders, and old generated output.
- Prove it is unused before deleting: search the whole project (imports, config, scripts,
  docs, CI files, dynamic references) and, where available, run a tool such as `knip`,
  `depcheck`, `ts-prune`, `vulture`, or the linter's unused rules.
- **Ask before deleting files.** List each one with a one-line reason and wait for approval; then
  delete only files that are tracked and recoverable from git. Dead code inside files you are
  already changing needs no question.
- If you are not sure (could be loaded dynamically, used by an external system, or
  looks important), **say so in the list** instead of calling it unused.
- Never delete: source of truth data, user uploads, migrations, secrets or env files,
  lockfiles, license, CI config, or anything the user asked to keep.
- Run the tests and build after cleaning to confirm nothing broke.
- Do a cleanup pass when the user asks for one. A commit or push request is not a request to
  clean up; mention unused files you noticed in the report. Update the README structure section and
  `.gitignore` if the cleanup changes them.


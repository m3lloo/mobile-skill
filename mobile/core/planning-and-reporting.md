# Planning and reporting

> Part of the `mobile` skill (core engineering rules). Read this file before a non-trivial task
> and when you are unsure what the closing status note should contain.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. When to plan

- **Plan:** a new feature, a bug whose cause isn't obvious, a refactor, a migration or schema
  change, anything touching more than about two files, auth, payments, personal data, deploys,
  CI, deletions, or an ambiguous request.
- **Skip the plan** and say what you did: a typo, a one-line fix, a rename in one file.
- While planning, only read and search: no edits, installs, commits, or state-changing commands.
- If your tool has a plan mode, use it. Otherwise write the plan in your reply and stop.

## 2. What a plan contains (about 10 lines)

1. **Goal:** what will be true when done, in one sentence.
2. **Findings:** the files, patterns, and constraints that matter.
3. **Steps:** the ordered changes, naming the files.
4. **Mobile scope:** platforms and OS versions, screens and navigation, offline and permission
   behaviour, store-policy impact, and how it will be tested on devices.
5. **Also affected:** tests, docs, changelog, CI, migrations, legal pages, Sync registry rules.
6. **Risks and questions:** what could break, what is irreversible, and the batched questions.
7. **Out of scope:** what you will deliberately not touch.

Wait for approval ("go ahead", an edited plan) before changing files, unless the developer
already told you to proceed. If a surprise widens the work midway, stop, say so, and re-plan.

## 3. Doing the work

1. Implement in small steps, scoped to the task. Don't reformat files you aren't changing.
2. Debugging: reproduce first, form a hypothesis, change one thing at a time, and find the root
   cause. Afterwards explain the cause plainly and add a test that would have caught it.
3. Verify by running the tests, linter, type checker, or the app itself.
4. Report what changed, what you verified, what you didn't, and any risks.

## 4. Status note details

- First line: the project's version from its source of truth, plus `-> 0.2.0 on release` when a
  bump is pending. Skip it if the project has no version.
- Pick items from:
  - **Quality:** tests (with the count), lint, types, builds per platform, migrations, small and
    large screens, dark mode, offline, accessibility.
  - **Kept current:** README, CHANGELOG, `.gitignore`, CI, API docs, `.env.example`, legal pages,
    Sync registry.
  - **Safety:** no secrets or personal data added, dependencies added (with approval), new
    permissions, nothing committed or pushed unless asked.
- Leave out items that do not apply. Never invent a version or a count.

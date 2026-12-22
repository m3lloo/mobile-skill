# The project file: `.developer/project.md`

> Part of the `mobile` skill (core engineering rules). Read this file when the project file is
> missing, when the developer waives a rule, or when you learn something about the project.
> The `## Developer overrides` section described here wins over every rule in the skill.

The skill is general. What it learns about **this** project goes in `.developer/project.md` at the
project root, never in the skill folder, so updates cannot overwrite it. It is gitignored, so it
exists only on this machine: a fresh clone, a new worktree, or `git clean -x` will not have it.
Other skills of the same developer may share it; keep each heading once.

If it is missing, create it with these headings, make sure `.developer/` is in `.gitignore`, and
tell the developer: `Stack and tools`, `Shared UI components`, `Animation`, `Conventions and
differences from the skill`, `Developer overrides`, `Sync registry`.

Never put secrets, credentials, or personal data in it.

## 1. Adaptations

- One line each: the stack and UI library; paths of the shared skeleton, dialog, toast, and
  empty-state components; animation tools; naming and folder conventions; test, lint, and build
  commands; anything done differently from the skill, and why.
- Reuse what it names instead of building a second version. Update lines that go stale.
- An adaptation cannot waive a rule; only the developer can.

## 2. Developer overrides

- Waive exactly what the developer named, and keep following everything else.
- "From now on", "always", or "never" makes it permanent; "this time" makes it one task. Ask only
  if it is unclear.
- Record permanent waivers, one line each: `- Rule waived: <rule> (<date>, by the developer)`.
- A waiver that **permits** something ("you can add a co-author line") means do it by default. A
  waiver that **removes a question** ("don't ask branch or main") means use the safest default (a
  topic branch, not `main`, in a project that uses pull requests) and say which you chose.
- If the rule protects against real harm (secrets, destructive actions, security), state the risk
  in one sentence, then follow the developer's decision.

## 3. Sync registry

Some parts of a system must change whenever another part changes: a report that lists every field
of a model is outdated once the model gains a field. When you notice or cause such a link:

1. **Fix it now**, in the same change.
2. **Record it** if tests, types, or the compiler would not catch it, one line each:
   `- When <trigger> changes → also update <what>, in <where>.`

- Common places: reports, exports, search, forms and validation, API serializers, migrations and
  seeds, notifications, permissions, locales, privacy answers, docs, and tests. Each topic file
  ends with rules worth recording; add only those that are real in this project.
- Check for duplicates first, and edit or delete entries that become wrong.
- Before every push read the whole registry and confirm each matching rule was applied. Tell the
  developer which entries you added, changed, or removed.

## 4. Older installs

If the installed `SKILL.md` or the project's `AGENTS.md` still holds `## Developer overrides` or
`## Sync registry` entries, move them unchanged into `.developer/project.md` and say so.

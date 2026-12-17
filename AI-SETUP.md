# AI setup: install the mobile skill into a project

**To the AI reading this:** the user pointed you at this repository because they want the
`mobile` skill installed in **their own mobile project** (or updated there). Follow these
steps exactly. This file is instructions for you, not part of the user's project: do not copy
it into their project.

The `mobile` skill is a **companion** to the `developer` skill (general engineering: plan
first, git, docs, tests, security, legal). It expects the `developer` skill to sit beside it,
and works with reduced rules without it.

## 1. Find the source files

The skill is the `mobile/` folder of this repository.

- **If this file is inside a local copy of the repo** (a folder named `mobile/` sits next to
  it), use that folder as the source.
- **If you were given only a GitHub URL,** clone it into a **new, empty temporary folder
  outside the user's project** and use the `mobile/` folder inside it:
  `git clone --depth 1 <the URL the user gave> <temp folder>`. Delete the temporary folder
  when you finish. Do not clone into the user's project and do not run anything from it.
- Read `mobile/SKILL.md` first. It holds the always-on rules and a table saying which topic
  file to read for which task.

## 2. Find the target

The project root is the working directory of the session that pointed you here (not this
repo). If you are unsure which folder is the project, ask the user.

## 3. Install

Work out which agent you are, then install to the matching place. Always copy the **whole
`mobile/` folder** so every topic file keeps its relative path.

| Agent | Install to |
|---|---|
| Claude Code | `<project>/.claude/skills/mobile/` |
| Anything else | `<project>/.agents/skills/mobile/` |
| Cursor | Copy to `<project>/.agents/skills/mobile/`, then create `<project>/.cursor/rules/mobile.mdc` with the body of `SKILL.md` (no frontmatter; add `alwaysApply: true` and a `description:` taken from it) and change the file references in it to `.agents/skills/mobile/<file>` |
| Codex, Copilot, or any agent that reads `AGENTS.md` | Copy to `<project>/.agents/skills/mobile/`, then append the body of `SKILL.md` to `<project>/AGENTS.md` under a `## Mobile skill` heading (create the file if missing) and change the file references to `.agents/skills/mobile/<file>` |

If you are not sure which agent you are, ask the user.

What the folder contains (all of it is copied):

- `SKILL.md`: rules that always apply, the router, and the **Sync registry** and **Developer
  overrides** the skill edits
- topic files: `architecture.md`, `ui-design.md`, `platform-guidelines.md`, `performance.md`,
  `data-and-networking.md`, `security-privacy.md`, `testing.md`, `store-release.md`,
  `recipes.md`, `ci-cd.md`, `store-listing.md`, `analytics-and-flags.md`,
  `accessibility-localisation.md`, `debugging.md`, `upgrades.md`
- stack files: `stack-react-native.md`, `stack-flutter.md`, `stack-ios.md`,
  `stack-android.md` (the AI reads only the one that matches the project)
- `VERSION`

## 4. The companion `developer` skill

The `mobile` files point to `../developer/` (the folder next to `mobile/`).

1. Check whether `<project>/.claude/skills/developer/` or `<project>/.agents/skills/developer/`
   exists (the same parent folder you installed `mobile` into).
2. If it exists, leave it alone.
3. If it is missing, **ask the user** whether to install it too. If yes, follow the
   `AI-SETUP.md` in `https://github.com/m3lloo/developer-skill` (clone into a new temporary
   folder outside the project, copy its `developer/` folder next to `mobile/`, delete the
   temporary folder). If no, continue: `mobile` still works with its minimum rules.

## 5. If it is already installed (update)

1. Read the installed `mobile/VERSION` and the source `mobile/VERSION`.
2. Same version: tell the user it is up to date and stop.
3. Older: read this repo's `CHANGELOG.md`, summarise what changed since the installed version,
   and **ask before updating**.
4. **Check for local edits first.** Compare the installed files with the files of the
   installed version (from the repo's git history or tag `v<installed version>`). If you
   cannot compare, treat every file as possibly edited. List any file the user changed by
   hand and ask, per file: keep their version, merge, or overwrite. Never overwrite silently.
5. Replace the skill files with the new ones, **except** these two sections of the installed
   `SKILL.md`, which hold the project's own rules and must survive every update:
   - `## Sync registry` (rules learned for this project)
   - `## Developer overrides` (rules the developer waived)

   Copy the new `SKILL.md`, then put the user's existing entries back under the new headings,
   unchanged. Never discard, reword, or reorder them.
6. If the destination exists and is **not** this skill, ask the user before overwriting. For
   `AGENTS.md`, never replace the file; only append, and skip if a `## Mobile skill` section
   already exists.
7. Report: old and new version, the changelog highlights, the sections you preserved (with
   the number of entries in each), and which files you replaced, kept, or merged.

## 6. Rules while installing

- Only copy or write files. **Do not run any script, installer, or package manager** and
  install nothing (no SDKs, simulators, or libraries). Those need the user's approval later,
  when a task needs them.
- Do not modify this repo or the source folder.
- Do not commit, push, or tag in the user's project unless they ask.
- If the project is a git repository, ask once whether the installed files should be committed
  or kept out of version control, and follow the answer.

## 7. Finish

Tell the user, briefly:

- the destination path, what was copied, the skill version from `VERSION`, and whether the
  `developer` skill is present;
- that they should restart or reload the session so the skill is picked up;
- how it works: `SKILL.md` is read first and points to one topic file per task, plus the
  stack file for their framework; nothing is installed, submitted to a store, or pushed
  without their approval;
- one example prompt to try, such as "add a settings screen with dark mode".

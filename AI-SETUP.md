# AI setup: install the mobile skill into a project

**To the AI reading this:** the user pointed you at this repository because they want the
`mobile` skill installed in **their own mobile project** (or updated there). Follow these
steps exactly. This file is instructions for you, not part of the user's project: do not copy
it into their project.

The `mobile` skill is **self-contained**: it includes the general engineering rules (git,
docs, tests, security, legal) in `SKILL.md` and `core/`, so nothing else needs to be installed.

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

- `SKILL.md`: rules that always apply and the router
- topic files: `architecture.md`, `ui-design.md`, `platform-guidelines.md`, `performance.md`,
  `data-and-networking.md`, `security-privacy.md`, `testing.md`, `store-release.md`,
  `recipes.md`, `ci-cd.md`, `store-listing.md`, `analytics-and-flags.md`,
  `accessibility-localisation.md`, `debugging.md`, `upgrades.md`
- general engineering files in `core/`: `core/git-and-releases.md`, `core/docs.md`,
  `core/testing.md`, `core/code-quality.md`, `core/legal.md`, `core/backend.md`,
  `core/database.md`, `core/deploy.md`, `core/observability.md`
- stack files: `stack-react-native.md`, `stack-flutter.md`, `stack-ios.md`,
  `stack-android.md` (the AI reads only the one that matches the project)
- `VERSION`

### Create the project adaptations file

The skill records what it adapts to this project in `<project>/.developer/project.md`, outside
the skill folder, so updates never overwrite it. **If the file does not exist, create it**
with this content (never overwrite an existing one):

```markdown
# Project adaptations

Written and kept up to date by the AI. The mobile skill reads this before every task.
It is gitignored and never replaced by a skill update.

## Stack and tools
- (stack, UI library, test, lint, and build commands)

## Shared UI components
- (paths of the skeleton, success dialog, toast, empty-state, confirm-dialog components)

## Animation
- (animation tools in use: Reanimated, Lottie, Compose, SwiftUI, Flutter; shared helpers)

## Conventions and differences from the skill
- (folder and naming conventions; anything done differently from the skill, and why)

## Developer overrides
- (none)

## Sync registry
- (none yet)
```

`## Developer overrides` (rules the developer waived) and `## Sync registry` (rules learned
for this project) live here, not in `SKILL.md`, so no update can lose them. If the developer
skill is also installed, both skills share this one file: keep each heading once.

## 4. If it is already installed (update)

1. Read the installed `mobile/VERSION` and the source `mobile/VERSION`.
2. Same version: tell the user it is up to date and stop.
3. Older: read this repo's `CHANGELOG.md`, summarise what changed since the installed version,
   and **ask before updating**.
4. **Check for local edits first.** Compare the installed files with the files of the
   installed version (from the repo's git history or tag `v<installed version>`). If you
   cannot compare, treat every file as possibly edited. List any file the user changed by
   hand and ask, per file: keep their version, merge, or overwrite. Never overwrite silently.
5. Replace the skill files with the new ones. The project's own rules live outside the skill,
   in `<project>/.developer/project.md` (`## Sync registry`, `## Developer overrides`, and
   the adaptations), so **never touch that file**. If it is missing, create it (see above).
   **One-time migration:** if the installed `SKILL.md` still has `## Sync registry` or
   `## Developer overrides` entries (older installs, including the `## Mobile skill`
   section of `AGENTS.md`), copy those entries unchanged into the matching headings of
   `.developer/project.md` *before* replacing `SKILL.md`. Never discard, reword, or reorder
   them, and never leave two copies.
6. If the destination exists and is **not** this skill, ask the user before overwriting. For
   `AGENTS.md`, never replace the file: append the `## Mobile skill` section if it is
   missing; if it exists, replace only that section's body with the new `SKILL.md` body (file
   references adjusted as in the table) and leave the rest of the file alone. For Cursor,
   regenerate `.cursor/rules/mobile.mdc` the same way.
7. Report: old and new version, the changelog highlights, the entries you migrated or kept
   (with the number in each section), and which files you replaced, kept, or merged.

## 5. Rules while installing

- Only copy or write files. **Do not run any script, installer, or package manager** and
  install nothing (no SDKs, simulators, or libraries). Those need the user's approval later,
  when a task needs them.
- Do not modify this repo or the source folder.
- Do not commit, push, or tag in the user's project unless they ask.
- **Keep the skill out of the project's git history.** Add the installed paths to the
  project's `.gitignore` (create the file if missing; skip any line already there):
  `.claude/skills/mobile/` or `.agents/skills/mobile/` (whichever you installed), plus
  `.cursor/rules/mobile.mdc` if you created it, and `.developer/` (the project adaptations
  file). Do not run `git rm` or touch history: if
  those files are already tracked, tell the user instead. The skill's own `AGENTS.md`
  section is the one exception; it lives in the user's file, so leave it and mention it.
  If the user says they want the skill committed, follow that and skip this step.

## 6. Finish

Tell the user, briefly:

- the destination path, what was copied, and the skill version from `VERSION`;
- that the skill folder was added to `.gitignore` (so it is not committed), and that the
  rules it learns for the project stay on this machine unless they say otherwise;
- that they should restart or reload the session so the skill is picked up;
- how it works: `SKILL.md` is read first and points to one topic file per task, plus the
  stack file for their framework; nothing is installed, submitted to a store, or pushed
  without their approval;
- one example prompt to try, such as "add a settings screen with dark mode".

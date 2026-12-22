# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.4.0] - 2026-12-22

### Added

- Setup adds a short, marked project block to `CLAUDE.md`, `AGENTS.md`, or the Cursor rule, so the
  git, approval, and override rules apply even when a request does not trigger the skill.
- `core/planning-and-reporting.md` and `core/project-file.md`, holding detail moved out of `SKILL.md`.
- `evals/`: test prompts with pass criteria for checking the skill's behaviour.
- The validator checks quoted section references, the README version badge, and the size of
  `SKILL.md`.

### Changed

- `SKILL.md` is about a third of its former size: repeated rules are merged, and the router lists
  fewer files per task.
- Codex, Copilot, and Cursor installs get the project block instead of the whole body of `SKILL.md`.
- Versions are bumped and tagged when work lands on `main`, not on every topic-branch push. Signed
  release builds are started deliberately instead of by every `v*` tag.
- Success dialogs are for major or final actions; routine ones update the screen or show a toast.
- Unused files are deleted only after the developer approves the list, no longer as part of a
  commit or push.
- The Docker guide is cut to the essentials.

### Fixed

- References to web pages, Playwright examples, and container advice that no longer exist.
- The example CI workflow installs Node dependencies and builds inside `android/`.
- Outdated advice on `EncryptedSharedPreferences`, FlashList size estimates, Isar, and EAS secrets.

## [0.3.0] - 2026-12-19

### Added

- UI rules in `ui-design.md`: skeletons replace spinners and "Loading…" text, an animated
  success dialog (shown only after the action truly completed, using each stack's own
  animation tools), and a checklist of additional UI patterns.
- `.developer/project.md`: a gitignored file, outside the skill folder, where the AI records
  what it adapts to the project. Setup creates it and updates never touch it.

### Changed

- The Sync registry and Developer overrides moved out of `SKILL.md` into
  `.developer/project.md`, so updates can no longer lose them. Updates migrate existing
  entries once, unchanged.
- Updating an `AGENTS.md` or Cursor install now refreshes the skill section instead of skipping it.
- The closing status note is now a checklist with one item per line instead of one line.

## [0.2.1] - 2026-12-17

### Changed

- `AI-SETUP.md` now adds the installed skill folder to the project's `.gitignore` by default
  instead of asking whether to commit it. It never rewrites git history, and it skips this
  if the user wants the skill committed.

## [0.2.0] - 2026-12-17

### Changed

- The skill is now **self-contained**: the general engineering rules (plan first, git and
  releases, docs, tests, legal, backend, database, deploy, observability, closing status note,
  mandatory-rules clause) are built into `SKILL.md` and `mobile/core/`. The separate `developer`
  skill is no longer needed.
- Web-only advice (Playwright screenshots and tests) replaced with simulator and device guidance.

## [0.1.0] - 2026-12-17

### Added

- The `mobile` skill, a companion to the `developer` skill: core rules and router
  (`SKILL.md`) with topic files for architecture, UI and design, platform guidelines,
  performance, data and networking, security and privacy, testing, and store release.
- Feature recipes, CI/CD pipelines, a store listing kit, analytics and feature flags,
  accessibility and localisation checklists, debugging and crash triage, and an upgrade guide.
- Stack files for React Native and Expo, Flutter, native iOS (Swift), and native Android
  (Kotlin).
- `AI-SETUP.md`: instructions an AI follows to install or update the skill, and to install
  the `developer` skill beside it.
- `scripts/validate-skill.mjs`, CI and release workflows, and repository files (licence,
  security policy, contributing guide, code of conduct, issue and pull request templates).

# mobile-skill

[![CI](https://github.com/m3lloo/mobile-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/m3lloo/mobile-skill/actions/workflows/ci.yml)
![Version](https://img.shields.io/badge/version-0.4.0-blue)
![Licence](https://img.shields.io/badge/licence-MIT-green)

A skill that makes an AI coding agent work like a senior mobile engineer: sound architecture,
native-feeling UI, offline-first data, platform and store rules, performance, security, tests,
and release. It covers React Native (Expo), Flutter, native iOS (Swift), and native Android
(Kotlin). It is plain Markdown, so it works with Claude Code, Cursor, Codex, Copilot, and any
agent that reads project instruction files.

It is **self-contained**: the general engineering rules (plan first, git and releases, docs,
tests, security, legal, the closing status note) are built in, so there is nothing else to install.

## Quick start

Point your AI at this repository from inside **your own mobile project**:

> Read https://github.com/m3lloo/mobile-skill/blob/main/AI-SETUP.md and install the mobile
> skill into this project.

Or, with a local clone:

> Read `/path/to/mobile-skill/AI-SETUP.md` and install the mobile skill into this project.

The AI copies the `mobile/` folder into your project (for Claude Code, to
`.claude/skills/mobile/`), adds a short block to your `CLAUDE.md` or `AGENTS.md` so the core rules
always apply, adds the skill folder to your `.gitignore`, and tells you what it did. It runs no
scripts and installs no packages.

## What you get

The AI always follows a short set of rules and reads only the few files a task needs.

| Area | File | Covers |
|---|---|---|
| Core | `SKILL.md` | Mindset, always-on rules, and the router |
| Architecture | `architecture.md` | Layers, state, navigation, dependency injection, environments |
| UI | `ui-design.md` | Native feel, layouts, accessibility, dark mode, gestures, states, localisation |
| Platforms | `platform-guidelines.md` | iOS and Android rules, permissions, background work, notifications, deep links |
| Performance | `performance.md` | Startup, lists, rendering, memory, battery, app size, profiling |
| Data | `data-and-networking.md` | Offline-first, local storage, sync, networking, caching, push |
| Security | `security-privacy.md` | Secure storage, auth, biometrics, hardening, privacy labels, data deletion |
| Testing | `testing.md` | Unit, component, end-to-end, device matrix, mobile CI |
| Release | `store-release.md` | Signing, TestFlight and Play tracks, listings, review, rollout, crash reporting |
| Recipes | `recipes.md` | Camera, push, sign-in, purchases, location, background transfers, deep links |
| CI/CD | `ci-cd.md` | Pipelines, signing from secrets, store upload, quality gates |
| Listing | `store-listing.md` | Listing copy, screenshots, privacy worksheet, review notes, checklist |
| Analytics | `analytics-and-flags.md` | Event design, consent, feature flags, remote config, A/B tests |
| Accessibility | `accessibility-localisation.md` | Accessibility and localisation checklists and test plans |
| Debugging | `debugging.md` | Crash triage, logs and tools per platform, leaks, device-only bugs |
| Upgrades | `upgrades.md` | Framework, SDK, and toolchain upgrades with a safe process |
| Engineering | `core/planning-and-reporting.md` | When to plan, what a plan contains, the closing status note |
| Engineering | `core/project-file.md` | Waivers, project adaptations, the Sync registry |
| Engineering | `core/git-and-releases.md` | Branches, Conventional Commits, no co-author lines, versioning, releases |
| Engineering | `core/docs.md` | README, changelog, `.gitignore`, simulator screenshots |
| Engineering | `core/testing.md` | What to test, regression tests, keeping CI green |
| Engineering | `core/code-quality.md` | Structure, naming, safe cleanup of unused files |
| Engineering | `core/legal.md` | Which laws apply, privacy policy, terms, project essentials |
| Engineering | `core/backend.md` | APIs, auth, jobs, webhooks the app talks to |
| Engineering | `core/database.md` | Schemas, migrations, backups, personal data |
| Engineering | `core/deploy.md` | Environments, secrets, rollouts, rollbacks |
| Engineering | `core/observability.md` | Logs, errors, metrics, alerts, incidents |
| React Native | `stack-react-native.md` | Expo and React Native specifics |
| Flutter | `stack-flutter.md` | Flutter and Dart specifics |
| iOS | `stack-ios.md` | Swift and SwiftUI specifics |
| Android | `stack-android.md` | Kotlin and Jetpack Compose specifics |

## How it behaves

- **It follows the rules every time.** Every rule is mandatory unless you explicitly waive
  that rule; permanent waivers are recorded in the **Developer overrides** section of
  `.developer/project.md`.
- **It plans before non-trivial work** and asks before installing anything, submitting to a
  store, committing, or pushing.
- **It checks facts that change.** OS versions, store policies, and package names go stale,
  so the skill tells the AI to verify them against the official documentation.
- **It keeps the project in sync.** When a change makes something else outdated (a permission
  missing from the privacy answers, a string missing from a locale), it fixes it and records a
  one-line rule in the **Sync registry** of `.developer/project.md`.
- **It adapts to your project in a separate file.** What it learns about your stack and shared
  components goes in `.developer/project.md` (gitignored), so skill updates never overwrite it.
  The skill is built for one developer on one machine, not for sharing rules across a team.
- **UI is finished, not half-built.** Skeletons instead of spinners, feedback in proportion to the
  action (a success dialog only for major ones), plus empty, error, and confirm states.

## Requirements

None to install the skill. Your project needs its own toolchain (Node and Expo, Flutter,
Xcode, or Android Studio); the AI asks before installing any of it.

## Repository layout

```
mobile/                     The skill (this is what gets installed)
  SKILL.md                  Always-on rules and the router
  *.md                      Topic and stack files
  core/                     General engineering files (git, docs, tests, legal, backend)
  VERSION                   Skill version
AI-SETUP.md                 Instructions the AI follows to install the skill
AGENTS.md, CLAUDE.md        Instructions for agents working on this repository
scripts/validate-skill.mjs  Checks that the skill files are consistent
evals/                      Test prompts for checking the skill's behaviour
.github/                    CI, release workflow, and templates
```

## Updating

Updates are not automatic. Watch the repository's releases on GitHub, then ask your AI inside
your project:

> Read https://github.com/m3lloo/mobile-skill/blob/main/AI-SETUP.md and update the mobile
> skill in this project.

It compares versions, shows the changelog, warns you about files you edited by hand, and asks
before changing anything. Your **Sync registry**, **Developer overrides**, and adaptations live in
`.developer/project.md`, which an update never touches.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/validate-skill.mjs` before you open a
pull request.

## Security

See [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE).

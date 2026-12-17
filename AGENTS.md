# Instructions for AI agents in this repository

This repository contains the `mobile` skill, a companion to the `developer` skill. Decide
which of two jobs the user wants.

## A. The user wants the skill installed in their own project

Read [AI-SETUP.md](AI-SETUP.md) and follow it. Install into the user's project, not into
this repository, and install nothing else.

## B. The user is working on this repository (a contributor or the maintainer)

- Follow [mobile/SKILL.md](mobile/SKILL.md) and the topic file it points to for the task. If
  the `developer` skill is installed, follow it too; its rules (plan first, git, docs, tests,
  closing note) apply to this repository.
- Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing anything.
- Run `node scripts/validate-skill.mjs` before finishing; it must pass.
- Every push needs a version bump in `mobile/VERSION` and a `CHANGELOG.md` entry.
- Do not add a co-author or AI attribution line to commits or pull requests.
- Never commit, push, or tag unless the user asks.

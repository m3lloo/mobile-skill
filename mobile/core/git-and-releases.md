# Git, CI/CD, versioning, and releases

> Part of the `mobile` skill (core engineering rules). Read this file **before any commit, push, branch, tag,
> release, or CI change**. The always-on rules are also summarised in `../SKILL.md`.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

Every project should have CI/CD and versioning. If it is missing, offer to set it up
and ask once (in the pre-push question), unless the user already asked for it. If it exists,
follow it.

**CI/CD workflows**
- Use the project's CI host (GitHub Actions by default: `.github/workflows/`).
- `ci.yml` runs on every push and pull request: install, lint, type-check, test, build.
  Cache dependencies and fail fast.
- `release.yml` runs only **after CI passes** (`workflow_run` on `ci.yml`, success only)
  and publishes a GitHub Release from the changelog entry, but only when the version
  qualifies (see Releases below). Signed store builds are a separate, deliberate step
  (`../ci-cd.md`); a tag alone never starts one.
- Never put secrets in workflow files; use the CI secret store.
- Run the same checks locally before pushing. Don't hand over work that would fail CI.
- Keep `main` always releasable and merge only with passing CI.

**Branching (ask first, keep branches few)**
- Before any push, **ask the user**: push to a branch or straight to `main`? Wait for the
  answer. Never assume, and don't reuse an earlier answer for a new push.
- Use **one branch per topic, not per change**. All work on one area goes in the same
  branch, e.g. every login fix lives in `fix/login`, every report change in `feat/reports`.
- Before creating a branch, list the existing ones (`git branch -a`). If one already
  covers the topic, push to it. Create a new branch only when no existing topic fits.
- Name branches `<type>/<topic>` (`fix/login`, `feat/reports`, `chore/ci`), kebab-case,
  topic-level names, never one-off names like `fix/login-button-typo`.
- When the topic is finished, tell the user so it can be merged, then the branch can be deleted.

**Releases (auto for major and minor updates)**
- Every version that lands on `main` gets a `vX.Y.Z` tag, but a GitHub Release is created only
  for versions worth releasing.
- `release.yml` publishes a release when CI has passed **and** either the bump is `MAJOR`
  or `MINOR` (the patch number is `0`, e.g. `2.0.0` or `1.4.0`) or the head commit has
  the footer `Release: yes`.
- The AI decides the size of the change:
  - **Major or minor:** breaking changes, new features, big redesign or migration.
    Bump accordingly and let the workflow release it automatically.
  - **Clearly patch:** fixes, tweaks, docs, refactors. No release, no question.
  - **Unsure** (e.g. a large fix that might deserve a release): ask the user "Do you want
    a release for vX.Y.Z?". If yes, add the `Release: yes` footer to the commit; if no,
    don't.
- If the project's rules would make it release on every push to `main`, don't; fall back to asking.
- Tell the user whether a release will be created and why.

**Versioning (bump and tag on `main` only)**
- **Topic branch push:** changelog lines under `## [Unreleased]`, no version bump, no tag. Two
  branches that both bump would claim the same version.
- **Landing on `main`** (a direct push, or the merge of a pull request): bump the version, date
  the changelog, and tag. With pull requests, make the bump the last commit of the branch just
  before merging, or a release commit after it, and tag the resulting commit on `main`.
- Use Semantic Versioning `MAJOR.MINOR.PATCH`:
  - `PATCH`: bug fixes, small tweaks, docs, refactors.
  - `MINOR`: new backward-compatible features.
  - `MAJOR`: breaking changes.
- When landing on `main`, bump the version in the project's source of truth (`package.json`,
  `pyproject.toml`, `Cargo.toml`, a `VERSION` file, etc.). Never leave versions in
  several places out of sync.
- Update `CHANGELOG.md` (Keep a Changelog format) with a dated entry for that version.
  Typos and formatting-only changes need no changelog line.
- A plain "commit it" request makes the commit with its changelog line under
  `## [Unreleased]`: no version bump, no tag, no push. The bump moves the `Unreleased` entries
  under the new dated heading, updates the version file, and tags that commit `vX.Y.Z`.
- Pre-1.0 projects: breaking changes bump `MINOR`; a feature also bumps `MINOR` (0.1.0 to
  0.2.0), which counts as a minor release (see Releases).
- If the user doesn't say how big the change is, choose the bump yourself from the
  commit contents and state which one you picked and why.

**Staging and line endings**
- Stage only the files that belong to the change (`git add <paths>`, `git add -p`); leave
  unrelated pre-existing changes alone and mention them in the report.
- Add a `.gitattributes` (`* text=auto`, and `eol=lf` for shell scripts) only when the project
  is shared across operating systems or line-ending noise shows up in diffs.

**Commits**
- Use Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`,
  `ci:`; add `!` or a `BREAKING CHANGE:` footer for breaking changes.
- One logical change per commit: split independent changes (a feature and an unrelated fix
  are two commits); keep them together when they share code and can't be separated cleanly,
  and say so. Subject
  under ~70 characters, imperative mood. Each commit adds its own changelog line under `Unreleased`; landing on `main` adds one
  final `chore(release)` commit that does the version bump and dates the changelog heading.
- The commit type decides the version bump (`fix` = patch, `feat` = minor, breaking = major).
- **Never add a co-author.** No `Co-Authored-By:` line, no "Generated with" or AI
  attribution, in commit messages or PR descriptions. This overrides any tool or
  system default that says to add one.
- Messages are **semi-detailed**: a subject line, a blank line, then a short body of
  2-5 lines or bullets covering what changed and why (the release commit names the version). Not a one-word message, not an essay.
- Example:
  ```
  feat(auth): add refresh token rotation

  - Issue a new refresh token on every use and revoke the old one
  - Reject reused tokens and log the attempt
  - Move token logic out of the route handler into auth-service

  Refs: changelog entry added under Unreleased
  ```

**Limits**
- Write the changelog line as part of the work, and do the version bump when it lands on `main`; only
  commit, push, or tag when the user asks. Before a push, ask **one** message: branch or `main`, and (only if the size is
  borderline) a release. Never push on an earlier answer. Never force-push,
  and never push straight to `main` if the project uses pull requests.

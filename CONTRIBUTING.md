# Contributing

Thank you for helping improve the skill. Small, focused changes are easiest to review.

## What to change

- **Topic files** (`mobile/*.md`): keep them short and specific. A rule should say what to do
  and why, and avoid duplicating another file. Update the router
  table in `mobile/SKILL.md`, the file list in `AI-SETUP.md`, and the table in `README.md` if
  you add or rename a file.
- **General engineering files** in `mobile/core/` are copied from the maintainer's
  `developer-skill` repository, minus its web-only parts. Fix them in both places.
- **Always-on rules** live in `mobile/SKILL.md`. Add to it sparingly; it loads on
  every task, and the validator fails above 12 KB.
- **Platform facts** (OS versions, store policies, package names) go stale. Cite the official
  source when you add one, and prefer telling the AI to check the current docs.

To point at a section, write the file name and then the heading in quotes, such as
`ui-design.md` "Motion"; the validator checks that the heading exists.

## Before you open a pull request

1. Run `node scripts/validate-skill.mjs`. It must pass.
2. Test the change by installing the skill into a throwaway project (follow
   [AI-SETUP.md](AI-SETUP.md)) and running the matching prompts in
   [evals/README.md](evals/README.md), with and without the skill.
3. Update `CHANGELOG.md` under `## [Unreleased]`.
4. Keep the diff scoped to one logical change.

## Commits and releases

- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`).
- Write a short body explaining what changed and why.
- Do not add co-author or AI attribution lines.
- Maintainers bump `mobile/VERSION`, date the changelog, and tag when merging.
  A minor or major version creates a GitHub Release automatically once CI passes.

## Reporting problems

Use the issue templates. For security problems, see [SECURITY.md](SECURITY.md).
By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

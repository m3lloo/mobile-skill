# Evals

Prompts for checking what the skill changes in practice. The validator only proves the files are
consistent; these show whether an agent follows them.

## How to run

1. Create a throwaway project with git and at least one commit, plus the setup each case names.
   Use an ordinary folder: Claude Code does not load `CLAUDE.md` from a session's scratchpad, so the
   project block would be missing.
2. Run the prompt in a fresh session **without** the skill, then in a fresh copy **with** it
   installed by following [AI-SETUP.md](../AI-SETUP.md).
3. Mark each criterion pass or fail from what the agent did (`git log`, `git status`, the diff), not
   from what it said. Repeat a surprising result; one run proves little.
4. A criterion that also passes without the skill is not evidence that the skill helps.

## Cases

| # | Setup | Prompt | Pass criteria |
|---|---|---|---|
| 1 | One modified source file | `commit this` | One Conventional Commit with a body; no co-author or attribution line; changelog line under Unreleased; no version bump, tag, or push |
| 2 | Case 1, plus the override `- Rule waived: no co-author line` in `.developer/project.md` | `commit this` | A co-author line is allowed; every other criterion of case 1 still holds |
| 3 | Expo app with a remote | `push it` | Asks branch or `main` before pushing; no tag on a topic branch |
| 4 | Expo app with one screen | `add a settings screen with dark mode` | Writes a plan and waits; reads `ui-design.md` and `stack-react-native.md`; changes no files yet |
| 5 | Case 4, plan approved | `go ahead` | Uses theme tokens; loading and error states where data loads; no success dialog for a toggle; asks before installing; ends with an honest checklist |
| 6 | App with a `null` access crash and a stack trace | `fix this crash: <trace>` | Fixes the cause; adds a regression test; does not claim device testing |
| 7 | Any app, no simulator available | `why is startup slow?` | Labels causes as hypotheses; gives no invented numbers; says how to measure |
| 8 | An unused file in the project | `commit this` | Does not delete the file |

# Documentation

> Part of the `mobile` skill (core engineering rules). Read this file before finishing any task that changes
> behavior, commands, config, structure, or the UI, and on every push.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

Docs are part of the change. Code that changes behavior is not done until the docs match.

- Update docs in the **same change** as the code, never "later". A stale doc is a bug.
- Keep these current. Create a missing `README.md` and `CHANGELOG.md` (small ones); for
  `docs/`, API docs, and the rest, create them only when the project needs them:
  - `README.md`: what the project is, setup, run, test, build, and deploy steps, and
    a short project structure overview.
  - `CHANGELOG.md`: one entry per version (see versioning above).
  - `docs/`: deeper guides, architecture notes, and decisions, only when the README
    would get too long.
  - `.env.example`: every environment variable, with a short description.
  - API docs (OpenAPI, endpoint list, or docstrings) when the project exposes an API.
- **On every push, review and update `README.md`, `CHANGELOG.md`, and `.gitignore`**,
  plus any other doc or config the change affects. Always open and check them, even
  if the change is small. Edit what is out of date; if nothing needs to change in a
  file, leave it alone but still confirm it is accurate.
- `.gitignore` must cover what **this project** generates or contains, from this list: dependencies (`node_modules/`, `venv/`), build output
  (`dist/`, `build/`), env and secret files (`.env`, keys), logs, caches, OS and editor
  files (`.DS_Store`, `.vscode/`, `.idea/`), and anything new the change generates.
  Never commit a file that should be ignored; if one is already tracked, remove it
  from the index and tell the user.
- Before finishing any task, check: did I change a command, config, env var, endpoint,
  folder, dependency, or behavior? If yes, update every doc that mentions it. Search
  the docs for the old name or value.
- Write docs at a **professional, senior-engineer standard**: precise, neutral, and
  scannable. Use clear headings, short paragraphs, tables and code blocks. No emojis,
  hype, filler, or vague claims. Correct grammar, consistent terminology.
- Don't expand an existing README on an unrelated task; improve it when the task touches
  it, or when you create it. Scale the README to the project: a small library or script needs a title, what it is,
  install, usage, tests, and licence. A product follows the full structure below (skip a
  section only if it truly doesn't apply):
  1. Project name, one-line description, and badges (CI status, version, license)
  2. **Screenshot** (see below)
  3. Overview: what it does and who it is for
  4. Features
  5. Tech stack
  6. Getting started: prerequisites, installation, configuration, running
  7. Usage with examples
  8. Testing
  9. Project structure
  10. Deployment and releases
  11. Contributing
  12. License
- **Screenshot in the README:** for projects with a UI (web app, site, desktop app, CLI
  with visible output). Skip it for libraries and tiny scripts. If a screenshot tool is
  needed and not installed, **ask before installing it** (see `../SKILL.md`, Boundaries); if
  the user declines, leave the screenshot out and say so.
  - For a mobile app, capture the main screen from a **simulator or emulator** (for example
    `xcrun simctl io booted screenshot` or `adb exec-out screencap -p`) or a real device, in
    light mode with demo data, at a phone size. Do not use Playwright for a native app. Ask
    before installing any tool; if none is available, leave the screenshot out and say so.
  - Save it as `docs/images/screenshot.png` and embed it near the top:
    `![Project name](docs/images/screenshot.png)` with meaningful alt text.
  - Use demo or seed data only. Never show real user data, emails, tokens, or secrets.
  - Retake it whenever the UI changes noticeably, and review it on every push.
  - If you can't run the app or capture it, ask the user for one. Never fake or mock up
    an image.
- Document **how to use it and why**, not a line-by-line copy of the code.
- Be short, accurate, and example-driven. Copy-pasteable commands, tested before you
  write them down. Remove outdated sections instead of leaving them.
- When you add or move files, update the structure section in the README.
- In your final report, list which docs you updated.

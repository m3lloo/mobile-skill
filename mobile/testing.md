# Mobile testing

> Part of the `mobile` skill. Read this file for unit, component, UI, and end-to-end tests,
> device coverage, and CI. Honour the `## Developer overrides` section of `SKILL.md`. General
> testing rules (what to test, keeping tests and CI current and green) are in
> `../developer/testing.md`; this file adds what is specific to apps.

The developer skill's web-oriented testing advice (Playwright, browser viewports) does not
apply to native apps; use the stack tools below. For a regression test you cannot run, say it was
not seen failing.

## 1. The shape of the suite

- **Many fast unit tests** for logic: state holders, use cases, repositories, mappers,
  reducers, validators, formatters. No device, no network.
- **Component/widget/UI-snapshot tests** for screens and components in isolation, with fake
  state, covering loading, empty, error, offline, and permission-denied states.
- **A few end-to-end tests** on real or emulated devices for the critical journeys only: first
  launch and onboarding, sign-in, the main purchase or core action, and deep-link entry.
- **Contract tests** against the API (or a mock server built from its schema) so a backend
  change fails a test instead of crashing the app.
- Test behaviour users see, not implementation details; keep tests independent and fast.

## 2. What to cover every time

- The new or changed logic, plus a regression test for every fixed bug.
- State transitions: loading to content, content to error and retry, offline to online.
- Permission outcomes (granted, denied, permanently denied) and lifecycle events (background,
  foreground, rotation, process death and state restore).
- Local database **migrations** from each released version; sync, outbox, and conflict logic.
- Accessibility basics: labels exist and large text and screen-reader order don't break the screen.
- Localisation: long strings, plurals, and right-to-left layouts for one smoke test.

## 3. Stack tools (use what the project has)

| Stack | Unit and component | UI / end-to-end |
|---|---|---|
| React Native / Expo | Jest + React Native Testing Library | Maestro or Detox |
| Flutter | `flutter_test` (unit and widget), golden tests | `integration_test`, Maestro |
| iOS | XCTest and Swift Testing | XCUITest, snapshot tests |
| Android | JUnit, Mockito/MockK, Robolectric, Compose tests | Espresso, Compose UI tests, Macrobenchmark |

Ask before adding a new test framework; reuse the one already in the project.

## 4. Device and OS coverage

- Define a **device matrix** in the README: the minimum and latest OS, a small phone, a large
  phone, a tablet if supported, and a low-end Android device. Test releases on real devices, not
  only simulators, because performance, push, camera, biometrics, and background behaviour differ.
- Use a device farm (Firebase Test Lab, AWS Device Farm, BrowserStack, or the platform's own)
  for broader coverage when the team has one; don't make the suite depend on a paid service
  without asking.
- Exercise bad conditions: airplane mode, slow and flaky networks, low storage, low battery,
  interruptions (calls, notifications), and time-zone and locale changes.

## 5. CI for mobile

- On every push: install dependencies with a lockfile, lint and format check, type check,
  unit and component tests, and a **debug build for each platform** so a broken build is caught.
- On main or release branches: release builds, UI tests on emulators or a device farm,
  size-regression check, and artefact upload (store builds can go through the pipeline in
  `store-release.md`).
- Cache dependencies and build caches; pin tool versions (Xcode, Gradle, JDK, Flutter/Node);
  run iOS jobs on macOS runners and Android on Linux where possible.
- Keep signing keys and store credentials in CI secrets, never in the repo. Update the CI
  workflow whenever the build, test, or toolchain changes, and keep it green (see
  `../developer/git-and-releases.md`).

## 6. Manual release testing

- Before each store submission, run a short checklist on a real device: fresh install, upgrade
  from the previous version (data migrates), sign-in and sign-out, the core flow, permissions,
  offline behaviour, push notification tap, deep link, dark mode, large text, and screen reader.
- State exactly what you ran and on which devices in the closing note; don't claim "works on
  iOS and Android" unless both were built and exercised.

## 7. Sync rules to record

- When a screen or state is added -> also add its component test (all states) and, if it is on a
  critical journey, an end-to-end test.
- When the toolchain, minimum OS, or device matrix changes -> also update CI, the README matrix,
  and the build scripts.
- When a bug is fixed -> also add the regression test and a CHANGELOG line.

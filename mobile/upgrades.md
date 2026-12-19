# Upgrades and migrations

> Part of the `mobile` skill. Read this file when upgrading the framework (Expo SDK, React
> Native, Flutter), the OS targets (targetSdk, minimum iOS), the build tools (Xcode, Gradle,
> AGP, Kotlin, Swift), or major libraries. Honour the `## Developer overrides` section of
> `.developer/project.md`. Never assume a version or a migration step from memory: read the official
> upgrade guide and release notes for the exact versions involved, and **ask before
> installing or changing dependencies**.

## 1. Why upgrades are not optional

- Store deadlines force them: new or updated apps must target a recent Android API level and be
  built with a recent Xcode and SDK. Missing a deadline blocks updates.
- Security fixes, OS compatibility, and library support arrive in newer versions; skipping many
  versions makes each later jump harder. Prefer **small, regular upgrades** over rare big ones.

## 2. Plan the upgrade (plan first)

1. State the from and to versions of everything involved and read the official guide, release
   notes, and breaking-change lists (and the upgrade helper tool the stack provides, if any).
2. Check that **every dependency** supports the target versions (native modules are the usual
   blockers); list the ones that don't, and the replacement or wait.
3. List the steps, the risk, the rollback (a branch and the previous lockfile), and what you will
   test. Do the upgrade on a dedicated branch, **one major step at a time**, not several at once.
4. Get approval to change dependencies and toolchains before starting.

## 3. Do it

- Start from a clean, green baseline: tests pass, working tree committed.
- Use the stack's official upgrade path (for Expo `npx expo install --fix` after the SDK bump
  and the SDK upgrade guide; for React Native the Upgrade Helper diff; for Flutter
  `flutter upgrade` plus `dart fix`; for Android the AGP/Gradle assistant and version catalog;
  for iOS the Xcode migrator and Swift migration notes).
- Update in a sensible order: toolchain and framework, then native modules and plugins, then
  other libraries, then app code. Commit each coherent step.
- Fix deprecations the build reports rather than silencing them; remove polyfills and
  workarounds the new version makes unnecessary.
- Regenerate or reconcile native projects and config (for managed Expo, prebuild; for bare
  projects, merge the template changes) and review the diff for permissions and capabilities.

## 4. Verify

- Clean install and clean build on both platforms; CI green (update the pinned toolchain).
- Run the full test suite and the manual release checklist on real devices, including an
  **upgrade from the previous app version** (data migrations still work).
- Re-measure startup, size, and key screens (`performance.md`); compare to the baseline.
- Check permissions, privacy manifests, and store answers did not change unexpectedly
  (`security-privacy.md`, `store-listing.md`).
- Ship through a staged rollout and watch crash-free rate (`store-release.md`).

## 5. Platform-specific watch points

- **Android:** a new targetSdk changes behaviour (permissions, background limits, intent and
  exported-component rules, edge-to-edge, notifications, foreground-service types). Read the
  behaviour-changes page for each API level and test them.
- **iOS:** a new SDK can change defaults and deprecate APIs (privacy manifest and required-reason
  API rules, permissions, UI appearance); build with the new Xcode and test the newest OS beta
  when practical.
- **React Native / Expo:** the New Architecture, Hermes, and Metro/Gradle changes affect native
  modules; check each native dependency's compatibility.
- **Flutter:** Dart language and null-safety changes, Impeller rendering, and plugin
  compatibility; run `flutter analyze` and fix the new lints.

## 6. Record it

CHANGELOG entry ("Changed: upgraded to X"), README requirements and device matrix, CI pins, and
store notes; add a Sync registry rule if you learned a link between versions.

## 7. Sync rules to record

- When the framework or toolchain version changes -> also update CI pins, README requirements,
  native config, and the dependency compatibility notes.
- When the target SDK or minimum OS changes -> also update availability checks, the device
  matrix, the store listing, and behaviour-change tests.
- When a dependency is replaced -> also update the wrapper, tests, privacy answers, and app-size
  baseline.

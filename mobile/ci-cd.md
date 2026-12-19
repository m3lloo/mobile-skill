# Mobile CI/CD

> Part of the `mobile` skill. Read this file when setting up or changing build, test, signing,
> and store-upload pipelines. Honour the `## Developer overrides` section of `.developer/project.md`. Git
> workflow, versioning, and GitHub Releases are in `core/git-and-releases.md`; store
> steps are in `store-release.md`; tests in `testing.md`. Action names, runner images, and tool
> versions change: pin versions and check the current docs. **Never upload to a store from CI
> unless the developer asked for that automation**, and never print or commit secrets.

## 1. Pipeline shape

| Stage | When | What |
|---|---|---|
| **Check** | every push and pull request | install with the lockfile, lint, format check, type check, unit and component tests |
| **Build** | every push and pull request | debug (or unsigned) build for each platform to catch a broken build |
| **UI tests** | main, nightly, or a label | emulator or device-farm end-to-end tests on critical journeys |
| **Release build** | a version tag | signed release build, size check, symbols and mapping files saved |
| **Distribute** | after the release build, manual approval | upload to TestFlight and the Play internal track; production only by a human |

Keep **Check** and **Build** fast (aim for under about 10-15 minutes) so developers keep them green.

## 2. Runners and caching

- iOS builds need a **macOS runner**; Android builds run on Linux. macOS minutes cost more:
  run iOS jobs only when iOS-relevant files change (path filters) or on main and tags.
- Pin the toolchain: Xcode version, JDK, Gradle wrapper, Node, Flutter (FVM) or the Expo SDK.
- Cache dependencies and build caches (npm/yarn/pnpm, Gradle, CocoaPods or SwiftPM, pub). Use
  lockfiles; `npm ci`, not `npm install`.

## 3. Signing and secrets

- Store certificates, provisioning profiles, the Android upload keystore, passwords, and store
  API keys as **CI secrets** (base64 for files). Never in the repo, logs, or artefacts.
- iOS: App Store Connect **API key** with fastlane (`match` for certificates) or Xcode cloud
  signing; Android: upload keystore with Play App Signing, and a Play service account for upload.
- Mask secrets, restrict who can run release jobs, use protected environments with required
  reviewers for **Distribute**, and use the least-privileged keys.
- Fork pull requests must not receive secrets: run signing and upload jobs only on the main
  repository's tags and branches.

## 4. Stack recipes (outline)

- **Expo / React Native:** `npm ci`, lint and typecheck, Jest; **EAS Build** for builds
  (`eas build --profile production`) and **EAS Submit** for upload, with `EXPO_TOKEN` as a secret;
  or build natively in CI. OTA updates with EAS Update follow store policy (`store-release.md`).
- **Flutter:** `flutter pub get`, `flutter analyze`, `flutter test`, then
  `flutter build appbundle` and `flutter build ipa` with `--obfuscate --split-debug-info`.
- **iOS:** `xcodebuild test` on a simulator, then `xcodebuild archive` and export, or fastlane
  `gym` and `pilot`.
- **Android:** `./gradlew lintDebug testDebugUnitTest assembleDebug`, then
  `bundleRelease` and fastlane `supply` or the Gradle Play Publisher plugin.

## 5. Example skeleton (adapt, do not paste blindly)

```yaml
name: Mobile CI
on:
  push: { branches: [main] }
  pull_request:
permissions: { contents: read }
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test
  android:
    needs: check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 17 }
      - run: ./gradlew assembleDebug
```

Add an `ios` job on `macos-latest` that runs the project's own build command. Release and
distribute jobs trigger on tags (`v*`) and use environment secrets with required reviewers.

## 6. Versioning and build numbers

- Derive the user-facing version from the tag or `mobile` project source of truth and the build
  number from a monotonic value (CI run number or a counter); the store rejects repeats.
- Tag, changelog entry, and GitHub Release follow `core/git-and-releases.md`; attach the signed
  artefact and the symbols to the release when allowed.

## 7. Quality gates

- Fail the build on lint, type, test, and build errors, and on a **size regression** beyond a
  set threshold. Run a dependency vulnerability audit and report, don't hide, findings.
- Upload symbols and mapping files (dSYMs, R8 mapping, source maps) on every release build so
  crashes stay readable (`store-release.md`).
- Keep the workflow current with the toolchain and keep it green (`core/testing.md`).

## 8. Sync rules to record

- When the toolchain or minimum OS changes -> also update the CI toolchain pins, runner images,
  README requirements, and build scripts.
- When a signing key, API key, or store account changes -> also update the CI secrets and the
  recovery documentation (never the secrets themselves).
- When a new build flavor or environment is added -> also add it to the CI matrix and release
  lanes.

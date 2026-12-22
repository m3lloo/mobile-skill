# Debugging and crash triage

> Part of the `mobile` skill. Read this file when an app crashes, hangs, leaks, drains battery,
> or misbehaves only on some devices. Honour the `## Developer overrides` section of
> `.developer/project.md`. The general debugging method (reproduce, isolate, fix the cause, add a regression
> test) is in `core/planning-and-reporting.md` "Doing the work"; this file adds what is specific to apps. Tool names and
> commands change: check the current docs.

## 1. Method

1. **Collect facts first:** app version and build, OS version, device model, locale, network
   state, steps, frequency, and whether it began after a release. Ask the user for what you
   cannot get.
2. **Reproduce** in the same conditions (device, OS, release build, low memory, offline). Many
   mobile bugs appear only in release builds or on real devices.
3. **Read the evidence** (crash report, logs, profiler) before changing code; state the
   hypothesis and how you will confirm it.
4. **Fix the cause**, add a regression test (`testing.md`), and verify on the failing condition.
5. If you cannot reproduce or run anything, say the cause is a hypothesis and how to confirm it.

## 2. Reading a crash

- Use the crash reporter (Crashlytics, Sentry, App Store Connect, Play Console) and make sure
  **symbols are uploaded** (dSYMs, R8/ProGuard mapping, Flutter symbols, source maps); an
  unsymbolicated trace is guesswork.
- Read the **exception type and message first**, then the top frames in your own code, then the
  breadcrumbs (what the user did), the device state, and the OS version.
- Common groups:
  - **Null or index errors** (force unwraps, missing keys, empty lists): validate at the data boundary.
  - **Main-thread violations** and **ANRs / hangs:** disk, network, or locks on the UI thread.
  - **Out of memory** and low-memory kills: large images, leaks, unbounded caches.
  - **Lifecycle and state:** use after the screen is gone, process death without restore,
    rotation mid-operation.
  - **Native/JS bridge or plugin errors** (React Native, Flutter): version mismatches after upgrades.
  - **Permission and capability errors:** a missing usage string or manifest entry crashes some APIs.
  - **Release-only crashes:** shrinking removed a class (add keep rules), obfuscation, missing
    environment values, or a debug-only assumption.
- Group by signature and affected versions; check crash-free rate before and after the release.

## 3. Logs and tools by platform

| Platform | Logs | Debugging and profiling |
|---|---|---|
| iOS | Console app, `xcrun simctl spawn booted log stream`, `os_log` | Xcode debugger and Instruments (Leaks, Allocations, Time Profiler), Memory Graph, MetricKit |
| Android | `adb logcat` (filter by tag or package), `adb shell dumpsys` | Android Studio debugger and Profiler, Perfetto, LeakCanary in debug, `StrictMode`, Play vitals |
| React Native / Expo | Metro and device logs, `npx react-native log-android`/`log-ios` | React Native DevTools, Hermes profiler, network inspector |
| Flutter | `flutter logs` | DevTools (inspector, performance, memory, network), `flutter run --profile` |

Keep logs free of personal data and secrets, and remove verbose logging from production builds
(`security-privacy.md`).

## 4. Specific problems

- **Memory leaks:** capture heap snapshots before and after repeating a flow; look for
  retained screens, listeners, timers, and bitmaps (`performance.md`).
- **Jank and slow start:** profile a release build on a low-end device; find main-thread work,
  heavy renders, and large images before optimising.
- **Network:** use a proxy (Charles, Proxyman, mitmproxy) on a debug build to inspect traffic;
  never disable certificate validation in a shipped build.
- **Battery:** look for wake locks, constant location, polling, and background work outside the
  platform schedulers (Xcode Energy gauge, Android Battery Historian).
- **"Works on my device":** compare OS version, screen size, language, time zone, permissions,
  storage, and installed-vs-fresh state; test the upgrade path from the previous version.
- **Push, deep link, and background bugs:** test on real devices, cold and warm, with Focus
  and battery-saver on; check tokens and association files.
- **Build and signing failures:** read the first error, not the last; check toolchain versions,
  caches, entitlements, and provisioning or keystore mismatches.

## 5. Writing the fix note

State the symptom, the root cause with evidence, the fix, how it was verified (and on what),
and what remains unverified. Add a CHANGELOG line and a regression test.

## 6. Sync rules to record

- When a crash is fixed -> also add the regression test, a CHANGELOG line, and watch the next
  release's crash-free rate.
- When shrinking or obfuscation settings change -> also update keep rules, symbol upload, and a
  release-build smoke test.
- When logging changes -> also confirm no personal data or secrets are logged.

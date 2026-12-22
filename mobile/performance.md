# Mobile performance

> Part of the `mobile` skill. Read this file for startup time, lists, memory, battery, app
> size, animations, and jank. Honour the `## Developer overrides` section of `.developer/project.md`.
> **Measure before optimising**, on a real low-end device in a release build, and report
> numbers, not guesses.

## 1. Targets

- **Cold start** to first usable screen: aim for under about 2 seconds on a mid-range device;
  show real content fast and defer the rest.
- **Frames:** keep the UI at 60 fps (16 ms per frame), or 120 fps on high-refresh screens.
  Dropped frames during scroll and animation are the main "slow app" complaint.
- **Interaction latency:** feedback within 100 ms of a tap.
- **Memory and battery:** no leaks, no growth during long sessions, no background drain.
- **Size:** keep the download small; every MB costs installs, especially on slow networks.

## 2. How to measure

- If you cannot profile (no device or tools), say the cause is a hypothesis, name the most likely
  one, and say how to confirm it; do not report numbers you did not measure.
- Always profile **release/profile builds on physical devices**, never debug builds or the
  simulator alone.
- Tools: Xcode Instruments (Time Profiler, Allocations, Energy, Hangs) and MetricKit; Android
  Studio Profiler, Perfetto, Macrobenchmark, and Android vitals; Flutter DevTools (performance and
  memory) in profile mode; React Native DevTools and the Hermes sampling profiler.
- Track in production: startup time, slow and frozen frames, ANRs and hangs, crash-free rate,
  and battery, via the crash and performance reporter (`store-release.md`).

## 3. Startup

- Do the minimum in `application` startup: no network calls, big reads, or heavy SDK init on
  the main thread. Initialise SDKs lazily or after first render.
- Keep the splash short; show the first screen from cached data, then refresh.
- Trim dependencies and static initialisers; defer feature modules; on Android use **Baseline
  Profiles**; on iOS avoid heavy work before the first frame and reduce dynamic libraries.
- React Native: use Hermes, inline requires, and lazy screens; Flutter: avoid heavy
  `main()` work and use deferred components only when justified.

## 4. Lists and scrolling

- Always use the **virtualised/recycling list** for long data (`LazyColumn`/`RecyclerView`,
  `List`/`LazyVStack` with stable ids, `FlatList`/`FlashList`, `ListView.builder`), never a plain
  scroll view with every item built.
- Give items **stable keys**, fixed or estimated sizes (only declare fixed item heights such as
  `getItemLayout` when rows really are fixed; for variable heights use FlashList, whose
  v2 needs no size estimates but requires the New Architecture, or the stack's measuring list), and cheap cells; avoid work in render
  or `build` (no parsing, sorting, or formatting per frame); memoise heavy items.
- Paginate and prefetch; load images at the displayed size, lazily, with a cache and placeholder.
- Avoid nested scrolling of the same axis, layout thrash, and over-deep view hierarchies.

## 5. Rendering and animation

- Animate **transform and opacity** on the GPU/compositor; avoid animating layout properties.
  Run animations off the main/JS thread (Reanimated worklets, native drivers, Compose
  `graphicsLayer`, Core Animation, Flutter's implicit animations).
- Avoid overdraw and unnecessary re-renders: split components, use selectors, `const`
  widgets, `remember`, and equatable state so only what changed rebuilds.
- Don't block the main thread: disk, network, JSON parsing, image decoding, and crypto go on
  background threads/isolates/coroutines.

## 6. Memory

- Release observers, listeners, timers, subscriptions, and view references when screens
  disappear; use weak references or lifecycle-aware components; watch for retain cycles
  (`[weak self]`) and leaked contexts/activities on Android.
- Cache with a size limit and eviction; downsample large images; don't hold large bitmaps
  or whole datasets in memory.
- Handle low-memory warnings and process death by freeing caches and restoring state.

## 7. Network and battery

- Batch and debounce requests, use HTTP caching and compression, cancel requests when screens
  leave, and avoid polling (use push or server events).
- Respect data-saver and low-power modes; defer large uploads to Wi-Fi/charging where it makes
  sense; avoid wake locks and constant GPS; use significant-change location where possible.
- Background work only through the platform schedulers (`platform-guidelines.md`).

## 8. App size

- Use the store's thinning: **App Bundles** (Android) and App Store app thinning (iOS);
  enable R8/shrinking and resource shrinking; strip unused code, fonts, languages, and
  architectures; compress images (WebP/AVIF/HEIC) and prefer vectors.
- Audit dependencies regularly; remove unused ones; prefer small, maintained libraries.
- Flutter: `--split-debug-info`, `--obfuscate`, tree-shake icons and fonts; React Native:
  Hermes bytecode, remove unused modules, and avoid large JS libraries.
- Track download and install size per release and fail CI on large regressions.

## 9. Performance checklist before release

- Release build profiled on a low-end device; no jank in main flows; startup within target.
- Lists virtualised with stable keys; images sized and cached; no main-thread I/O.
- No leaks over a 10-minute session; background work uses schedulers; app size recorded.

## 10. Sync rules to record

- When a new screen with a long list is added -> also confirm virtualisation, keys, paging, and
  an image strategy, and add it to the performance test.
- When a dependency or SDK is added -> also measure startup, size, and battery impact.
- When startup code changes -> also re-measure cold start on the reference device.

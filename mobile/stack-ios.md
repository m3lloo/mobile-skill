# Stack: native iOS (Swift)

> Part of the `mobile` skill. Read this file when the project is a native iOS app (also
> iPadOS). Honour the `## Developer overrides` section of `.developer/project.md`. Shared rules live in the
> other `mobile/` files; this file only adds what is specific to this stack. Check Apple's
> current documentation before relying on an API, version, or requirement.

## Detect and respect the setup

- Signs: `*.xcodeproj` or `*.xcworkspace`, `Package.swift`, Swift sources, `Info.plist`.
- Use **Swift** with strict concurrency as the project allows, **SwiftUI** for new screens
  (UIKit where the project already uses it or SwiftUI cannot do it), and Swift Package Manager
  for dependencies. Match the minimum iOS version already set; use `if #available` for newer APIs.
- Ask before adding any package or changing project settings, signing, or capabilities.
  Keep generated project-file edits minimal and reviewable.

## Structure

- Feature folders, with **MVVM** (or the project's pattern): a SwiftUI `View`, an
  `@Observable` view model (or `ObservableObject` on older targets), and repositories behind
  protocols. Keep views small; extract subviews.
- Navigation with `NavigationStack` and typed paths, sheets for modal tasks, and a single
  place for routes and deep links (`onOpenURL`, Universal Links).
- Split into Swift packages for core, networking, and design system when the app grows.

## State, concurrency, and data

- Use **async/await** and structured concurrency; mark UI-bound types `@MainActor`; avoid
  completion-handler pyramids and detached tasks without cancellation. Cancel tasks when views
  disappear (`.task` handles this).
- Networking with `URLSession` (a thin typed client, `Codable` models, one error type); background
  transfers via background `URLSessionConfiguration`.
- Persistence: **SwiftData** or Core Data (or GRDB) for structured data with migrations;
  `UserDefaults`/`@AppStorage` for small settings; **Keychain** for secrets (never
  UserDefaults).
- Handle app lifecycle with `scenePhase`; save state for restoration.

## UI

- Follow the **Human Interface Guidelines**: SF Symbols, system colours and materials,
  Dynamic Type, large titles, swipe-back, and native controls. Support dark mode, landscape on
  iPad, and multitasking if iPad is supported.
- Accessibility: `.accessibilityLabel`, `.accessibilityHint`, traits, grouped elements, and
  VoiceOver testing; respect Reduce Motion (`accessibilityReduceMotion`) and Increase Contrast.
- Use safe areas, `ScrollView` plus `LazyVStack`, `List` with stable ids, and `AsyncImage` or a
  cached image loader. Avoid heavy work in `body`.
- Haptics with `UIImpactFeedbackGenerator`/`sensoryFeedback`, sparingly.

## Capabilities and compliance

- Add a usage-description string for every permission; configure capabilities (push,
  associated domains, background modes, Sign in with Apple, In-App Purchase) only as needed.
- Include a **privacy manifest** (`PrivacyInfo.xcprivacy`), declare required-reason APIs, and
  keep App Privacy answers accurate (`security-privacy.md`).
- Provide account deletion, Sign in with Apple when other social logins exist, and Restore
  Purchases with StoreKit 2 (`platform-guidelines.md`).

## Build, test, release

- Schemes and configurations for Debug, Staging, and Release with separate bundle ids;
  `.xcconfig` files for per-environment settings (no secrets in them).
- Tests: XCTest/Swift Testing for logic, XCUITest and snapshot tests for UI (`testing.md`);
  build and test with `xcodebuild` in CI on macOS runners.
- Archive and upload with Xcode, `xcodebuild`, or fastlane; TestFlight first; keep dSYMs
  (`store-release.md`). Profile with Instruments.

## Common mistakes to avoid

- Fat view controllers or views with logic and networking; force unwraps; retain cycles in
  closures (missing `[weak self]`); blocking the main actor; tokens in UserDefaults; missing
  usage strings; ignoring Dynamic Type; ATS exceptions left on.

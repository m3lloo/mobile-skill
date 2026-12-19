# Platform guidelines: iOS and Android

> Part of the `mobile` skill. Read this file for platform conventions, permissions, background
> work, notifications, deep links, and capabilities. Honour the `## Developer overrides`
> section of `.developer/project.md`. **Platform rules change every year.** Check the current official
> documentation (Apple Developer, Android Developers) and store policies before relying on any
> version number or requirement here.

## 1. Know the targets

- Set a minimum OS version from real usage data and the stack's support window, and the
  target SDK to the current requirement (Google Play requires apps to target a recent Android
  API level; Apple requires a recent Xcode and SDK for submissions). State both choices in the README.
- Use availability checks (`#available`, `Build.VERSION.SDK_INT`) instead of assuming a
  newer API exists; degrade gracefully on older versions.
- Test on the oldest supported OS, the newest OS (including betas when practical), a small phone,
  a large phone, and a tablet if tablets are supported.

## 2. Permissions

- **Ask in context, at the moment of need, with a pre-prompt** that explains the benefit. Never
  on first launch, never in a batch.
- Request the **narrowest** permission and the least precise data that works (approximate
  location before precise, photo picker before full photo library, "while in use" before
  "always").
- Handle every outcome: granted, denied, denied permanently ("don't ask again"), limited, and
  revoked later in Settings. Offer a button that opens system settings and keep the feature
  usable without it where possible.
- iOS: add the usage description string for every permission (`NSCameraUsageDescription`, etc.);
  a missing or vague string is a rejection. Android: declare only needed permissions; runtime
  permissions are required for dangerous ones; notifications need `POST_NOTIFICATIONS` on
  Android 13+.
- Prefer system pickers (photo picker, document picker, contact picker, share sheet), which
  need no permission. **Picking an existing photo needs no permission, but taking a new photo
  with the camera does** (camera permission and a usage string on both platforms).
- **Minimum pre-prompt pattern:** the user taps the feature, a short in-app message says why you
  need access and what you will do with it, then the OS dialog appears. After a permanent denial,
  show an explanation with an "Open Settings" button instead of asking again.
- Tracking: iOS requires App Tracking Transparency before tracking users across other
  companies' apps and sites; avoid tracking SDKs you don't need.

## 3. Background work and battery

- The OS limits background work to protect the battery. Use the sanctioned APIs: **WorkManager**
  (Android) and **BGTaskScheduler / background fetch / URLSession background transfers** (iOS).
  Don't run your own timers or keep the app awake.
- Make background tasks short, idempotent, resumable, and constraint-aware (network, charging).
- Foreground services (Android) and background modes (iOS) need a real user-visible reason and
  are reviewed by the stores; request the minimum.
- Release resources when backgrounded (location, camera, sockets, animations).

## 4. Notifications

- **Local** notifications for reminders; **push** (APNs on iOS, FCM on Android, or a provider
  built on them) for server events. Ask for permission only after the user sees the value.
- Create **notification channels** on Android (one per type, sensible importance); respect Focus
  and Do Not Disturb. Provide in-app settings to control each type.
- Payloads carry minimal data and no secrets. Handle taps by deep linking to the right screen
  from a cold start, a warm start, and while logged out.
- Handle token refresh, register and unregister tokens on login and logout, and remove invalid
  tokens on the server. Never rely on push as the only way to get important data.

## 5. Deep links, app links, and sharing

- Use **Universal Links** (iOS) and **App Links** (Android) over custom URL schemes for web-to-app
  links; host the association files (`apple-app-site-association`, `assetlinks.json`) correctly.
- Validate and sanitise every incoming link and parameter; treat them as untrusted input.
- Support the system share sheet for outgoing content and share extensions only where valuable.

## 6. iOS specifics

- Follow the **Human Interface Guidelines**. Use SF Symbols, native navigation (large titles,
  swipe-back), and system fonts with Dynamic Type.
- Required by App Review: in-app **account deletion** if accounts can be created; **Sign in with
  Apple** (or an equivalent privacy-preserving login) if third-party social login is offered;
  an accurate **privacy nutrition label** and **privacy manifest** (`PrivacyInfo.xcprivacy`) for
  your app and SDKs that use required-reason APIs (in Expo and React Native, many SDK modules
  ship their own manifests and the build merges them; declare what your own code uses and check
  the generated manifest in the build); minimum functionality (not a repackaged website).
- Digital goods and subscriptions must use **In-App Purchase** (StoreKit), with restore
  purchases and clear terms; external payment rules vary by region and change, so check current rules.
- Keep App Transport Security on (HTTPS); justify any exception.
- Entitlements and capabilities (push, iCloud, associated domains, background modes) are
  configured in the project and the developer portal; keep them minimal.

## 7. Android specifics

- Follow **Material 3** and the platform's back behaviour, including the predictive back gesture;
  support edge-to-edge and window insets, adaptive icons, and per-app language.
- Use **Android App Bundles**, **Play App Signing**, and complete the **Data safety** form
  accurately. Declare permissions and sensitive-API use honestly; Play reviews them.
- Digital goods use **Google Play Billing**; check current policy for exceptions by region.
- Respect doze, app standby, and exact-alarm limits; use WorkManager for deferrable work.
- Enable code shrinking and resource shrinking (R8) for release, with tested keep rules.
- Adapt to different screen sizes, foldables, and form factors with window size classes.

## 8. Capabilities to handle carefully

- **Camera, microphone, location, contacts, health, Bluetooth, photos:** least privilege, clear
  purpose strings, stop when not in use, no collection beyond the feature.
- **Payments:** use platform billing for digital goods and a PCI-compliant provider's native SDK
  for physical goods and services; never handle raw card data yourself.
- **Biometrics:** use the system APIs (`LocalAuthentication`, `BiometricPrompt`); never store
  biometric data; always provide a fallback.
- **Widgets, shortcuts, live activities, wearables:** optional; add only when asked, as separate
  targets with their own states and tests.
- **In-app updates and force-update:** provide a way to tell users an old version is unsupported.

## 9. Sync rules to record

- When a capability or permission is added -> also update the manifest or Info.plist and usage
  strings, the pre-permission screen, privacy labels or Data safety answers, and the store notes.
- When the minimum or target OS changes -> also update the README, CI matrix, store listing,
  and availability checks.
- When a deep link or notification type is added -> also update the link association files,
  routing, settings toggles, and tests for cold and warm start.

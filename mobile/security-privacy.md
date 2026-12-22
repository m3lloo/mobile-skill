# Mobile security and privacy

> Part of the `mobile` skill. Read this file for secure storage, authentication, biometrics,
> network security, reverse-engineering resistance, and privacy duties. Honour the `## Developer
> overrides` section of `.developer/project.md`. General backend security is in `core/backend.md` and
> legal rules in `core/legal.md`; this file adds what is specific to apps. For a formal audit
> of the code, ask the user before running any paid or long review.

## 1. Assume the device is hostile

The app runs on a phone the attacker may own, root, and inspect. The binary can be unpacked,
traffic can be proxied, and local storage can be read. Design so that a compromised client
cannot hurt other users or the backend.

- **The server is the authority.** Check authorisation, prices, entitlements, and limits on the
  server; never trust values, flags, or receipts the client sends without verification.
- **No secrets in the app:** no API secrets, signing keys, database credentials, or private
  tokens in code, resources, `Info.plist`, `BuildConfig`, Dart/JS bundles, or remote config.
  Public client ids and publishable keys are fine. If the app needs a third-party secret,
  proxy the call through your backend.
- Keep `.env`, keystores, provisioning profiles, service-account files, and `google-services`
  or `GoogleService-Info` secrets out of git where they contain private material (see
  `.gitignore`); use CI secrets for signing.

## 2. Storing data on the device

- **Tokens, passwords, keys:** iOS Keychain; on Android, DataStore or a file encrypted with an
  Android Keystore key (Jetpack `EncryptedSharedPreferences` is deprecated: don't add it to new
  code, and plan a migration where it exists); in cross-platform stacks use the
  secure-storage module that wraps them. Never `UserDefaults`, `SharedPreferences`,
  `AsyncStorage`, plain files, or logs.
- **Sensitive databases and files:** encrypt (SQLCipher or file-level encryption) when the data
  is sensitive, with keys held in the Keychain/Keystore, and exclude them from backups if needed.
- Clear sensitive data and tokens on logout and when an account is deleted. Don't leave
  secrets in the clipboard, screenshots, or the app-switcher snapshot: mark sensitive screens
  secure (`FLAG_SECURE`, blur on backgrounding).
- Disable keyboard caching and autofill for sensitive fields where appropriate.

## 3. Authentication and sessions

- Use **OAuth 2.0 / OpenID Connect with PKCE** through the system browser sheet
  (ASWebAuthenticationSession, Custom Tabs); never an embedded web view for login, and never a
  hard-coded client secret.
- Short-lived access tokens plus refresh tokens stored securely and rotated; revoke on logout and
  on suspected compromise. Support passkeys and password managers.
- **Biometrics** (Face ID, Touch ID, BiometricPrompt) unlock a locally stored credential or
  confirm a sensitive action; they are a convenience gate, not proof of identity to the server.
  Always offer a fallback (device passcode), and never store biometric data.
- Rate-limit and lock out repeated failures server-side; protect account recovery.

## 4. Network security

- **HTTPS everywhere** with the platform defaults (ATS on iOS; no cleartext on Android). Do not
  disable certificate validation, even for testing builds shipped to others.
- **Certificate or public-key pinning** only for high-risk apps, with backup pins and a rotation
  plan, because a bad pin bricks the app. Prefer pinning to your own CA or key, and ship a way to
  update pins.
- Don't put credentials or personal data in URLs; validate all server responses; treat deep
  links, push payloads, clipboard content, and intents from other apps as untrusted input.

## 5. Hardening the binary

- Release builds: enable code shrinking and obfuscation (R8/ProGuard on Android; Flutter
  `--obfuscate --split-debug-info`; Hermes bytecode for React Native; Swift symbols stripped),
  and keep the mapping and symbol files privately for crash reports.
- Disable debugging, remove test and staging endpoints and verbose logging, and don't ship
  `allowBackup=true` or exported components unless needed. Set `android:exported`
  deliberately on every component, and use `FileProvider` for sharing files.
- Consider runtime integrity checks (Play Integrity API, App Attest/DeviceCheck) for apps where
  fraud or abuse matters, verified **on the server**. Treat root or jailbreak detection as a
  signal, not a guarantee; obfuscation only slows attackers and never replaces server checks.
- Use WebViews carefully: load only trusted HTTPS content, disable JavaScript bridges and file
  access unless required, and never expose native methods to untrusted pages.

## 6. Third-party SDKs and dependencies

- Every SDK is code with your users' permissions. Add one only when needed, ask before
  installing, pin versions, review what data it collects, and keep a list.
- Audit dependencies for known vulnerabilities in CI, update regularly, and remove unused ones.
- Declare SDK data collection in the privacy declarations below; remove analytics and ad
  SDKs from builds for children's apps unless certified for them.

## 7. Privacy duties (this is also a store requirement)

- **Privacy policy** reachable inside the app and in the store listing, accurate to what the app
  and its SDKs actually do. Use `core/legal.md` to produce it and to work out which laws apply.
- **iOS:** App Privacy details ("nutrition labels"), a **privacy manifest** for the app and SDKs,
  usage-description strings, and App Tracking Transparency when tracking.
- **Android:** the **Data safety** form, runtime permission rationales, and the Photo/Video and
  background-location declarations where used.
- Collect the minimum, with purpose and consent; allow users to **delete their account and data
  in the app** (required by both stores where accounts exist) and to export it where laws require.
- Special care for children (COPPA, GDPR-K, store families policies), health, finance, and
  location data; ask the developer which apply, and treat uncertainty as high risk.
- Analytics and crash reports: no personal data, no identifiers beyond what you declared, and
  honour consent and opt-out choices.

## 8. Security checklist before release

- No secrets in the binary or repo; tokens in Keychain/Keystore; HTTPS only; no debug flags.
- Server authorises everything; inputs and deep links validated; WebViews locked down.
- Release build shrunk and obfuscated; dependencies audited; privacy answers match the app.
- Account deletion and data export work; permissions minimal and explained.

## 9. Sync rules to record

- When a new SDK or data field is collected -> also update the privacy policy, App Privacy
  and Data safety answers, the privacy manifest, and consent handling.
- When an auth flow or token storage changes -> also update logout and deletion clearing,
  server revocation, and tests.
- When an endpoint or domain changes -> also update ATS/network-security config, pins, and
  deep-link association files.

# Store release

> Part of the `mobile` skill. Read this file for signing, builds, TestFlight and Play tracks,
> store listings, review, versioning, rollout, and crash reporting. Honour the `## Developer
> overrides` section of `SKILL.md`. Git, tags, changelog, and GitHub Releases follow
> `../developer/git-and-releases.md`. **Store requirements change often:** check the current
> App Store Review Guidelines, Google Play policies, and the target-SDK deadlines before
> every submission. **Never submit, upload, or publish to a store without the developer's
> explicit request**, and never handle their store credentials beyond what CI needs.

## 1. Versioning

- Two numbers per platform: a **user-facing version** (semantic, `1.4.0`; `CFBundleShortVersionString`
  and `versionName`) and a **build number** that must increase for every upload
  (`CFBundleVersion`, `versionCode`). Keep both derived from one source of truth.
- The app version follows the same bump rules as `../developer/git-and-releases.md`; a store
  release maps to a git tag and a CHANGELOG entry. Add "What's new" text from the changelog.
- Keep a **minimum supported version** server-side to force updates when an old version is unsafe.

## 2. Signing

- **iOS:** certificates and provisioning via Xcode managed signing or fastlane `match`;
  App Store Connect API key for CI.
- **Android:** enrol in **Play App Signing**; keep the upload keystore backed up securely
  and out of the repo; use CI secrets for the keystore and passwords.
- Losing a key can block updates: document where keys are stored and who can recover them
  (never write the secrets themselves in the repo or docs).

## 3. Build and distribute

- Build releases in CI from a tagged commit, reproducibly: pinned toolchain versions, clean
  environment, lockfile, and the correct flavor and environment (production endpoints).
- Android: ship an **App Bundle (.aab)**; iOS: archive and upload an `.ipa` through
  Xcode, `xcodebuild`, or fastlane.
- Use **internal and beta channels first**: TestFlight (internal then external) and Play
  internal, closed, and open testing. New personal Play developer accounts may need a closed
  testing period with real testers before production; check the current rule.
- Smoke-test the exact uploaded build on real devices before promoting it.
- Over-the-air updates (EAS Update, CodePush-style tools, Shorebird) may change only the app's
  own scripts or Dart code within store policy; native changes and new permissions require a
  store build. Keep OTA updates versioned and revertable.

## 4. Store listing

- Prepare: app name and subtitle, short and full description, keywords, category, screenshots
  for each required device size (phone, tablet if supported), an icon, a preview video if
  useful, support and marketing URLs, **privacy policy URL**, and age rating.
- Use real screenshots of the real app (the developer skill can capture them) and no
  misleading claims, competitor names, or fake reviews.
- Complete the privacy questionnaires accurately: App Privacy details and privacy manifest on
  iOS, Data safety on Android, content rating, ads declaration, and target audience (families
  and children's rules are strict).
- Provide **review credentials and notes** for the reviewer: a demo account, steps to reach gated
  features, and an explanation of any permission or background mode.

## 5. Review and rejection prevention

Common causes of rejection; check before submitting:

- Crashes, placeholder content, broken links, or features that need setup the reviewer cannot do.
- Missing or vague permission strings, unneeded permissions, or hidden tracking.
- No in-app **account deletion**, missing **Sign in with Apple** when other social logins exist (iOS),
  missing restore purchases, or digital goods sold outside the platform billing.
- Minimum functionality (a website in a wrapper), copied apps, or unclear subscriptions pricing
  and terms.
- Metadata mismatch: screenshots or descriptions that don't match the app.
- If rejected, read the reason, fix the actual cause, reply politely with evidence, and don't resubmit blindly.

## 6. Rollout

- Use **phased release** (iOS) and **staged rollout** (Google Play) starting small (for example
  1-5%), watching crash-free rate and key metrics, then widening; halt on regressions.
- Have a rollback plan: a fast hotfix path, the ability to disable features via remote
  flags, and the server staying compatible with the previous app version.
- Announce releases with the changelog; update the README, docs, and support pages.

## 7. Monitoring after release

- Crash and error reporting (Firebase Crashlytics, Sentry, or the platform tools) with
  uploaded **dSYMs, mapping files, and source maps** so crashes are readable; strip personal data.
- Track crash-free users and sessions, ANRs and hangs, startup time, and adoption of the new
  version; alert on regressions (see `../developer/observability.md`).
- Read store reviews and support requests; turn recurring complaints into tracked issues.

## 8. Release checklist

1. Version and build number bumped; CHANGELOG and "What's new" written; tests and CI green.
2. Release build from the tagged commit; tested on real devices (upgrade path included).
3. Privacy policy, store privacy answers, permissions, and screenshots match this version.
4. Symbols and mapping uploaded; crash reporting verified.
5. Submitted only when the developer says so; phased or staged rollout chosen.

## 9. Sync rules to record

- When the version changes -> also update build numbers on both platforms, the CHANGELOG,
  "What's new", the git tag, and the README badge.
- When a permission, SDK, or data use changes -> also update privacy answers, the policy,
  the review notes, and the screenshots if the UI changed.
- When the target SDK, Xcode, or toolchain changes -> also update CI, the README requirements,
  and the supported-OS statement.

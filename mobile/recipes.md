# Feature recipes

> Part of the `mobile` skill. Read this file when building one of the common features below.
> Honour the `## Developer overrides` section of `.developer/project.md`. Each recipe is a checklist of
> decisions and steps, not copy-paste code: use the project's stack file for the APIs, and
> check the current platform docs for names and versions. Ask before adding any package.

## 1. Camera and photo capture

1. Decide the need: **pick an existing photo** (system picker, no permission) or **take a new
   one** (camera permission plus a usage string on both platforms).
2. Pre-prompt screen or sheet: why you need the camera and what happens to the photo. Then the
   OS dialog. On permanent denial show an explanation and an "Open Settings" button.
3. Capture, then **copy the file out of the temporary cache into app-private storage**; store
   only the path or id in the database. Compress or downsample before saving.
4. Handle cancel, no camera (simulators, some tablets), low storage, and a revoked permission on return.
5. Delete the file when its record is deleted; include it in account deletion and export;
   mention photo handling in the privacy answers (`security-privacy.md`).
6. Test: granted, denied, permanently denied, cancelled, and rotation during capture.

## 2. Push notifications

1. Ask for notification permission only after the user sees value (Android 13+ needs the
   runtime permission; iOS always asks). Create Android channels first.
2. Register with APNs and FCM (or a provider built on them) and send the token to the server
   with the user and device ids; refresh on rotation; delete it on logout.
3. Payloads are small and carry no secrets: send an id, then fetch details over the
   authenticated API.
4. Handle taps from a cold start, a warm start, and a logged-out user by routing through the
   deep-link layer (`architecture.md`).
5. Handle foreground messages in-app, badges, and per-type settings; remove invalid tokens on
   the server when the provider reports them.
6. Test on real devices (simulators do not match real push delivery) and with Focus modes.

## 3. Sign-in (OAuth and passkeys)

1. Use the system browser sheet with OAuth 2.0 / OIDC and **PKCE**; no embedded web view, no
   client secret in the app (`security-privacy.md`).
2. Store the refresh token in Keychain/Keystore; keep access tokens short-lived and in memory.
3. Offer passkeys and password-manager autofill; offer **Sign in with Apple** when any other
   social login exists on iOS.
4. Refresh once on 401, queue concurrent requests, sign out cleanly on failure.
5. Provide logout (clear tokens, caches, push token) and **in-app account deletion**.
6. Test: expiry, revoked session, cancelled login, offline start, and deep-link return.

## 4. In-app purchases and subscriptions

1. Digital goods and subscriptions use the platform billing (StoreKit, Google Play Billing),
   unless current store rules allow otherwise in the user's region; check the policy first.
2. Fetch products from the store (never hard-code prices), show localised prices and clear terms
   (period, renewal, trial, how to cancel).
3. **Verify receipts and entitlements on the server** (App Store Server API / Play Developer API
   and their notifications); the app only reflects the server's answer.
4. Implement **Restore Purchases**, pending and failed states, refunds, grace periods, and
   upgrade/downgrade.
5. Test with sandbox and test accounts for every state; never ship test products.
6. Update store listing pricing text, privacy answers, and legal pages (`core/legal.md`).

## 5. Location and maps

1. Ask for the least: approximate or "while in use" first; "always" only with a real need and a
   store-reviewed reason. Explain in a pre-prompt.
2. Stop updates when the screen leaves or the app backgrounds; use significant-change or
   region monitoring instead of continuous GPS where possible.
3. Handle denied, reduced accuracy, location services off, and no fix; give a manual fallback
   (type an address).
4. Never log or send precise location without consent; state it in the privacy answers.
5. Maps: use the platform map or the project's SDK; cluster many markers; mind API-key
   restrictions (limit keys to the app's id and APIs).

## 6. Background upload and download

1. Use the platform background transfer APIs (URLSession background configuration, WorkManager
   and the download manager), not a plain request that dies when the app is suspended.
2. Make transfers resumable and idempotent, with progress, cancel, retry with backoff, and a
   user-visible state in the outbox (`data-and-networking.md`).
3. Respect constraints (Wi-Fi only, charging) and show a notification only when required.
4. Test: kill the app mid-transfer, airplane mode toggling, and low storage.

## 7. Deep links and sharing

1. Define the routes, host the association files, and handle cold and warm starts.
2. Validate every parameter; require sign-in before showing private content, then resume.
3. Share through the system share sheet with a web fallback URL for people without the app.

## 8. Sync rules to record

- When a recipe's feature is added -> also update permission strings, privacy answers, the
  policy, store review notes, and tests for denied and offline states.

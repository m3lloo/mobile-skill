# Analytics, experiments, and feature flags

> Part of the `mobile` skill. Read this file when adding analytics, A/B tests, feature flags,
> or remote config. Honour the `## Developer overrides` section of `.developer/project.md`. Consent and
> legal duties are in `security-privacy.md` and `core/legal.md`. Ask before adding any
> analytics or experimentation SDK; each one is a privacy and size cost.

## 1. Analytics: measure decisions, not everything

- Start from questions ("do users finish onboarding?", "where do they drop in checkout?"), then
  track only the events that answer them. A short, named event list beats auto-capture.
- **Naming:** one convention (`object_action`, snake_case, past tense: `note_created`), one
  place that defines every event and its properties (a typed wrapper), reviewed like code.
- **Properties:** small, typed, no free text, **no personal data** (names, emails, exact
  location, note content) and no secrets. Use a random, resettable user id, not an email or
  device identifier.
- **Wrapper:** call analytics through one interface so the vendor can change and tests can
  assert events without the SDK.
- Track funnels and errors (screen views, key actions, failed requests, crashes), and the
  performance numbers from `performance.md` in production.

## 2. Consent and privacy

- Ask for consent where the law or store requires it (GDPR/ePrivacy consent for non-essential
  analytics, App Tracking Transparency when tracking across other companies' apps and sites).
  Don't initialise analytics or ad SDKs before consent where consent is required.
- Provide a settings toggle to opt out, honour it immediately, and keep a "no tracking" mode.
- Children's apps: no behavioural analytics or advertising SDKs unless certified for it.
- Disclose all collection in the privacy policy, App Privacy details, and Data safety form
  (`store-listing.md`), and keep them in sync when events or SDKs change.
- Set retention limits and deletion on account deletion.

## 3. Feature flags and remote config

- Use flags to **ship dark and release gradually**, to run kill switches for risky features,
  and to configure values without a store release (copy, limits, endpoints).
- Types: release flags (short-lived), ops flags and kill switches (long-lived), experiments,
  and permission/entitlement flags (server-enforced, never client-only).
- **Safe defaults:** the app must work if the flag service is unreachable; bundle defaults,
  cache the last good values, and time-box fetches so they never block startup.
- **Never trust a client flag for security or payment.** Enforce on the server.
- Keep a flag registry (name, owner, purpose, default, created date, removal date) and **remove
  flags once rolled out**; stale flags are technical debt.
- Remote config must not change behaviour in ways that violate store rules (for example, turning on
  features that were not reviewed); changing native behaviour needs a store build.

## 4. A/B tests

- Define the hypothesis, the one primary metric, the audience, the sample size and duration
  **before** starting; don't peek and stop early.
- Assign variants server-side or by a stable hash of the random user id, so a user always sees
  the same variant; log the exposure event once, at the moment of exposure.
- Experiment on one thing at a time, avoid dark patterns, and never test with anything that
  harms users (misleading prices, hidden costs).
- Clean up: ship the winner, delete the loser's code and the flag.

## 5. Crash and error reporting

- Report crashes and non-fatal errors with release and build numbers, a breadcrumb trail, and
  uploaded symbols; scrub personal data (`store-release.md`).
- Alert on crash-free rate and new crash signatures after each rollout.

## 6. Sync rules to record

- When an event or property is added or renamed -> also update the event registry, dashboards,
  and the privacy answers if a new data type is collected.
- When an SDK is added or removed -> also update the privacy policy, store privacy answers, the
  consent flow, and the app-size baseline.
- When a flag is fully rolled out -> also delete the flag, the dead code path, and its tests.

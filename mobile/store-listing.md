# Store listing kit

> Part of the `mobile` skill. Read this file when preparing or updating an App Store or Google
> Play listing and the review submission. Honour the `## Developer overrides` section of
> `.developer/project.md`. Process and rollout are in `store-release.md`; privacy answers rely on
> `security-privacy.md`. **Field names, character limits, and screenshot sizes change:**
> check App Store Connect and Play Console for the current values before writing. Draft the
> text and checklists; **never submit or publish without the developer's explicit request.**

## 1. Listing copy worksheet

Fill from the real app; never invent features, awards, reviews, or numbers.

| Field | Guidance |
|---|---|
| **Name / title** | The brand plus a short descriptor; no keyword stuffing, no competitor names |
| **Subtitle (iOS) / short description (Play)** | One line with the main benefit |
| **Description** | First lines state what the app does and for whom; then features as short lines; then support and subscription terms if any |
| **Keywords (iOS)** | Comma-separated terms users search for; no repeats of the name; no trademarks you don't own |
| **What's new** | Plain user-facing summary from the CHANGELOG |
| **Category, age rating** | Pick honestly; answer the content questionnaire truthfully |
| **Contact** | Support URL and email, marketing URL, **privacy policy URL** (required) |
| **Languages** | Provide a listing per supported locale; machine translation needs a human check |

## 2. Screenshots, icon, and video

- Take screenshots from a real build on a simulator or device, in each required size class
  (phones; tablets if supported). Show real, useful screens; add captions sparingly.
- No device frames with wrong devices, no misleading UI, no pricing that differs from the app.
- App icon: follow each platform's spec (iOS opaque, no rounded corners baked in; Android
  adaptive with a safe zone) and the feature graphic for Play.
- Preview video is optional; keep it short, with captions, and accurate.

## 3. Privacy answers worksheet

Answer from the code and the SDK list, not from memory. Re-check at every release.

1. List every data type the app and each SDK collect, why, whether it is linked to the user,
   whether it is used for tracking, and who receives it.
2. iOS: App Privacy details, the privacy manifest, usage strings, App Tracking Transparency if
   tracking.
3. Android: Data safety form (collection, sharing, encryption in transit, deletion option),
   permission declarations, and the account-deletion URL and in-app flow.
4. Make the privacy policy match these answers exactly (`core/legal.md`).
5. Local-only data that never leaves the device is generally not "collected"; confirm against
   the current store definitions.

## 4. Review notes template

Give the reviewer what they need to reach every feature:

```
Demo account: <email> / <password> (a real, working test account)
How to reach gated features: <steps>
Permissions used: <camera: attach a photo to a note; ...>
Background modes / special capabilities: <why>
Subscriptions: <how to test; restore purchases location>
Anything that needs hardware, a region, or a setup step the reviewer cannot do: <explain / provide a bypass>
```

Never put real users' data or production admin credentials in the notes.

## 5. Pre-submission checklist

- Version and build number up; the uploaded build is the one you tested on real devices.
- Metadata, screenshots, and descriptions match this version; no placeholder text or dead links.
- Privacy policy URL works; store privacy answers and permissions match the code.
- In-app account deletion, Sign in with Apple where required, restore purchases, and
  subscription terms are present.
- Age rating, content, ads declaration, and target audience (children) answered correctly.
- Review notes and a working demo account added; export compliance (encryption) answered.

## 6. After a rejection

Read the exact guideline cited, fix the actual cause, reply with evidence (screenshots, steps)
politely, and resubmit. Don't argue, hide features, or change behaviour only for the reviewer.

## 7. Sync rules to record

- When the UI changes visibly -> also refresh the screenshots and "What's new".
- When a permission, SDK, or data use changes -> also redo the privacy worksheet, policy, and
  review notes.
- When pricing, subscription terms, or supported locales change -> also update the listing,
  the in-app paywall text, and the legal pages.

# Mobile UI and design

> Part of the `mobile` skill. Read this file for screens, components, accessibility, dark
> mode, gestures, icons, and the states every screen needs. Honour the `## Developer
> overrides` section of `.developer/project.md`. This file is for native and cross-platform apps; it does not
> cover websites or web views.

## 1. Feel native, look intentional

- Use the platform's navigation and controls: a bottom tab bar for 3-5 top-level destinations,
  a back button or swipe-back, native sheets, pickers, and share sheets. Don't copy a web
  layout onto a phone.
- Use one **design system**: tokens for colour, type, spacing (a 4 or 8 point grid), radius,
  and elevation, plus a small set of reusable components. No one-off values in screens.
- Avoid the generic "AI app" look: default purple gradients, identical rounded cards,
  emoji as icons, placeholder lorem text, and a "Welcome back" greeting with nothing behind it.
  Pick a point of view (a palette, a type voice, one signature interaction) and apply it
  consistently.
- Respect each platform: iOS leans on large titles, translucent bars, and SF Symbols; Android on
  Material 3, dynamic colour where available, and Material Symbols. A cross-platform app may
  share one brand look but must keep each platform's navigation, back, and text conventions.
- Real content and real states in every design; never design only the happy path.

## 2. Layout and screen sizes

- Support small phones (about 320-360 pt wide), large phones, **tablets and foldables**, and
  both orientations unless the product is deliberately portrait-only (say so).
- Use flexible layouts (constraints, flex, weights), never fixed pixel sizes. Use **size classes**
  or window size classes to switch layouts (single pane on phones, list-detail on tablets).
- Respect **safe areas**: notches, the dynamic island, the home indicator, rounded corners, system
  bars. On Android 15+ apps draw edge-to-edge; handle insets so content isn't hidden.
- Keep primary actions in thumb reach; keep the keyboard from covering the focused field (scroll
  or resize the content, add an accessory "Done" where needed).
- Test with the largest text size, the smallest screen, and a long translation.

## 3. Touch and gestures

- Touch targets at least **44x44 pt (iOS) or 48x48 dp (Android)** with spacing between them.
- Every gesture (swipe to delete, long press, pull to refresh, pinch) has a **visible
  alternative** (a button or menu) and is discoverable.
- Never override the system back or edge-swipe gesture without a clear reason.
- Give instant feedback: pressed states, ripples or highlights, haptics for meaningful moments
  (success, error, selection), used sparingly and respecting the user's system setting.

## 4. Typography, colour, and dark mode

- Use the system font by default (SF on iOS, Roboto or the system font on Android) or one
  brand font loaded properly. Scale type with the user's text-size setting (Dynamic Type on iOS,
  `sp` and font scale on Android); don't clamp it to a tiny maximum.
- Provide **light and dark** themes from semantic colour tokens (`surface`, `onSurface`,
  `primary`), not hard-coded hex values. Follow the system setting and allow an override.
- Meet contrast ratios (4.5:1 for body text, 3:1 for large text and icons) in both themes.
  Never convey meaning by colour alone.
- Use images at the right resolution for each density, with correct dark-mode variants.

## 5. Accessibility (required)

- Every control has an **accessible name, role, and state** (`accessibilityLabel`, `contentDescription`,
  `Semantics`, `accessibilityRole`), and decorative images are hidden from screen readers.
- Logical focus and reading order; group related elements; announce important changes
  (errors, loading finished).
- Support **VoiceOver and TalkBack**, switch access, keyboard and external keyboard navigation,
  larger text, bold text, reduced motion, and increased contrast.
- Don't rely on hover, tiny hit areas, timed interactions, or gestures alone.
- Test with the screen reader on a real device for the main journeys.

## 6. Motion

- Motion explains change (a screen entering, an item moving, a state confirming); it never
  decorates or blocks. Keep durations short (about 150-300 ms) and use platform easing.
- Honour **reduce motion**. Animate transform and opacity, not layout, and keep 60 fps (see
  `performance.md`). Never block input during an animation.
- Use native shared-element or hero transitions where the stack supports them.

## 7. Icons and imagery

- Use the platform symbol sets (SF Symbols on iOS, Material Symbols on Android) or one cross-
  platform set (for React Native, a vector icon library such as Lucide). One set, one weight, no emoji
  as icons, no mixed styles. Ask before installing an icon package.
- App icon and splash screen follow each platform's spec (adaptive icon with a safe zone on
  Android, no transparency on iOS), and the splash does not delay the app.
- Optimise images (correct size and format, lazy loading, caching with a placeholder).

## 8. States every screen needs

Design and build all of these, not just content:

- **Loading:** a skeleton that matches the layout (see "Skeletons, not spinners" below).
- **Empty:** says what's missing and offers the next action; distinguish first use from no results.
- **Error:** a plain message, what to do, and a retry; no raw errors.
- **Offline:** show cached content with an unobtrusive banner, queue writes, and sync later.
- **Permission denied:** explain what the feature needs and offer a button to open system
  settings.
- **Partial and slow:** progress, cancellation, and timeouts.
- **Forced update and maintenance:** a clear screen when the app version is no longer supported.

### Skeletons, not spinners

Every place that waits for data (screens, lists, cards, detail views, images, search results)
shows a skeleton shaped like the final content, so nothing jumps when it arrives.

- Never a full-screen or section spinner, and never the text "Loading…". Don't add a loading
  state without its skeleton.
- Build one reusable skeleton per component shape (card, row, avatar, text lines) and use it
  everywhere. Shimmer or pulse it with the stack's own animation tool, and use a static tint
  when reduce motion is on. SwiftUI has `.redacted(reason: .placeholder)` for this.
- The only spinner allowed is a small activity indicator inside a button that is submitting
  (the native pull-to-refresh control is also fine). Use a progress bar when the total is known.
- Show a skeleton only after about 150 ms, keep it up for at least 300 ms once shown, and
  mark it for screen readers as busy (announce when the content is ready).

### Success feedback

Confirm every finished action, in proportion to how much it matters. Interrupting people for
routine work feels foreign on both platforms.

| Action | Feedback |
|---|---|
| Routine and visible (saved, edited, toggled, added to a list) | The updated screen itself, plus a light haptic where it helps |
| Routine but not visible, or undoable (copied, archived, deleted) | Toast or snackbar, with **Undo** where possible |
| Major or final (payment sent, order placed, application submitted, account created, a long task done) | **Success dialog** or a full success screen |

- Confirm **only after the action has really completed**: the server or local database confirmed
  it, and lists, counts, and caches are already updated. On failure show the error state. A write
  waiting in the offline outbox shows as pending, not as sent.
- Success dialog content: a check mark, a headline naming what was done ("Payment sent"), one line
  with the real result, a primary action (View it, Done), and an optional secondary one.
- Use the platform's own presentation: a centered dialog or a bottom sheet (iOS `.sheet`,
  Android `Dialog` or `ModalBottomSheet`, Flutter `showDialog` or `showModalBottomSheet`, React
  Native `Modal`). Focus moves into it and back on close, the back gesture dismisses it, a screen
  reader announces it, and it fits the small phone at large text sizes.
- Animate it briefly (about 600-900 ms in total): a short fade and scale or sheet slide, and the
  check mark draws in. Never block the buttons, and skip it under reduce motion.
- Use the app's one dialog component for all of them. Toasts must stay long enough to read and
  be announced to screen readers.

Animation tools by stack (web libraries such as Motion and Anime.js do not run in native
code, so don't add them): React Native uses **Reanimated** (plus `lottie-react-native` for the
check mark), Flutter uses its implicit and explicit animations (plus the `lottie` package),
SwiftUI uses `withAnimation`, transitions, and `PhaseAnimator` (Lottie via `lottie-ios`), and
Compose uses `AnimatedVisibility`, `animate*AsState`, and `Animatable` (Lottie via
`lottie-compose`). Prefer what the project already uses, and ask before installing a package.

### Additional UI patterns (run this checklist on every feature)

Each screen or feature with the matching situation gets the matching pattern, in the same
design system:

- waits for data: **skeleton**
- major finished action: **success dialog**; routine one: **the updated screen, or a toast with undo**
- no data: **empty state**
- a failure: **error state with retry**
- destructive action: **confirm dialog** naming the item
- submitting: **busy button, disabled while it runs**
- form: **inline validation** and an unsaved-changes warning
- long task with a known total: **progress**
- lost connection: **offline banner**
- permission denied: **explain and open settings**
- unsupported version: **forced-update screen**

Add a pattern here only if it applies to every app; project-specific ones go in
`.developer/project.md` (see `core/project-file.md` "Adaptations").

## 9. Forms, input, and common flows

- Use the right keyboard, `autofill`/`textContentType`/`autofillHints`, return-key behaviour, and inline
  validation under each field; never clear a form on error.
- Onboarding: short, skippable, value-first; ask for permissions in context, not on first launch.
- Sign-in: support the platform's passkeys and password managers, show/hide password, and offer
  "Sign in with Apple" where third-party social login is offered (iOS rule).
- Destructive actions confirm and name what will be lost; offer undo where possible.
- In-app **account deletion** is required where an account can be created (see
  `security-privacy.md` and `store-release.md`).

## 10. Localisation

- Externalise every string; no concatenated sentences; use plurals and format dates, numbers,
  and currencies by locale. Support right-to-left layouts with start/end instead of left/right.
  Allow 30-40% longer text.

## 11. Sync rules to record

- When a design token changes -> also update both themes, components using hard-coded values,
  and screenshots in the store listing.
- When a string is added or changed -> also update every locale file and the screenshot tests.
- When a screen or state is added -> also add its skeleton, empty, error, and offline states and
  accessibility labels.
- When an action is added that can finish -> also add its success feedback (after real completion).

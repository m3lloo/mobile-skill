# Accessibility and localisation

> Part of the `mobile` skill. Read this file when building or reviewing screens for
> accessibility or adding languages. Honour the `## Developer overrides` section of
> `SKILL.md`. The short rules are in `ui-design.md`; this file is the working checklist and test
> plan. Accessibility law and standards (for example the European Accessibility Act, ADA, WCAG
> 2.2) may apply to the app: ask the developer where users are and see `../developer/legal.md`.

## 1. Accessibility build checklist (per screen)

- **Names and roles:** every interactive element has a label, role, and state; icon-only buttons
  have a label; decorative images are hidden from assistive tech.
- **Order and grouping:** reading and focus order match the visual order; related items are
  grouped into one announcement; headings are marked as headings.
- **Touch targets** at least 44x44 pt (iOS) or 48x48 dp (Android), with spacing.
- **Text scaling:** layouts survive the largest text size and bold text; nothing is clipped or
  overlaps; use scalable units (`sp`, Dynamic Type, font scale).
- **Contrast:** 4.5:1 for body text and 3:1 for large text and icons, in light and dark, including
  disabled-looking states that are still actionable; never rely on colour alone.
- **Motion:** honour reduce motion; no flashing above three times per second; no auto-playing
  motion without a pause control.
- **Input:** works with external keyboard, switch access, voice control (labels match visible
  text), and without precise gestures (every gesture has a button alternative).
- **Feedback:** announce errors, loading, and success for screen readers; move focus to the
  error or the new screen's heading; don't use toasts that vanish before they can be read.
- **Forms:** visible labels (not placeholder-only), error text tied to the field, correct
  keyboard and autofill types.
- **Media:** captions for video, transcripts for audio, alt text for informative images.
- **Time limits:** avoid or allow extending; never time out silently.

## 2. Accessibility test plan

1. **Automated:** run the stack's accessibility linters and the platform scanners (Xcode
   Accessibility Inspector, Android Accessibility Scanner, `eslint-plugin-react-native-a11y`,
   Flutter's `meetsGuideline` tests).
2. **Screen reader, on a real device:** VoiceOver (iOS) and TalkBack (Android) through the
   main journeys: onboarding, sign-in, the core action, a form with an error, and a
   dialog. You must be able to complete each one eyes-closed.
3. **Large text and zoom:** largest text size, display zoom, and the smallest phone.
4. **Contrast and colour:** dark mode, high contrast, and a colour-blindness simulation.
5. **Keyboard and switch:** tab through the screen; check focus is visible and logical.
6. State which of these you ran; don't claim "accessible" on automated checks alone.

## 3. Localisation build checklist

- **No hard-coded strings.** Use the platform resources (`Localizable.xcstrings` /
  `strings.xml` / the stack's i18n library); keys are stable and descriptive; one string per
  sentence, with placeholders (`%1$s`), never concatenation.
- **Plurals and gender** via the platform plural rules (languages differ: some have several
  plural forms); **dates, times, numbers, currencies, units** via locale formatters.
- **Right-to-left:** use start/end rather than left/right, mirror directional icons and
  layouts, keep numbers and Latin text correct, and test with Arabic or Hebrew.
- **Text expansion:** allow 30-40% longer text, wrap or truncate gracefully, no fixed-width
  buttons; test with the longest locale (often German) and with pseudo-localisation.
- **Per-app language** settings on both platforms; remember the choice; don't force the device language.
- **Images and icons** containing text or culture-specific symbols are localised; screenshots
  for the store listing are made per language (`store-listing.md`).
- **Legal and content:** the privacy policy, terms, and support content exist per supported
  language where the law requires it (`../developer/legal.md`).
- Translate with context for translators (screenshots, notes); machine translation needs a
  human review for anything legal, medical, or financial.

## 4. Localisation test plan

- Run the app in each supported locale and in RTL; check truncation, wrapping, and layout.
- Verify plural forms, date and number formats, sorting, and keyboard input per locale.
- Check no key shows raw (`note_title_label`) and no string is untranslated.
- Add a pseudo-locale or screenshot test to CI where the stack supports it (`testing.md`).

## 5. Sync rules to record

- When a user-facing string changes -> also update every locale file, translator notes, and
  affected screenshots.
- When a screen or component is added -> also complete the accessibility checklist, add
  labels, and add a screen-reader and large-text check to the test plan.
- When a language is added -> also update the store listing, legal pages, support content,
  and CI locale tests.

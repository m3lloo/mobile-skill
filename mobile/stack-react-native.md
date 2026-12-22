# Stack: React Native and Expo

> Part of the `mobile` skill. Read this file when the project is React Native (Expo or bare).
> Honour the `## Developer overrides` section of `.developer/project.md`. Shared rules live in the other
> `mobile/` files; this file only adds what is specific to this stack. Check the current Expo
> and React Native docs before relying on a version, config key, or package name.

## Detect and respect the setup

- Signs: `app.json`/`app.config.*` with `expo`, `package.json` with `react-native` or `expo`.
  **Expo** (managed, with prebuild and dev builds) is the default for new projects unless the
  project is already bare or needs unsupported native code.
- Use the **New Architecture** and **Hermes** that the installed version supports; don't toggle
  them without asking. Use TypeScript with `strict` on.
- Respect the package manager already in use (lockfile), and ask before installing anything.
  Add Expo-compatible packages with `npx expo install` so versions match the SDK.

## Structure

- Routing: **Expo Router** (file-based) or React Navigation, whichever the project uses; define
  typed routes in one place.
- Feature folders (`features/auth`, `features/feed`) with `components/`, `hooks/`, `api/`,
  and `screens`, plus shared `core/` (design system, http client, storage).
- Keep screens thin: data through hooks, logic in state holders or hooks, presentational
  components pure.

## State and data

- Server data: **TanStack Query** (cache, retries, pagination, background refresh), not
  hand-rolled `useEffect` fetches. Client state: a small store (Zustand or Redux Toolkit) or
  context for tiny cases; one approach only.
- Local storage: **MMKV** for small key-value settings and caches; **`expo-sqlite`** (or
  WatermelonDB) for structured, queryable, or growing data such as notes; `expo-secure-store` or the
  Keychain/Keystore wrapper for secrets. Never `AsyncStorage` for tokens.
- Validate API data with a schema library (Zod) at the boundary.

## UI and performance

- Use `FlatList` or **FlashList** for long lists with stable `keyExtractor`s and memoised
  items; avoid inline functions and objects in list items; use `expo-image` for images.
- Animations with **Reanimated** (UI-thread worklets) and **Gesture Handler**; avoid animating
  layout through the JS thread; honour reduce motion.
- Use `SafeAreaProvider`/`useSafeAreaInsets`, `KeyboardAvoidingView` (or a keyboard-controller
  library), `Pressable` with accessible roles and labels, and platform-specific files
  (`.ios.tsx`, `.android.tsx`) only where behaviour truly differs.
- Style with `StyleSheet` or the project's system (NativeWind, Tamagui, Unistyles) from design
  tokens; support dark mode with `useColorScheme`.
- Keep the JS bundle small: import specifically, remove unused libraries, and lazy-load heavy
  screens.

## Native modules and config

- Prefer Expo SDK modules and config plugins; avoid ejecting. Ask before adding a library
  with native code, as it requires a new dev build and a store build.
- Permissions and usage strings go through app config (`infoPlist`, `android.permissions`,
  plugin options), not by hand-editing generated native folders when using prebuild.
- Environment values: `EXPO_PUBLIC_*` are **public** and shipped in the bundle; never put
  secrets there. Use EAS environment variables with
  secret visibility for build-time credentials.

## Build, test, release

- Builds and submissions through **EAS Build/Submit** or the project's CI; OTA updates with
  **EAS Update**, only for JS and asset changes within store policy, versioned per runtime
  version (see `store-release.md`).
- Tests: Jest + React Native Testing Library; end-to-end with Maestro or Detox (`testing.md`).
- Debug with React DevTools, the Hermes profiler, and `adb`/Xcode logs; profile release builds.

## Common mistakes to avoid

- Fetching in `useEffect` without cancellation; storing tokens in AsyncStorage; rendering big
  lists in a `ScrollView`; animating with `setState`; shipping secrets in `EXPO_PUBLIC_` vars;
  forgetting safe-area insets and keyboard handling; ignoring Android back button behaviour.

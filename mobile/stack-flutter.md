# Stack: Flutter

> Part of the `mobile` skill. Read this file when the project is Flutter. Honour the
> `## Developer overrides` section of `.developer/project.md`. Shared rules live in the other `mobile/`
> files; this file only adds what is specific to this stack. Check the current Flutter and
> package docs before relying on a version, API, or package name.

## Detect and respect the setup

- Signs: `pubspec.yaml` with `flutter`, `lib/main.dart`, `android/` and `ios/` folders.
- Use null-safe Dart, the project's lints (`flutter_lints` or stricter) and `dart format`;
  keep `analysis_options.yaml` strict and fix warnings rather than silencing them.
- Ask before adding any package (`pub add`); check maintenance, null safety, licences, and
  platform support first.

## Structure

- Feature-first folders (`lib/features/auth/{data,domain,presentation}`) plus `lib/core/`
  (theme, router, network, storage, utils). One public widget or class per file.
- Routing: **go_router** (or the router the project uses) with typed routes and deep links.
- Keep `build` methods small and pure: split widgets into classes (not helper functions that
  return widgets), use `const` constructors, and keep logic out of widgets.

## State and data

- Use **one** state solution already in the project: Riverpod, Bloc/Cubit, or Provider. Model
  screen state as a sealed class or freezed union (loading, data, empty, error).
- Data: repository pattern; `dio` or `http` with interceptors in one client; `json_serializable`
  or `freezed` for models; map DTOs to domain models.
- Storage: `drift` or `sqflite` for structured data (Isar has had no stable release for years: keep it
  only where the project already uses it), `shared_preferences` for small flags,
  `flutter_secure_storage` for secrets (Keychain/Keystore). Never store tokens in
  `shared_preferences`.
- Inject dependencies with Riverpod providers or `get_it`; avoid global mutable state.

## UI and performance

- Material 3 (`useMaterial3`) with `ThemeData` and `ColorScheme` tokens for light and dark;
  use adaptive widgets (`Switch.adaptive`, Cupertino where it improves iOS feel) and
  `LayoutBuilder`/`MediaQuery` size classes for tablets and foldables.
- Lists: `ListView.builder`/`SliverList` with stable keys; images with `cached_network_image` and
  explicit sizes; avoid rebuilding large subtrees (`const`, `select`, `RepaintBoundary` when
  measured).
- Run heavy work in an **isolate** (`compute`/`Isolate.run`), never on the UI isolate. Honour
  `MediaQuery.disableAnimations` and text scaling; add `Semantics` for custom widgets.
- Profile in **profile mode** on a real device with DevTools; never judge performance in debug.

## Platform integration

- Plugins for platform features (camera, notifications, biometrics); permissions and usage
  strings still go in `Info.plist` and `AndroidManifest.xml` (`platform-guidelines.md`).
- Platform channels or FFI only when no maintained plugin exists; isolate them behind an
  interface with tests.
- Flavors for dev, staging, and production (`--flavor`, `--dart-define-from-file`); `--dart-define`
  values are compiled into the app and are **not secret**.

## Build, test, release

- Tests: `flutter test` (unit and widget), golden tests for key screens, `integration_test` for
  critical flows (`testing.md`). Run `flutter analyze` in CI.
- Release: `flutter build appbundle --obfuscate --split-debug-info=<dir>` and
  `flutter build ipa`; keep the symbols for crash reports (`store-release.md`).
- Keep the Flutter SDK version pinned (FVM or `.tool-versions`) so CI and developers match.

## Common mistakes to avoid

- Business logic inside widgets; one giant `build`; missing `const`; `setState` for shared
  state; blocking the UI isolate; storing secrets with `--dart-define` and calling them safe;
  unbounded lists in a `Column`; ignoring `mounted` checks after `await`; forgetting to dispose controllers.

# Stack: native Android (Kotlin)

> Part of the `mobile` skill. Read this file when the project is a native Android app. Honour
> the `## Developer overrides` section of `.developer/project.md`. Shared rules live in the other `mobile/`
> files; this file only adds what is specific to this stack. Check the current Android
> developer documentation before relying on an API, version, or requirement.

## Detect and respect the setup

- Signs: `build.gradle(.kts)`, `settings.gradle(.kts)`, `AndroidManifest.xml`, Kotlin sources,
  `gradle/libs.versions.toml`.
- Use **Kotlin**, **Jetpack Compose** for new UI (Views/XML where the project already uses
  them), Gradle Kotlin DSL, and the **version catalog** for dependencies. Match the project's
  `minSdk` and keep `targetSdk` current with Google Play's requirement.
- Ask before adding any dependency, plugin, or permission; keep Gradle files minimal and
  reviewable.

## Structure

- Follow **Google's recommended architecture**: a UI layer (Compose screens + `ViewModel`
  with `StateFlow`/UI state), an optional domain layer (use cases), and a data layer
  (repositories + data sources). Single-activity with **Navigation Compose** and typed routes.
- Feature modules (`:feature:auth`) and `:core:*` modules (`design`, `network`, `database`) when
  the app is large; otherwise feature packages in one module.
- DI with **Hilt** (or Koin if the project uses it); constructor injection, no service
  locators in business logic.

## State, concurrency, and data

- **Kotlin coroutines and Flow**; collect with `collectAsStateWithLifecycle`; scope work to
  `viewModelScope`; inject dispatchers; never block the main thread or use `GlobalScope`.
- Model UI state as an immutable data class or sealed interface (loading, content, empty, error),
  and one-off events through state or a channel handled once.
- Networking: **Retrofit/OkHttp** (or Ktor) with kotlinx.serialization or Moshi, one client
  with interceptors; map DTOs to domain models.
- Persistence: **Room** with migrations and exported schemas; **DataStore** for settings;
  **Keystore-backed** encrypted storage for secrets. Never plain `SharedPreferences` for tokens.
- Background work: **WorkManager** with constraints; foreground services only with a visible reason.

## UI

- **Material 3** components and theming (`MaterialTheme`, dynamic colour where available), light
  and dark, edge-to-edge with `WindowInsets` handled, **adaptive layouts** with window size
  classes for tablets and foldables, and the predictive back gesture.
- Compose performance: hoist and keep state stable, use `remember`/`derivedStateOf`, stable
  keys in `LazyColumn`, avoid heavy work in composition, and check recomposition counts; add
  **Baseline Profiles** for startup.
- Accessibility: `contentDescription`, `semantics`, touch targets of 48 dp, font scaling in `sp`,
  TalkBack testing; reduce animations per the system setting.
- Use `coil` (or the project's loader) for images, with sizes and placeholders.

## Capabilities and compliance

- Declare only needed permissions; request runtime permissions in context with rationale;
  notifications need `POST_NOTIFICATIONS` on Android 13+ and **channels** (`platform-guidelines.md`).
- Set `android:exported` explicitly, use `FileProvider`, keep `allowBackup` decisions
  deliberate, and complete **Data safety** (`security-privacy.md`).
- Billing through **Google Play Billing**; integrity through **Play Integrity** verified on
  the server when needed.

## Build, test, release

- Build types and **product flavors** for dev, staging, and production with distinct
  application id suffixes; signing configs read from CI secrets or `local.properties`
  (git-ignored), never committed.
- Release builds enable **R8 shrinking** and resource shrinking with tested keep rules; ship an
  **App Bundle**; upload mapping files (`store-release.md`).
- Tests: JUnit with MockK/Turbine and Robolectric for logic, Compose UI tests and Espresso for
  UI, Macrobenchmark for startup and scroll (`testing.md`); lint and `ktlint`/`detekt` in CI.

## Common mistakes to avoid

- Logic in composables or activities; leaking a `Context`/`Activity`; `GlobalScope`; collecting
  flows without lifecycle awareness; exported components by accident; tokens in
  `SharedPreferences`; ignoring process death; unshrunk release builds; wrong `minSdk` and
  `targetSdk` assumptions.

# Mobile architecture

> Part of the `mobile` skill. Read this file for project structure, layers, state, navigation,
> and modularisation. Honour the `## Developer overrides` section of `.developer/project.md`. General code
> structure rules are in `core/code-quality.md`; this file adds what is specific to
> apps.

## 1. Principles

- **Separate UI from logic from data.** A screen shows state and sends events; a view model
  or controller holds state and decisions; a repository hides where data comes from (network,
  database, cache). UI never calls the network or database directly.
- **One direction of data flow.** State flows down, events flow up. Prefer immutable state
  objects and a single source of truth per screen.
- **The device is the source of truth for the UI.** Show local data immediately and refresh in
  the background (see `data-and-networking.md`).
- **Follow the stack's mainstream pattern** instead of inventing one: MVVM or unidirectional
  state on every platform (see the `stack-*.md` files). Consistency beats cleverness.
- Keep it as simple as the app: a small app needs a few well-named folders, not clean-architecture
  ceremony. Add layers when the code asks for them.

## 2. Layers

| Layer | Responsibility | Must not |
|---|---|---|
| **UI** (screens, components) | Render state, forward user events | Contain business rules or call APIs |
| **State holder** (view model, controller, store, bloc) | Hold screen state, handle events, call use cases or repositories | Reference views or platform UI types |
| **Domain** (optional) | Business rules and models used by several screens | Know about UI or storage details |
| **Data** (repositories, data sources) | Fetch, cache, persist, map to domain models | Leak DTOs or database rows to the UI |

Map network and database models to app models at the data boundary.

## 3. Project structure

- Organise **by feature** (`auth/`, `feed/`, `profile/`) with the same inner layout in each, and
  keep shared code in `core/` (design system, networking, storage, utilities).
- Name files by role, one main type per file, and keep screens small by extracting components.
- Keep platform-specific code behind an interface in one place (a `platform/` or native module),
  so the rest stays portable and testable.
- Put configuration (environments, API base URLs, feature flags) in typed config, not scattered
  constants. Keep secrets out of it (see `security-privacy.md`).

## 4. State management

- Use the stack's standard tool and one approach per app (see the stack file). Don't add a
  second state library.
- **Local UI state** (a text field, an expanded panel) stays in the component; **screen state**
  lives in the state holder; **app-wide state** (session, theme, feature flags) lives in a small
  number of injected stores.
- Model screen state explicitly: loading, content, empty, error (with a retry), and offline.
  Don't represent them with scattered booleans.
- Make state restorable: the app may be killed in the background and recreated. Save what the
  user would hate to lose (drafts, scroll position, selected tab) and restore it.

## 5. Navigation

- Use the platform or stack's navigator (stack, tabs, drawer, modal). Define routes in one
  place with typed arguments.
- Keep navigation out of low-level components: they raise events, the screen or state holder
  decides where to go.
- Support **deep links and universal links / app links** from the start for any screen a user
  or notification may open; handle a cold start, a warm start, and a logged-out user.
- Back behaviour must be right: the system back gesture and button do what users expect, and
  state survives rotation and process death.
- Don't build custom navigation chrome that fights the platform (see `platform-guidelines.md`).

## 6. Dependency injection and modules

- Pass dependencies in explicitly (constructor injection) or use the stack's standard DI
  (Hilt/Koin, Provider/Riverpod/get_it, SwiftUI environment, a small container). Avoid global
  singletons that hide dependencies and block testing.
- Split into modules or packages when build time, ownership, or reuse demands it, not before.
  Keep module dependencies pointing inward (features depend on core, never on each other).

## 7. Configuration and environments

- Build flavors or schemes for **dev, staging, and production**, each with its own app id
  suffix, API URL, and keys, so they can be installed side by side.
- Feature flags and remote config for risky changes; ship the code dark, enable it later, and
  keep a kill switch.
- Never ship debug tools, test endpoints, or verbose logging in the production build.

## 8. Errors and logging

- Use typed errors from the data layer, and map them to user-friendly messages in one place.
  Never show raw exceptions or stack traces.
- Log with levels and no personal data or secrets; report crashes and non-fatal errors to a
  crash reporter (see `store-release.md`).

## 9. Sync rules to record

- When an API field or database column changes -> also update the data mapper, domain model,
  state holder, UI, fixtures, and tests.
- When a screen or route is added -> also update the route table, deep-link config, analytics
  event list, and navigation tests.
- When a new permission or capability is used -> also update the manifest or Info.plist, the
  permission rationale text, privacy labels, and the store listing (`store-release.md`).

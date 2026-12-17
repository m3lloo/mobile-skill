# Data and networking

> Part of the `mobile` skill. Read this file for local storage, offline-first design, sync,
> networking, caching, and push data. Honour the `## Developer overrides` section of
> `SKILL.md`. Server-side design is in `../developer/backend.md` and `../developer/database.md`.

## 1. Offline-first by default

- The app must be useful without a network: read from **local storage first**, show it
  instantly, then refresh from the server in the background and update the UI.
- Writes go to local storage and an **outbox queue**; a sync worker sends them when the
  network returns, with retries and backoff. The UI shows pending and failed states.
- Decide per feature what works offline (reading, drafts, creating) and what cannot
  (payments, live data). Tell the user clearly when something needs a connection.
- Detect connectivity with the platform's reachability API, but never trust it alone: a request
  can still fail on "connected" Wi-Fi. Handle timeouts and errors on every call.

## 2. Local storage: pick the right tool

| Data | Use |
|---|---|
| Small settings and flags | Key-value store (UserDefaults, SharedPreferences/DataStore, MMKV, shared_preferences) |
| Secrets, tokens, keys | Keychain (iOS), Keystore-backed encrypted storage (Android); never plain preferences (see `security-privacy.md`) |
| Structured and relational data | SQLite through the stack's standard layer (Core Data/SwiftData/GRDB, Room, WatermelonDB/op-sqlite, drift/sqflite) |
| Large files, images, downloads | The app's cache or documents directory; clean up and respect storage limits |
| Sensitive files | Encrypted files in app-private storage, excluded from backups when needed |

- **Version the schema and write migrations**, test them from every released version, and
  never ship a destructive migration without a backup path.
- Keep the database access off the main thread and behind repositories.
- Exclude secrets and large caches from cloud backup; honour data-deletion requests (`security-privacy.md`).

### Photos, files, and attachments

- Copy a picked or captured file from the temporary cache into app-private storage (documents
  directory) and store only its path or id in the database.
- Delete the file when its record is deleted, and clean up orphaned files; downsample or
  compress large images before saving.
- Exclude large or sensitive media from cloud backup when appropriate, and include it in
  account-deletion and data-export handling.
- Local-only apps (no backend) skip the outbox and sync rules, but still need migrations,
  backup behaviour, and deletion handling.

## 3. Networking

- HTTPS only; set sensible **timeouts**; reuse one configured HTTP client; enable compression
  and HTTP caching.
- Put base URL, headers, auth, retries, and error mapping in **one networking layer**; screens
  never build requests.
- **Retries:** exponential backoff with jitter, only for idempotent or keyed requests; never
  blindly retry a payment or a create. Send **idempotency keys** for writes that must not repeat.
- **Cancel** requests when the screen goes away; **debounce** search-as-you-type; **paginate**
  lists with cursors and prefetch the next page.
- Parse defensively: unknown fields and missing optional fields must not crash the app. Validate
  and map responses at the boundary into app models.
- Handle auth expiry in one place: refresh the token once, queue concurrent requests while
  refreshing, and sign the user out cleanly if refresh fails.
- Version your API and keep the app working against older and newer server versions; support a
  **forced-update** response for unsupported app versions.
- Large uploads and downloads use background transfer APIs, with resume and progress.

## 4. Sync and conflicts

- Give every record a stable id, an updated-at (or version) value, and a deleted flag
  (tombstone) so deletes sync.
- Choose and document a conflict rule: last-write-wins for simple fields, field-level merge,
  or a server-decided result with a user prompt for important data. Never silently lose user edits.
- Sync incrementally (changes since a cursor), not whole tables, and make sync resumable and idempotent.
- Make clock differences harmless: prefer server-assigned timestamps and versions.

## 5. Caching and images

- Cache responses with expiry and a size cap; show stale data with a "last updated" cue while
  refreshing, and invalidate on logout and on user-visible changes.
- Use the stack's image library with disk and memory caches, downsampling, placeholders, and
  correct handling of lists; clear the cache on logout when it holds personal data.

## 6. Push and real-time data

- Use push to **signal** that something changed and fetch details over the authenticated API;
  keep payloads small with no secrets (`platform-guidelines.md`).
- For live data use WebSocket/SSE/real-time services in the foreground only; reconnect with
  backoff, resume from the last event id, and close connections when backgrounded.

## 7. Privacy of stored and sent data

- Store and send the minimum; never log request bodies, tokens, or personal data; strip
  personal data from analytics and crash reports (see `security-privacy.md`).
- Provide data export and deletion where the law or store requires it (`../developer/legal.md`).

## 8. Sync rules to record

- When an API response shape changes -> also update the DTO, mapper, local schema and
  migration, fixtures, contract tests, and the minimum supported API version.
- When a table or column is added -> also add a migration, test it from the oldest released
  version, and update backup and deletion rules.
- When a new write operation is added -> also add it to the outbox, retries, idempotency key,
  conflict rule, and offline UI state.

# Backend

> Part of the `mobile` skill (core engineering rules). Read this file for APIs, services, authentication, jobs,
> caching, webhooks, and server-side logic. It is stack-agnostic: use the project's own
> language, framework, and libraries. Security details live in `../security-privacy.md`; data in
> `database.md`; running it in `deploy.md` and `observability.md`.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. Structure

- Layers: transport (routes/controllers/handlers) → service (business rules) → repository
  (data access). Handlers parse and validate input, call a service, and shape the response;
  they hold no business logic. Services know nothing about HTTP.
- One module per domain (`orders`, `billing`, `auth`). Share code through small, explicit
  modules, not a giant `utils`.
- Configuration comes from the environment (validated at startup, failing fast with a clear
  message), never from hardcoded values. Provide `.env.example`.
- Pass dependencies in explicitly; keep side effects at the edges so logic stays testable.

## 2. API design

- Model resources and use the right verbs and status codes (`201` create, `204` empty,
  `400` bad input, `401` unauthenticated, `403` forbidden, `404` missing, `409` conflict,
  `422` validation, `429` rate limited, `5xx` our fault). Never return `200` with an error body.
- One consistent error format with a stable machine-readable code, a human message, and a
  request id (RFC 9457 problem details is a good default). Never leak stack traces or internals.
- Version the API (`/v1` or a header) and never break a released version without a major bump
  and a deprecation notice. Additive changes only within a version.
- Lists are always paginated (cursor-based for big or changing data), filterable, and
  sortable with a documented, bounded page size. Return totals only when cheap.
- Make unsafe retries safe: accept an `Idempotency-Key` on payments, orders, and other
  creates; make `PUT` and `DELETE` idempotent.
- Document the API with an OpenAPI (or equivalent) spec kept in the repo and in sync with
  the code; generate clients or types from it where possible.
- Use consistent naming, ISO 8601 UTC timestamps, string or integer minor units for money
  (never floats), and opaque IDs.
- Support CORS with an explicit allow-list, never `*` with credentials.

## 3. Validation and errors

- Validate every input at the boundary against a schema (type, size, range, format, enum);
  reject unknown or oversized input. Validate again in the domain for business rules.
- Use typed or domain errors inside, and translate them to HTTP in one place.
- Fail loudly with useful messages; never swallow errors or return partial success silently.
- Set timeouts on every outbound call, retry only idempotent calls with exponential backoff and
  jitter, and use a circuit breaker for flaky dependencies. Degrade gracefully when optional
  services are down.

## 4. Authentication and authorization

- Prefer a proven provider or library over writing auth yourself (OIDC/OAuth 2.1, a managed
  identity service, or the framework's built-in auth). Ask before adding one.
- Passwords: hash with Argon2id or bcrypt with a proper cost; never store or log them; check
  against breached-password lists; rate-limit and lock out guessing; support MFA.
- Sessions: secure, HTTP-only, SameSite cookies; short-lived access tokens with rotating
  refresh tokens when using JWTs; revoke on logout, password change, and compromise.
- **Authorize every request on the server, per object**, not just per route. Check that
  this user may touch this record (prevents IDOR/BOLA). Default deny; least privilege;
  roles and permissions in one place.
- Never trust client-side checks, hidden fields, or user-supplied IDs and roles.

## 5. Background jobs and queues

- Move slow, retryable, or scheduled work out of the request path.
- Jobs must be **idempotent** and safe to run twice; pass IDs, not whole objects.
- Retry with backoff, cap attempts, and send failures to a dead-letter queue with an alert.
- Log job id, attempts, and duration; expose queue depth as a metric.
- Schedule recurring jobs in one place, with locking so two instances don't run the same one.

## 6. Caching

- Cache only measured hot spots. Decide what, where (memory, Redis, CDN), TTL, and how it is
  invalidated before adding it. "There are only two hard things."
- Never cache per-user data in a shared cache without the user in the key. Never cache
  secrets or unauthorized responses.
- Use HTTP caching (`ETag`, `Cache-Control`) for public and static responses.

## 7. Webhooks and integrations

- Verify signatures and timestamps on incoming webhooks; reject replays; respond fast and
  process asynchronously; make handlers idempotent by event id.
- Sending webhooks: sign them, retry with backoff, and give users delivery logs.
- Wrap each third-party API in one small client module with timeouts, retries, and
  error mapping, so the rest of the code never sees vendor details.
- Keep API keys server-side only and out of the repo.

## 8. Files, uploads, and email

- Validate type (by content, not extension), size, and count; store outside the web root or
  in object storage; random file names; scan if the product needs it; serve downloads with
  safe headers. Use pre-signed URLs for large uploads.
- Send email through a provider with SPF, DKIM, and DMARC set up; queue sends; include
  unsubscribe for marketing mail (see `legal.md`).

## 9. Operations basics

- Expose `/health` (liveness) and `/ready` (readiness, checks dependencies).
- Handle shutdown signals: stop accepting requests, finish in-flight work, close connections.
- Rate-limit by user, key, and IP; set request size limits; protect expensive endpoints.
- Log with request ids and no secrets or personal data (`observability.md`).
- Keep the service stateless so it can scale horizontally.

## 10. Sync rules to record

- When an endpoint, request, or response changes → also update the OpenAPI spec, generated
  clients and types, contract tests, frontend callers, and the docs.
- When a model gets a new field → also update serializers, validation, migrations
  (`database.md`), exports, reports, search, seeds, and tests.
- When a permission or role changes → also update the authorization checks, the UI that shows
  or hides actions, and the access tests.

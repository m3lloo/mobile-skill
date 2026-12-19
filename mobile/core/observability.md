# Observability: logs, errors, metrics, alerts, incidents

> Part of the `mobile` skill (core engineering rules). Read this file for logging, error tracking, monitoring,
> alerts, health checks, and incident handling. Use the project's own tools; ask before
> adding any package or service (see `../SKILL.md`, Boundaries).
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

The goal: when something breaks at 3 a.m., a person can tell **what happened, to whom, and
why** within minutes, without exposing anyone's private data.

## 1. Logging

- **Structured logs** (JSON) with a timestamp (UTC), level, message, service, environment,
  version, and a **request or correlation id** carried across services and jobs.
- Levels mean something: `error` (needs attention), `warn` (unexpected but handled), `info`
  (business events), `debug` (off in production by default).
- Log events and decisions, not noise: one line per request at the edge, key state changes,
  failures with context (ids, not objects), and outbound call outcomes with duration.
- **Never log** secrets, tokens, passwords, full card numbers, session ids, or personal data
  (emails, names, addresses, phone numbers, health or financial details). Mask or hash when
  an identifier is needed. This also serves `legal.md`.
- Log errors once, where they are handled, with the stack trace; don't log and rethrow at
  every layer.
- Set retention and access: keep logs only as long as needed, restrict who can read them.
- Local development stays readable (pretty print); production stays structured.

## 2. Error tracking

- Capture unhandled exceptions and rejected promises in every runtime (server, browser,
  mobile, workers) with release version, environment, request id, and (non-personal) user
  context.
- Group by root cause, scrub sensitive fields before sending, rate-limit duplicates, upload
  source maps privately.
- Every error shown to users is friendly and carries a reference id they can quote (see the
  500 page in `../ui-design.md`); the stack trace stays server-side.
- Treat new errors after a release as a release signal: check them first (`deploy.md`).

## 3. Metrics

- Track the **golden signals**: latency (p50, p95, p99), traffic, errors, and saturation
  (CPU, memory, connections, queue depth, disk).
- For services use RED (rate, errors, duration); for resources use USE (utilisation,
  saturation, errors).
- Add business metrics that matter: sign-ups, checkouts, jobs completed, emails sent.
- Keep label cardinality low (never user ids or raw URLs as labels).
- Frontend: real-user Core Web Vitals (LCP, INP, CLS), JS errors, and failed requests.

## 4. Tracing

- Use OpenTelemetry (or the platform's tracing) for multi-service or slow-request
  investigation: one trace id from the browser or edge through services, queues, and the
  database. Sample sensibly; never put personal data in span attributes.

## 5. Health checks and uptime

- `/health` (is the process up) and `/ready` (are dependencies reachable), cheap and
  unauthenticated but not leaking details.
- External uptime checks on the user-facing journey (not only the home page) from more than
  one region, plus certificate and domain expiry checks.
- A public or internal **status page** for incidents and maintenance (see the maintenance
  page in `../ui-design.md`).

## 6. Alerts

- Alert on **symptoms users feel** (error rate, latency, failed checkouts, queue backlog),
  not every cause. Every alert is actionable, has an owner, and links to a runbook.
- Use SLOs (for example 99.9% of requests succeed under 500 ms) and alert on error-budget
  burn. Page for urgent, ticket for slow-burn, never page for noise.
- Review noisy alerts weekly; delete or fix any that were ignored.
- Cover: error spikes, latency, saturation, failed jobs and dead-letter growth, backup
  failures, expiring certificates, unusual auth failures, and spend.

## 7. Dashboards

- One overview per service: traffic, errors, latency, saturation, recent deploys marked on
  the graphs, and dependency health. Keep dashboards few and useful.

## 8. Audit logs

- For sensitive actions (login, permission changes, data export or deletion, payments, admin
  actions) keep an append-only audit trail: who, what, when, from where, and the outcome.
  Protect it from tampering and apply retention rules.

## 9. Incidents and runbooks

- Keep a `docs/runbook.md`: how to deploy, roll back, restart, scale, restore a backup,
  rotate secrets, and where the dashboards and logs are.
- Incident steps: **detect, assess severity, communicate, mitigate (roll back first, debug
  later), resolve, review.** Name an incident lead, post updates on a schedule, and keep a
  timeline.
- After a significant incident write a short **blameless post-mortem**: impact, timeline,
  root cause, what worked, what didn't, and dated action items with owners.
- Security or data incidents follow `legal.md` (breach notification deadlines) and `../security-privacy.md`.

## 10. Sync rules to record

- When a new service, queue, job, or external dependency is added → also add its logs,
  metrics, health check, alerts, and runbook entry.
- When an endpoint or flow is added → also cover it in dashboards, uptime checks, and error
  tracking, and make sure it logs a request id.
- When a log line starts including new data → also check it for personal data and secrets.

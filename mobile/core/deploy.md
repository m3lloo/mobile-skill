# Deploy and environments

> Part of the `mobile` skill (core engineering rules). Read this file for environments, hosting, deploys,
> rollbacks, secrets, and infrastructure. Never deploy, change production config, or install
> anything without the user's approval (see `../SKILL.md`). CI and versioning are in
> `git-and-releases.md`.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. Environments

- At least **dev** (local), **staging** (production-like, safe to break), and **production**.
  Small projects may skip staging, but say so and keep parity in mind.
- Staging mirrors production: same runtime versions, same build, same kind of database and
  services, with fake or anonymised data (never copied personal data).
- Differences between environments live only in configuration, never in code branches.
- Pin runtime and dependency versions (lockfiles, `.nvmrc` or equivalent) so every
  environment builds the same thing.

## 2. Configuration and secrets

- Follow the twelve-factor way: configuration from environment variables, validated at
  startup, with a clear failure message. Keep `.env.example` complete; never commit `.env`.
- Secrets live in a secrets manager or the host's secret store (CI secrets, the cloud's
  vault), never in the repo, images, logs, or client bundles. Public variables such as
  `EXPO_PUBLIC_*` ship inside the app and are not secret.
- Use separate credentials per environment, least privilege, and rotate on a schedule and on
  any suspected leak. Document how to rotate in the runbook (`observability.md`).
- If a secret was ever committed, treat it as compromised: rotate it, then clean the history
  only with the user's approval.

## 3. Build once, deploy many

- Build one artifact per commit (a bundle, a package, or an image), version it with the
  release version and commit hash, and promote the **same artifact** through staging to
  production.
- Builds are reproducible and run in CI, not on a laptop. Keep build output out of git.

## 4. Release strategy

- Prefer zero-downtime releases: **rolling**, **blue/green**, or **canary** with a small
  share of traffic first. Use feature flags to decouple deploy from release for risky changes.
- Order matters: run backward-compatible database migrations first (`database.md`), then
  deploy code, then clean up in a later release.
- **Always have a rollback:** redeploy the previous artifact, and know how to disable a
  feature flag. Rehearse it. Migrations must not make rollback impossible.
- After every deploy run a **smoke test** of the critical journey and watch errors and
  latency for a set period; roll back first, debug later if they regress
  (`observability.md`).
- Announce maintenance windows and breaking changes ahead of time.

## 5. Hosting choices

Match the host to the project and ask the user; don't assume a vendor.
- Static sites and front ends: a static host or CDN (Cloudflare Pages, Netlify, Vercel,
  GitHub Pages, S3 plus a CDN).
- Apps and APIs: a managed platform (Render, Fly.io, Railway, Heroku-style, Cloud Run, App
  Service, Elastic Beanstalk) before raw servers or Kubernetes.
- Self-managed VMs or Kubernetes only when the team can operate them. Keep it simple until
  scale or compliance needs more.
- Managed databases over self-hosted ones; managed queues and storage where available.
- Consider region (users and `legal.md` data-residency), cost, backups, and exit options.

## 6. Infrastructure as code

- Define infrastructure in code (Terraform, Pulumi, CloudFormation, or the platform's config
  file), reviewed like application code. No hand-clicked production changes.
- Keep state remote and locked; separate environments; tag resources; set budgets and cost
  alerts.

## 7. Domains, TLS, and the edge

- HTTPS everywhere with automatic certificate renewal and an expiry alert; HSTS once stable.
- Correct DNS (A/AAAA/CNAME), `www` and apex handling, redirects, and email records (SPF,
  DKIM, DMARC) when sending mail.
- Put a CDN and caching in front of static assets; set security headers (CSP,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Rate limiting and a WAF for public endpoints where the risk calls for it.

## 8. Reliability and cost

- Health and readiness checks gate traffic; autoscale or at least run more than one
  instance for anything important.
- Automated backups with restore tests (`database.md`); define recovery time and point goals.
- Set resource limits, timeouts, and budgets; review cost monthly and delete unused
  resources.

## 9. Release checklist

- CI green; version bumped; changelog written; migrations reviewed and backed up.
- Secrets and env vars present in the target environment.
- Rollback path known; feature flags ready.
- Docs and legal pages updated if data or third parties changed (`legal.md`).
- Smoke test and monitoring plan ready; the right people informed.

## 10. Docker (optional: only if the user wants it)

Never add Dockerfiles or compose files, assume Docker is installed, or call it required unless the
user asks. It helps with the app's backend, not with building iOS apps. If they want it:

- Ask the goal (local development, a production image, or both) and explain each file as you add it.
- Pin base image versions, use a multi-stage build, run as a non-root user, and add a health check.
- Never put secrets in the image, build args, or compose file, and never copy `.env` into it. Add a
  `.dockerignore` (`node_modules`, `.git`, `.env`, build output, logs).
- Keep data in volumes; warn before `docker compose down -v`, which deletes it.
- Document the commands in the README and update CI if it builds the image.

## 11. Sync rules to record

- When a new env var, secret, service, or port is added → also update `.env.example`, the
  deploy config, CI secrets, the runbook, and (if used) `compose.yaml`.
- When the runtime or dependency version changes → also update the version pin file, CI, the
  build config, and (if used) the Dockerfile base image.
- When the database schema changes → also check the migration order in the deploy steps.

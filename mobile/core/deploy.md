# Deploy and environments

> Part of the `mobile` skill (core engineering rules). Read this file for environments, hosting, deploys,
> rollbacks, secrets, and infrastructure. Never deploy, change production config, or install
> anything without the user's approval (see `../SKILL.md`, Boundaries). CI and versioning are in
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
  vault), never in the repo, images, logs, or client bundles. Only `PUBLIC_`-style variables
  reach the browser, and they are not secret.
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

**Docker is optional.** Never add Dockerfiles or compose files, never assume Docker is
installed, and never describe Docker as required. Raise it only if the user asks, or if the
project truly can't run without it (then ask first). If the user wants to run in Docker, the
AI **teaches them how to set it up** step by step, at their pace, and asks before installing
or running anything.

**Teaching flow**
1. **Ask the goal:** a consistent local dev environment, a production image, or both? And
   which operating system (Windows, macOS, Linux)?
2. **Explain the five ideas in plain words:** an *image* is a packaged recipe; a *container*
   is a running copy of it; a *volume* keeps data outside the container; a *network* lets
   containers talk; *Compose* starts several together from one file.
3. **Check and install:** ask the user to run `docker --version` and `docker compose version`.
   If missing, point to Docker Desktop (Windows needs WSL 2 turned on; macOS and Linux have
   their own installers) or Docker Engine on Linux, with the official docs link. Explain what
   it installs and let the user do or approve the install. Never install it silently.
4. **Create the files together,** explaining each line:
   - `Dockerfile`: pinned base image, **multi-stage build** (build stage, then a small runtime
     stage), copy dependency files first for layer caching, install production dependencies,
     run as a **non-root user**, expose the port, add a `HEALTHCHECK`, set `CMD`.
   - `.dockerignore`: `node_modules`, `.git`, `.env`, build output, logs, local data.
   - `compose.yaml`: the app plus its database or cache; `ports`, `env_file`, named
     `volumes` for data, `depends_on` with health conditions, and a dev override for hot
     reload (bind-mount the source and run the dev server).
5. **Teach the commands** and have the user try each: `docker compose build`,
   `docker compose up -d`, `docker compose ps`, `docker compose logs -f app`,
   `docker compose exec app sh`, `docker compose down` (and `down -v` only to wipe data,
   with a warning), `docker system prune` carefully.
6. **Verify together:** open the app, check the logs, run the tests inside the container, and
   confirm the data survives a restart.
7. **Document it:** add a short "Run with Docker" section to the README (prerequisites,
   commands, ports, how to reset), update `.env.example`, `.gitignore`, and the CI workflow
   if it builds the image (`git-and-releases.md`, `docs.md`).

**Rules for good Docker files**
- Pin image versions (tags, ideally digests); use small, maintained bases.
- No secrets in the image, build args, or compose file; pass them at runtime from the
  environment or a secrets store. Never copy `.env` into the image.
- One process per container; logs to stdout and stderr; handle shutdown signals.
- Keep data in volumes, not the container filesystem. Don't run databases in containers in
  production unless the team can operate them; prefer a managed database.
- Scan images for vulnerabilities (for example Trivy) in CI when the project uses images.

**Common problems to help with:** port already in use; file permission errors with volumes;
Windows line endings breaking shell scripts (`.gitattributes` with `eol=lf`); slow file
watching on Windows and macOS bind mounts (use WSL 2 paths or polling); out-of-memory with
WSL (limit in `.wslconfig`); stale layers (`--no-cache`); the container can't reach
`localhost` services on the host (use `host.docker.internal` or compose service names).

**Not wanted?** Remove the files, mention it in the README, and move on. Docker is never a
condition for using the rest of this skill. When `../security-privacy.md` recommends a disposable
container for an audit, it is a recommendation, not a requirement.

## 11. Sync rules to record

- When a new env var, secret, service, or port is added → also update `.env.example`, the
  deploy config, CI secrets, the runbook, and (if used) `compose.yaml`.
- When the runtime or dependency version changes → also update the version pin file, CI, the
  build config, and (if used) the Dockerfile base image.
- When the database schema changes → also check the migration order in the deploy steps.

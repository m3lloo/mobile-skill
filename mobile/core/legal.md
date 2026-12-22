# Legal, privacy, and project essentials

> Part of the `mobile` skill (core engineering rules). Read this file **at project start (once), when a change
> really adds personal data, a third-party service, accounts, or payments**, or when the user
> asks for a privacy policy, terms, cookie banner, or any legal or compliance page. Do not
> load it for ordinary tasks that touch none of these. The AI **creates these files in the user's project**, drafted from what
> the project actually does.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

**These are drafts, not legal advice.** Say so in your report, and recommend a lawyer review
before launch, especially for payments, health, finance, children, or regulated industries.

## 1. How to produce them

1. **Scan the project first, then decide which laws apply (section 1A).** Find what it really does: forms and signup, auth, cookies and
   local storage, analytics and ads, error tracking, email and SMS, payments, file uploads,
   maps, chat, embeds, social login, AI or other third-party APIs, databases and hosting
   regions, user-generated content, and any data about children. List each data type, why it
   is collected, where it is stored, who receives it, and how long it is kept.
2. **Ask once** for what the code cannot tell you: legal owner or business name, contact email
   (privacy and legal), country or jurisdiction and target audiences, whether it serves
   children or EU/UK/California users, and retention periods. If the user skips a field, use a
   visible placeholder such as `[Company Legal Name]`; never invent a company name, address,
   registration number, tax id, phone, or DPO. List every placeholder left in the report.
3. **Write from facts.** Every statement must match the code. Do not promise "we never sell
   data" or "bank-level security" unless true and verifiable. Name the real third parties
   (processors and sub-processors) the project uses.
4. **Put them in the project** (section 2), show them in the UI (section 3), and add the
   sync rules (section 5) so they stay current.
5. Each document has a title, an **effective date** and **last updated** date, a short plain-
   language summary at the top, clear headings, and a contact section. Write plainly; avoid
   legalese. Keep a version note at the bottom.

## 1A. Work out which laws apply (do this before writing anything)

Do not assume. Decide from evidence about **this** system, and write the result down.

**Step 1: collect the facts** (from the code first, then ask the user for the rest):
- **Where the business is:** legal entity country, where it operates, and where staff and
  hosting are.
- **Where the users are:** target markets and where users actually come from. Evidence in the
  code: languages and locale files, currencies, shipping countries, country-specific domains,
  payment providers and the countries they serve, phone formats, time zones, analytics
  regions, and hosting regions. Ask which countries the user wants to serve, and whether
  anyone can sign up from anywhere.
- **What data:** ordinary personal data, and especially sensitive data: health, biometrics,
  precise location, financial or card data, government IDs, race, religion, politics, sexual
  life, children's data, or credentials.
- **Who the users are:** consumers (B2C), businesses (B2B), children, students, patients,
  employees.
- **Features:** accounts, payments or subscriptions, marketing email or SMS, cookies and
  trackers, user-generated content, a marketplace, AI or automated decisions, file uploads,
  location, messaging, reviews, or an API.
- **Sector and scale:** health, finance, education, government, telecom, critical
  infrastructure, and rough size (users, revenue, volume of data), which set thresholds.

**Step 2: map the facts to laws** with this table. A law is a candidate when its trigger is
met; the AI marks each one **Applies**, **Likely**, **Possible**, or **Does not apply**, with
the evidence.

| Law or standard | Usually triggered by |
|---|---|
| **GDPR** (EU/EEA) | The business is in the EU, or the service targets or monitors people in the EU |
| **UK GDPR, DPA 2018, PECR** | Same, for the UK; PECR covers cookies and marketing email |
| **Swiss FADP** | Users or business in Switzerland |
| **ePrivacy / cookie rules** | Cookies or trackers on devices of EU/UK users |
| **CCPA / CPRA** (California) and **other US state privacy laws** (Virginia, Colorado, Connecticut, Texas, and more) | California or other state residents, and the law's size or data thresholds |
| **COPPA** and children's design codes (US, UK Age-Appropriate Design Code, California) | The service is directed to, or knowingly collects from, children |
| **CAN-SPAM, TCPA** | Marketing email or SMS to US users |
| **HIPAA, GLBA, FERPA, BIPA, state health-data laws** | Health, financial, education, or biometric data in the US |
| **PIPEDA, CASL, Quebec Law 25** | Canadian users or business |
| **LGPD** | Brazilian users or business |
| **Philippines Data Privacy Act of 2012** | Philippine users or business (check NPC registration and breach rules) |
| **Singapore PDPA, Australia Privacy Act, Japan APPI, South Korea PIPA, India DPDP Act, China PIPL, Thailand PDPA, Malaysia PDPA, Indonesia PDP Law, UAE and Saudi PDPL, Turkey KVKK, South Africa POPIA, Kenya and Nigeria data laws** | Users or business in that country |
| **EU AI Act** | AI features that fall in a regulated risk class, or that generate content shown to people |
| **EU Digital Services Act** | Hosting or platform services with user content in the EU |
| **EU Accessibility Act, ADA / Section 508, WCAG** | Consumer-facing services in the EU, or public sites and apps in the US |
| **Consumer protection and distance-selling rules** (EU Consumer Rights Directive, FTC, local law) | Selling to consumers: refunds, withdrawal periods, price display, reviews |
| **PCI DSS** (an industry standard, not a law) | Card data is stored, processed, or transmitted (prefer a processor that keeps you out of scope) |
| **DMCA / copyright safe harbour** | User-generated or hosted content |
| **NIS2, Cyber Resilience Act, DORA** | Essential or important entities, products with digital elements, or financial entities in the EU |

The table is a starting point, not the full list: add any other law that fits the facts, for
example a sector regulator or a country not named.

**Step 3: verify.** Laws change and thresholds move. When a web or search tool is available,
check each candidate against the official source (the regulator or legislation site) and note
the link and the date checked. If no tool is available, say the result is from general
knowledge and **unverified**. Never state a threshold or deadline you have not verified.

**Step 4: write it down** in `docs/legal/applicable-laws.md` (an internal working note, not a
public page): the facts gathered, the law table with status and evidence, the obligations that
follow (for example appoint a representative or DPO, register with a regulator, use transfer
safeguards, keep records of processing, run an impact assessment, honour a deletion deadline),
the open questions, the date, and who confirmed it. Ask the user to confirm the list before
the documents are finalised.

**Step 5: tailor the output.** Add region-specific sections only for laws that apply (for
example a notice for California residents, EU/UK representative details, transfer mechanisms,
regulator names and complaint routes, legal basis tables, the children's age limit for that
country). Do not add boilerplate for laws that do not apply.

**Step 6: when unsure,** build to the strictest common baseline (GDPR-style: consent before
non-essential tracking, data minimisation, full user rights) and flag it as a choice, instead of
leaving a gap. Never claim compliance; say "designed to support" the listed laws.

**Step 7: re-check on change.** Redo this section when the project enters a new country, collects
a new category of data (especially sensitive or children's), adds AI, payments, or marketing
messaging, grows past a regulatory threshold, or changes its business model. Add the sync rule in
section 5 so this happens on every push.

## 2. What to create (include what the system needs, skip what it doesn't)

**Minimum set for a tiny project** (a library, script, or personal tool with no users' data):
`LICENSE`, `README.md`, and `SECURITY.md` only. Add the policy pages below as soon as the
project collects personal data, sets cookies, or has accounts or payments. Don't create all
twelve documents by default.

Source of truth as Markdown in `docs/legal/`, rendered by the app at the public routes below
(or copied into `public/` for static sites). Create the ones that apply:

| Document | File | Route | When |
|---|---|---|---|
| **Privacy Policy** | `docs/legal/privacy-policy.md` | `/privacy` | Always, if any personal data or cookies exist |
| **Terms of Service** | `docs/legal/terms-of-service.md` | `/terms` | Accounts, purchases, or user content |
| **Cookie Policy** | `docs/legal/cookie-policy.md` | `/cookies` | Any cookies, local storage, or trackers |
| **Acceptable Use Policy** | `docs/legal/acceptable-use.md` | `/acceptable-use` | User content, community, uploads, APIs |
| **Refund / Returns / Shipping Policy** | `docs/legal/refund-policy.md` | `/refunds` | Payments, subscriptions, or physical goods |
| **Data Retention and Deletion** | `docs/legal/data-retention.md` | linked from privacy | Any stored user data |
| **Sub-processors list** | `docs/legal/subprocessors.md` | `/subprocessors` | B2B or when a DPA is offered |
| **Data Processing Agreement (template)** | `docs/legal/dpa-template.md` | on request | B2B SaaS handling customer data |
| **Accessibility Statement** | `docs/legal/accessibility.md` | `/accessibility` | Public sites and apps (a statement helps even where not legally required) |
| **DMCA / Copyright notice** | `docs/legal/copyright.md` | `/copyright` | User-generated or hosted content |
| **Disclaimer / Medical, financial, AI notices** | `docs/legal/disclaimer.md` | `/disclaimer` | Advice-like, health, finance, or AI output |
| **Security contact** | `/.well-known/security.txt` | same | Any public service |

Privacy Policy must cover: who we are and how to contact us; what data is collected and how
(provided, automatic, from third parties); why (purposes) and the legal basis where required;
who it is shared with and why (processors, legal requests, business transfer); cookies and
tracking; international transfers and safeguards; how long it is kept; security measures in
general terms; **user rights** (access, correction, deletion, export, objection, withdrawing
consent, opting out of sale or sharing, complaint to the regulator) and how to use them; children's
privacy; automated decision-making and AI use (only if the product has them); changes to the policy; and a contact for requests.
Tune it to the laws found in section 1A: include only the rights, notices, and regulator
details that apply, and say which laws you assumed in the report for the user to confirm.

Terms of Service must cover: acceptance and eligibility (age); the account and its security;
what the service is and may change; payments, renewals, and cancellation where relevant;
acceptable use; user content and the licence the user grants; intellectual property;
third-party services; disclaimers and limits of liability; termination; governing law and
dispute resolution (a placeholder for the user's jurisdiction); changes; and contact.

## 3. What to build in the product

- **Links** to Privacy, Terms, Accessibility, and Contact in the app's account or settings area,
  and in the footer of any website it has. Links work and the pages render in the design
  system (see `../ui-design.md`), are readable and printable, and have a table of contents when long.
- **Sign-up and checkout consent:** an unchecked checkbox where explicit agreement is needed, or
  clear "By continuing you agree to the Terms and Privacy Policy" text with working links where
  it is not; pick one consistently and record what was accepted, which
  version, and when. Marketing email is a separate, unticked opt-in.
- **Consent prompt** (a cookie banner on a website, an in-app consent screen for SDKs) only when non-essential cookies or trackers exist, and where the
  law needs it (opt-in before tracking is required in the EU/UK and similar regimes; some
  regions only require notice and an opt-out). When opt-in applies:
  - Nothing non-essential (analytics, ads, embeds that set cookies) loads **before** consent.
  - "Accept", "Reject all" (equally easy and equally prominent), and "Manage choices" with
    categories (necessary, preferences, analytics, marketing) and plain descriptions.
  - Honour the Global Privacy Control signal (required in some US states, good practice elsewhere); remember the choice; let users change it later
    from the app's settings or a website footer link; re-ask when the categories change.
  - Prefer privacy-friendly, cookieless analytics when it meets the need.
- **User data rights in the product:** an account page to view and edit data, **export my data**
  (machine-readable), **delete my account** (with confirmation, a clear timeline, and real
  deletion or anonymisation including backups on their schedule), and a contact route for
  requests. Log and answer requests within the **shortest deadline of the laws that apply** (verify it; one month under GDPR, 45 days under CCPA, and some laws are shorter).
- **Children:** if the product may be used by children, add an age gate or parental flow, and
  do not collect more than needed; otherwise state a minimum age in the Terms.
- **Data minimisation:** collect only what a feature needs; no unnecessary fields; do not log
  secrets or personal data; mask personal data in logs and error reports.
- **Breach readiness:** a short `docs/legal/incident-response.md` (who decides, who is told, how
  fast) and a security contact; never hide an incident.
- **Third parties:** load only what is declared in the policy; each new tracker, SDK, font
  host, map, or embed means updating the policy and the cookie banner.
- **Email:** unsubscribe link and the sender's real contact details in marketing mail.

## 4. Repository and project essentials

Create what is missing; never overwrite a file that exists without asking. Fill from facts
and ask for anything unknown.

- `LICENSE` (ask which licence; do not choose for the user; default suggestion MIT for open
  source, or "All rights reserved" for private projects) and a `NOTICE`/third-party licences
  file when dependencies require attribution.
- `README.md` (see `docs.md`), `CHANGELOG.md`, `.gitignore`, `.env.example`.
- `SECURITY.md`: how to report a vulnerability privately, supported versions, response time;
  plus `/.well-known/security.txt` for a public service.
- `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md` for projects that accept contributions.
- `.github/`: `ISSUE_TEMPLATE/` (bug, feature), `pull_request_template.md`, `CODEOWNERS`,
  `dependabot.yml` or equivalent, and the CI workflows from `git-and-releases.md`.
- `.editorconfig`, a runtime version file (`.nvmrc`, `.python-version`, or `rust-toolchain`),
  and a lint and format config for the stack.
- `docs/`: architecture overview, runbook (deploy, rollback, backups, on-call basics),
  and a decision log when decisions matter.
- Only if the project also has a website (for example to host the policy pages): `robots.txt`,
  `sitemap.xml`, favicon and web manifest, custom 404 and error pages, correct `lang` and meta tags, and security headers (CSP,
  HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Operations: health check endpoint, backups with a tested restore, monitoring and alerts,
  structured logs, rate limiting, and a status or maintenance page.

## 5. Keep them current (sync rules)

Legal documents go stale the moment the product changes. On every push, check whether the
change touches data or third parties, and if so update the documents, the cookie banner, the
"last updated" date, and the changelog in the same change.

Add these to the **Sync registry** in `.developer/project.md`, adapted to the project's
real paths:

- When a form field, table, or API starts collecting a new kind of personal data → also update
  the Privacy Policy data list, the retention rules, the export and delete features, and tests.
- When a third-party service, SDK, tracker, font host, embed, or payment provider is added or
  removed → also update the Privacy Policy, Cookie Policy, sub-processors list, and the
  consent banner categories.
- When a cookie or local-storage key is added → also update the Cookie Policy and banner.
- When pricing, billing, plans, or cancellation change → also update the Terms and Refund Policy.
- When user-generated content, uploads, or a public API is added → also update the Terms and
  Acceptable Use Policy.
- When the project targets a new country or region, collects a new category of sensitive or
  children's data, adds AI, payments, or marketing messages, or grows a lot → also redo the
  applicable-law check (section 1A), update `docs/legal/applicable-laws.md`, and update every
  legal page and region notice it changes.
- When the company name, address, or contact email changes → also update every legal page,
  `SECURITY.md`, the footer, and `security.txt`.
- When a material change is made to a policy → bump its version and "last updated" date, and
  tell users of material changes (email or in-app notice) as the law requires.

## 6. Boundaries

- Never invent facts, certifications ("GDPR compliant", "SOC 2", "HIPAA"), registrations, or
  legal entities. Claim only what the user confirms.
- Never present a law as applying without the evidence and the date checked (section 1A);
  "Likely" and "Possible" are fine when labelled. Never claim compliance.
- Never copy another company's policy word for word; write from this project's facts.
- Do not hide tracking, dark-pattern a consent banner, or make rejecting harder than accepting.
- Do not collect or store personal data the product does not need to function.
- Ask before adding any package for consent or analytics (see `../SKILL.md`).
- In the final report list: the documents created, the placeholders still to fill, the laws
  assumed, and a reminder to have a lawyer review before launch.

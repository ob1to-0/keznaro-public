# Keznaro — Public Product Showcase

**Keznaro** is an international team workspace and case-championship platform. Teams form rosters and submit validated solutions; verified organizations and agencies publish versioned rules and results; experts evaluate assigned work in named or anonymous mode.

- **Live platform:** [keznaro.com](https://keznaro.com)
- **Current platform release:** `1.6.0`
- **Public support contact:** `support@keznaro.com`
- **Documentation:** [Architecture Overview](ARCHITECTURE.md) · [Security Policy](SECURITY.md) · [Distribution](DISTRIBUTION.md) · [License](LICENSE)

> **Scope notice:** This public repository contains the standalone interactive UI showcase, public architecture/security overview, and distribution notices. The complete production backend, database migrations, deployment manifests, and operational tooling are maintained in a separate private repository.

---

## Live Platform Preview

| Dark theme (`1440×900`) | Light theme (`1440×900`) |
| --- | --- |
| ![Keznaro welcome page in dark theme](docs/screenshots/keznaro-welcome-dark.png) | ![Keznaro welcome page in light theme](docs/screenshots/keznaro-welcome-light.png) |

<details>
<summary>Mobile responsive preview (<code>390×844</code>)</summary>

<p align="center">
  <img src="docs/screenshots/keznaro-welcome-mobile.png" alt="Keznaro welcome page on mobile" width="320" />
</p>

</details>

---

## What Keznaro 1.6.0 Supports

- **Accounts & access control** — email verification, password recovery, authenticator MFA, optional Google OAuth2 sign-in & registration, and server-enforced session boundaries.
- **Teams & discovery** — team recruitment, invitations, leadership transfer, company discovery, side-by-side comparison, and `.ics` stage schedule exports.
- **Verified organizations, agencies & international plans** — organization verification, owner recovery, scoped staff roles, bilateral client-agency invitations, reusable templates, per-event delegation, public `/pricing` tiers (`Starter`, `Organization`, `Enterprise Agency`) with a no-signup commercial quote & demo form, turnkey launch & self-hosted On-Premise Docker deployment guide, USD/EUR B2B billing requests, and server-enforced plan quotas, license expiry dates, team admission caps, and white-label gates.
- **Structured championship lifecycle, event microsites, multi-format templates & analytics** — 6 ready-to-launch format templates (case cups, qualifier+finals, anonymous sprints, 48h hackathons, grant & accelerator selections, and HR early-career talent challenges), one-click **Clone for next season** (shifting deadlines and carrying over microsite settings), built-in Event Microsites (prize pool, partner/sponsor cards, interactive FAQ, live deadline countdown, and share links), enhanced CSV/XLSX invitation import with per-row error validation, downloadable templates, and error-report exports, a synchronized no-signup `/demo` workspace for all 3 roles, immutable rule versions, personal roster consent before admission, private document intake with integrity, antivirus, and structural validation, plus an executive funnel & jury completion analytics dashboard with branded **Executive Sponsor Report PDF** exports.
- **Auditable judging, balanced auto-assignment & appeals** — balanced jury auto-assignment with dry-run distribution previews, per-expert workload caps, and automatic team conflict-of-interest exclusion, split-screen inline PDF review alongside scoring rubrics, named and anonymous expert evaluation, jury discrepancy/outlier detection, immutable content-hashed result publications, rank-lineage history, before-vs-after appeals comparison diffs, appeals, and reassessment workflows.
- **Verifiable outputs** — Unicode PDF certificates (Latin, Cyrillic, Armenian, CJK) with embedded vector QR codes linking to public `/verify` checks, LinkedIn sharing, opt-in public name disclosure, and JSON/CSV/XLSX/PDF protocol exports with per-criterion summaries.
- **Opt-in HR Talent Pool** — participants choose whether to publish a hiring-ready profile (skills, headline, HTTPS portfolio links, and championship placements); verified organizations search and build private shortlists without exposing participant email addresses.
- **Internationalization & accessibility** — 12 built-in interface and email locales (`en`, `ru`, `kk`, `uz-Latn`, `ky`, `be`, `az-Latn`, `hy`, `zh-Hans-CN`, `zh-Hant-TW`, `ja-JP`, `ko-KR`), account-bound language preference, light/dark themes, and `prefers-reduced-motion` support.

---

## Included vs. Kept Private

| Included in `keznaro-public` | Maintained privately |
| --- | --- |
| Interactive React/TypeScript/Vite product showcase with synthetic demo data | Complete backend source code, API implementations, and domain rules |
| High-level product architecture and security overview | Database schema, SQL migrations, and operational playbooks |
| Live public welcome-page screenshots (`keznaro.com`) | Deployment infrastructure, secrets, and environment configuration |
| Inspectable legacy MIT UI primitives (`PageHeader`, `SkeletonGrid`) | Internal test fixtures, private audit logs, and full Git history |
| Public license, distribution terms, and allowlist/leak verification script | Private releases and commercial deployment packages |

This repository starts from an independent Git history and never imports commits, tags, or internal artifacts from the private core repository.

---

## Run the Interactive Showcase Locally

Requires **Node.js 22.12+**.

```sh
npm ci
npm run dev
```

Build and verify the public allowlist & leak guard:

```sh
npm run build
npm run verify
```

> This local app is a standalone static showcase backed purely by synthetic demo data. It does not connect to a live backend or contain account, authentication, or database logic. For the live product, visit [keznaro.com](https://keznaro.com).

---

## Licensing & Authorship

Original material published in this repository is governed by the [Keznaro Personal Use License](LICENSE) (personal, non-commercial viewing and evaluation; redistribution and commercial reuse require written permission).

Previously distributed CaseBridge `1.0.0` / `1.1.0` releases and the two legacy presentation components (`src/components/PageHeader.tsx`, `src/components/SkeletonGrid.tsx`) retain their original MIT permissions; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [LICENSES/MIT-legacy.txt](LICENSES/MIT-legacy.txt).

Author: [ob1to-0](https://github.com/ob1to-0) · Contact: `support@keznaro.com`

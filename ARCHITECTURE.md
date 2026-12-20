# Keznaro — High-Level Architecture Overview

This document describes Keznaro's public architectural boundaries at a conceptual level so evaluators, partners, and organizers can understand how the platform separates presentation, authorization, document validation, and storage.

Internal source code, database schemas, API endpoints, and infrastructure configurations are maintained privately and intentionally omitted here.

## System Boundaries

```mermaid
flowchart LR
    Browser["Web Client (12 Locales · Light/Dark)"] --> Edge["Edge Gateway & Security Headers"]
    Edge --> Core["Application Core (Auth, RBAC, Domain Workflows)"]
    Core --> DB["Relational Store (Immutable Publications & Audit Log)"]
    Core --> Sessions["Shared Session & Rate-Limit Store"]
    Core --> Storage["Private Object Storage"]
    Core --> Validation["Isolated File Validation Pipeline (AV + Structural Check)"]
    Core --> Mail["Transactional Mail Delivery (12 Locales)"]
```

## Core Design Principles

1. **Server-side authorization & commercial quotas everywhere**
   - Every permission check (organization membership, staff revocation, expert assignment, client-agency delegation, certificate privacy, HR Talent Pool eligibility, and active championship plan quotas) is evaluated authoritatively on the server.
   - Global account roles do not automatically grant access to specific organizations, championships, or private submissions.

2. **Immutable competition records**
   - Published championship rules, admitted team rosters, and stage result publications are versioned and frozen.
   - Appeals and reassessments emit a new publication referencing its predecessor rather than silently mutating historical standings.

3. **Fail-closed document intake**
   - Uploaded participant files are never served directly from public storage or delivered to reviewers prior to verification.
   - Files undergo integrity verification, antivirus scanning, and structural validation inside an isolated execution boundary; any validation error blocks promotion by default.

4. **Privacy-minimized public outputs, sanitized microsites & opt-in hiring**
   - Public certificate verification (`/verify`) and embedded PDF QR codes prove authenticity, placement, team, and publication hash while keeping the recipient's personal name hidden by default until the recipient explicitly opts in.
   - Event Microsite metadata (welcome copy, prize pools, sponsor cards, and FAQ items) accepts strictly validated plain text and `https://` partner URLs only — no raw HTML, CSS, or scripts are accepted anywhere.
   - Branded **Executive Sponsor Report PDFs** and exported championship protocols expose aggregate funnel counts, per-criterion averages, revision counts, and rank lineage without leaking personal participant emails, reviewer identities, or internal judging notes.
   - Balanced jury auto-assignment enforces team roster conflict-of-interest exclusion server-side before creating review grants.
   - The HR Talent Pool is strictly opt-in per participant: verified organizations can filter skills, inspect validated HTTPS portfolio links, and maintain private per-organization shortlists without ever receiving participant email addresses.

5. **Internationalization across UI, mail, and PDFs**
   - Interface bundles, transactional emails, and embedded-font PDF documents share consistent 12-locale support across Latin, Cyrillic, Armenian, and CJK scripts.

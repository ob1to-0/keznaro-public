# Security Policy

## Reporting a Vulnerability

If you discover a security issue affecting `keznaro.com` or any official Keznaro distribution, please report it responsibly rather than opening a public GitHub issue:

- **Email:** `support@keznaro.com`
- **Subject prefix:** `[SECURITY]`

Please include clear reproduction steps, affected URL or component, and any relevant HTTP status codes or screenshots. Do not attempt destructive testing, automated credential stuffing, or unauthorized access to other users' data.

## Public Security Guarantees

At a high level, the production Keznaro platform enforces the following controls:

- **Authentication & sessions:** Password hashing, email verification, optional authenticator MFA, CSRF protection on state-changing requests, `HttpOnly` / `SameSite` session cookies, and rate limiting on authentication and contact flows.
- **Strict transport & browser hardening:** HTTPS with HSTS, single-source Content Security Policy (distinct policies for HTML pages vs. sandboxed API responses), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy: no-referrer`.
- **Tenant & role isolation:** Strict separation between organizations, immediate revocation of staff access upon membership termination, and bilateral client-owner consent for agency delegation.
- **Document safety:** Private object storage with fail-closed integrity checks, antivirus scanning, and isolated structural validation before reviewers can open uploaded work.
- **Privacy by default:** Public certificate verification omits personal recipient names unless explicitly enabled by the recipient, and protocol exports exclude reviewer identifiers and private contact data.

## Public Repository Safeguard

This public repository uses an explicit allowlist (`publication-manifest.json`) and automated leak verification (`scripts/verify-public.mjs`) in CI to prevent accidental publication of private source files, credentials, internal hostnames, or personal contact addresses.

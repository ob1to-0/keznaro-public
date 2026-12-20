# Application Distribution

This repository (`ob1to-0/keznaro-public`) contains the public Keznaro product showcase, documentation, and licensing notices only.

## Hosted Platform vs. Public Showcase

- **Live hosted platform:** [https://keznaro.com](https://keznaro.com)
- **Public showcase (`keznaro-public`):** A standalone static React/TypeScript/Vite preview with synthetic data. No live API endpoint, authentication backend, or database is included here.

The complete application requires the private server-side API, relational database, shared session store, and isolated document validation pipeline. Downloading this showcase repository alone does not provide live account, team, organization, or championship functionality.

## Private Core & Approved Releases

- The core repository's Git history, backend source code, database migrations, operational configuration, and deployment secrets are maintained privately and excluded from this repository by default.
- Server-hosted business logic is never sent to browsers. For any separately distributed self-hosted or commercial packages, note that client-side JavaScript and locally distributed binaries can always be inspected; distribution terms are enforced legally through licensing rather than obfuscation claims.
- For commercial licensing, institutional deployments, or agency onboarding, contact `support@keznaro.com`.

## Prior MIT Releases

Earlier **CaseBridge `1.0.0` and `1.1.0`** distributions were published under MIT terms. Those prior grants remain valid and are not retroactively revoked by the transition to Keznaro or the Keznaro Personal Use License. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [LICENSES/MIT-legacy.txt](LICENSES/MIT-legacy.txt).

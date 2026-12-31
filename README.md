# CREATOR OS

A global Web3 creator platform combining AI-powered creator tools, digital identity, community, marketplace, and onchain monetization.

## Product direction

- Creator Studio: AI-assisted ideas, content, and campaigns
- Creator Identity: profiles, portfolios, wallet connections, and reputation
- Marketplace: digital products, collections, and premium content
- Community: memberships, fan support, and gated access
- Onchain Monetization: USDC payments, tipping, and sales history
- Growth & Analytics: audience, engagement, campaign, and revenue insights

## Technology direction

- Next.js + TypeScript
- Cloudflare Workers (production hosting)
- Cloudflare D1 and R2
- Base for onchain payments and ownership
- wagmi + viem for wallet connectivity

The initial release prioritizes a reliable foundation, authentication, creator profiles, and dashboard. No platform token is planned for launch.

## Authentication setup (Cloudflare)

Authentication routes are implemented at `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, and `/api/auth/me`. The dashboard at `/dashboard` requires an authenticated session.

### 1. Create the D1 database

Create a Cloudflare D1 database named `creator-os-db` in the same Cloudflare account and region as the production project.

### 2. Bind D1 to the application

Add a D1 database binding with the variable name **DB** to the production deployment. For an OpenNext Worker deployment, add the binding to the Worker settings (or add the actual database ID to `wrangler.jsonc` before deploying). Do not use a placeholder database ID.

### 3. Apply the schema

Run the migration in `migrations/0001_auth.sql` against the production D1 database using the Cloudflare dashboard's D1 Console, or run:

```bash
npx wrangler d1 execute creator-os-db --remote --file=migrations/0001_auth.sql
```

The schema creates `users` and `sessions`. Passwords are stored as PBKDF2-SHA256 hashes with unique random salts. Session tokens are random, stored as SHA-256 hashes, and sent to browsers only in HTTP-only, secure, same-site cookies.

**Important:** Registration and login will return a service-not-ready response until the production D1 binding named `DB` exists and the migration has been applied.
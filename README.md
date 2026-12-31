# CREATOR OS

A global Web3 creator platform combining AI-powered creator tools, digital identity, community, marketplace, and onchain monetization.

## Product direction

- Creator Studio: AI-assisted ideas, content, and campaigns
- Creator Identity: profiles, portfolios, wallet connections, and reputation
- Marketplace: digital products, collections, and premium content
- Community: memberships, fan support, and gated access
- Onchain Monetization: USDC payments, tipping, and sales history
- Growth & Analytics: audience, engagement, campaign, and revenue insights

## Production architecture

- Next.js + TypeScript, exported as static files
- **Cloudflare Pages** production site: https://gen2027-dyj.pages.dev
- Cloudflare Pages Functions for authentication API routes
- Cloudflare D1 for users and sessions
- Base, wagmi, and viem for future wallet and onchain features

The frontend is static; secure server-side operations run in Pages Functions. No platform token is planned for launch.

## Cloudflare Pages build settings

For the Pages project connected to this repository, use:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: repository root

The `functions/` directory must remain at the repository root, alongside `src/` (not inside `out/`). Pages automatically deploys these Functions with the static assets.

## Authentication and D1 setup

The Pages Functions implement:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

The `/dashboard/` page checks the signed-in session before displaying the workspace.

### 1. Create the D1 database

In Cloudflare Dashboard, create a D1 database named `creator-os-db`.

### 2. Add the D1 binding to Pages

Open **Workers & Pages → gen2027-dyj → Settings → Bindings → Add → D1 database binding**.

Set the variable name to exactly **DB**, select `creator-os-db`, save, and redeploy. Add the binding to both Production and Preview if you want authentication to work in preview deployments.

### 3. Apply the database migration

Open the D1 database's Console and execute the complete SQL in `migrations/0001_auth.sql`. This creates the `users` and `sessions` tables and their indexes.

Alternatively, from a local checkout with Wrangler authenticated:

```bash
npx wrangler d1 execute creator-os-db --remote --file=migrations/0001_auth.sql
```

Registration and login will return HTTP 503 until the production D1 binding named `DB` exists and the migration has been applied.

## Local commands

```bash
npm install
npm run build
npm run preview
```

For local Pages Functions testing, bind a local or remote D1 database when starting Wrangler Pages dev.

## Security notes

Passwords are stored as PBKDF2-SHA256 hashes with unique random salts. Session tokens are random, stored as SHA-256 hashes, and delivered only in HTTP-only, Secure, SameSite=Lax cookies. Keep the D1 binding private and never commit credentials or database secrets.

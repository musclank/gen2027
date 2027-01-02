# NEXUS AI STUDIO

NEXUS AI STUDIO is a multi-model AI workspace inside CREATOR OS.

## Product configuration

- Name: NEXUS AI STUDIO
- Integration: CREATOR OS / Gen2027
- Access direction: public registration with free and paid subscriptions
- Visual system: deep navy surfaces, electric-blue accents, Lucide icons
- Production: Cloudflare Pages at https://gen2027-dyj.pages.dev

## Architecture

- Next.js static-export frontend under `src/app/studio`
- Cloudflare Pages Function at `POST /api/ai/chat`
- Existing D1 user/session authentication is reused
- OpenRouter is the first model aggregation adapter
- Provider credentials are Cloudflare secrets and never exposed to browser code
- D1 migration `0002_nexus_ai_studio.sql` introduces user plan, usage ledger, and subscription records

## Initial model catalogue

The initial chat selector includes OpenRouter Auto, GPT-4o mini, Claude 3.5 Sonnet, Gemini 2.0 Flash, and DeepSeek Chat. Model IDs are configuration and should be verified against the provider's live catalogue before launch. Image, video, audio, coding, and agent cards are interface foundations; their provider adapters are not yet connected.

## Cloudflare setup

1. Apply `migrations/0002_nexus_ai_studio.sql` to the same D1 database bound as `DB`.
2. Add the Cloudflare Pages secret `OPENROUTER_API_KEY` in both Production and Preview as appropriate.
3. Keep the key server-side; never use a `NEXT_PUBLIC_` variable for it.
4. Deploy the `feat/nexus-ai-studio` branch as a preview first.
5. Verify login, the chat endpoint, provider errors, and usage telemetry before production.

## Subscription and usage gates

The initial schema records plan and usage data but does not activate paid billing. Before public launch, implement a payment-provider checkout and signed webhook, enforce server-side per-plan quotas and spend ceilings, add idempotency and rate limiting, and record provider token/cost usage. Do not advertise paid entitlements until those controls are live.

## Security and launch checklist

- Add per-user request quotas and global spend budgets before enabling public model traffic.
- Add moderation/abuse controls and request timeouts.
- Verify model IDs and supported parameters from the live provider catalogue.
- Add privacy/retention policy and user deletion flow for prompts and usage records.
- Implement image/video/audio provider adapters with async job status and R2 storage.
- Add observability without logging prompt contents or secrets.

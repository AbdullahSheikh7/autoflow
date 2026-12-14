# AutoFlow

Visual workflow automation for Google Drive, Slack, Discord, and Notion.

Built with Next.js 16, React 19, Clerk, Prisma 7 (PostgreSQL), and Stripe.

## Requirements

- Node.js 20.9 or newer (Node 24 recommended)
- PostgreSQL database
- Accounts/API keys for Clerk, Stripe, Google Drive (via Clerk OAuth), Slack, Discord, Notion, and Uploadcare

## Local setup

```bash
cp .env.example .env
# Fill in every required value in .env
bun install          # also regenerates the Prisma client
bunx prisma migrate deploy
bun run dev
```

The dev server runs over HTTPS on `https://localhost:3000` (needed for most OAuth providers). Set `NEXT_PUBLIC_URL` to match your local URL, or to your public tunnel URL when testing webhooks.

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the Next.js dev server (HTTPS) |
| `bun run build` | Production build |
| `bun run start` | Start the production server |
| `bun run lint` | ESLint |
| `bun run typecheck` | TypeScript checks |
| `bun run db:generate` | Regenerate the Prisma client |
| `bun run db:migrate` | Apply committed migrations (`prisma migrate deploy`) |

## Environment variables

See `.env.example` for the complete list. Key groups:

- **App**: `NEXT_PUBLIC_URL`, `NEXT_PUBLIC_DOMAIN`, `NEXT_PUBLIC_CONTACT_EMAIL`
- **Database**: `DATABASE_URL`
- **Clerk**: publishable/secret keys, `CLERK_WEBHOOK_SECRET`
- **Stripe**: `STRIPE_SECRET`, `STRIPE_WEBHOOK_SECRET`
- **Google Drive**: client credentials, redirect URI, `CRON_SECRET`
  (used to authenticate the Drive channel renewal cron)
- **Slack / Discord / Notion**: OAuth credentials and callback URLs
- **Uploadcare**: `NEXT_PUBLIC_UPLOAD_PUBLISHABLE_KEY`
- **Wait steps**: `CRON_JOB_KEY` (cron-job.org API key)

Never commit `.env`. Only `NEXT_PUBLIC_*` values are sent to the browser.

## Webhooks and provider callbacks

Configure these URLs in each provider dashboard using your public domain:

- Clerk webhook: `https://your-domain.com/api/clerk-webhook`
  - Set `CLERK_WEBHOOK_SECRET` from the Clerk endpoint.
- Stripe webhook: `https://your-domain.com/api/webhooks/stripe`
  - Subscribe to `checkout.session.completed`.
  - Set `STRIPE_WEBHOOK_SECRET` from the endpoint.
- Google Drive push notifications: `https://your-domain.com/api/drive-activity/notification`
  - Created by `GET /api/drive-activity` from the workflow editor.
- OAuth callbacks:
  - Slack: `https://your-domain.com/api/auth/callback/slack`
  - Discord: `https://your-domain.com/api/auth/callback/discord`
  - Notion: `https://your-domain.com/api/auth/callback/notion`

Stripe plans are resolved by price nickname (`Free`, `Pro`, `Unlimited`).

## Billing

Plan upgrades are applied only by the verified Stripe webhook. The billing page is read-only and never grants credits from a URL parameter. Credits reset every 30 days on first read for Free and Pro accounts.

## Workflow execution

Published Google Drive workflows run from `POST /api/drive-activity/notification`. Each run:

1. Charges one credit (except Unlimited) using a compare-and-set update.
2. Executes Discord, Slack, and Notion steps in order.
3. Records a `WorkflowRun` row shown on `/logs` and `/dashboard`.
4. For Wait steps, stores the remaining steps and schedules a callback to
   `GET /api/cron/wait?flow_id=...&secret=...`.

## Database migrations

Migrations live in `prisma/migrations`. This repository previously relied on `prisma db push`, so both the baseline (`00000000000000_init`) and hardening (`20261214000000_production_hardening`) migrations are written defensively with `IF EXISTS` / `IF NOT EXISTS` and can be applied to existing databases or brand-new ones.

- Back up the database first, then run `bunx prisma migrate deploy`.
- If an existing database was created with `prisma db push` and has no
  `_prisma_migrations` history, Prisma will refuse with `P3005`. Baseline the
  existing schema once, then deploy:
  ```bash
  bunx prisma migrate resolve --applied 00000000000000_init
  bunx prisma migrate deploy
  ```
- Do not use `prisma db push` against production.

## Deployment checklist

1. Set every variable from `.env.example` in your host (Node 20.9+).
2. Set `NEXT_PUBLIC_URL` to your real HTTPS domain (never `localhost`).
3. Run `prisma migrate deploy` as part of the release.
4. Configure the Clerk, Stripe, and OAuth callback URLs listed above.
5. Schedule `GET /api/cron/drive` at least daily (`vercel.json` does this on
   Vercel; other hosts should call it with `Authorization: Bearer $CRON_SECRET`).
   It renews Google Drive push channels before they expire.
6. Confirm `GET /api/health` returns `200`.
7. Test one workflow end-to-end with a real Google Drive change.

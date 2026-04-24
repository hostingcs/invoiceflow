# InvoiceFlow

Invoicing that actually feels good — a modern, full-stack invoicing SaaS for freelancers and small teams.

Built as a complete reference implementation of a small SaaS: beautiful marketing site, email/password auth, dashboard, invoice CRUD with PDF export, client directory, Stripe subscription billing, and plan-based gating.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss) ![Prisma](https://img.shields.io/badge/Prisma-7-2d3748?logo=prisma) ![Stripe](https://img.shields.io/badge/Stripe-subscriptions-635bff?logo=stripe)

## What's inside

- **Landing page** — hero, features grid, how-it-works, pricing, FAQ, and CTA sections with a design-first aesthetic
- **Auth** — email + password signup/login, JWT-signed HTTP-only cookie sessions (via `jose` + `bcryptjs`)
- **Dashboard** — overview with live stats, recent invoices, plan usage
- **Invoices** — list, create, edit, view, delete, status transitions (draft → sent → paid/overdue)
- **Invoice template** — typography-first rendered invoice with business, client, line items, tax, discount, totals
- **PDF export** — client-side rendering via `html2canvas` + `jsPDF`
- **Clients** — full CRUD with a modal dialog
- **Settings** — business information and billing panel
- **Stripe billing** — Checkout for upgrades, Customer Portal for managing the subscription, and a webhook that keeps plan state in sync
- **Plan gating** — 3 invoices/month on Free, unlimited on Pro; 5-client limit on Free, unlimited on Pro
- **Transactional email** — welcome emails on signup, invoice-send flow, all delivered through [Resend](https://resend.com) with a graceful dev-only fallback and a persistent email log
- **Admin dashboard** — separate `/admin` control center with platform-wide stats, user management (promote admins, flip plans, delete), all-invoices view, and email log
- **Dev-mode spoof billing** — skip Stripe entirely for local testing with `DEV_ALLOW_SPOOF_BILLING=1` — users can "simulate upgrade" in settings and admins can manually grant Pro from the user table

## Stack

| Layer        | Choice                                   |
|--------------|------------------------------------------|
| Framework    | Next.js 16 (App Router, Turbopack)       |
| UI           | Tailwind CSS 4 + custom design tokens    |
| Typography   | Inter + Instrument Serif (Google Fonts)  |
| ORM          | Prisma 7 + better-sqlite3 driver adapter |
| DB           | SQLite (file-based, zero-config)         |
| Auth         | Custom JWT cookies (`jose`, `bcryptjs`)  |
| Validation   | Zod                                      |
| Payments     | Stripe (Checkout + Portal + Webhooks)    |
| Email        | Resend + custom React-less HTML templates |
| Icons        | Lucide                                   |

Everything is server-rendered with the App Router. Client components are used only where interactivity demands it (forms, action bars, dialogs).

## Project layout

```
invoiceflow/
├── app/
│   ├── (marketing)/       # Public-facing pages (landing, pricing)
│   ├── (auth)/            # Signup / login
│   ├── (dashboard)/       # Authenticated user app
│   ├── (admin)/           # Admin-only /admin/* control center
│   └── api/               # Route handlers (auth, invoices, clients, stripe, admin, dev, invoice send)
├── components/
│   ├── ui/                # Primitive design-system components
│   ├── marketing/         # Navbar, footer, invoice mockup
│   ├── dashboard/         # Sidebar, topbar, page header
│   ├── invoices/          # Form, template, actions, send dialog
│   ├── clients/           # List, dialog
│   └── admin/             # Admin sidebar
├── lib/
│   ├── auth.ts            # Session helpers
│   ├── admin.ts           # Admin auth helpers
│   ├── db.ts              # Prisma client (with driver adapter)
│   ├── stripe.ts          # Stripe client + config check
│   ├── email.ts           # Resend + dev fallback + email logging
│   ├── plans.ts           # Plan definitions and limits
│   ├── usage.ts           # Plan-gating checks
│   └── utils.ts           # cn, currency/date formatting, invoice numbering
├── scripts/
│   └── promote-admin.ts   # Bootstrap: promote users in ADMIN_EMAILS
└── prisma/
    └── schema.prisma      # User, Client, Invoice, LineItem, EmailLog models
```

## Running locally

```bash
# 1. Install dependencies
npm install

# 2. Configure env (copy from .env.example)
cp .env.example .env
# At minimum set AUTH_SECRET. Stripe vars are optional — the app degrades gracefully.

# 3. Apply the database schema
npx prisma migrate dev

# 4. Run it
npm run dev
# → http://localhost:3000
```

### Environment variables

| Variable                              | Required | Notes                                                 |
|---------------------------------------|----------|-------------------------------------------------------|
| `DATABASE_URL`                        | Yes      | Defaults to `file:./dev.db` for SQLite                |
| `AUTH_SECRET`                         | Yes      | A long random string for signing session JWTs         |
| `NEXT_PUBLIC_APP_URL`                 | Yes      | Used for Stripe success/cancel URLs                   |
| `STRIPE_SECRET_KEY`                   | Optional | Enables Checkout + Portal + webhooks                  |
| `STRIPE_WEBHOOK_SECRET`               | Optional | Required to validate Stripe webhook signatures        |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`  | Optional | Exposed to the client                                 |
| `STRIPE_PRO_PRICE_ID`                 | Optional | The recurring Price ID users upgrade to               |
| `ADMIN_EMAILS`                        | Optional | Comma-separated emails auto-promoted to admin on signup |
| `RESEND_API_KEY`                      | Optional | Enables real email delivery via Resend                |
| `EMAIL_FROM`                          | Optional | e.g. `InvoiceFlow <invoices@yourdomain.com>`          |
| `DEV_ALLOW_SPOOF_BILLING`             | Optional | Set to `1` to enable the "Simulate upgrade" button and `/api/dev/upgrade` endpoint |

If Stripe vars are missing, the Billing panel shows a friendly "Stripe not configured" notice instead of the upgrade button. If Resend isn't configured, emails are still persisted to the `EmailLog` table with status `dev_only` so you can see exactly what would have been sent — useful during local development.

### Becoming an admin

Add your email to `ADMIN_EMAILS` **before** signing up and you'll be promoted automatically. If you already signed up, run:

```bash
npx tsx scripts/promote-admin.ts
```

to sync roles from the env var. The admin panel lives at `/admin` and is reachable from the sidebar once promoted.

### Stripe setup (optional)

1. Create a [Stripe](https://stripe.com) account and grab test keys.
2. Create a recurring Product + Price in the Stripe dashboard. Copy the Price ID to `STRIPE_PRO_PRICE_ID`.
3. For webhooks locally, run:
   ```bash
   stripe listen --forward-to http://localhost:3000/api/stripe/webhook
   ```
4. Copy the printed `whsec_…` into `STRIPE_WEBHOOK_SECRET`.

Supported webhook events:
- `checkout.session.completed` — promote user to Pro after successful checkout
- `customer.subscription.updated` / `customer.subscription.created` — sync status changes
- `customer.subscription.deleted` — downgrade to Free

## Design principles

- **Typography first** — Instrument Serif for display, Inter for everything else.
- **Tight tokens** — custom OKLCH `brand` and `ink` scales with a 9-step ramp each.
- **Calm surfaces** — subtle 1px borders, inner-highlight shadows, and restrained shadow usage.
- **Motion sparingly** — fade-ups on page load, a single gentle float on the landing page.
- **Every empty state earns its place** — no stock "nothing here" screens.

## License

MIT

# Code Vibe Studios website

Next.js website and single-owner operations dashboard for Code Vibe Studios.

## Included

- Public pages: Home, Contact, Testimonials, Careers, and legal-policy framework.
- Switchable light/dark theme based on the approved Figma direction.
- WhatsApp-first conversion flow and project inquiry form.
- Local persistent lead storage for a single VPS deployment.
- Owner login, lead pipeline, invoice drafts, and optional Razorpay Payment Links.
- Responsive desktop, tablet, and mobile styling.

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Configure `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` before using `/admin`.

## Production environment

Set these values in the server `.env` file, never in Git:

```env
NEXT_PUBLIC_SITE_URL=https://codevibestudios.com
NEXT_PUBLIC_WHATSAPP_NUMBER=918904419595
ADMIN_PASSWORD=<long-unique-password>
ADMIN_SESSION_SECRET=<long-random-secret>
RAZORPAY_KEY_ID=<optional-until-ready>
RAZORPAY_KEY_SECRET=<optional-until-ready>
BILLING_EMAIL=billing@codevibestudios.com
```

## Owner dashboard

`/admin` has one owner-level login. It supports:

- Lead statuses: New → Contacted → Qualified → Proposal Sent → Won → Lost.
- Invoice draft creation in INR, USD, AUD, GBP, and EUR.
- Razorpay payment-link creation once both Razorpay environment values are configured.
- Manual invoice-email review/send workflow. The dashboard does not send emails automatically.

The store writes to `data/store.json`. Ensure the Linux user running the service has write access to the repository's `data` directory and that the directory is included in server backups.

## Before public launch

1. Replace the legal-page placeholders with the approved policy text.
2. Add official LinkedIn, Instagram, and YouTube links.
3. Add approved testimonials and future case studies.
4. Configure Google Analytics, Search Console, Meta Pixel, LinkedIn Insight Tag, Google Ads conversion tracking, and a consent banner.
5. Configure DNS, Nginx, SSL, and systemd using the files in `deploy/`.
6. Add actual Razorpay credentials if payment links are required.

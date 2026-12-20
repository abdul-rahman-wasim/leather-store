# Chamra House — Leather Store

Storefront for **Chamra House**, a leather atelier and contract manufacturer in Islamabad, Pakistan. The site does two jobs:

- **B2B contract manufacturing**: OEM and private-label articles with MOQs, an indicative quote estimator, an RFQ portal and a batch tracker.
- **Retail shop**: hand-welted shoes, canine harnesses and leads, and leather jackets, with a client-side cart and an invoice request.

There is no backend. Catalog data is static, the cart lives in `localStorage`, and every form (RFQ, lookbook request, invoice request) emails the export desk through EmailJS behind reCAPTCHA v2. No payments are taken online: the desk replies with an invoice and a payment link.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, statically generated) with React 19
- TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- [EmailJS](https://www.emailjs.com) browser SDK and Google reCAPTCHA v2
- Material Symbols icon font (subset to the icons actually used)

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the keys, see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

All keys are public: they end up in the browser bundle. `.env.example` explains each one.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production origin, no trailing slash. Used for Open Graph images, `sitemap.xml`, `robots.txt` and structured data. |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service. |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | The one shared EmailJS template that every form uses (the free plan allows 2). |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key. |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA v2 checkbox site key. Add `localhost` and the production domain to the key's domains. |

**EmailJS template setup:**

- Variables: `{{form}}`, `{{subject}}`, `{{name}}`, `{{reply_to}}`, `{{message}}`.
- Subject: `[{{form}}] {{subject}}`. Reply To: `{{reply_to}}`.
- Body: `<div style="white-space: pre-line">{{message}}</div>`, which keeps the line breaks.
- In the template settings, turn on reCAPTCHA V2 verification and paste in the reCAPTCHA secret key.

Without these keys the site still runs, but the forms can't send.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (static generation) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

Run `npm run lint` and `npm run build` before every commit.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero carousel, factory credentials, contract article catalog, quote estimator, RFQ portal, batch tracker, provenance |
| `/shop`, `/shop/shoes`, `/shop/canine`, `/shop/jackets`, `/shop/preview` | Shop with category filters |
| `/products/highlands-ergonomic-harness` | Product page with a harness configurator |
| `/cart` | Cart, dispatch countdown and invoice request |
| `/categories` | Contract categories: filterable lines with workshop photos and RFQ toggles |
| `/workshop` | Workshop & Process: six-stage process timeline, bench photos, factory audit booking |
| `/articles/ch-101` … `/articles/ch-620` | Contract article pages: gallery, indicative volume pricing, finishes, private-label and packaging options |
| `/faq` | Contract FAQ: minimums, samples, pricing, packaging, shipping, compliance |
| `/guides`, `/guides/<slug>` | Buyer guides (content in `src/lib/guides.ts`) |

Also generated: `sitemap.xml`, `robots.txt`, an Open Graph share image, the favicon and a branded 404 page.

Site-wide: a floating "Islamabad Export Desk" chat with a WhatsApp handoff, an email-gated lookbook request, and toast notifications.

## Project structure

```
src/
  app/                 Routes, root layout, globals.css (theme tokens), sitemap/robots/OG image
  components/          Shared UI (Header, Footer, Icon, Toast, Concierge, Lookbook, WhatsAppLink)
    home/ shop/ product/ cart/   Feature components, grouped by page
  lib/
    catalog.ts         All product and contract data, prices, lead times, quote pricing
    store.ts           Cart / region / wishlist / RFQ store (useSyncExternalStore + localStorage)
    site.ts            Site URL, description, JSON-LD helper
    emailjs.ts         useEmailForm(): sends any form through the shared template
    icons.ts           Allowed icon names (the font is subset to these)
```

## Editing content

- **Products and contract articles** live only in `src/lib/catalog.ts`. Each retail product has both `priceUsd` and `priceGbp`.
- **Placeholder figures:** contract pricing, customisation costs and volume discounts in `catalog.ts` are marked `PLACEHOLDER`. Replace them with real factory pricing before launch.
- **Delivery estimates** are bench time (`makeDays`) plus `TRANSIT_DAYS`. Change them in `catalog.ts`, never in components.
- **New icons:** add the Material Symbol name to `ICON_NAMES` in `src/lib/icons.ts`, or it renders as plain text.
- **Brand name:** `BRAND` and `LOGO_SRC` in `catalog.ts` (logo: `public/logo.svg`), and the default domain in `src/lib/site.ts`.
- **Brand story:** everything is made in and shipped from the Islamabad factory. Use UK/EU place names only for destinations, customers or product style names.

Full coding conventions (styling tokens, images, metadata, responsive rules) are in [CLAUDE.md](CLAUDE.md).

Launch to-dos (real photos, certificates, sample fees, payment terms, RFQ upload) are tracked in [TODO.md](TODO.md).

## Contributing

1. Branch off the latest `origin/dev` with `feat/<slug>`, `fix/<slug>`, `docs/<slug>` or `chore/<slug>`. Never commit directly to `dev` or `main`.
2. Write one-line [conventional commits](https://www.conventionalcommits.org), for example `feat: add hero image carousel to home page`.
3. Push the branch and open a PR into `dev`. Once `dev` is reviewed, it goes to `main` through a PR from `dev`.

## Deployment

The site is fully static and deploys to any Next.js host, such as [Vercel](https://vercel.com). Set the environment variables above in the host's dashboard, with `NEXT_PUBLIC_SITE_URL` as the production domain.

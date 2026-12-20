# Chamra House — Leather Store

Trade catalogue for **Chamra House**, a trade-only private-label leather goods manufacturer in Islamabad, Pakistan. Brands and retailers browse six product lines (footwear, dog harnesses and leads, jackets, belts and straps, bags, brass hardware), add styles or whole lines to a quote list, and send it to the export desk. There are no retail prices and no checkout.

There is no backend. Catalog data is static, the quote list lives in `localStorage`, and every form (quote request, lookbook request) emails the export desk through EmailJS behind reCAPTCHA v2.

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

The `NEXT_PUBLIC_` keys are public: they end up in the browser bundle. `.env.example` explains each one.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production origin, no trailing slash. Used for Open Graph images, `sitemap.xml`, `robots.txt` and structured data. |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service. |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | The one shared EmailJS template that every form uses (the free plan allows 2). |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key. |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA v2 checkbox site key. Add `localhost` and the production domain to the key's domains. |
| `ALLOWED_DEV_ORIGINS` | Optional, dev only: extra origins allowed to load the dev server (e.g. a phone on your LAN), comma-separated. Not public. |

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
| `/` | Home: hero carousel, key facts, the 6 product lines, featured products, how it works, compliance, quote call to action |
| `/products` | All 6 product lines as category tiles |
| `/catalog/footwear` … `/catalog/brass-hardware` | Category pages: MOQ and lead-time facts, product grid, gallery, indicative volume pricing, finishes and branding options |
| `/products/<id>` | Product pages: photos and video, colour choice, size run, MOQ, Add to Quote List, Request a Sample |
| `/manufacturing` | How We Manufacture: process timeline, MOQ and lead-time table, quote estimator, branding and packaging, batch tracker, workshop floor |
| `/about` | Company, factory credentials, materials and standards, buyer guides |
| `/contact` | Request a Quote: the quote list, buyer and shipping form, export desk contacts |
| `/faq` | Trade FAQ: minimums, samples, pricing, packaging, shipping, compliance |
| `/guides`, `/guides/<slug>` | Buyer guides (content in `src/lib/guides.ts`) |

Old addresses (`/shop`, `/categories`, `/workshop`, `/articles/*`, `/cart`) redirect permanently to their new pages; the list is `MOVED` in `next.config.ts`.

Also generated: `sitemap.xml`, `robots.txt`, an Open Graph share image, the favicon and a branded 404 page.

Site-wide: a header with a Products menu and a "Get a Quote (n)" button, a floating "Islamabad Export Desk" chat with a WhatsApp handoff, an email-gated catalogue request, and toast notifications.

## Project structure

```
src/
  app/                 Routes, root layout, globals.css (theme tokens), sitemap/robots/OG image
  components/          Shared UI (Header, Footer, Icon, Toast, Concierge, Lookbook, WhatsAppLink)
    home/ products/ shop/ product/ quote/ workshop/ article/   Feature components, grouped by page
  lib/
    catalog.ts         All product and contract line data, lead times, indicative contract pricing, quote-line helpers
    company.ts         Factory credentials, provenance and certificates (About, Home, footer)
    store.ts           Quote list store (useSyncExternalStore + localStorage)
    site.ts            Site URL, description, JSON-LD helper
    emailjs.ts         useEmailForm(): sends any form through the shared template
    icons.ts           Allowed icon names (the font is subset to these)
```

## Editing content

- **Products and contract lines** live only in `src/lib/catalog.ts`. A product's MOQ, unit and lead times come from its contract line; its catalogue number (e.g. `CH-101-03`) from its position in that line. Home's featured products are `FEATURED_IDS`.
- **Placeholder figures:** contract pricing, customisation costs and volume discounts in `catalog.ts` are marked `PLACEHOLDER`. Replace them with real factory pricing before launch.
- **Lead times** come from each contract line's specs and `TRANSIT_DAYS`. Change them in `catalog.ts`, never in components.
- **Certificates and factory facts** in `src/lib/company.ts` are drafts until confirmed (see TODO.md).
- **New icons:** add the Material Symbol name to `ICON_NAMES` in `src/lib/icons.ts`, or it renders as plain text.
- **Brand name:** `BRAND` and `LOGO_SRC` in `catalog.ts` (logo: `public/logo.svg`), and the default domain in `src/lib/site.ts`.
- **Brand story:** everything is made in and shipped from the Islamabad factory. Use UK/EU place names only for destinations, customers or product style names.

Full coding conventions (styling tokens, images, metadata, responsive rules) are in [CLAUDE.md](CLAUDE.md).

Launch to-dos (real photos, certificates, sample fees, payment terms, file upload on the quote form) are tracked in [TODO.md](TODO.md).

## Contributing

1. Branch off the latest `origin/dev` with `feat/<slug>`, `fix/<slug>`, `docs/<slug>` or `chore/<slug>`. Never commit directly to `dev` or `main`.
2. Write one-line [conventional commits](https://www.conventionalcommits.org), for example `feat: add hero image carousel to home page`.
3. Push the branch and open a PR into `dev`. Once `dev` is reviewed, it goes to `main` through a PR from `dev`.

## Deployment

The site is fully static and deploys to any Next.js host, such as [Vercel](https://vercel.com). Set the environment variables above in the host's dashboard, with `NEXT_PUBLIC_SITE_URL` as the production domain.

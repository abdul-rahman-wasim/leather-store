@AGENTS.md

# Chamra House — leather store

Next.js 16 (App Router) + React 19 + Tailwind v4 + TypeScript. No backend; static catalog data, client-side cart. Forms (RFQ, lookbook, invoice) email the export desk via EmailJS (browser SDK) behind reCAPTCHA v2, all through ONE shared template (Free plan allows 2) — env keys in `.env.example`, copy to `.env.local`.

## Structure

```
src/
  app/
    layout.tsx            Root layout: fonts (Hanken Grotesk, Bodoni Moda), Material Symbols, Header/Footer
    globals.css           Tailwind @theme tokens (colors, type scale) + .icon / .nav-link components
    page.tsx              Home (+ Organization JSON-LD)
    not-found.tsx         Branded 404; robots.ts, sitemap.ts, opengraph-image.tsx (share card), icon.svg (favicon)
    shop/[[...category]]/ Shop; optional catch-all (shoes|canine|jackets|preview), statically generated
    products/[id]/        Generic product page (footwear: gallery + video, tone/size pickers); products/<slug>/ folders override it
    cart/                 Cart
    categories/           Contract categories (filterable lines + RFQ toggles)
    workshop/             Workshop & Process (6-stage timeline, bench photos, audit CTA)
    articles/[code]/      Contract article pages (/articles/ch-204), statically generated from CONTRACT_ARTICLES
    faq/                  Contract FAQ (accordion + FAQPage JSON-LD), content in lib/faq.ts
    guides/[slug]/        Buyer guides (index + article pages + Article JSON-LD), content in lib/guides.ts
  components/
    MediaGallery (photos + videos with thumbnails; article and product pages), Header, Footer, Icon (Icon + Stars), Toast (toast() + <Toast/> pill, mounted in layout), WhatsAppLink (wa.me link prefilled with RFQ articles — use for every WhatsApp CTA)
    Concierge.tsx         Floating "Islamabad Export Desk" chat + WhatsApp launcher (automated replies from site data, each with a WhatsApp handoff), mounted in layout
    Lookbook.tsx          openLookbook(source) / <LookbookButton> + <LookbookDialog/> email-gated PDF request, mounted in layout
    home/ shop/ product/ cart/ categories/ workshop/ article/   Feature components, grouped by page (home/RfqPortal sends the RFQ, home/Recaptcha is the v2 widget, home/QuoteEstimator gives indicative contract costing, cart/InvoiceRequest emails the satchel — no online payments; the desk replies with an invoice + payment link)
  lib/
    catalog.ts            Types, PRODUCTS, CATEGORY_LABELS, image URLs, formatPrice, lead times (makeDays, TRANSIT_DAYS), contract pricing (unitPrice, CUSTOMIZATIONS with branding + packaging groups, estimateQuote, volumeTiers — PLACEHOLDER figures), contract line data (line, workshop photo, bench caption, optional `detail` for full article pages)
    store.ts              Cart/region/wishlist/RFQ store (useSyncExternalStore + localStorage)
    site.ts               SITE_URL (NEXT_PUBLIC_SITE_URL), SITE_DESCRIPTION, jsonLd() for <script type="application/ld+json">
    emailjs.ts            useEmailForm(): send({ form, subject, name, replyTo, details }) via the shared template + reCAPTCHA + status/error
    images.ts             imgUrl / responsive() / SIZES: WebP srcsets for lh3, Pexels, Unsplash and local /media/<name>-<480|800|1080>.webp
    faq.ts, guides.ts     FAQ and guide content (figures pulled from catalog.ts; add a guide by appending to GUIDES)
    useDispatchCountdown.ts  Countdown to 18:00 dispatch cutoff (harness + cart)
```

## Guidelines

- Read `node_modules/next/dist/docs/` before using Next APIs. Use typed helpers `PageProps<"/route">` / `LayoutProps<"/">`; `params` is a Promise — `await` it.
- Server Components by default. Add `"use client"` only to leaf components needing state/effects/store; keep pages as server components.
- Import via `@/` alias (`@/lib/...`, `@/components/...`).
- Product/catalog data lives in `src/lib/catalog.ts` only — never hardcode products in components. Prices carry both `priceUsd` and `priceGbp`; display with `formatPrice`.
- Client state: read with `useStore()`, mutate with `actions.*` from `src/lib/store.ts`. No other state libraries.
- Brand story: everything is made in, and shipped from, the Islamabad factory. No UK/EU offices, workshops or dispatch hubs. UK/EU place names only as destinations, customers or product style names.
- Delivery estimates = bench time (`makeDays` / `orderMakeDays`) + `TRANSIT_DAYS`, shown with `formatDays`. Never hardcode day counts in components.
- UI source of truth: Stitch project "Artisan Leather Goods Store" — home: "Vale & Rawat Atelier & Manufacture - B2B Storefront"; other pages: Editorial Redesign screens. Match markup and copy.
- Styling: Tailwind utilities with theme tokens from `globals.css` (`bg-surface`, `text-on-surface`, `text-primary`, `font-headline-lg text-headline-lg`, ...). No raw hex colors, no CSS modules. New tokens go in `@theme`.
- Icons: `<Icon name="material_symbol_name" />`, never inline SVG. The icon font is subset: add every new name to `ICON_NAMES` in `src/lib/icons.ts`, or it renders as plain text.
- Images: plain `<img>` with descriptive `alt` (remote host not configured for `next/image`). Content images: `{...responsive(url, SIZES.card)}` from `@/lib/images` (WebP srcset at the right widths; pick the `SIZES` preset matching the grid). Fixed-size thumbnails: `src={sized(url, px)}`. Below the fold: `loading="lazy" decoding="async"`; the page's main/LCP image: `fetchPriority="high"`. Avoid CSS `blur()`/`backdrop-blur` on large areas and infinite box-shadow animations (they cost seconds of main-thread time on phones).
- Each non-home page exports `metadata` / `generateMetadata` with a `title` (layout applies `%s | Chamra House`). New routes go in `sitemap.ts`; product pages add `openGraph.images` + Product JSON-LD (no `aggregateRating` until reviews are real).
- Responsive: header rows are fixed height (32px strip + 80px bar = `pt-28` in layout, `top-28` for sticky bars) — never let them wrap; trim or hide copy per breakpoint instead. Dense layouts (spec cards, forms, sidebars, 4-up grids) go multi-column at `xl`, not `lg`. Chips, badges and buttons get `whitespace-nowrap`; label/value rows get `shrink-0` labels.
- Run `npm run lint` and `npm run build` before committing.

## Branches & PRs (MUST follow)

- Never commit straight to `dev` or `main`. Branch off `dev` per fix/feature: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `chore/<slug>`.
- Before every commit: stage exactly the commit's files by name (never `git add -A`; unrelated local changes stay out) and write the one-line message to `.git/SQUASH_MSG` so it shows in VS Code's Source Control box. Then show message + file list and wait for explicit approval. If rejected, unstage and delete `.git/SQUASH_MSG`.
- Push the branch and open a PR into `dev` titled with the commit message. Never merge it: the user reviews and merges every PR. Branch new work off the latest `origin/dev`. `main` is updated from `dev` only.
- Pushing: Git Credential Manager may block on an account picker. Push with `GH_TOKEN=$(gh auth token --user abdul-rahman-wasim) git -c credential.helper= -c "credential.helper=!gh auth git-credential" push`.
- `gh`: active account may be `Team1-Sportech` (read-only here). Run PR commands as the owner without switching globally: `GH_TOKEN=$(gh auth token --user abdul-rahman-wasim) gh pr ...`.

## Commits (MUST follow)

- Conventional commit format: `type: short summary` (`feat`, `fix`, `style`, `refactor`, `chore`, `docs`, ...).
- One line only. Short, no body, no bullet lists.
- NEVER add a `Co-Authored-By` trailer or any Claude/AI attribution to commits or PRs.
- NEVER amend, rebase or force-push commits that are already pushed. Fix mistakes with a new follow-up commit.

@AGENTS.md

# Chamra House — leather store

Next.js 16 (App Router) + React 19 + Tailwind v4 + TypeScript. Trade-only (no retail prices or checkout). No backend; static catalog data, client-side quote list. Forms (quote request, lookbook) email the export desk via EmailJS (browser SDK) behind reCAPTCHA v2, all through ONE shared template (Free plan allows 2) — env keys in `.env.example`, copy to `.env.local`.

## Structure

```
src/
  app/
    layout.tsx            Root layout: fonts (Inter body, Cormorant Garamond headlines), Material Symbols, Header/Footer
    globals.css           Tailwind @theme tokens (colors, type scale) + .icon / .nav-link components
    page.tsx              Home (+ Organization JSON-LD)
    not-found.tsx         Branded 404; robots.ts, sitemap.ts, opengraph-image.tsx (share card), icon.svg (favicon)
    products/             All product lines as category tiles
    catalog/[slug]/       Category page per contract line (/catalog/footwear): facts, product grid, gallery, volume tiers, specs; statically generated from CONTRACT_ARTICLES (slug)
    products/[id]/        Product page for every product: gallery (+ video for footwear), colour choice, size run, MOQ, Add to Quote List / Request a Sample
    manufacturing/        How We Manufacture (process timeline, MOQ + lead-time table, quote estimator, branding/packaging, workshop floor, factory visit)
    about/                Company, credentials and provenance (data in lib/company.ts), guide links
    contact/              Request a Quote: quote list + buyer/shipping form (quote/QuoteRequest) + export desk card
    faq/                  Contract FAQ (accordion + FAQPage JSON-LD), content in lib/faq.ts
    guides/[slug]/        Buyer guides (index + article pages + Article JSON-LD), content in lib/guides.ts
  components/
    MediaGallery (photos + videos with thumbnails; category and product pages), Header (trade strip + Products menu of the product lines + Get a Quote), Footer, Icon (Icon + Stars), Toast (toast() + <Toast/> pill, mounted in layout), WhatsAppLink (wa.me link prefilled with the quote list — use for every WhatsApp CTA)
    Concierge.tsx         Floating "Islamabad Export Desk" chat + WhatsApp launcher (automated replies from site data, each with a WhatsApp handoff), mounted in layout
    Lookbook.tsx          openLookbook(source) / <LookbookButton> + <LookbookDialog/> email-gated PDF request, mounted in layout
    home/ products/ shop/ product/ quote/ workshop/ article/   Feature components, grouped by page (products/CategoryTiles is the product-line tile grid on Home and /products, quote/QuoteRequest sends the quote list, home/Recaptcha is the v2 widget, home/QuoteEstimator gives indicative contract costing, shop/ProductCard and product/ProductQuoteBox add products, article/ArticleConfigurator adds whole lines)
  lib/
    catalog.ts            Types, PRODUCTS (real media via shoeMedia / dogMedia from public/media/shoes and public/media/dogs), CATEGORY_LABELS, image URLs, TRANSIT_DAYS + formatDays, contract pricing (unitPrice, CUSTOMIZATIONS with branding + packaging groups, estimateQuote, volumeTiers — PLACEHOLDER figures), contract line data (slug, line name, workshop photo, optional `detail` for full category pages), catalogHref / articleHref / categoryHref / lineProducts, productLine / artNo (CH-101-03), quoteSubject / quoteLines / whatsappQuoteLink, FEATURED_IDS (home grid)
    company.ts            CREDENTIALS (About), PROVENANCE (About, home hero), CERTIFICATES (Home, footer). DRAFT facts and certificates (TODO.md §2, §3)
    store.ts              Quote list store: product or whole-line items with qty + details, notes (useSyncExternalStore + localStorage)
    site.ts               SITE_URL (NEXT_PUBLIC_SITE_URL), SITE_DESCRIPTION, jsonLd() for <script type="application/ld+json">
    emailjs.ts            useEmailForm(): send({ form, subject, name, replyTo, details }) via the shared template + reCAPTCHA + status/error
    images.ts             imgUrl / responsive() / SIZES: WebP srcsets for lh3, Pexels, Unsplash and local /media/<name>-<480|800|1080>.webp
    faq.ts, guides.ts     FAQ and guide content (figures pulled from catalog.ts; add a guide by appending to GUIDES)
```

## Guidelines

- Read `node_modules/next/dist/docs/` before using Next APIs. Use typed helpers `PageProps<"/route">` / `LayoutProps<"/">`; `params` is a Promise — `await` it.
- Server Components by default. Add `"use client"` only to leaf components needing state/effects/store; keep pages as server components.
- Import via `@/` alias (`@/lib/...`, `@/components/...`).
- Product/catalog data lives in `src/lib/catalog.ts` only — never hardcode products in components. Trade-only: no retail prices; the only figures are indicative contract costs (`estimateQuote`, `volumeTiers`, PLACEHOLDER).
- Client state: read with `useStore()`, mutate with `actions.*` from `src/lib/store.ts`. No other state libraries.
- Brand story: everything is made in, and shipped from, the Islamabad factory. No UK/EU offices, workshops or dispatch hubs. UK/EU place names only as destinations, customers or product style names.
- Lead times come from each contract line's specs (`contractSpec(a.specs, /sample|production/i)`) and `TRANSIT_DAYS` (`formatDays`). Never hardcode day counts in components.
- UI source of truth: Stitch project "Chamra House B2B Catalogue" (id 5951915056447734598; trade-only redesign: Trade Catalogue, Footwear Catalogue, product, How We Manufacture, Request a Quote + mobile). Match layout and copy, but keep real product photos/names, the SVG logo, TRADE_DESK contact data and catalog.ts figures over the mock-up's.
- Moved routes keep working through permanent redirects in `next.config.ts` (`MOVED`): add an entry whenever a public URL changes.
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

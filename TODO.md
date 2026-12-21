# Chamra House: to-do before launch

Items that need real-world input (photos, documents, decisions) before the site goes live.
Tick them off as they land. Everything in `src/lib/catalog.ts` marked `PLACEHOLDER` is also still open.

## 1. Real photos and video (high priority)

Most images on the site are AI-generated from the Stitch design. Experienced trade buyers notice, and
competitors (e.g. Casupo, IK Apparel) show real factory tours.

Real stock stand-ins are in use (`STOCK` in `src/lib/catalog.ts`, free Pexels/Unsplash licenses). They show
**other** workshops, so swap each for our own footage before launch:

- [ ] Home provenance card "60-Day Mimosa Immersion": tannery workers with hides (Pexels 14690250)
- [ ] Home hero carousel slide 3: pattern tracing on leather (Unsplash an44PeEll_w); also the tech-pack guide image
- [ ] Home hero carousel slide 7: craftsman at an industrial sewing machine (Pexels 5894255)
- [ ] Tanning guide image: rolls of finished leather (Pexels 33436210)
- [ ] `/workshop` "At the Bench" video: hands shaping a leather strip (Pexels video 4452762)

- [ ] Factory tour video (2–4 min walkthrough of the Islamabad floor), for `/workshop` and the home page
- [ ] Hero shots of the workshop floor (home hero carousel: 6 slides)
- [ ] One workshop photo per contract line: footwear, dog harnesses, jackets, bags (`workshop` in `CONTRACT_ARTICLES`)
- [ ] Finished-product photo per contract line (`image` in `CONTRACT_ARTICLES`)
- [ ] Bench photos for `/workshop` (footwear, saddlery, outerwear cutting, finishing)
- [ ] Detail shots for category pages (stitching, hardware, edges); CH-204 now uses real dog photos
- [x] Footwear product photos and clips: 14 shoes from our own media (`public/media/shoes`, built from
      `D:\Etsy\Shoe Videos`: WebP stills at 480/800/1080px, 720px H.264 clips, no audio)
- [x] Dog harnesses, collars and sets: 15 products from our own photos (`public/media/dogs`, built from
      `D:\Etsy\pics`: studio cutouts + workbench shots; AI dog/horse images and the Meta AI clips left out)
- [ ] Confirm names, DRAFT specs and the DRAFT size chart for the 15 dog products (`PRODUCTS` / CH-204 in `catalog.ts`)
- [ ] Jackets: replace the AI Aviator and Moto jackets with jackets we make (3–4 shots each, square, plain background)
- [ ] Belts & Straps, Bags, Brass Hardware: 2–4 real styles each (3–4 shots per style) to fill the empty grids
- [ ] Saddles / Equestrian line: our own photos (not the watermark-removed `Saddle-1` images or supplier shots)
- [ ] About page provenance photos: hides or leather rolls, saddle-stitch close-up, brass hardware (AI today)
- [ ] Confirm names, PLACEHOLDER prices and DRAFT specs for the 11 new shoes (`PRODUCTS` in `catalog.ts`)
- [ ] Team / artisan portraits (optional, strong trust signal)

## 2. Certificates and proof documents

The site names these; buyers will ask for certificate numbers or PDFs. Remove any claim that isn't real.

- [ ] SEDEX SMETA 4-Pillar audit report (or membership number)
- [ ] ISO 9001:2015 certificate (number, issuing body, expiry)
- [ ] REACH compliance / test reports (Annex XVII, chromium VI, azo dyes)
- [ ] LWG (Leather Working Group) certificate, ours or the supplying tannery's
- [ ] Islamabad Chamber of Commerce registration (site shows `#ICC-4491-L`: confirm or replace)
- [ ] Hardware tensile test certificate (site claims 450 kg pull rating)
- [ ] BS 5131 seam/welt test results (named on `/workshop`)
- [ ] Decide: downloadable PDFs on the site, or "available on request" with certificate numbers shown

## 3. Facts and figures to confirm

- [ ] 45,000 sq ft facility, 180+ artisans
- [ ] Factory address (Plot 144, Sector I-9/2), phone, WhatsApp number
- [ ] Domain `chamrahouse.com` and `export@chamrahouse.com` (placeholders until owned)
- [ ] Contract unit prices, volume discounts, private-label and packaging costs (`catalog.ts`, all PLACEHOLDER)
- [ ] Sample and production lead times per contract line
- [ ] Retail prices (USD and GBP)

## 4. Sample fees (attracts buyers)

Competitors publish them (Poyter: custom sample from £350; Casupo: ~$500 prototype + $150 logo die).
We only show sample lead times.

- [ ] Decide a fee per contract line (or per category)
- [ ] Decide whether the fee is credited against the first bulk order (strong selling point)
- [ ] Swatch kit: free or paid? Shipping cost?
- [ ] Then: add a `sampleFee` to `CONTRACT_ARTICLES` and show it on category cards, article pages and the FAQ

## 5. Payment terms

None of the competitors reviewed publish these, so stating them clearly is an advantage.

- [ ] Deposit % at order confirmation, balance timing (before dispatch / against B/L copy)
- [ ] Accepted methods (T/T bank transfer, L/C, card / payment link for small orders)
- [ ] Currency (USD, GBP, EUR?)
- [ ] Then: add to the FAQ (`/faq`, "Pricing & payment") and the invoice / RFQ confirmation copy

## 6. File upload on the RFQ form

Buyers currently email tech packs separately. EmailJS's free plan doesn't send attachments.

- [ ] Pick an approach: EmailJS paid plan (attachments), an upload widget that returns a link (e.g. Uploadcare,
      Cloudinary), or a small serverless upload route
- [ ] Accept .pdf, .ai, .zip, images; set a size limit
- [ ] Add the field to `src/components/home/RfqPortal.tsx`

## 7. Proof of past work (needs a real client)

- [ ] First case study: client, brief, challenge, what we made, outcome (with their permission)
- [ ] Client logos (with permission)
- [ ] Replace the "Patron Appraisals" on the harness page with real reviews (then `aggregateRating` can be added)

## 8. Content review

- [ ] Review the three starter guides in `src/lib/guides.ts` (accuracy, tone) and keep publishing (aim: 1–2 a month)
- [ ] Review FAQ answers on `/faq` once sample fees and payment terms are decided

## 9. Optimisations (found 2026-12-21, not started)

- [ ] Phone hero: serve a portrait crop of the hero image to phones (largest-paint is ~4.5 s on slow 4G)
- [ ] Self-host the Material Symbols icon font (Google Fonts stylesheet blocks first paint)
- [ ] Load the EmailJS library only when a form is submitted (it ships on every page via the layout's Lookbook)
- [ ] Load the chat bot (Concierge + FAQ text) only when it is opened
- [ ] Long cache headers for `public/media` in `next.config.ts` (currently re-validated every visit)
- [ ] Repo weight: move product media to Git LFS or a storage bucket as the catalog grows
- [ ] Run Lighthouse on shop, cart and shoe product pages

## 10. Fixes (found 2026-12-21, not started)

- [x] New visitors start with a demo harness in the satchel and CH-204 in the RFQ: the quote list now starts empty
- [x] Shop card "Add to Satchel" on shoes adds no size: satchel replaced by the quote list
- [x] Rename the localStorage key `velluto-hide-store-v1` (old brand): now `chamra-quote-v1`
- [x] Product pages for canine and outerwear products (every product uses `/products/[id]`)
- [ ] Branded error page (`error.tsx` / `global-error.tsx`)
- [ ] Security headers (frame-ancestors / CSP, referrer policy, etc.)
- [ ] Analytics to measure quote requests and WhatsApp clicks

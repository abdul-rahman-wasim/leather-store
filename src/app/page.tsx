import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ArticleActions } from "@/components/home/ArticleActions";
import { BatchTracker } from "@/components/home/BatchTracker";
import { HeroCarousel, type HeroSlide } from "@/components/home/HeroCarousel";
import { QuoteEstimator } from "@/components/home/QuoteEstimator";
import { RfqPortal } from "@/components/home/RfqPortal";
import { BRAND, CONTRACT_ARTICLES, IMG, LOGO_SRC, STOCK, TRADE_DESK, articleHref } from "@/lib/catalog";
import { SITE_DESCRIPTION, SITE_URL, jsonLd } from "@/lib/site";
import { CREDENTIALS, PROVENANCE } from "@/lib/company";
import { SIZES, responsive } from "@/lib/images";

const HERO_IMG =`${IMG}AB6AXuDgaIgUltyX9WIw1EsfhtDXu5vFrXYz-_Gabh0PApS-x453to42xs6gc6kublziMWbtMBaR3Gd2G5Iu3Q9uKqixA4UiEVCo8vz5on0EvF2Bd6sDfKsM0_r-bCxmuG0SYRpGFDmt-0XAcalTv_swRVRVuggjIG8HL-2w8ZP-zF4z_IuZIURJ_6vjZM1KcmLGdqcMgunsHomHf98KqqC3OWhyakPcNodB2CLwqETeyHyEDVrPgxBL6NuT`;

const MOQS = CONTRACT_ARTICLES.map((a) => a.moq);
const MOQ_MIN = Math.min(...MOQS);

const TRUST = [
  ["payments", `Factory Pricing (MOQ from ${MOQ_MIN} Units)`],
  ["verified", "REACH, SEDEX & ISO 9001"],
  ["local_shipping", "Duty-Paid: US, UK & EU"],
  ["flight_takeoff", "Air Cargo & Ocean Freight"],
];

/** Hero background slideshow: atelier floor, provenance steps and contract articles, alternating. */
const articleSlide = (i: number): HeroSlide => {
  const a = CONTRACT_ARTICLES[i];
  return { src: a.image, alt: a.imageAlt, caption: `Art # ${a.code} • ${a.name}` };
};
const provenanceSlide = (i: number): HeroSlide => ({
  src: PROVENANCE[i].image,
  alt: PROVENANCE[i].alt,
  caption: `${PROVENANCE[i].eyebrow} • ${PROVENANCE[i].title}`,
});
const HERO_SLIDES: HeroSlide[] = [
  {
    src: HERO_IMG,
    alt: "Master leather craftsman cutting full-grain vegetable tanned hides under warm bench light with brass tools and saddle stitch awls",
    caption: "Clicking Floor • Sector I-9/2, Islamabad",
  },
  articleSlide(0),
  { src: STOCK.patternTracing.src, alt: STOCK.patternTracing.alt, caption: "Pattern Drafting • Hand-Traced Templates" },
  articleSlide(1),
  provenanceSlide(1),
  articleSlide(2),
  { src: STOCK.sewingMachine.src, alt: STOCK.sewingMachine.alt, caption: "Assembly • Industrial Lockstitch Machines" },
];

/** Contract lines with a workshop photo, for the "Live Bench Production" strip. */
const BENCH = CONTRACT_ARTICLES.flatMap((a) => (a.bench ? [{ code: a.code, bench: a.bench, photo: a.workshop }] : []));

const CONTAINER = "max-w-360 mx-auto px-margin md:px-12";
const EYEBROW = "text-xs font-semibold tracking-eyebrow uppercase text-accent-saddle block";

const ORGANIZATION_LD = jsonLd({
  "@type": "Organization",
  name: BRAND,
  url: SITE_URL,
  logo: `${SITE_URL}${LOGO_SRC}`,
  description: SITE_DESCRIPTION,
  email: TRADE_DESK.email,
  telephone: TRADE_DESK.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 144, Sector I-9/2, Industrial Estate",
    addressLocality: "Islamabad",
    postalCode: "44000",
    addressCountry: "PK",
  },
});

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={ORGANIZATION_LD} />
      <HeroCarousel
        slides={HERO_SLIDES}
        containerClassName={CONTAINER}
        className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-primary text-surface"
      >
        <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/75 to-primary/45" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/90 via-primary/65 to-transparent" />
        <div className={`relative z-10 ${CONTAINER} w-full py-24 md:py-32`}>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary-container/90 border border-secondary-container/60 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-secondary-container font-semibold mb-4 backdrop-blur-md">
              <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-secondary-container" />
              <span className="hidden sm:inline">Islamabad Atelier &amp; Manufacture • </span>OEM &amp; Private Label Specifications
            </div>
            <h1 className="font-headline text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-surface-bright mb-6">
              Bespoke Leather <br />
              <span className="italic font-normal text-secondary-container">Manufacturing</span> at Industrial Scale.
            </h1>
            <p className="text-base sm:text-lg text-surface-container-high/90 max-w-2xl font-light leading-relaxed mb-4">
              Contract leatherwrights and master craftsmen producing hand-welted footwear, anatomical canine harnesses,
              equestrian tack, and heirloom outerwear for luxury brands, clubs, and private labels globally.
            </p>
            <p className="text-xs sm:text-sm text-surface-container-high/70 max-w-xl font-light leading-relaxed mb-8">
              Crafted in our compliant Islamabad facility combining British bench-saddle traditions with ISO-certified
              mass-production capabilities.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                className="inline-flex items-center justify-center bg-secondary-container text-primary hover:bg-secondary-fixed-dim transition-all duration-200 active:scale-95 text-xs font-semibold tracking-eyebrow uppercase px-8 py-4 rounded-sm shadow-xl"
                href="#rfq-portal"
              >
                Submit B2B RFQ Specification
              </a>
              <a
                className="inline-flex items-center justify-center border border-surface/40 text-surface hover:bg-surface/10 hover:border-surface transition-all duration-200 active:scale-95 text-xs font-semibold tracking-eyebrow uppercase px-8 py-4 rounded-sm"
                href="#catalog-section"
              >
                Explore Manufacturing Catalog &amp; MOQs
              </a>
            </div>
            <div className="mt-14 pt-6 border-t border-surface/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium text-surface/85 tracking-wider uppercase">
              {TRUST.map(([icon, label]) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon name={icon} className="text-[18px] text-secondary-container" />
                  <span className="text-[11px]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </HeroCarousel>

      <section id="factory-credentials" className="border-y border-outline-variant/30 bg-surface-container-high/80 py-16 w-full scroll-mt-40">
        <div className={CONTAINER}>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[11px] font-semibold tracking-eyebrow uppercase text-accent-saddle block mb-1">
                Infrastructure &amp; Audit Traceability
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl text-on-surface">
                Factory Credentials • Sector <span className="whitespace-nowrap">I-9</span> Industrial Area
              </h2>
            </div>
            <span className="shrink-0 whitespace-nowrap text-xs text-on-surface-variant font-medium bg-surface px-3 py-1.5 rounded border border-outline-variant/30">
              Islamabad Chamber of Commerce Reg. #ICC-4491-L
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {CREDENTIALS.map((c) => (
              <div
                key={c.title}
                className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant/30 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-accent-saddle mb-4 border border-outline-variant/30">
                    <Icon name={c.icon} className="text-[22px]" />
                  </div>
                  <h3 className="font-headline text-lg text-on-surface mb-1">{c.title}</h3>
                  <p className="text-xs text-on-surface-variant font-light leading-relaxed">{c.text}</p>
                </div>
                <span className="text-[10px] uppercase font-semibold text-secondary mt-4 pt-3 border-t border-outline-variant/20 block">
                  {c.footnote}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="catalog-section" className={`${CONTAINER} py-20 md:py-28 w-full scroll-mt-40`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className={`${EYEBROW} mb-2`}>OEM / ODM Contract Program</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal">
              Contract Manufacturing Program &amp; Article Catalog
            </h2>
            <p className="text-on-surface-variant font-light text-sm sm:text-base mt-2 leading-relaxed">
              Order in flexible volume tiers with custom branding, proprietary brand embossed brass stamps, bespoke lasting,
              and laboratory-verified tensile strength.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <span className="text-xs text-on-surface-variant">Filter Focus:</span>
            <span className="text-xs font-semibold bg-surface-container-high px-3 py-1 rounded text-primary">
              All {CONTRACT_ARTICLES.length} Active Contract Lines
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {CONTRACT_ARTICLES.map((a) => (
            <article
              key={a.code}
              className="group bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div>
                <div className="relative aspect-4/3 bg-surface-container-low overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    alt={a.imageAlt}
                    {...responsive(a.image, SIZES.card)}
                  />
                  <div className="absolute top-3 left-3 bg-primary text-surface text-[10px] tracking-eyebrow font-semibold uppercase px-2.5 py-1 rounded-sm border border-secondary-container/40">
                    Art # {a.code}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-surface/95 backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-bold text-primary border border-outline-variant/30">
                    MOQ: {a.moq} {a.unit}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-headline text-xl text-on-surface">
                      <Link className="hover:text-accent-saddle transition-colors" href={articleHref(a.code)}>
                        {a.name}
                      </Link>
                    </h3>
                    <span className="text-[10px] font-semibold text-secondary uppercase bg-surface-container px-2 py-0.5 rounded shrink-0 mt-1">
                      {a.division}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-light leading-relaxed mb-4">{a.description}</p>
                  <dl className="space-y-1.5 text-[11px] text-on-surface-variant bg-surface-container-low p-3 rounded border border-outline-variant/20">
                    {a.specs.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-3">
                        <dt className="shrink-0 whitespace-nowrap">{label}:</dt>
                        <dd className="font-bold text-on-surface text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <ArticleActions article={a} />
            </article>
          ))}
        </div>
        <div id="live-bench-production" className="mt-16 pt-12 border-t border-outline-variant/30 scroll-mt-40">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-[11px] font-semibold tracking-eyebrow uppercase text-accent-saddle block mb-1">
                Islamabad Atelier Floor
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl text-on-surface font-normal">
                Live Bench Production: Manufacturing in Progress
              </h3>
            </div>
            <span className="shrink-0 whitespace-nowrap text-xs text-on-surface-variant font-medium bg-surface-container-low px-3 py-1.5 rounded border border-outline-variant/30">
              Sector <span className="whitespace-nowrap">I-9/2</span> Workbenches
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {BENCH.map(({ code, bench, photo }) => (
              <figure
                key={code}
                className="group bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden shadow-xs"
              >
                <div className="relative aspect-4/3 bg-surface-container-low overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    alt={photo.imageAlt}
                    {...responsive(photo.image, SIZES.quarter)}
                  />
                  <div className="absolute top-3 left-3 whitespace-nowrap bg-primary text-surface text-[10px] tracking-eyebrow font-semibold uppercase px-2.5 py-1 rounded-sm border border-secondary-container/40">
                    Art # {code} • {bench.label}
                  </div>
                </div>
                <figcaption className="p-4 text-xs font-medium text-on-surface leading-snug">{bench.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="quote-estimator" className={`${CONTAINER} pb-20 md:pb-28 w-full scroll-mt-40`}>
        <div className="mb-10 max-w-2xl">
          <span className={`${EYEBROW} mb-2`}>Instant Contract Costing</span>
          <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal">Estimate Your Contract Order</h2>
          <p className="text-on-surface-variant font-light text-sm sm:text-base mt-2 leading-relaxed">
            Choose an article, volume and private-label options for an indicative FOB price, then send it to the export
            desk for confirmed costing within 24 hours.
          </p>
        </div>
        <QuoteEstimator />
      </section>

      <section id="rfq-portal" className="bg-surface-container-high/60 border-y border-outline-variant/30 py-24 w-full scroll-mt-40">
        <div className={CONTAINER}>
          <RfqPortal />
        </div>
      </section>

      <section id="production-tracker" className={`${CONTAINER} py-24 w-full scroll-mt-40`}>
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-surface-container-high border border-secondary/30 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-secondary font-semibold mb-2">
            <Icon name="timeline" className="text-[13px] text-secondary" />
            Industrial Ledger &amp; Progress Portal
          </div>
          <span className={`${EYEBROW} mb-1`}>Contract Milestone Transparency</span>
          <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal">
            Track Batch Production &amp; Export Dispatch
          </h2>
          <p className="text-on-surface-variant text-sm font-light mt-2 leading-relaxed">
            Commercial patrons receive verified digital stage sign-offs as raw hides transition across cutting,
            bench-stitching, inspection, and air cargo handover.
          </p>
        </div>
        <BatchTracker />
      </section>

      <section id="provenance" className="bg-surface-container-low py-20 md:py-28 w-full border-t border-outline-variant/20 scroll-mt-40">
        <div className={CONTAINER}>
          <div className="max-w-2xl mb-12">
            <span className={`${EYEBROW} mb-2`}>Sustainable &amp; Traceable Sourcing</span>
            <h2 className="font-headline text-3xl sm:text-4xl text-on-surface font-normal">
              Purity of Grain &amp; Chemical Responsibility
            </h2>
            <p className="text-on-surface-variant text-sm font-light mt-2 leading-relaxed">
              We maintain zero-chromium chemical processes. All raw materials are fully traced back to agricultural
              byproducts, conditioned exclusively with plant barks and organic beeswax.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROVENANCE.map((p) => (
              <div
                key={p.title}
                className="bg-surface-container-lowest border border-outline-variant/25 rounded-lg overflow-hidden p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-16/10 bg-surface-container rounded overflow-hidden mb-4">
                    <img
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      alt={p.alt}
                      {...responsive(p.image, SIZES.third)}
                    />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-eyebrow text-secondary block mb-1">
                    {p.eyebrow}
                  </span>
                  <h3 className="font-headline text-lg text-on-surface mb-2">{p.title}</h3>
                  <p className="text-xs text-on-surface-variant font-light leading-relaxed">{p.text}</p>
                </div>
                <span className="text-[10px] tracking-eyebrow uppercase font-semibold text-on-surface-variant/80 mt-4 pt-3 border-t border-outline-variant/20 block">
                  {p.footnote}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${CONTAINER} py-16 w-full`}>
        <div className="bg-primary text-surface rounded-lg p-8 md:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="text-xs font-semibold tracking-eyebrow uppercase text-secondary-container block mb-2">
              Trade Catalogue
            </span>
            <h3 className="font-headline text-2xl sm:text-3xl text-surface font-normal">Browse the Full Catalogue</h3>
            <p className="text-surface-container-high/85 text-sm font-light mt-2 leading-relaxed">
              Footwear, dog harnesses, jackets, belts, bags and brass hardware from the same Islamabad benches.
            </p>
          </div>
          <Link
            className="shrink-0 whitespace-nowrap inline-flex items-center justify-center bg-surface text-primary hover:bg-surface-container-lowest transition-all duration-200 active:scale-95 text-xs font-semibold tracking-eyebrow uppercase px-8 py-4 rounded-sm shadow"
            href="/products"
          >
            Browse Products
          </Link>
        </div>
      </section>
    </div>
  );
}

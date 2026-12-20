import Link from "next/link";
import { Icon } from "@/components/Icon";
import { HeroCarousel, type HeroSlide } from "@/components/home/HeroCarousel";
import { CategoryTiles } from "@/components/products/CategoryTiles";
import { ProductCard } from "@/components/shop/ProductCard";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { BRAND, CONTRACT_ARTICLES, FEATURED_IDS, IMG, LOGO_SRC, PRODUCTS, STOCK, TRADE_DESK, contractSpec } from "@/lib/catalog";
import { CERTIFICATES, PROVENANCE } from "@/lib/company";
import { SITE_DESCRIPTION, SITE_URL, jsonLd } from "@/lib/site";

const HERO_IMG = `${IMG}AB6AXuDgaIgUltyX9WIw1EsfhtDXu5vFrXYz-_Gabh0PApS-x453to42xs6gc6kublziMWbtMBaR3Gd2G5Iu3Q9uKqixA4UiEVCo8vz5on0EvF2Bd6sDfKsM0_r-bCxmuG0SYRpGFDmt-0XAcalTv_swRVRVuggjIG8HL-2w8ZP-zF4z_IuZIURJ_6vjZM1KcmLGdqcMgunsHomHf98KqqC3OWhyakPcNodB2CLwqETeyHyEDVrPgxBL6NuT`;

/** Hero background slideshow: atelier floor, provenance steps and contract lines, alternating. */
const articleSlide = (i: number): HeroSlide => {
  const a = CONTRACT_ARTICLES[i];
  return { src: a.image, alt: a.imageAlt, caption: a.line };
};
const HERO_SLIDES: HeroSlide[] = [
  {
    src: HERO_IMG,
    alt: "Master leather craftsman cutting full-grain vegetable tanned hides under warm bench light with brass tools and saddle stitch awls",
    caption: "Clicking floor, Islamabad",
  },
  articleSlide(0),
  { src: STOCK.patternTracing.src, alt: STOCK.patternTracing.alt, caption: "Pattern drafting" },
  articleSlide(1),
  { src: PROVENANCE[1].image, alt: PROVENANCE[1].alt, caption: PROVENANCE[1].title },
  articleSlide(2),
  { src: STOCK.sewingMachine.src, alt: STOCK.sewingMachine.alt, caption: "Assembly" },
];

const MOQ_MIN = Math.min(...CONTRACT_ARTICLES.map((a) => a.moq));
const sampleDays = CONTRACT_ARTICLES.flatMap((a) => (contractSpec(a.specs, /sample/i).match(/\d+/g) ?? []).map(Number));
const SAMPLE_RANGE = `${Math.min(...sampleDays)}–${Math.max(...sampleDays)}`;

const TRUST = [
  ["inventory_2", `MOQ from ${MOQ_MIN} units`],
  ["schedule", `Samples in ${SAMPLE_RANGE} days`],
  ["local_shipping", "DDP to UK, EU & US"],
  ["verified", "Sedex & ISO 9001"],
];

const STEPS = [
  {
    icon: "draw",
    title: "Choose products & send your specs",
    text: "Pick catalogue styles or send your tech pack, leather choice and logo artwork.",
  },
  {
    icon: "inventory_2",
    title: "Approve your sample",
    text: `We pattern, cut and courier a pre-production sample in ${SAMPLE_RANGE} business days.`,
  },
  {
    icon: "local_shipping",
    title: "We produce, inspect and ship",
    text: "Batch production under one roof, inspection before packing, and DDP delivery to the UK, EU and US.",
  },
];

const FEATURED = FEATURED_IDS.flatMap((id) => PRODUCTS.filter((p) => p.id === id));

const CONTAINER = "max-w-360 mx-auto px-margin-mobile md:px-12";
const EYEBROW = "font-label-sm text-label-sm uppercase text-secondary mb-space-xs";
const H2 = "font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary";
const BUTTON = "inline-flex items-center justify-center gap-2 whitespace-nowrap px-8 py-4 font-label-md text-label-md uppercase transition-colors";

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
        className="relative min-h-[78vh] flex items-center overflow-hidden bg-primary text-surface"
      >
        <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/55 to-primary/35" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/90 via-primary/60 to-transparent" />
        <div className={`relative z-10 ${CONTAINER} w-full py-24 md:py-32`}>
          <div className="max-w-3xl">
            <p className="font-label-sm text-label-sm uppercase text-secondary-container mb-space-md">
              Islamabad Atelier &amp; Manufacture
            </p>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-surface-bright tracking-tight mb-space-md">
              Private-Label Leather Goods, Made in Islamabad.
            </h1>
            <p className="font-body-lg text-body-lg text-surface/90 max-w-2xl mb-space-xl">
              Footwear, dog harnesses, jackets, belts, bags and brass hardware, crafted for brands worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-space-md">
              <Link className={`${BUTTON} bg-secondary-container text-primary hover:bg-secondary-fixed-dim`} href="/products">
                Browse Products
              </Link>
              <Link className={`${BUTTON} border border-surface text-surface hover:bg-surface hover:text-primary`} href="/contact">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </HeroCarousel>

      <section aria-label="Key facts" className="bg-surface-container-low border-b border-outline-variant">
        <ul className={`${CONTAINER} grid grid-cols-2 xl:grid-cols-4`}>
          {TRUST.map(([icon, label], i) => (
            <li
              key={label}
              className={`flex items-center gap-2.5 py-space-md xl:py-space-lg font-label-sm text-label-sm uppercase text-primary ${
                i % 2 ? "pl-space-md xl:pl-0" : ""
              } ${i < 2 ? "border-b xl:border-b-0 border-outline-variant" : ""}`}
            >
              <Icon name={icon} className="text-[18px] text-secondary shrink-0" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${CONTAINER} w-full py-space-2xl`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <p className={EYEBROW}>Trade Catalogue</p>
            <h2 className={H2}>Our Products</h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Select a category to see styles, leathers, minimum order quantities and lead times.
          </p>
        </div>
        <CategoryTiles />
      </section>

      <section className="w-full border-t border-outline-variant">
        <div className={`${CONTAINER} py-space-2xl`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div>
              <p className={EYEBROW}>Reference Models</p>
              <h2 className={H2}>Featured Products</h2>
            </div>
            <div className="flex flex-col md:items-end gap-space-sm max-w-md">
              <p className="font-body-md text-body-md text-on-surface-variant md:text-right">
                Add styles to your quote list for FOB or DDP pricing from Islamabad.
              </p>
              <Link
                className="inline-flex items-center gap-1 whitespace-nowrap font-label-md text-label-md uppercase text-secondary hover:text-primary transition-colors"
                href="/products"
              >
                All products
                <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-mobile md:gap-gutter">
            {FEATURED.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-surface-container-low border-y border-outline-variant">
        <div className={`${CONTAINER} py-space-2xl`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div>
              <p className={EYEBROW}>Direct from Islamabad</p>
              <h2 className={H2}>How It Works</h2>
            </div>
            <Link
              className="inline-flex items-center gap-1 whitespace-nowrap font-label-md text-label-md uppercase text-secondary hover:text-primary transition-colors"
              href="/manufacturing"
            >
              See our manufacturing process
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-gutter-mobile md:gap-gutter">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border border-outline-variant bg-surface p-space-lg">
                <div className="flex items-center justify-between mb-space-md">
                  <Icon name={s.icon} className="text-secondary" />
                  <span className="font-label-sm text-label-sm uppercase text-secondary">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Compliance" className={`${CONTAINER} w-full py-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md`}>
        <p className="font-label-sm text-label-sm uppercase text-on-surface-variant">
          Factory compliance &amp; tannery standards
        </p>
        <ul className="flex flex-wrap gap-space-sm">
          {CERTIFICATES.map((c) => (
            <li
              key={c.short}
              className="whitespace-nowrap border border-primary px-4 py-2 font-label-sm text-label-sm uppercase text-primary"
            >
              {c.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="w-full bg-primary-container text-on-primary">
        <div className={`${CONTAINER} py-space-xl flex flex-col xl:flex-row xl:items-center justify-between gap-space-lg`}>
          <div>
            <p className="font-label-sm text-label-sm uppercase text-secondary-container mb-space-xs">Islamabad Trade Desk</p>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg">
              Ready to start your order?
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-space-md">
            <Link className={`${BUTTON} bg-secondary-container text-primary hover:bg-secondary-fixed-dim`} href="/contact">
              Get a Quote
            </Link>
            <WhatsAppLink className={`${BUTTON} border border-on-primary/60 hover:bg-on-primary hover:text-primary`}>
              <Icon name="chat" className="text-[18px]" />
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  );
}

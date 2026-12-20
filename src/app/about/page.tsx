import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { BRAND, CONTRACT_ARTICLES, TRADE_DESK, whatsappLink } from "@/lib/catalog";
import { CREDENTIALS, PROVENANCE } from "@/lib/company";
import { GUIDES, guideHref } from "@/lib/guides";
import { SIZES, responsive } from "@/lib/images";

const DESCRIPTION = `${BRAND} is a trade-only leather goods manufacturer in Islamabad, making private-label footwear, dog harnesses, jackets, belts, bags and brass hardware for brands worldwide.`;

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  openGraph: { title: `About ${BRAND}`, description: DESCRIPTION },
};

const SECTION = "w-full max-w-360 mx-auto px-margin-mobile md:px-12 border-b border-outline-variant";
const EYEBROW = "font-label-sm text-label-sm uppercase text-secondary mb-space-xs";
const H2 = "font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary";

export default function AboutPage() {
  const lines = CONTRACT_ARTICLES.map((a) => a.line.toLowerCase());

  return (
    <>
      <section className={`${SECTION} pt-space-xl pb-space-2xl`}>
        <p className={EYEBROW}>Islamabad Atelier &amp; Manufacture</p>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end">
          <h1 className="xl:col-span-7 font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">
            About {BRAND}
          </h1>
          <div className="xl:col-span-5 flex flex-col gap-space-md font-body-lg text-body-lg text-on-surface-variant">
            <p>{DESCRIPTION}</p>
            <p>
              We sell to brands and retailers only, never to the public. Every order is made to your specification:
              your leathers, colours, sizes and branding, from {lines.slice(0, -1).join(", ")} and {lines.at(-1)}.
            </p>
          </div>
        </div>
      </section>

      <section className={`${SECTION} py-space-2xl`}>
        <p className={EYEBROW}>Factory Credentials</p>
        <h2 className={`${H2} mb-space-xl`}>One Roof, Sector I-9, Islamabad</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-mobile md:gap-gutter">
          {CREDENTIALS.map((c) => (
            <div key={c.title} className="border border-outline-variant bg-surface-container-low p-space-lg flex flex-col">
              <Icon name={c.icon} className="text-secondary mb-space-sm" />
              <h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs">{c.title}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">{c.text}</p>
              <span className="font-label-sm text-label-sm uppercase text-secondary mt-space-md pt-space-sm border-t border-outline-variant">
                {c.footnote}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${SECTION} py-space-2xl`}>
        <p className={EYEBROW}>Materials &amp; Standards</p>
        <h2 className={`${H2} mb-space-xl`}>Traceable Leather, Bench-Made</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-mobile md:gap-gutter">
          {PROVENANCE.map((p) => (
            <article key={p.title} className="border border-outline-variant bg-surface-container-low flex flex-col">
              <div className="aspect-16/10 overflow-hidden bg-surface-container border-b border-outline-variant">
                <img
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  alt={p.alt}
                  {...responsive(p.image, SIZES.third)}
                />
              </div>
              <div className="p-space-lg flex-1 flex flex-col">
                <span className="font-label-sm text-label-sm uppercase text-secondary block mb-space-xs">{p.eyebrow}</span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm">{p.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">{p.text}</p>
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant mt-space-md pt-space-sm border-t border-outline-variant">
                  {p.footnote}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${SECTION} py-space-2xl`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <p className={EYEBROW}>Buyer Guides</p>
            <h2 className={H2}>Learn Before You Order</h2>
          </div>
          <Link
            className="inline-flex items-center gap-1 whitespace-nowrap font-label-md text-label-md uppercase text-secondary hover:text-primary transition-colors"
            href="/guides"
          >
            All guides
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter-mobile md:gap-gutter">
          {GUIDES.slice(0, 3).map((g) => (
            <li key={g.slug}>
              <Link
                className="group block h-full border border-outline-variant bg-surface-container-low p-space-lg hover:border-primary transition-colors"
                href={guideHref(g.slug)}
              >
                <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm">{g.title}</h3>
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm uppercase text-secondary">
                  Read guide
                  <Icon name="arrow_forward" className="text-[16px] transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 py-space-2xl">
        <div className="border border-outline-variant bg-surface-container p-space-lg md:p-space-xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-lg">
          <div className="max-w-2xl">
            <p className={EYEBROW}>Visit the Factory</p>
            <h2 className="font-headline-md text-headline-md text-primary mb-space-sm">See the benches before you order</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Book an in-person visit to {TRADE_DESK.address}, or a live video walk-through of the floor.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-space-md shrink-0 w-full xl:w-auto">
            <a
              className="inline-flex items-center justify-center whitespace-nowrap bg-primary text-on-primary font-label-md text-label-md uppercase px-7 py-3.5 hover:bg-primary-container transition-colors"
              href={whatsappLink(`Hello ${BRAND} export desk, I'd like to book a factory visit in Islamabad.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Factory Visit
            </a>
            <Link
              className="inline-flex items-center justify-center whitespace-nowrap border border-primary text-primary font-label-md text-label-md uppercase px-7 py-3.5 hover:bg-primary hover:text-on-primary transition-colors"
              href="/contact"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

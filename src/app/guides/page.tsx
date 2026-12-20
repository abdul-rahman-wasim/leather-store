import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES, formatGuideDate, guideHref } from "@/lib/guides";
import { SIZES, responsive } from "@/lib/images";

const DESCRIPTION =
  "Practical guides for brands sourcing leather goods: construction, materials, tech packs and working with a contract factory.";

export const metadata: Metadata = {
  title: "Guides",
  description: DESCRIPTION,
  openGraph: { title: "Leather Manufacturing Guides", description: DESCRIPTION },
};

const ORDERED = [...GUIDES].sort((a, b) => b.published.localeCompare(a.published));

export default function GuidesPage() {
  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl">
      <section className="pb-space-xl border-b border-outline-variant">
        <nav aria-label="Breadcrumb" className="mb-space-md">
          <ol className="flex items-center gap-space-sm font-label-sm text-label-sm uppercase text-on-surface-variant">
            <li>
              <Link className="hover:text-primary transition-colors duration-200" href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-outline">
              /
            </li>
            <li className="text-primary font-semibold">Guides</li>
          </ol>
        </nav>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end">
          <div className="xl:col-span-8">
            <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-sm">From the Islamabad Atelier</p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">
              Leather Manufacturing Guides
            </h1>
          </div>
          <p className="xl:col-span-4 xl:text-right font-body-md text-body-md text-on-surface-variant">{DESCRIPTION}</p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter pt-space-xl">
        {ORDERED.map((g) => (
          <article key={g.slug} className="group bg-surface-container-low border border-outline-variant flex flex-col">
            <Link href={guideHref(g.slug)} className="flex flex-col h-full">
              <div className="aspect-4/3 overflow-hidden bg-surface-container border-b border-outline-variant">
                <img
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  alt={g.imageAlt}
                  {...responsive(g.image, SIZES.card)}
                />
              </div>
              <div className="p-space-lg flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-space-sm mb-space-sm font-label-sm text-label-sm uppercase">
                  <span className="text-secondary">{g.category}</span>
                  <span className="shrink-0 whitespace-nowrap text-on-surface-variant">{g.readMinutes} min read</span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-primary mb-space-sm group-hover:text-accent-saddle transition-colors">
                  {g.title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">{g.summary}</p>
                <time dateTime={g.published} className="mt-space-md font-label-sm text-label-sm uppercase text-on-surface-variant">
                  {formatGuideDate(g.published)}
                </time>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleConfigurator } from "@/components/article/ArticleConfigurator";
import { Icon } from "@/components/Icon";
import { MediaGallery, type GalleryItem } from "@/components/MediaGallery";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  BRAND,
  CONTRACT_ARTICLES,
  CUSTOMIZATIONS,
  QUOTE_SPREAD,
  catalogHref,
  contractSpec,
  lineProducts,
  volumeTiers,
} from "@/lib/catalog";
import { SITE_URL, absoluteImage, jsonLd } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTRACT_ARTICLES.map((a) => ({ slug: a.slug }));
}

async function getArticle(props: PageProps<"/catalog/[slug]">) {
  const { slug } = await props.params;
  const article = CONTRACT_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: PageProps<"/catalog/[slug]">): Promise<Metadata> {
  const a = await getArticle(props);
  const title = `${a.line}: ${a.detail?.title ?? a.name}`;
  const description = a.detail?.intro ?? a.description;
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: absoluteImage((a.gallery?.[0] ?? a.workshop).image), alt: (a.gallery?.[0] ?? a.workshop).imageAlt }] },
  };
}

const usd = (n: number) => `$${n.toFixed(2)}`;
const LABEL = "font-label-sm text-label-sm uppercase";

export default async function CatalogPage(props: PageProps<"/catalog/[slug]">) {
  const a = await getArticle(props);
  const products = lineProducts(a.code);
  const facts = [
    ["Minimum Order", `${a.moq} ${a.unit.toLowerCase()} per style`],
    ["Sampling", contractSpec(a.specs, /sample/i)],
    ["Production", contractSpec(a.specs, /production/i)],
    ["Branding", contractSpec(a.specs, /brand/i)],
  ];
  const d = a.detail;
  const title = d?.title ?? a.name;
  const intro = d?.intro ?? a.description;
  const unit = a.unit.toLowerCase();
  const tiers = volumeTiers(a);
  const images: GalleryItem[] = a.gallery ?? [
    { image: a.workshop.image, imageAlt: a.workshop.imageAlt, label: "Workshop" },
    ...(d?.gallery ?? [{ image: a.image, imageAlt: a.imageAlt, label: "Finished" }]),
  ];
  const specs = d?.techSpecs ?? [...a.specs, a.options];

  const productLd = jsonLd({
    "@type": "Product",
    name: title,
    description: intro,
    sku: a.code,
    image: images.map((i) => absoluteImage(i.image)),
    brand: { "@type": "Brand", name: BRAND },
    url: `${SITE_URL}${catalogHref(a.slug)}`,
  });

  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pb-space-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={productLd} />
      <nav aria-label="Breadcrumb" className="py-space-lg border-b border-outline-variant">
        <ol className={`flex flex-wrap items-center gap-space-sm ${LABEL} text-on-surface-variant`}>
          <li>
            <Link className="hover:text-primary transition-colors" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li>
            <Link className="hover:text-primary transition-colors" href="/products">
              Products
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li className="text-primary font-semibold" aria-current="page">
            {a.line}
          </li>
        </ol>
      </nav>

      <section className="pt-space-xl pb-space-2xl border-b border-outline-variant">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end mb-space-xl">
          <div className="xl:col-span-7">
            <p className={`${LABEL} text-secondary mb-space-sm`}>Art # {a.code} · Private Label</p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">
              {a.line}
            </h1>
          </div>
          <p className="xl:col-span-5 font-body-md text-body-md text-on-surface-variant">{a.description}</p>
        </div>
        <dl className="grid grid-cols-2 xl:grid-cols-4 gap-space-md">
          {facts.map(([label, value]) => (
            <div key={label} className="border border-outline-variant bg-surface-container-low p-space-md">
              <dt className={`${LABEL} text-on-surface-variant mb-space-xs`}>{label}</dt>
              <dd className="font-body-md text-body-md text-primary font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {products.length > 0 && (
        <section className="py-space-2xl border-b border-outline-variant">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
            <div>
              <span className={`${LABEL} text-secondary block mb-space-xs`}>Reference Models</span>
              <h2 className="font-headline-md text-headline-md text-primary">
                {products.length} {a.line} {products.length === 1 ? "Style" : "Styles"}
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              Every style can be made in your leathers, colours and branding from {a.moq} {a.unit.toLowerCase()}.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-mobile md:gap-gutter">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        </section>
      )}

      <section className="pt-space-xl pb-space-2xl border-b border-outline-variant">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-mobile md:gap-gutter items-start">
          <div className="xl:col-span-7 min-w-0">
            <MediaGallery items={images} />
          </div>

          <div className="xl:col-span-5 min-w-0 flex flex-col gap-space-lg">
            <div className="border-b border-outline-variant pb-space-lg">
              <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-sm">
                <span className="font-label-md text-label-md uppercase text-secondary">Article Code: {a.code}</span>
                <span className={`${LABEL} text-on-surface-variant`}>Islamabad Atelier</span>
              </div>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-space-md">
                {title}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">{intro}</p>
              <div className="flex flex-wrap gap-space-sm">
                {(d?.badges ?? []).map((b, i) => (
                  <span
                    key={b.label}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1 ${LABEL} ${
                      i === 0 ? "border-outline-variant text-primary" : "border-secondary text-secondary"
                    }`}
                  >
                    <Icon name={b.icon} className="text-[14px]" />
                    {b.label}
                  </span>
                ))}
                <span className={`inline-flex items-center whitespace-nowrap border border-outline-variant px-2.5 py-1 ${LABEL} text-primary`}>
                  MOQ {a.moq} {a.unit}
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-space-sm mb-space-sm">
                <span className="font-label-md text-label-md uppercase text-primary">
                  Tiered MOQ Volume Pricing (FOB Islamabad)
                </span>
                <span className={`shrink-0 ${LABEL} text-on-surface-variant`}>USD / Unit</span>
              </div>
              <table className="w-full border border-outline-variant bg-surface-container-low text-left">
                <thead>
                  <tr className={`${LABEL} text-on-surface-variant bg-surface-container`}>
                    <th className="px-space-md py-3 font-medium">Order Volume</th>
                    <th className="px-space-md py-3 font-medium">Unit Price</th>
                    <th className="px-space-md py-3 font-medium text-right">Saving</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body-md text-body-md text-primary">
                  {tiers.map((t, i) => (
                    <tr key={t.min} className={i === tiers.length - 1 ? "bg-surface-container/60" : ""}>
                      <td className="px-space-md py-3 font-medium whitespace-nowrap">
                        {t.max ? `${t.min}–${t.max}` : `${t.min}+`} {unit}
                      </td>
                      <td className={`px-space-md py-3 font-semibold ${i === tiers.length - 1 ? "text-secondary" : ""}`}>
                        {usd(t.unit)}
                      </td>
                      <td className="px-space-md py-3 text-right text-on-surface-variant font-body-sm text-body-sm">
                        {t.discount ? `${Math.round(t.discount * 100)}%` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
                Indicative (±{Math.round(QUOTE_SPREAD * 100)}%) until the export desk confirms costing. Production lead
                time: {contractSpec(a.specs, /production/i)}.
              </p>
            </div>

            <ArticleConfigurator
              code={a.code}
              name={a.name}
              moq={a.moq}
              unit={a.unit.toLowerCase()}
              sample={a.sample}
              sampleLead={contractSpec(a.specs, /sample/i)}
              leathers={d?.leathers}
              hardware={d?.hardware}
              privateLabel={d?.privateLabel ?? CUSTOMIZATIONS.filter((c) => c.group === "branding").map((c) => c.id)}
            />
          </div>
        </div>
      </section>

      <section className="py-space-2xl border-b border-outline-variant">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-mobile md:gap-gutter">
          <div className={`min-w-0 ${d?.sizing ? "xl:col-span-5" : "xl:col-span-7"}`}>
            <span className={`${LABEL} text-secondary block mb-space-xs`}>01 / Engineering</span>
            <h2 className="font-headline-md text-headline-md text-primary mb-space-lg">Technical Specifications</h2>
            <dl className="border-t border-outline-variant divide-y divide-outline-variant">
              {specs.map(([label, value]) => (
                <div key={label} className="py-3.5 flex justify-between gap-4">
                  <dt className={`shrink-0 ${LABEL} text-on-surface-variant`}>{label}</dt>
                  <dd className="font-body-md text-body-md text-primary text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {d?.sizing && (
            <div className="xl:col-span-7 min-w-0">
              <span className={`${LABEL} text-secondary block mb-space-xs`}>02 / Ergonomics</span>
              <h2 className="font-headline-md text-headline-md text-primary mb-space-lg">Anatomical Y-Frame Sizing Matrix</h2>
              <div className="border border-outline-variant bg-surface-container-low overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className={`border-b border-outline-variant bg-surface-container ${LABEL} text-on-surface-variant`}>
                      {d.sizing.columns.map((c, i) => (
                        <th
                          key={c}
                          className={`px-space-md py-3.5 font-medium whitespace-nowrap ${
                            i === d.sizing!.columns.length - 1 ? "text-right" : ""
                          }`}
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant font-body-md text-body-md text-primary">
                    {d.sizing.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td
                            key={i}
                            className={`px-space-md py-3.5 whitespace-nowrap ${i === 0 ? "font-semibold" : ""} ${
                              i === row.length - 1 ? "text-right text-on-surface-variant" : ""
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {d?.provenance && (
        <section className="pt-space-2xl">
          <div className="mb-space-lg">
            <span className={`${LABEL} text-secondary block mb-space-xs`}>03 / Provenance</span>
            <h2 className="font-headline-md text-headline-md text-primary">Bench Construction &amp; Material Traceability</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-outline-variant divide-y sm:divide-y-0 sm:divide-x divide-outline-variant bg-surface-container-low">
            {d.provenance.map((p) => (
              <div key={p.title} className="p-space-lg">
                <Icon name={p.icon} className="text-secondary mb-space-sm" />
                <h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs">{p.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{p.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-space-2xl bg-surface-container-low border border-outline-variant p-space-lg md:p-space-xl flex flex-col xl:flex-row xl:items-center justify-between gap-space-lg">
        <div className="max-w-2xl">
          <p className={`${LABEL} text-secondary mb-space-sm`}>Your Design, Our Benches</p>
          <h2 className="font-headline-md text-headline-md text-primary mb-space-sm">Need a custom design?</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Send a tech pack, sketch or reference sample. We pattern it, cut a sample and quote your brand&apos;s
            version.
          </p>
        </div>
        <Link
          className="inline-flex items-center justify-center whitespace-nowrap bg-primary text-on-primary px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-primary-container transition-colors"
          href="/contact"
        >
          Get a Quote
        </Link>
      </section>
    </div>
  );
}

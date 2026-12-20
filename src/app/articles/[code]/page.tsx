import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleConfigurator } from "@/components/article/ArticleConfigurator";
import { Icon } from "@/components/Icon";
import { MediaGallery, type GalleryItem } from "@/components/MediaGallery";
import {
  BRAND,
  CONTRACT_ARTICLES,
  CUSTOMIZATIONS,
  QUOTE_SPREAD,
  articleHref,
  contractSpec,
  volumeTiers,
} from "@/lib/catalog";
import { SITE_URL, absoluteImage, jsonLd } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTRACT_ARTICLES.map((a) => ({ code: a.code.toLowerCase() }));
}

async function getArticle(props: PageProps<"/articles/[code]">) {
  const code = (await props.params).code.toUpperCase();
  const article = CONTRACT_ARTICLES.find((a) => a.code === code);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: PageProps<"/articles/[code]">): Promise<Metadata> {
  const a = await getArticle(props);
  const title = a.detail?.title ?? a.name;
  const description = a.detail?.intro ?? a.description;
  return {
    title: `Art # ${a.code}: ${title}`,
    description,
    openGraph: { title, description, images: [{ url: absoluteImage((a.gallery?.[0] ?? a.workshop).image), alt: (a.gallery?.[0] ?? a.workshop).imageAlt }] },
  };
}

const usd = (n: number) => `$${n.toFixed(2)}`;
const LABEL = "font-label-sm text-label-sm uppercase";

export default async function ArticlePage(props: PageProps<"/articles/[code]">) {
  const a = await getArticle(props);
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
    url: `${SITE_URL}${articleHref(a.code)}`,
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
            <Link className="hover:text-primary transition-colors" href="/categories">
              Contract Categories
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li>{a.line}</li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li className="text-primary font-semibold" aria-current="page">
            Art # {a.code}
          </li>
        </ol>
      </nav>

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
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-space-md">
                {title}
              </h1>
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
    </div>
  );
}

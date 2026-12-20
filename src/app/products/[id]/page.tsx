import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaGallery, type GalleryItem } from "@/components/MediaGallery";
import { ProductBuyBox } from "@/components/product/ProductBuyBox";
import { ProductCard } from "@/components/shop/ProductCard";
import { BRAND, CATEGORY_LABELS, PRODUCTS, categoryHref, productHref } from "@/lib/catalog";
import { SITE_URL, absoluteImage, jsonLd } from "@/lib/site";

/** Generic product page for products without a dedicated route (currently footwear). */
const PAGED = PRODUCTS.filter((p) => productHref(p) === `/products/${p.id}`);

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGED.map((p) => ({ id: p.id }));
}

async function getProduct(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  const product = PAGED.find((p) => p.id === id);
  if (!product) notFound();
  return product;
}

export async function generateMetadata(props: PageProps<"/products/[id]">): Promise<Metadata> {
  const p = await getProduct(props);
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: p.name, description: p.description, images: [{ url: absoluteImage(p.image), alt: p.imageAlt }] },
  };
}

export default async function ProductPage(props: PageProps<"/products/[id]">) {
  const p = await getProduct(props);
  const media = p.media;
  const items: GalleryItem[] = media
    ? [
        ...media.gallery,
        { image: media.gallery[0].image, imageAlt: `${p.imageAlt}, video`, label: "Video", video: media.video },
        ...(media.onFootVideo
          ? [{ ...media.gallery.at(-1)!, label: "Worn", video: media.onFootVideo }]
          : []),
      ]
    : [{ image: p.image, imageAlt: p.imageAlt, label: p.name }];
  const related = PAGED.filter((o) => o.category === p.category && o.id !== p.id).slice(0, 4);

  // No aggregateRating until there are real customer reviews (Google's review-snippet policy).
  const productLd = jsonLd({
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: (media?.gallery ?? [{ image: p.image }]).map((g) => absoluteImage(g.image)),
    material: p.material,
    brand: { "@type": "Brand", name: BRAND },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${p.id}`,
      price: p.priceUsd,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  });

  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pb-space-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={productLd} />
      <nav aria-label="Breadcrumb" className="py-space-lg border-b border-outline-variant">
        <ol className="flex flex-wrap items-center gap-space-sm font-label-sm text-label-sm uppercase text-on-surface-variant">
          <li>
            <Link className="hover:text-primary transition-colors" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li>
            <Link className="hover:text-primary transition-colors" href={categoryHref(p.category)}>
              {CATEGORY_LABELS[p.category]}
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li className="text-primary font-semibold" aria-current="page">
            {p.name}
          </li>
        </ol>
      </nav>

      <section className="pt-space-xl pb-space-2xl border-b border-outline-variant">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-mobile md:gap-gutter items-start">
          <div className="xl:col-span-7 min-w-0">
            <MediaGallery items={items} square cutout={media?.cutout} />
          </div>
          <div className="xl:col-span-5 min-w-0 flex flex-col gap-space-lg">
            <div className="border-b border-outline-variant pb-space-lg">
              <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-sm font-label-sm text-label-sm uppercase">
                <span className="text-secondary">{p.tag}</span>
                <span className="text-on-surface-variant">{p.stock}</span>
              </div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-space-md">
                {p.name}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">{p.description}</p>
            </div>
            <ProductBuyBox product={p} />
            {p.specs && (
              <dl className="border-t border-outline-variant divide-y divide-outline-variant">
                {p.specs.map(([label, value]) => (
                  <div key={label} className="py-3 flex justify-between gap-4">
                    <dt className="shrink-0 font-label-sm text-label-sm uppercase text-on-surface-variant">{label}</dt>
                    <dd className="font-body-sm text-body-sm text-primary text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pt-space-2xl">
          <div className="flex items-end justify-between gap-space-md mb-space-lg">
            <h2 className="font-headline-md text-headline-md text-primary">More {CATEGORY_LABELS[p.category]}</h2>
            <Link
              href={categoryHref(p.category)}
              className="whitespace-nowrap font-label-sm text-label-sm uppercase text-secondary hover:text-primary"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

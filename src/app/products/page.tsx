import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CONTRACT_ARTICLES, catalogHref, lineProducts } from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";

const DESCRIPTION =
  "Six private-label product lines made in our Islamabad factory. Pick a category to see styles, minimums, lead times and branding options.";

export const metadata: Metadata = {
  title: "Products",
  description: DESCRIPTION,
  openGraph: { title: "Trade Catalogue: Our Products", description: DESCRIPTION },
};

const LABEL = "font-label-sm text-label-sm uppercase";

export default function ProductsPage() {
  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl">
      <nav aria-label="Breadcrumb" className="mb-space-md">
        <ol className={`flex items-center gap-space-sm ${LABEL} text-on-surface-variant`}>
          <li>
            <Link className="hover:text-primary transition-colors" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li className="text-primary font-semibold" aria-current="page">
            Products
          </li>
        </ol>
      </nav>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end pb-space-xl mb-space-xl border-b border-outline-variant">
        <div className="xl:col-span-7">
          <p className={`${LABEL} text-secondary mb-space-xs`}>Trade Catalogue</p>
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">
            Our Products
          </h1>
        </div>
        <p className="xl:col-span-5 font-body-lg text-body-lg text-on-surface-variant">{DESCRIPTION}</p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-mobile md:gap-gutter">
        {CONTRACT_ARTICLES.map((a, i) => {
          const photo = a.gallery?.[0] ?? { image: a.image, imageAlt: a.imageAlt };
          const styles = lineProducts(a.code).length;
          return (
            <li key={a.code}>
              <Link
                href={catalogHref(a.slug)}
                className="group flex flex-col h-full border border-outline-variant bg-surface-container-low hover:border-primary transition-colors"
              >
                <div className="aspect-4/3 overflow-hidden bg-surface-container border-b border-outline-variant">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    alt={photo.imageAlt}
                    {...responsive(photo.image, SIZES.third)}
                    {...(i < 3 ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })}
                  />
                </div>
                <div className="p-space-lg flex items-center justify-between gap-space-md">
                  <div className="min-w-0">
                    <h2 className="font-headline-sm text-headline-sm text-primary">{a.line}</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      MOQ from {a.moq} {a.unit.toLowerCase()}
                      {styles > 0 && ` · ${styles} ${styles === 1 ? "style" : "styles"}`}
                    </p>
                  </div>
                  <Icon
                    name="arrow_forward"
                    className="shrink-0 text-secondary text-[22px] transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

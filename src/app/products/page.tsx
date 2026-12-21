import type { Metadata } from "next";
import Link from "next/link";
import { CategoryTiles } from "@/components/products/CategoryTiles";

const DESCRIPTION =
  "Private-label product lines made in our Islamabad factory. Pick a category to see styles and branding options, or send us your own design: we take custom orders.";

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
      <CategoryTiles eager />
    </div>
  );
}

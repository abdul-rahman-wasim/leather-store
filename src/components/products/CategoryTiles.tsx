import Link from "next/link";
import { CONTRACT_ARTICLES, catalogHref, lineProducts } from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";
import { Icon } from "../Icon";

/** The 6 product lines as photo tiles (photo, name, MOQ, styles), linking to their category pages. */
export function CategoryTiles({ eager = false }: { eager?: boolean }) {
  return (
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
                  {...(eager && i < 3 ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })}
                />
              </div>
              <div className="p-space-lg flex items-center justify-between gap-space-md">
                <div className="min-w-0">
                  <h3 className="font-headline-sm text-headline-sm text-primary">{a.line}</h3>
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
  );
}

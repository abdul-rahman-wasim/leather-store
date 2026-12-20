import type { MetadataRoute } from "next";
import { CONTRACT_ARTICLES, HARNESS_SLUG, PRODUCTS, catalogHref, productHref } from "@/lib/catalog";
import { GUIDES, guideHref } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/products`, changeFrequency: "weekly", priority: 0.9 },
    ...CONTRACT_ARTICLES.map((a) => ({
      url: `${SITE_URL}${catalogHref(a.slug)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/products/${HARNESS_SLUG}`, changeFrequency: "monthly", priority: 0.7 },
    ...PRODUCTS.filter((p) => productHref(p) === `/products/${p.id}`).map((p) => ({
      url: `${SITE_URL}/products/${p.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/manufacturing`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/guides`, changeFrequency: "weekly", priority: 0.6 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}${guideHref(g.slug)}`,
      lastModified: g.published,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}

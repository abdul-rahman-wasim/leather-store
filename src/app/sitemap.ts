import type { MetadataRoute } from "next";
import { CONTRACT_ARTICLES, HARNESS_SLUG, SHOP_FILTERS, articleHref } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/shop`, changeFrequency: "weekly", priority: 0.8 },
    ...SHOP_FILTERS.map((f) => ({ url: `${SITE_URL}/shop/${f}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    { url: `${SITE_URL}/products/${HARNESS_SLUG}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/categories`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/workshop`, changeFrequency: "monthly", priority: 0.6 },
    ...CONTRACT_ARTICLES.map((a) => ({
      url: `${SITE_URL}${articleHref(a.code)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

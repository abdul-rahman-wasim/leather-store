import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND, CONTRACT_ARTICLES, articleHref, sized } from "@/lib/catalog";
import { GUIDES, formatGuideDate, guideHref } from "@/lib/guides";
import { SITE_URL, jsonLd } from "@/lib/site";
import { SIZES, responsive } from "@/lib/images";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

async function getGuide(props: PageProps<"/guides/[slug]">) {
  const { slug } = await props.params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata(props: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = await getGuide(props);
  return {
    title: g.title,
    description: g.summary,
    openGraph: {
      type: "article",
      title: g.title,
      description: g.summary,
      publishedTime: g.published,
      images: [{ url: g.image, alt: g.imageAlt }],
    },
  };
}

export default async function GuidePage(props: PageProps<"/guides/[slug]">) {
  const g = await getGuide(props);
  const related = CONTRACT_ARTICLES.filter((a) => g.related.includes(a.code));
  const more = GUIDES.filter((o) => o.slug !== g.slug).slice(0, 2);

  const articleLd = jsonLd({
    "@type": "Article",
    headline: g.title,
    description: g.summary,
    image: g.image,
    datePublished: g.published,
    author: { "@type": "Organization", name: BRAND },
    publisher: { "@type": "Organization", name: BRAND },
    mainEntityOfPage: `${SITE_URL}${guideHref(g.slug)}`,
  });

  return (
    <article className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={articleLd} />
      <nav aria-label="Breadcrumb" className="mb-space-lg">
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
            <Link className="hover:text-primary transition-colors" href="/guides">
              Guides
            </Link>
          </li>
          <li aria-hidden="true" className="text-outline">
            /
          </li>
          <li className="text-primary font-semibold" aria-current="page">
            {g.category}
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs mb-space-md font-label-sm text-label-sm uppercase text-on-surface-variant">
          <span className="text-secondary">{g.category}</span>
          <time dateTime={g.published}>{formatGuideDate(g.published)}</time>
          <span className="whitespace-nowrap">{g.readMinutes} min read</span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-space-md">
          {g.title}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">{g.summary}</p>
      </header>

      <div className="mt-space-xl aspect-video max-w-5xl overflow-hidden border border-outline-variant bg-surface-container">
        <img fetchPriority="high" className="w-full h-full object-cover" alt={g.imageAlt} {...responsive(g.image, SIZES.article)} />
      </div>

      <div className="max-w-3xl mt-space-xl flex flex-col gap-space-xl">
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-headline-md text-headline-md text-primary mb-space-md">{s.heading}</h2>
            <div className="flex flex-col gap-space-md font-body-lg text-body-lg text-on-surface-variant">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {s.points && (
                <ul className="flex flex-col gap-space-sm pl-space-lg list-disc marker:text-secondary">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      {related.length > 0 && (
        <section className="max-w-5xl mt-space-2xl pt-space-xl border-t border-outline-variant">
          <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-xs">Related Contract Lines</p>
          <h2 className="font-headline-md text-headline-md text-primary mb-space-lg">Put It Into Production</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {related.map((a) => (
              <Link
                key={a.code}
                href={articleHref(a.code)}
                className="group flex gap-space-md items-center border border-outline-variant bg-surface-container-low p-space-sm hover:border-primary-container transition-colors"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-20 shrink-0 object-cover"
                  alt=""
                  src={sized(a.workshop.image, 160)}
                />
                <span className="min-w-0">
                  <span className="block font-label-sm text-label-sm uppercase text-secondary">Art # {a.code}</span>
                  <span className="block font-body-md text-body-md text-primary group-hover:text-accent-saddle transition-colors">
                    {a.name}
                  </span>
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    MOQ {a.moq} {a.unit}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="max-w-5xl mt-space-2xl pt-space-xl border-t border-outline-variant">
          <h2 className="font-headline-md text-headline-md text-primary mb-space-lg">More Guides</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {more.map((o) => (
              <li key={o.slug}>
                <Link href={guideHref(o.slug)} className="group block border-l-2 border-secondary pl-space-md">
                  <span className="block font-label-sm text-label-sm uppercase text-on-surface-variant mb-space-xs">
                    {o.category}
                  </span>
                  <span className="block font-headline-sm text-headline-sm text-primary group-hover:text-accent-saddle transition-colors">
                    {o.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

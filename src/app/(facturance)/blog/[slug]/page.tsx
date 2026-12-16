import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUp, CalendarDays, Clock3, UserRound } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { MarkdownContent } from "@/components/blog/markdown-content";
import { ArticleNavigation } from "@/components/blog/article-navigation";
import trial from "@/components/public-site/homepage-trial.module.css";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  type BlogArticle,
} from "@/lib/blog";
import { publicSiteConfig } from "@/lib/public-site-config";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

/** Derived from the Markdown files, so a new article needs no registration. */
export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

/**
 * Every article is known at build time, and the standalone production image
 * carries the rendered pages rather than src/content. Without this, an unknown
 * slug would be rendered on demand and the loader would look for Markdown that
 * is not in the image; with it, anything outside the list above is a 404.
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article introuvable" };
  }

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    image: post.image,
    article: {
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author] : [],
    },
  });
}

/**
 * BlogPosting for one article, built only from fields the front matter
 * actually carries. `image` appears when the article declares one and is left
 * out otherwise; no article records a modified date, so `dateModified` is
 * absent rather than invented, and the author is an Organization because every
 * byline names a team.
 */
function ArticleStructuredData({
  post,
  slug,
}: {
  post: BlogArticle;
  slug: string;
}) {
  const articleUrl = absoluteUrl(`/blog/${slug}`);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    inLanguage: "fr",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    ...(post.image ? { image: absoluteUrl(post.image) } : {}),
    ...(post.author
      ? { author: { "@type": "Organization", name: post.author } }
      : {}),
    publisher: {
      "@type": "Organization",
      name: publicSiteConfig.publisherName,
      url: publicSiteConfig.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/facturance-plus-logo.png"),
        width: 1919,
        height: 348,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      // Serialized from values this repository controls, never from input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

const dateFormatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

function formatPublishedAt(value: string): string | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date);
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const publishedAt = formatPublishedAt(post.publishedAt);

  const headings = Array.from(post.content.matchAll(/^##[ \t]+(.+)$/gm));
  const intro = post.content.slice(0, headings[0]?.index);
  const chapters = headings.map((heading, index) => ({
    id: "chapitre-" + (index + 1),
    title: heading[1].trim(),
    content: post.content.slice(heading.index, headings[index + 1]?.index),
  }));
  const sections = [
    ["accueil", "Présentation"],
    ...chapters.map(({ id, title }) => [id, title] as const),
    ["essai", "Découvrir Facturance Plus"],
    ["pied-de-page", "Pied de page"],
  ] as const;
  const primary = buttonVariants({ size: "lg" });
  const secondary = buttonVariants({ variant: "outline", size: "lg" });
  const panel = "flex min-h-[calc(100svh-var(--home-header))] items-center px-5 py-9 sm:px-8 xl:px-12";

  return (
    <article className="homepage-sections">
      <ArticleStructuredData post={post} slug={slug} />
      <div className="homepage-sections relative bg-slate-50">
        <section id="accueil" aria-labelledby="article-title" className={panel}>
          <div className="mx-auto w-full max-w-[84rem]">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_min(40%,26rem)] xl:gap-10">
              <div className="min-w-0">
                <header>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link href="/blog" className={buttonVariants({ variant: "outline" })}>
                      <ArrowLeft aria-hidden="true" /> Retour au blog
                    </Link>
                    <span className="border-l border-blue-200 pl-4 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                      {post.category}
                    </span>
                  </div>
                  <h1 id="article-title" className="mt-5 text-balance text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl xl:text-[2.5rem] xl:leading-[1.14]">
                    {post.title}
                  </h1>
                  <p className="mt-4 border-l-[3px] border-primary pl-4 leading-7 text-slate-600">{post.description}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-blue-100 pb-4 [&_svg]:text-primary">
                    {post.author && (
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <UserRound className="size-4" aria-hidden="true" />
                        {post.author}
                      </span>
                    )}
                    {publishedAt && (
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="size-4" aria-hidden="true" />
                        {publishedAt}
                      </span>
                    )}
                    {post.readTime && (
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock3 className="size-4" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    )}
                  </div>
                </header>
                {intro.trim() && (
                  <div className="text-[0.9375rem] [&>p]:mt-4 [&>p]:leading-7 [&>p]:text-slate-700">
                    <MarkdownContent content={intro} />
                  </div>
                )}
                {chapters.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={"#" + chapters[0].id} className={primary}>
                      Commencer la lecture <ArrowRight aria-hidden="true" />
                    </a>
                    <a href="#sommaire" className={secondary + " lg:hidden"}>Sommaire</a>
                  </div>
                )}
              </div>
              <ArticleNavigation sections={sections} />
            </div>
          </div>
        </section>

        {chapters.map(({ id, title, content }, index) => (
          <section key={id} id={id} aria-label={title} className={panel + " border-t border-blue-100"}>
            <div className="mx-auto w-full max-w-[84rem] lg:grid lg:grid-cols-[minmax(0,1fr)_min(40%,26rem)] lg:gap-8 xl:gap-10">
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <div className="mb-4 flex items-center justify-between gap-3 text-sm font-semibold text-primary">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="h-0.5 w-7 bg-primary" aria-hidden="true" />
                    Partie {index + 1} sur {chapters.length}
                  </span>
                  <a href="#sommaire" className="inline-flex items-center gap-2 hover:underline lg:hidden">
                    <ArrowUp className="size-4" aria-hidden="true" /> Sommaire
                  </a>
                </div>
                <div className="[&>h2]:mt-0 [&>h2]:text-balance sm:[&>h2]:text-3xl [&>p]:text-slate-700 [&_li]:text-slate-700">
                  <MarkdownContent content={content} />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="essai" className={trial.section} aria-labelledby="article-product-cta">
        <div className={trial.content}>
          <h2 id="article-product-cta">Découvrir <span>Facturance Plus</span></h2>
          <p>Devis, factures, clients, fournisseurs, articles, stocks et règlements, dans une seule application.</p>
          <div className={trial.actions}>
            <a href={CLIENT_SIGNUP_URL}>Démarrer l’essai gratuit <ArrowRight size={19} aria-hidden="true" /></a>
            <Link href="/features">Voir les fonctionnalités</Link>
          </div>
          <Link href="/blog" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" /> Retour au blog
          </Link>
        </div>
      </section>
    </article>
  );
}

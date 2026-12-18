import type { Metadata } from "next";
import Image from "next/image";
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
import { absoluteUrl, buildBreadcrumbs, buildPageMetadata } from "@/lib/seo";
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
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    article: {
      publishedTime: post.publishedAt,
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
      authors: post.author ? [post.author] : [],
    },
  });
}

/**
 * BlogPosting for one article, built only from fields the front matter
 * actually carries. `image` appears when the article declares one and is left
 * out otherwise. Only substantive revisions carry a modification date.
 * The author is an Organization because every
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

  const breadcrumbs = buildBreadcrumbs(
    [{ name: "Accueil", href: "/" }, { name: "Blog", href: "/blog" }],
    post.title,
  );
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    isPartOf: { "@id": absoluteUrl("/blog#blog") },
    headline: post.title,
    articleSection: post.category,
    url: articleUrl,
    description: post.description,
    datePublished: post.publishedAt,
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    inLanguage: "fr",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    ...(post.image ? { image: absoluteUrl(post.image) } : {}),
    ...(post.author
      ? { author: { "@type": "Organization", name: post.author,
          ...(post.author === "Équipe Facturance Plus" ? { url: absoluteUrl("/blog#equipe") } : {}),
        } }
      : {}),
    publisher: {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify([article, breadcrumbs]).replace(/</g, "\\u003c") }}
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
  const intro = post.content.slice(0, headings[0]?.index).trim();
  const separateIntro = Boolean(post.image && intro);
  const chapters = headings.map((heading, index) => ({
    id: "chapitre-" + (index + 1),
    title: heading[1].trim(),
    content: post.content.slice(heading.index, headings[index + 1]?.index),
  }));
  const sections = [
    ["accueil", "Présentation"],
    ...(separateIntro ? [["introduction", "Introduction"] as const] : []),
    ...chapters.map(({ id, title }) => [id, title] as const),
    ["essai", "Découvrir Facturance Plus"],
    ["pied-de-page", "Pied de page"],
  ] as const;
  const panel = "flex items-center px-5 py-7 sm:px-8 lg:min-h-[calc(100svh-var(--home-header))] lg:py-9 xl:px-12";

  return (
    <article className="homepage-sections">
      <ArticleStructuredData post={post} slug={slug} />
      <section id="accueil" aria-labelledby="article-title" className={panel + " bg-slate-50 lg:py-4"}>
        <div className="mx-auto flex w-full min-w-0 max-w-[84rem] flex-col justify-center gap-5 lg:min-h-[calc(100svh-var(--home-header)-2rem)]">
          <div className={post.image ? "relative mx-auto aspect-video w-full max-w-[min(56rem,110svh)] overflow-hidden rounded-xl bg-blue-50 shadow-sm lg:aspect-auto lg:min-h-32 lg:max-h-[min(24rem,43svh)] lg:grow" : "self-center"}>
            {post.image && (
              <Image
                src={post.image}
                alt={post.imageAlt ?? ""}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 60rem) min(56rem, 110svh), 100vw"
                className="object-contain"
              />
            )}
            <Link href="/blog" className={buttonVariants({
              variant: "outline",
              className: post.image ? "absolute left-2 top-2 border-white/70 bg-white/95 text-[#0b294d] shadow-md backdrop-blur-sm hover:bg-white focus-visible:ring-inset sm:left-5 sm:top-5" : "",
            })}>
              <ArrowLeft aria-hidden="true" /> <span className="max-sm:sr-only">Retour au blog</span>
            </Link>
          </div>
          <header className="mx-auto w-full max-w-5xl text-center">
            <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary before:h-px before:w-8 before:bg-blue-300 after:h-px after:w-8 after:bg-blue-300">
              {post.category}
            </p>
            <h1 id="article-title" className="mx-auto mt-2 max-w-[38ch] text-balance text-3xl font-bold leading-tight tracking-tight text-[#0b294d] sm:text-4xl xl:text-[clamp(2rem,5svh,2.625rem)] xl:leading-[1.12]">
              {post.title}
            </h1>
            <p className="mx-auto mt-3 max-w-3xl text-pretty leading-6 text-slate-600">{post.description}</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 [&_svg]:text-primary">
              {post.author && (
                <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <UserRound className="size-4" aria-hidden="true" />
                  {post.author === "Équipe Facturance Plus" ? (
                    <Link href="/blog#equipe" className="underline underline-offset-4 hover:text-primary">{post.author}</Link>
                  ) : post.author}
                </span>
              )}
              {publishedAt && (
                <span className="inline-flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  <time dateTime={post.publishedAt}>{publishedAt}</time>
                  {post.updatedAt && (
                    <time dateTime={post.updatedAt}>· Mis à jour le {formatPublishedAt(post.updatedAt)}</time>
                  )}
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
          {intro && !separateIntro && (
            <div className="space-y-4 text-[0.9375rem] [&>p]:leading-7 [&>p]:text-slate-700">
              <MarkdownContent content={intro} />
            </div>
          )}
        </div>
      </section>

      <div className="homepage-sections relative bg-slate-50">
        <ArticleNavigation sections={sections} />
        {separateIntro && (
          <section id="introduction" aria-label="Introduction" className={panel}>
            <div className="mx-auto w-full max-w-[84rem] lg:grid lg:grid-cols-[minmax(0,1fr)_min(40%,26rem)] lg:gap-8 xl:gap-10">
              <div className="min-w-0 [overflow-wrap:anywhere] [&>p]:text-slate-700">
                <h2 className="mb-4 text-3xl font-bold text-[#0b294d]">Introduction</h2>
                <MarkdownContent content={intro} />
              </div>
            </div>
          </section>
        )}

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
          <p>{post.trialPrompt ?? "Devis, factures, clients, fournisseurs, articles, stocks et règlements, dans une seule application."}</p>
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

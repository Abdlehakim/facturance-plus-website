import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, Newspaper } from "lucide-react";

import { HomepageNavigation } from "@/components/public-site/homepage-navigation";
import { SolutionIllustration } from "@/components/public-site/solution-illustration";
import trial from "@/components/public-site/homepage-trial.module.css";
import { Button } from "@/components/ui/button";
import { getAllBlogPosts, getFeaturedBlogPost } from "@/lib/blog";
import { absoluteUrl, buildBreadcrumbs, buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

export const metadata: Metadata = buildPageMetadata({
  title: "Facturation et gestion en Tunisie | Guides pratiques",
  description:
    "Guides pour les PME en Tunisie. Préparez vos devis et factures, suivez vos impayés, organisez votre stock et comparez les logiciels de facturation.",
  path: "/blog",
});

const dateFormatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

function formatPublishedAt(value: string): string | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date);
}

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const blog = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": absoluteUrl("/blog#blog"),
    url: absoluteUrl("/blog"),
    name: "Blog Facturance Plus",
    inLanguage: "fr-TN",
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#organization") },
    blogPost: posts.map(({ slug, title }) => ({
      "@type": "BlogPosting",
      "@id": absoluteUrl(`/blog/${slug}#article`),
      url: absoluteUrl(`/blog/${slug}`),
      headline: title,
    })),
  };
  const breadcrumbs = buildBreadcrumbs([{ name: "Accueil", href: "/" }], "Blog");
  // The featured article comes from front matter; the grid below lists the
  // rest, still newest first.
  const featured = getFeaturedBlogPost();
  const rest = featured
    ? posts.filter((post) => post.slug !== featured.slug)
    : posts;

  const rowSize = 4;
  const rows = Array.from({ length: Math.ceil(rest.length / rowSize) }, (_, index) =>
    rest.slice(index * rowSize, (index + 1) * rowSize),
  );

  return (
    <div className="homepage-sections">
      <HomepageNavigation blogRows={rows.length} />
      <section id="accueil" aria-labelledby="blog-title" className="flex min-h-[calc(100svh-var(--home-header))] flex-col justify-center bg-linear-to-b from-blue-50 to-slate-50 px-5 py-8 lg:px-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([blog, breadcrumbs]).replace(/</g, "\\u003c") }}
        />
        <header className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Blog Facturance Plus</p>
          <h1 id="blog-title" className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl">
            Guides de facturation et de gestion en Tunisie
          </h1>
          <p className="mt-3 text-balance text-sm leading-6 text-muted-foreground sm:text-base">
            Retrouvez nos conseils pour les PME et nos{" "}
            <Link href="/resources#outils-facturation" className="font-semibold text-primary underline underline-offset-4">
              outils gratuits de facturation
            </Link>.
          </p>
        </header>

        {featured ? (
          <article className="mx-auto mt-7 grid w-full max-w-6xl overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_14px_42px_#0b294d0e] md:grid-cols-[1.6fr_1fr]">
            <div className="p-5 sm:p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-primary">
                <span className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-white">
                  <Newspaper className="size-4" aria-hidden="true" /> À la une
                </span>
                {featured.category}
              </div>
              <h2 className="mt-4 text-balance text-xl font-bold tracking-tight text-[#0b294d] sm:text-2xl lg:text-3xl">
                <Link href={"/blog/" + featured.slug} className="hover:text-primary">{featured.title}</Link>
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{featured.description}</p>
              <div className="my-5 flex flex-wrap gap-4"><PostMeta post={featured} /></div>
              <div className="flex flex-wrap items-center gap-5">
                <Button asChild className="h-11 px-5">
                  <Link href={"/blog/" + featured.slug}>Lire l’article <ArrowRight aria-hidden="true" /></Link>
                </Button>
                {rows.length > 0 && (
                  <a href="#articles-1" className="text-sm font-semibold text-primary hover:underline">Parcourir les articles</a>
                )}
              </div>
            </div>
            {featured.image ? (
              <div className="relative order-first aspect-video bg-blue-50 md:order-last md:aspect-auto">
                <Image src={featured.image} alt={featured.imageAlt ?? ""} fill sizes="(min-width: 768px) 39vw, 100vw"
                  className="object-contain" loading="eager" fetchPriority="high" />
              </div>
            ) : (
              <div className="hidden items-center justify-center bg-linear-to-br from-blue-50 to-blue-100 text-primary md:flex">
                <div className="w-full max-w-md">
                  <SolutionIllustration kind={featured.category === "Stock" ? "stock" : featured.category.startsWith("Facturation") ? "invoice" : "sales"} />
                </div>
              </div>
            )}
          </article>
        ) : (
          <p className="mt-10 text-center text-lg font-semibold text-[#0b294d]">De nouveaux articles arrivent bientôt.</p>
        )}
      </section>

      {rows.map((row, index) => (
        <section key={index} id={"articles-" + (index + 1)} aria-labelledby={index === 0 ? "blog-title-list" : "blog-range-" + index}
          className="flex min-h-[calc(100svh-var(--home-header))] items-center border-t border-blue-100 bg-slate-50 px-5 py-9 even:bg-white lg:px-16">
          <div className="mx-auto w-full max-w-[88rem]">
            <header className="mb-6 flex items-center justify-between gap-4">
              {index === 0 && (
                <h2 id="blog-title-list" className="text-2xl font-bold tracking-tight text-[#0b294d] sm:text-3xl">
                  Tous les articles
                </h2>
              )}
              <span id={"blog-range-" + index} className="ml-auto shrink-0 text-sm font-semibold tabular-nums text-primary">
                <span className="sr-only">Articles </span>
                {index * rowSize + 1} – {index * rowSize + row.length} sur {rest.length}
              </span>
            </header>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {row.map(post => (
                <article key={post.slug} className="group relative flex min-w-0 flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-[0_6px_24px_#0b294d08] transition-colors hover:border-blue-300 focus-within:border-primary">
                  {post.image && (
                    <div className="relative -mx-5 -mt-5 mb-4 aspect-video overflow-hidden rounded-t-xl bg-blue-50">
                      <Image src={post.image} alt={post.imageAlt ?? ""} fill className="object-contain"
                        sizes="(min-width: 1536px) 340px, (min-width: 1280px) 24vw, (min-width: 768px) 50vw, 100vw" />
                    </div>
                  )}
                  <span className="w-fit rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-primary">{post.category}</span>
                  <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#0b294d] group-hover:text-primary">
                    <Link href={"/blog/" + post.slug} className="after:absolute after:inset-0">{post.title}</Link>
                  </h3>
                  <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">{post.description}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-blue-100 pt-4">
                    <PostMeta post={post} />
                  </div>
                  <span aria-hidden="true" className="mt-4 flex items-center justify-between text-sm font-semibold text-primary">
                    Lire l’article <ArrowRight className="size-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section id="equipe" aria-labelledby="equipe-title" className="scroll-mt-24 border-t border-blue-100 bg-white px-5 py-12">
        <div className="mx-auto max-w-3xl text-base leading-7 text-muted-foreground">
          <h2 id="equipe-title" className="text-2xl font-bold text-[#0b294d]">L’équipe Facturance Plus</h2>
          <p className="mt-3">Nous développons Facturance Plus et publions ces guides pour les indépendants, commerçants et PME en Tunisie.
            Nos exemples chiffrés sont fictifs. Les comparatifs indiquent les offres consultées et la date du relevé.</p>
          <p className="mt-3">Vous avez repéré une erreur ou un tarif qui a changé ?{" "}
            <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">Signalez-le à l’équipe</Link> en précisant le titre du guide.</p>
        </div>
      </section>

      <section id="essai" className={trial.section} aria-labelledby="blog-trial">
        <div className={trial.content}>
          <Image src="/facturance-plus-icon.svg" width={64} height={64} alt="" />
          <h2 id="blog-trial">Découvrez <span>Facturance Plus</span></h2>
          <p>Créez votre compte et découvrez l’application pendant trois jours, sans engagement.</p>
          <div className={trial.actions}>
            <a href={CLIENT_SIGNUP_URL}>Démarrer l’essai gratuit <ArrowRight size={19} aria-hidden="true" /></a>
            <Link href="/pricing">Voir les tarifs</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Date and reading time, each shown only when the article actually has one. */
function PostMeta({
  post,
}: {
  post: { publishedAt: string; readTime: string };
}) {
  const publishedAt = formatPublishedAt(post.publishedAt);

  return (
    <>
      {publishedAt && (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {publishedAt}
        </span>
      )}
      {post.readTime && (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock3 className="size-3.5" aria-hidden="true" />
          {post.readTime}
        </span>
      )}
    </>
  );
}

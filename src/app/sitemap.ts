import type { MetadataRoute } from "next";

import { getAllBlogPosts } from "@/lib/blog";
import { helpGuides, offlinePath } from "@/lib/help-guides";
import { industries, industryPath } from "@/lib/industries";
import { absoluteUrl } from "@/lib/seo";

/**
 * The public Facturance Plus pages this site owns. The client application no
 * longer publishes a sitemap for them: it is the authenticated app and is
 * served noindex.
 *
 * `lastModified` is reported only where a real date exists. The articles carry
 * a published date; the static pages carry nothing, so they omit the field.
 * Stamping the render time on every route would tell a crawler the entire site
 * changed on every fetch, which is worse than saying nothing at all.
 */
const PUBLIC_PATHS: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/logiciel-facturation-tunisie", priority: 0.9 },
  { path: offlinePath, priority: 0.9 },
  ...industries.map(({ slug }) => ({ path: industryPath(slug), priority: 0.8 })),
  { path: "/centre-aide", priority: 0.7 },
  ...helpGuides.map(({ slug }) => ({ path: `/centre-aide/${slug}`, priority: 0.6 })),
  { path: "/modele-facture-tunisie", priority: 0.8 },
  { path: "/generateur-facture-tunisie", priority: 0.8 },
  { path: "/calcul-tva-tunisie", priority: 0.8 },
  { path: "/generateur-bon-livraison-tunisie", priority: 0.8 },
  { path: "/generateur-bon-commande-tunisie", priority: 0.8 },
  { path: "/calcul-retenue-a-la-source-tunisie", priority: 0.8 },
  { path: "/calcul-marge-commerciale-tunisie", priority: 0.8 },
  { path: "/calcul-prix-vente-tunisie", priority: 0.8 },
  { path: "/modele-devis-tunisie", priority: 0.8 },
  { path: "/montant-en-lettres-tunisie", priority: 0.8 },
  { path: "/logiciel-gestion-commerciale-tunisie", priority: 0.9 },
  { path: "/logiciel-gestion-stock-tunisie", priority: 0.9 },
  { path: "/comparatif-logiciel-facturation-tunisie", priority: 0.8 },
  { path: "/pricing", priority: 0.9 },
  { path: "/features", priority: 0.9 },
  { path: "/blog", priority: 0.8 },
  { path: "/resources", priority: 0.7 },
  // Server-rendered from the public showcase endpoint, so its content can
  // change without a deployment. No lastModified is reported: the set is
  // read live and there is no date that describes it.
  { path: "/nos-clients", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/support", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/legal", priority: 0.3 },
  { path: "/data-requests", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = PUBLIC_PATHS.map(
    ({ path, priority }) => ({
      url: absoluteUrl(path),
      changeFrequency: path === "/" ? "weekly" : "yearly",
      priority,
    }),
  );

  // Article routes come from the same source the blog renders from, so a new
  // post appears here without a second list to maintain.
  const articleEntries: MetadataRoute.Sitemap = getAllBlogPosts().map(
    (post) => {
      const lastModified = new Date(post.updatedAt ?? post.publishedAt);

      return {
        url: absoluteUrl(`/blog/${post.slug}`),
        ...(post.image ? { images: [absoluteUrl(post.image)] } : {}),
        ...(Number.isNaN(lastModified.getTime())
          ? {}
          : { lastModified }),
        changeFrequency: "yearly",
        priority: 0.6,
      };
    },
  );

  return [...staticEntries, ...articleEntries];
}

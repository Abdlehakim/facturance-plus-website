import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

/**
 * The blog's only loading logic.
 *
 * Articles are Markdown files under src/content/blog. Adding one is the whole
 * publishing workflow: the listing, the article route, `generateStaticParams`
 * and the sitemap all read from here, so nothing has to be registered by hand.
 *
 * Server only, and enforced by `node:fs`: importing this from a client
 * component fails the build rather than shipping the loader to the browser.
 * The files are read at build or server-render time, never from a browser
 * request.
 */

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");
const CLOUDINARY_WEBP_COVER =
  /^https:\/\/res\.cloudinary\.com\/j3zhi4du\/image\/upload\/f_webp\/v\d+\/[a-z0-9-]+\.webp$/;

/** Front matter. Record updatedAt only for substantive editorial revisions. */
export type BlogArticleMeta = {
  title: string;
  seoTitle?: string;
  imageAlt?: string;
  trialPrompt?: string;
  slug: string;
  description: string;
  category: string;
  /** ISO date, e.g. "2026-09-30". */
  publishedAt: string;
  updatedAt?: string;
  author: string;
  readTime: string;
  featured?: boolean;
  /** Local path or resolved Cloudinary cover URL. */
  image?: string;
};

/** A listing entry: everything the cards need, without the Markdown body. */
export type BlogArticleSummary = BlogArticleMeta;

export type BlogArticle = BlogArticleMeta & {
  /** The Markdown body, front matter removed. */
  content: string;
};

const REQUIRED_FIELDS = [
  "title",
  "slug",
  "description",
  "category",
  "publishedAt",
  "author",
  "readTime",
] as const;

/**
 * Validates one file's front matter.
 *
 * Throws rather than returning a partial article: a malformed field is an
 * authoring mistake, and failing at build time is easier to act on than a page
 * that renders with a blank title.
 */
function parseMeta(data: Record<string, unknown>, file: string): BlogArticleMeta {
  for (const field of REQUIRED_FIELDS) {
    const value = data[field];
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(
        `Article "${file}": le champ "${field}" est obligatoire et doit être une chaîne non vide.`,
      );
    }
  }

  if (Number.isNaN(new Date(data.publishedAt as string).getTime())) {
    throw new Error(
      `Article "${file}": "publishedAt" (${String(data.publishedAt)}) n'est pas une date valide.`,
    );
  }

  const updatedAt = data.updatedAt;
  if (updatedAt !== undefined && (
    typeof updatedAt !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(updatedAt) ||
    !Number.isFinite(Date.parse(updatedAt)) ||
    new Date(updatedAt).toISOString().slice(0, 10) !== updatedAt ||
    Date.parse(updatedAt) < Date.parse(data.publishedAt as string)
  )) {
    throw new Error(`Article "${file}": date de mise à jour invalide.`);
  }

  if (data.featured !== undefined && typeof data.featured !== "boolean") {
    throw new Error(`Article "${file}": "featured" doit être un booléen.`);
  }

  for (const key of ["seoTitle", "imageAlt", "trialPrompt"] as const) {
    const value = data[key];
    if (value !== undefined && (typeof value !== "string" || !value.trim())) {
      throw new Error(`Article "${file}": le champ "${key}" doit être une chaîne non vide.`);
    }
  }

  let image = data.image;
  if (image === "cloudinary" && /^[a-z0-9-]+$/.test(data.slug as string)) {
    image = `https://res.cloudinary.com/j3zhi4du/image/upload/f_jpg,q_auto,w_1200/${data.slug}.jpg`;
  } else if (
    image !== undefined &&
    (typeof image !== "string" ||
      (!/^\/(?!\/)[^\\\r\n\t]*$/.test(image) && !CLOUDINARY_WEBP_COVER.test(image)))
  ) {
    throw new Error(
      `Article "${file}": "image" doit être un chemin local, "cloudinary" ou une URL WebP Cloudinary autorisée.`,
    );
  }

  return {
    title: data.title as string,
    ...(typeof data.seoTitle === "string" ? { seoTitle: data.seoTitle } : {}),
    ...(typeof data.imageAlt === "string" ? { imageAlt: data.imageAlt } : {}),
    ...(typeof data.trialPrompt === "string" ? { trialPrompt: data.trialPrompt } : {}),
    slug: data.slug as string,
    description: data.description as string,
    category: data.category as string,
    publishedAt: data.publishedAt as string,
    ...(typeof updatedAt === "string" ? { updatedAt } : {}),
    author: data.author as string,
    readTime: data.readTime as string,
    ...(data.featured === true ? { featured: true } : {}),
    ...(typeof image === "string" ? { image } : {}),
  };
}

/**
 * Newest first, then by slug so that articles sharing a publication date keep a
 * stable order across machines - readdir order is not dependable.
 */
function byPublishedAtDesc(a: BlogArticleMeta, b: BlogArticleMeta): number {
  const difference =
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  return difference !== 0 ? difference : a.slug.localeCompare(b.slug);
}

function readArticles(): BlogArticle[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"));

  const articles = files.map((file) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const meta = parseMeta(data as Record<string, unknown>, file);

    if (meta.slug !== path.basename(file, ".md")) {
      throw new Error(
        `Article "${file}": le slug "${meta.slug}" ne correspond pas au nom du fichier.`,
      );
    }

    return { ...meta, content: content.trim() };
  });

  const slugs = new Set<string>();
  for (const article of articles) {
    if (slugs.has(article.slug)) {
      throw new Error(`Slug d'article en double : "${article.slug}".`);
    }
    slugs.add(article.slug);
  }

  return articles.sort(byPublishedAtDesc);
}

// Read once per process. The files cannot change while the server is running a
// production build, and `next dev` restarts the module on edit.
let cache: BlogArticle[] | null = null;

function allArticles(): BlogArticle[] {
  cache ??= readArticles();
  return cache;
}

/** Every article, newest first. */
export function getAllBlogPosts(): BlogArticleSummary[] {
  return allArticles().map(({ content: _content, ...meta }) => meta);
}

export function getBlogPostBySlug(slug: string): BlogArticle | undefined {
  return allArticles().find((article) => article.slug === slug);
}

/**
 * The article shown in the "À la une" slot.
 *
 * The first one flagged `featured` in sort order wins, so two flagged articles
 * still give a stable result rather than depending on file order. With none
 * flagged, the newest article stands in.
 */
export function getFeaturedBlogPost(): BlogArticleSummary | undefined {
  const posts = getAllBlogPosts();
  return posts.find((post) => post.featured === true) ?? posts[0];
}

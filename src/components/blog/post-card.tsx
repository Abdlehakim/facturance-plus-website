import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import type { BlogArticleSummary } from "@/lib/blog";

const dateFormatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

function formatPublishedAt(value: string): string | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date);
}

export function PostCard({ post, sizes = "(min-width: 1536px) 340px, (min-width: 1280px) 24vw, (min-width: 768px) 50vw, 100vw" }: {
  post: BlogArticleSummary;
  sizes?: string;
}) {
  return (
    <article className="group relative flex min-w-0 flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-[0_6px_24px_#0b294d08] transition-colors hover:border-blue-300 focus-within:border-primary">
      {post.image && (
        <div className="relative -mx-5 -mt-5 mb-4 aspect-video overflow-hidden rounded-t-xl bg-blue-50">
          <Image src={post.image} alt={post.imageAlt ?? ""} fill className="object-contain"
            sizes={sizes} />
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
  );
}

/** Date and reading time, each shown only when the article actually has one. */
export function PostMeta({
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

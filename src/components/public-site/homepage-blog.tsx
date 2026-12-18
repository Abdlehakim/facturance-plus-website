import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PostCard } from "@/components/blog/post-card";
import { getAllBlogPosts } from "@/lib/blog";
import styles from "./homepage-blog.module.css";

export function HomepageBlog() {
  const latest = getAllBlogPosts().slice(0, 3);
  return (
    <section id="blog" aria-labelledby="home-blog-title" className={styles.section}>
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Blog Facturance Plus</p>
            <h2 id="home-blog-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl">
              Nos derniers articles
            </h2>
          </div>
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-3 rounded-xl border border-blue-200 bg-white px-5 text-sm font-semibold text-primary shadow-sm hover:border-primary">
            Voir tous les articles <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </header>
        <div className="grid gap-5 md:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} sizes="(min-width: 1280px) 370px, (min-width: 768px) 32vw, 100vw" />
          ))}
        </div>
      </div>
    </section>
  );
}

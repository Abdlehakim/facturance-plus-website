import { Quote, Star } from "lucide-react";

import { connection } from "next/server";

import { resolveApiBaseUrl, safeDirectoryLogoUrl } from "@/lib/showcase-api";
import { DirectoryCompanyLogo } from "./directory-company-logo";
import { HomepageReviewsCarousel } from "./homepage-reviews-carousel";

export async function loadHomepageReviews() {
  await connection();
  const baseUrl = resolveApiBaseUrl();
  if (baseUrl) {
    try {
      const response = await fetch(`${baseUrl}/public/showcase/homepage-reviews`, {
        cache: "no-store",
        signal: AbortSignal.timeout(2500),
      });
      const data: unknown = response.ok ? await response.json() : null;
      if (Array.isArray(data) && data.length <= 60) {
        const published = data.flatMap((value: unknown) => {
          if (!value || typeof value !== "object") return [];
          const { slug, logoUrl, name, quote, rating, sector } = value as Record<string, unknown>;
          if (typeof slug !== "string" || typeof name !== "string" || !name.trim() ||
              typeof quote !== "string" || !quote.trim() || typeof rating !== "number" ||
              !Number.isInteger(rating) || rating < 1 || rating > 5) return [];
          const logoSrc = safeDirectoryLogoUrl(logoUrl, slug);
          return [{ slug, name, quote, rating, logoSrc, sector: typeof sector === "string" ? sector.trim() : "" }];
        });
        return published;
      }
    } catch {
      // A failed read must never serve a stale approved review.
    }
  }
  return [];
}

const MAX_REVIEW_CHARACTERS = 180;

function reviewExcerpt(quote: string) {
  const characters = Array.from(quote.trim().replace(/\s+/g, " "));
  if (characters.length <= MAX_REVIEW_CHARACTERS) return characters.join("");

  const excerpt = characters.slice(0, MAX_REVIEW_CHARACTERS - 1).join("");
  const lastSpace = excerpt.lastIndexOf(" ");
  const cutInsideWord = characters[MAX_REVIEW_CHARACTERS - 1] !== " ";
  return `${cutInsideWord && lastSpace > 0 ? excerpt.slice(0, lastSpace) : excerpt.trimEnd()}…`;
}

export function HomepageReviews({ reviews }: { reviews: Awaited<ReturnType<typeof loadHomepageReviews>> }) {
  return (
    <section
      id="avis-clients"
      aria-labelledby="reviews-title"
      className="flex items-center bg-gradient-to-b from-[#f9fbfe] via-white to-blue-50 py-12 xl:min-h-[calc(100svh-var(--home-header))] xl:py-[clamp(1rem,4svh,3rem)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 text-center sm:px-8 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Avis clients</p>
        <h2 id="reviews-title" className="mt-3 text-3xl font-bold tracking-tight text-balance text-[#0b294d] sm:text-4xl">
          Facturance Plus au quotidien
        </h2>
        <HomepageReviewsCarousel>
          {reviews.map((review, index) => {
            const { slug, name, quote, rating, logoSrc, sector } = review;
            const featured = index % 3 === 1;

            return (
              <figure
                key={slug}
                className={`flex h-[22rem] min-w-0 flex-col overflow-hidden rounded-3xl border shadow-[0_12px_36px_rgb(11_41_77/0.08)] ${
                  featured
                    ? "border-transparent bg-gradient-to-br from-[#08264c] to-[#0757a7] text-white"
                    : "border-blue-100 bg-white text-[#0b294d]"
                }`}
              >
                <div className="flex min-h-0 min-w-0 flex-1 flex-col px-6 py-5 lg:px-7 lg:pt-7">
                  <div className="mb-3 flex shrink-0 items-center justify-between gap-4">
                    <span role="img" aria-label={`${rating} sur 5`} className="flex gap-1 text-amber-500">
                      {Array.from({ length: rating }, (_, i) => (
                        <Star key={i} aria-hidden="true" className="size-4 fill-current" />
                      ))}
                    </span>
                    <Quote aria-hidden="true" className={`size-7 fill-current ${featured ? "text-[#78f0c6]" : "text-primary/50"}`} />
                  </div>
                  <blockquote
                    tabIndex={0}
                    data-scroll-local
                    className="min-h-0 overflow-y-auto wrap-anywhere leading-relaxed [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-current"
                  >
                    {reviewExcerpt(quote)}
                  </blockquote>
                </div>
                <figcaption className="flex shrink-0 flex-col items-center gap-1.5 border-t border-current/10 px-6 py-3 text-center lg:px-7">
                  <span className={`text-xs font-semibold ${featured ? "text-blue-100" : "text-muted-foreground"}`}>
                    Avis laissé par
                  </span>
                  <DirectoryCompanyLogo key={logoSrc} src={logoSrc} name={name} compact />
                  {sector && (
                    <span className={`max-w-full rounded-full px-3 py-1 wrap-anywhere text-sm font-semibold leading-snug ${
                      featured ? "bg-white/15 text-white" : "bg-blue-100 text-blue-900"
                    }`}>
                      {sector}
                    </span>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </HomepageReviewsCarousel>
      </div>
    </section>
  );
}

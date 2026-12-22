"use client";

import { MessageSquare, MessageSquareText, Star } from "lucide-react";
import { Children, useState, useSyncExternalStore, type ReactNode } from "react";

const desktopQuery = "(min-width: 48rem)";
const desktopPageSize = 3;

function subscribeToWidth(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getPageSize() {
  return window.matchMedia(desktopQuery).matches ? desktopPageSize : 1;
}

export function HomepageReviewsCarousel({ children }: { children: ReactNode }) {
  const cards = Children.toArray(children);
  const pageSize = useSyncExternalStore(subscribeToWidth, getPageSize, () => desktopPageSize);
  const [selectedReview, setSelectedReview] = useState(0);
  const pageCount = Math.ceil(cards.length / pageSize);
  const page = Math.min(Math.floor(selectedReview / pageSize), Math.max(0, pageCount - 1));
  const firstReview = page * pageSize;
  const visibleCards = cards.slice(firstReview, firstReview + pageSize);
  // Two of six tracks plus their gap match one of the original three tracks.
  const layout = visibleCards.length === 0
    ? "h-[22rem]"
    : visibleCards.length === desktopPageSize
      ? "md:grid-cols-3"
      : `md:grid-cols-6 md:[&>*]:col-span-2 ${
          visibleCards.length === 1 ? "md:[&>:first-child]:col-start-3" : "md:[&>:first-child]:col-start-2"
        }`;

  return (
    <>
      <div id="client-review-cards" aria-live="polite" className={`mt-8 grid gap-5 text-left ${layout}`}>
        {cards.length > 0 ? visibleCards : (
          <div className="flex flex-col items-center gap-4 px-4 pt-8 text-center sm:pt-10">
            <div aria-hidden="true" className="relative size-28 rounded-full bg-blue-50/75 sm:size-32">
              <MessageSquare
                className="absolute top-[19%] left-[12%] size-[52%] fill-blue-100/60 text-blue-400"
                strokeWidth={1.5}
              />
              <MessageSquareText
                className="absolute top-[34%] left-[32%] size-[56%] -scale-x-100 fill-blue-50 text-blue-900"
                strokeWidth={1.5}
              />
              <Star
                className="absolute top-[7%] right-[6%] size-[24%] fill-blue-50 text-blue-900"
                strokeWidth={1.75}
              />
            </div>
            <p className="text-base font-medium text-muted-foreground sm:text-lg">
              Aucun avis client pour le moment.
            </p>
          </div>
        )}
      </div>
      {pageCount > 1 && (
        <div role="group" aria-label="Pages des avis clients" className="mt-5 flex flex-wrap justify-center">
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Afficher la page ${index + 1} sur ${pageCount} des avis clients`}
              aria-controls="client-review-cards"
              aria-current={page === index ? "true" : undefined}
              onClick={() => setSelectedReview(index * pageSize)}
              className="group grid size-11 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span aria-hidden="true" className="size-3 rounded-full border border-primary/60 group-hover:bg-blue-200 group-aria-[current=true]:bg-primary" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

"use client";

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
        {visibleCards}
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

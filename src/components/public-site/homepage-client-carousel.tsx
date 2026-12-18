"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./nos-clients-page.module.css";

const control = "grid size-9 cursor-pointer place-items-center rounded-full text-primary transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-ring";

export function HomepageClientCarousel({ cards, unavailable }: { cards: ReactNode[]; unavailable?: boolean }) {
  const list = useRef<HTMLDivElement>(null);
  const [{ page, previous }, setSlide] = useState<{ page: number; previous: number | null }>({ page: 0, previous: null });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const pages = Math.max(1, Math.ceil(cards.length / 2));
  const current = page % pages;

  function changePage(step: number, count: number) {
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSlide(({ page }) => ({
      page: (page + step + count) % count,
      previous: animate ? page % count : null,
    }));
  }

  useEffect(() => {
    if (pages < 2 || !list.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const checkMotion = () => setPaused(motion.matches);
    checkMotion();
    motion.addEventListener("change", checkMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(list.current);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", checkMotion);
    };
  }, [pages]);

  useEffect(() => {
    if (pages < 2 || paused || hovered || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) changePage(1, pages);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [pages, paused, hovered, visible]);

  function move(step: number) {
    setPaused(true);
    changePage(step, pages);
  }

  return (
    <div className="contents">
      <div className="order-last w-full max-w-[664px] lg:col-start-1 lg:row-span-3 lg:row-start-1">
        <div
          ref={list}
          className={`${styles.carouselCards} grid`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setPaused(true)}
        >
          {[current, previous].map(index => {
            if (index === null || index >= pages) return null;
            const outgoing = index !== current;
            return (
              <ul
                key={index}
                inert={outgoing}
                aria-hidden={outgoing || !cards.length}
                className="col-start-1 row-start-1 flex min-w-0 flex-col items-center justify-center gap-6 sm:flex-row sm:items-stretch"
                onAnimationEnd={event => {
                  if (outgoing && event.target === event.currentTarget) {
                    setSlide(state => ({ ...state, previous: null }));
                  }
                }}
              >
                {cards[index * 2] ?? <li aria-hidden="true" className={styles.companyCard} />}
                {cards[index * 2 + 1] ?? (cards.length > 2 ? cards[0] : <li aria-hidden="true" className={styles.companyCard} />)}
              </ul>
            );
          })}
        </div>
        {unavailable && <p role="status" className="mt-3 text-center">Annuaire momentanément indisponible</p>}
      </div>
      {pages > 1 && (
        <div role="group" aria-label="Défilement des clients" className="mx-auto flex w-fit items-center gap-1 rounded-full border border-[#d5e3f5] bg-white p-1 shadow-[0_4px_16px_#0b294d0d] lg:col-start-2 lg:row-start-1">
          <button type="button" className={control} aria-label="Clients précédents" onClick={() => move(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="flex items-center gap-2 px-2 text-sm font-semibold tabular-nums text-primary" aria-live={paused ? "polite" : "off"}>
            {current + 1} <span className="font-normal text-slate-400">/</span> <span className="text-slate-600">{pages}</span>
            <span aria-hidden="true" className="ml-1 h-1 w-12 overflow-hidden rounded-full bg-blue-100">
              <span className="block h-full rounded-full bg-primary motion-safe:transition-[width]" style={{ width: `${100 * (current + 1) / pages}%` }} />
            </span>
          </span>
          <button type="button" className={control} aria-label="Clients suivants" onClick={() => move(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <span aria-hidden="true" className="mx-1 h-5 w-px bg-blue-100" />
          <button type="button" className={`${control} bg-blue-50 hover:bg-blue-100`} onClick={() => setPaused(value => !value)}
            aria-label={paused ? "Reprendre le défilement" : "Suspendre le défilement"}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}

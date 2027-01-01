"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const homeSections = [
  ["accueil", "Accueil"],
  ["features", "Fonctionnalités"],
  ["pricing", "Tarifs"],
  ["nos-clients", "Nos clients"],
  ["tarif-multi-entreprises", "Multi-entreprises et sur mesure"],
  ["avis-clients", "Avis clients"],
  ["demarrage", "Démarrage"],
  ["solutions", "Solutions"],
  ["outils-gratuits", "Outils gratuits"],
  ["essai", "Essai gratuit"],
  ["blog", "Blog"],
  ["pied-de-page", "Pied de page"],
] as const;

const pricingSections = [
  ["accueil", "Tarifs"],
  ["tarif-multi-entreprises", "Multi-entreprises et sur mesure"],
  ["inclus", "Fonctionnalités incluses"],
  ["questions", "Questions et essai gratuit"],
  ["pied-de-page", "Pied de page"],
] as const;

export function HomepageNavigation({ directoryRows, pricing = false, blogRows, customSections, navigationLabel, reading = false, onActiveChange, variant }: {
  /** The thinner, lighter rail of the main homepage; every other page keeps the default. */
  variant?: "homeHero";
  navigationLabel?: string;
  reading?: boolean;
  onActiveChange?: (id: string) => void;
  customSections?: readonly (readonly [string, string])[];
  directoryRows?: number;
  pricing?: boolean;
  blogRows?: number;
}) {
  const directory = directoryRows !== undefined;
  const sections = useMemo(() => {
    if (customSections) return customSections;
    if (blogRows !== undefined) {
      const articles = Array.from({ length: blogRows }, (_, index) =>
        ["articles-" + (index + 1), "Articles · " + (index + 1) + " / " + blogRows] as const);
      return [["accueil", "À la une"] as const, ...articles, ["essai", "Essai gratuit"] as const,
        ["pied-de-page", "Pied de page"] as const];
    }
    if (pricing) return pricingSections;
    if (directoryRows === undefined) return homeSections;
    const rows = Array.from({ length: directoryRows }, (_, index) => [
      index === 0 ? "accueil" : "clients-" + (index + 1),
      directoryRows === 1 ? "Nos clients" : "Nos clients · Ligne " + (index + 1),
    ] as const);
    return [...rows, ["pied-de-page", "Pied de page"] as const];
  }, [directoryRows, pricing, blogRows, customSections]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    onActiveChange?.(sections[active]?.[0]);
  }, [active, onActiveChange, sections]);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    const header = document.querySelector(".facturance-public > header");
    let frame = 0;
    function update() {
      frame = 0;
      const root = document.documentElement;
      const top = header?.getBoundingClientRect().bottom ?? 0;
      const marker = top + Math.min(160, (root.clientHeight - top) / 3);
      let current = 0;
      targets.forEach((target, index) => {
        if (target && target.getBoundingClientRect().top <= marker) current = index;
      });
      // The last section can be too short to align beneath the header.
      setActive(window.scrollY + root.clientHeight >= root.scrollHeight - 2 ? sections.length - 1 : current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const desktop = window.matchMedia(
      "(min-width: 80rem) and (min-height: 421px) and (prefers-reduced-motion: no-preference)",
    );
    let lastWheel = 0;
    let direction = 0;
    let distance = 0;
    let consumed = false;
    function onWheel(event: WheelEvent) {
      if (!desktop.matches || event.defaultPrevented || !event.cancelable ||
          event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (event.target instanceof Element &&
          event.target.closest("dialog, [role=dialog], textarea, select, [contenteditable=true], [data-scroll-local]")) return;

      const now = performance.now();
      const sign = Math.sign(event.deltaY);
      if (sign !== direction || now - lastWheel > 180) {
        consumed = false;
        distance = 0;
      }
      lastWheel = now;
      direction = sign;
      // Let the document editor and preview scroll to their edges before changing sections.
      if (!consumed && event.target instanceof Element) {
        const pane = event.target.closest("#outil form, #outil article");
        if (pane && getComputedStyle(pane).overflowY === "auto" &&
            (sign < 0 ? pane.scrollTop > 1 : pane.scrollTop + pane.clientHeight < pane.scrollHeight - 1)) return;
      }
      event.preventDefault();
      if (consumed) return;
      distance += Math.abs(event.deltaY) * (event.deltaMode === 0 ? 1 : 40);
      if (distance < 24) return;

      // Small wheel ticks can fall back to the same native snap point. Advance
      // one stop per gesture, keeping intermediate stops for oversized panels.
      const root = document.documentElement;
      const offset = header?.getBoundingClientRect().bottom ?? 0;
      const available = root.clientHeight - offset;
      const end = root.scrollHeight - root.clientHeight;
      const stops = [0];
      for (const target of targets) {
        if (!target) continue;
        const rect = target.getBoundingClientRect();
        const start = window.scrollY + rect.top - offset;
        stops.push(start);
        const overflow = rect.height - available;
        if (overflow > (directory || reading ? 2 : available / 3)) {
          const pages = Math.ceil(overflow / (available * 0.85));
          for (let page = 1; page <= pages; page++) stops.push(start + overflow * page / pages);
        }
      }
      stops.push(end);
      const next = (sign > 0 ? stops : stops.reverse()).find(y => sign * (y - window.scrollY) > 2);
      consumed = true;
      if (next !== undefined) window.scrollTo({ top: next, behavior: "smooth" });
    }
    const observer = new ResizeObserver(schedule);
    targets.forEach((target) => target && observer.observe(target));
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", schedule);
    };
  }, [directory, reading, sections]);

  // Articles use the Sommaire for navigation and still need scroll tracking.
  if (reading) return null;

  const next = sections[active + 1];
  const slim = variant === "homeHero";
  return (
    <nav
      aria-label={navigationLabel ?? (blogRows !== undefined ? "Sections du blog" : pricing ? "Sections des tarifs" : directory ? "Sections de l’annuaire" : "Sections de la page d’accueil")}
      className={`fixed max-h-[calc(100svh-var(--home-header)-1rem)] right-1 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center rounded-full border xl:flex 2xl:right-4 [@media(max-height:420px)]:hidden ${slim ? "border-slate-200/70 bg-white/85 py-1 shadow-sm backdrop-blur-sm" : "border-slate-200 bg-white/95 py-2 shadow-md"}`}
    >
      {sections.map(([id, label], index) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          aria-current={active === index ? "location" : undefined}
          className={`group relative grid min-h-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary ${slim ? "h-7 w-[30px]" : "size-8"}`}
        >
          <span aria-hidden="true" className={`${slim ? "size-2 group-aria-[current=location]:size-2.5" : "size-2.5"} rounded-full border border-slate-400 motion-safe:transition-all group-hover:border-primary group-aria-[current=location]:scale-125 group-aria-[current=location]:border-primary group-aria-[current=location]:bg-primary`} />
          <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-[#0b294d] px-3 py-1.5 text-xs font-medium text-white opacity-0 motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {label}
          </span>
        </a>
      ))}
      {next ? (
        <a href={`#${next[0]}`} aria-label={`Section suivante · ${next[1]}`} className={`grid min-h-0 place-items-center rounded-full text-primary hover:bg-blue-50 ${slim ? "h-7 w-[30px]" : "size-8"}`}>
          <ChevronDown aria-hidden="true" className="size-4" />
        </a>
      ) : <span className={slim ? "h-7 w-[30px]" : "size-8"} aria-hidden="true" />}
    </nav>
  );
}

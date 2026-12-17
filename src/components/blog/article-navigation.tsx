"use client";

import { ArrowRight, BookOpen, List } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HomepageNavigation } from "@/components/public-site/homepage-navigation";

export function ArticleNavigation({ sections }: {
  sections: readonly (readonly [string, string])[];
}) {
  const [active, setActive] = useState("accueil");
  const list = useRef<HTMLOListElement>(null);
  const chapters = sections.filter(([id]) => id === "introduction" || id.startsWith("chapitre-"));

  useEffect(() => {
    const panel = list.current;
    if (!panel) return;
    function revealChapter() {
      if (!panel) return;
      const scrollable = panel.scrollHeight > panel.clientHeight;
      panel.toggleAttribute("data-scroll-local", scrollable);
      if (!scrollable) return;
      if (active === "accueil") {
        panel.scrollTop = 0;
        return;
      }
      const link = panel.querySelector('[aria-current="location"]');
      if (!link) return;
      const bounds = panel.getBoundingClientRect();
      const item = link.getBoundingClientRect();
      if (item.top < bounds.top || item.bottom > bounds.bottom) {
        panel.scrollTop += item.top - bounds.top - (bounds.height - item.height) / 2;
      }
    }
    revealChapter();
    const observer = new ResizeObserver(revealChapter);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [active]);

  return (
    <>
      <HomepageNavigation customSections={sections} reading onActiveChange={setActive} />
      {chapters.length > 0 && (
        <div className="px-5 sm:px-8 lg:pointer-events-none lg:absolute lg:inset-0 xl:px-12">
          <div className="mx-auto h-full max-w-[84rem]">
            <div className="lg:sticky lg:top-[var(--home-header)] lg:grid lg:h-[calc(100svh-var(--home-header))] lg:grid-cols-[minmax(0,1fr)_min(40%,26rem)] lg:items-center lg:gap-8 xl:gap-10">
              <nav id="sommaire" aria-label="Sommaire" className="pointer-events-auto flex min-h-0 flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-[0_12px_36px_rgba(11,41,77,0.07)] lg:col-start-2 lg:w-full lg:max-w-[26rem] lg:justify-self-end lg:p-4 lg:max-h-[calc(100svh-var(--home-header)-3rem)]">
                <h2 className="mb-2 flex items-center gap-2.5 border-b border-blue-100 pb-3 text-lg font-bold text-[#0b294d]">
                  <span className="grid size-8 place-items-center rounded-md bg-primary text-white">
                    <List className="size-4" aria-hidden="true" />
                  </span>
                  Sommaire
                </h2>
                <ol ref={list} className="space-y-0.5 lg:overflow-y-auto lg:motion-safe:scroll-smooth">
                  {chapters.map(([id, title]) => (
                    <li key={id}>
                      <a href={"#" + id} aria-current={active === id ? "location" : undefined}
                        className="group flex items-center gap-2 rounded-md px-2 py-2 text-sm lg:py-1 lg:text-[0.8125rem] lg:leading-5 font-medium text-[#0b294d] hover:bg-blue-50 hover:text-primary transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary aria-[current=location]:bg-primary aria-[current=location]:text-white">
                        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-md bg-blue-50 text-xs font-bold tabular-nums text-primary group-aria-[current=location]:bg-white/20 group-aria-[current=location]:text-white">
                          {id === "introduction" ? <BookOpen className="size-4" /> : id.slice("chapitre-".length).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 truncate" title={title}>{title}</span>
                        <ArrowRight aria-hidden="true" className="ml-auto size-3.5 shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=location]:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

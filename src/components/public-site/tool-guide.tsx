import { ArrowUp } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { ArticleNavigation } from "@/components/blog/article-navigation";

type SectionProps = { title: string; children: ReactNode };

export function ToolSection({ title, children }: SectionProps) {
  return (
    <>
      <h2 className="mb-5 text-balance text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="space-y-5 text-base leading-8 [&_p]:text-slate-700 [&_p_a]:font-semibold [&_p_a]:no-underline [&_p_a:hover]:underline">
        {children}
      </div>
    </>
  );
}

export function ToolGuide({ children }: { children: ReactElement<SectionProps>[] }) {
  const chapters = children.map(({ props }, index) => ["chapitre-" + (index + 1), props.title] as const);
  return (
    <article aria-label="Guide pratique" className="homepage-sections relative max-lg:snap-start border-t border-blue-100 bg-slate-50 pt-6 text-[#0b294d] lg:pt-0 print:hidden">
      <ArticleNavigation sections={[["accueil", "Présentation"], ["outil", "Outil"], ...chapters, ["pied-de-page", "Pied de page"]]} />
      {chapters.map(([id, title], index) => (
        <section key={id} id={id} aria-label={title}
          className="flex items-center px-5 py-8 sm:px-8 lg:min-h-[calc(100svh-var(--home-header))] lg:py-10 xl:px-12 [&+section]:border-t [&+section]:border-blue-100">
          <div className="mx-auto w-full max-w-[84rem] lg:grid lg:grid-cols-[minmax(0,1fr)_min(40%,26rem)] lg:gap-8 xl:gap-10">
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <div className="mb-4 flex items-center justify-between gap-3 font-semibold text-primary">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  <span className="h-0.5 w-7 bg-primary" aria-hidden="true" />
                  Partie {index + 1} sur {chapters.length}
                </span>
                <a href="#sommaire" className="inline-flex items-center gap-2 text-sm hover:underline lg:hidden">
                  <ArrowUp className="size-4" aria-hidden="true" /> Sommaire
                </a>
              </div>
              {children[index]}
              <a href="#outil" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                <ArrowUp className="size-4" aria-hidden="true" /> Revenir à l’outil
              </a>
            </div>
          </div>
        </section>
      ))}
    </article>
  );
}

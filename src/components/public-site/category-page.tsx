import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowRight, ArrowUp, Sparkles } from "lucide-react";
import Link from "next/link";
import { HomepageNavigation } from "@/components/public-site/homepage-navigation";
import { PageBreadcrumbs } from "./page-breadcrumbs";
import { TrialSection } from "./trial-section";

type Category = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accentClassName: string;
  cards: ReactNode;
  more?: readonly { href: string; label: string }[];
};

export function CategoryPage({ groups, label, title, intro, note }: {
  groups: Category[];
  label: string;
  title: string;
  intro: ReactNode;
  note?: string;
}) {
  const sections = [
    ["accueil", "Vue d’ensemble"],
    ...groups.map(group => [group.id, group.title] as const),
    ["essai", "Essai gratuit"],
    ["pied-de-page", "Pied de page"],
  ] as const;

  const panel = "flex min-h-[calc(100svh-var(--home-header))] items-center px-5 py-8 sm:px-8 xl:px-16";
  const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-primary";
  const heading = "mt-3 text-balance text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl";

  return (
    <div className="homepage-sections">
      <HomepageNavigation customSections={sections} navigationLabel={"Sections · " + label} />
      <section id="accueil" aria-labelledby="categories-title" className={panel + " bg-linear-to-b from-blue-50 to-slate-50"}>
        <PageBreadcrumbs name={label} />
        <div className="mx-auto w-full max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <p className={eyebrow}>{label}</p>
            <h1 id="categories-title" className={heading}>{title}</h1>
            <p className="mt-4 text-balance leading-7 text-muted-foreground">
              {intro}
            </p>
          </header>
          <nav aria-label={"Explorer · " + label} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map(({ id, title, icon: Icon, accentClassName }) => (
              <a key={id} href={"#" + id}
                className="group flex flex-col gap-4 rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition-colors hover:border-blue-300 focus-visible:outline-primary">
                <span className="flex items-center justify-between">
                  <span className={"grid size-10 place-items-center rounded-lg " + accentClassName}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowDown aria-hidden="true" className="size-4 text-primary motion-safe:transition-transform group-hover:translate-y-1" />
                </span>
                <span className="font-semibold leading-snug text-[#0b294d] group-hover:text-primary">{title}</span>
              </a>
            ))}
            <a href="#essai" className="flex flex-col gap-4 rounded-xl bg-linear-to-br from-[#104d91] to-[#08264b] p-5 font-semibold text-white shadow-sm hover:from-primary">
              <span className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-lg bg-white/15">
                  <Sparkles className="size-5" aria-hidden="true" />
                </span>
                <ArrowDown className="size-4" aria-hidden="true" />
              </span>
              Essayer gratuitement pendant 3 jours
            </a>
          </nav>
          {note && <p className="mt-5 text-center text-sm text-muted-foreground">{note}</p>}
        </div>
      </section>

      {groups.map((group, index) => (
        <section key={group.id} id={group.id} aria-labelledby={group.id + "-title"}
          className={panel + " border-t border-blue-100 bg-slate-50 even:bg-white"}>
          <div className="mx-auto w-full max-w-7xl">
            <header className="mx-auto max-w-3xl text-center">
              <p className={eyebrow}>Catégorie {index + 1} sur {groups.length}</p>
              <h2 id={group.id + "-title"} className={heading}>{group.title}</h2>
              <p className="mt-3 text-balance leading-6 text-muted-foreground">{group.description}</p>
            </header>
            {group.cards}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold">
              {group.more?.map(link => (
                <Link key={link.href} href={link.href} className="inline-flex items-center gap-2 text-primary hover:underline">
                  {link.label} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ))}
              <a href="#accueil" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
                <ArrowUp className="size-4" aria-hidden="true" /> Toutes les catégories
              </a>
            </div>
          </div>
        </section>
      ))}

      <TrialSection />
    </div>
  );
}

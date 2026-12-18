"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileText, FileSpreadsheet, MonitorDown, RefreshCw, Search } from "lucide-react";
import { helpGuides } from "@/lib/help-guides";

const categories = [
  { name: "Installation", icon: MonitorDown, color: "bg-blue-50 text-blue-700" },
  { name: "Documents", icon: FileText, color: "bg-indigo-50 text-indigo-700" },
  { name: "Import Excel", icon: FileSpreadsheet, color: "bg-teal-50 text-teal-700" },
  { name: "Synchronisation", icon: RefreshCw, color: "bg-amber-50 text-amber-700" },
];

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function GuideSearch() {
  const [query, setQuery] = useState("");
  const words = normalize(query).split(" ");
  const results = helpGuides.filter(({ title, category, description, steps, check }) => {
    const content = normalize([title, category, description, ...steps, check].join(" "));
    return words.every((word) => content.includes(word));
  });

  return (
    <>
      <label className="mt-7 flex max-w-2xl items-center gap-3 rounded-xl border border-blue-200 bg-white px-5 shadow-sm focus-within:ring-2 focus-within:ring-primary">
        <Search className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <span className="sr-only">Rechercher un guide</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 py-4 outline-none" placeholder="Rechercher un guide, un raccourci, un message…" />
      </label>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {results.length === 0 ? "Aucun guide trouvé. Essayez « facture » ou « Excel »." :
          results.length === 1 ? "1 guide disponible" : results.length + " guides disponibles"}
      </p>
      {results.length === 0 && <button type="button" onClick={() => setQuery("")} className="mt-3 font-semibold text-primary underline">Afficher tous les guides</button>}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {categories.map(({ name, icon: Icon, color }) => {
          const guides = results.filter((guide) => guide.category === name);
          if (!guides.length) return null;
          return (
            <section key={name} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-3 flex items-center gap-3 text-xl font-bold">
                <span className={"rounded-xl p-3 " + color}><Icon aria-hidden="true" /></span>{name}
              </h2>
              <ul className="divide-y divide-slate-100">
                {guides.map(({ slug, title }) => (
                  <li key={slug}>
                    <Link href={"/centre-aide/" + slug} className="flex items-center justify-between gap-3 py-3 text-sm font-medium hover:text-primary hover:underline sm:text-base">
                      {title}<ArrowRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

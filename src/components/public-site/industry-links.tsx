import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries, industryPath } from "@/lib/industries";

export function IndustryLinks({ hub }: { hub: "facturation" | "gestion-commerciale" }) {
  return (
    <section className="mt-14" aria-labelledby="metiers-title">
      <h2 id="metiers-title" className="text-2xl font-bold tracking-tight text-[#0b294d] sm:text-3xl">
        Facturance Plus pour votre activité
      </h2>
      <div className={"mt-6 grid gap-4 " + (hub === "facturation" ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {industries.filter((item) => item.hub === hub).map(({ slug, label, example }) => (
          <Link key={slug} href={industryPath(slug)} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm hover:border-primary">
            <span className="flex items-center justify-between gap-3 font-bold text-primary">
              {label}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </span>
            <span className="mt-2 block text-sm leading-6 text-muted-foreground">{example}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

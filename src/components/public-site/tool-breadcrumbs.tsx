import Link from "next/link";
import { buildBreadcrumbs } from "@/lib/seo";

export function ToolBreadcrumbs({ name }: { name: string }) {
  const parents = [
    { name: "Accueil", href: "/" },
    { name: "Outils gratuits", href: "/resources#outils-facturation" },
  ];
  const breadcrumbs = buildBreadcrumbs(parents, name);

  return (
    <nav aria-label="Fil d’Ariane" className="text-sm print:hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <ol className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        {parents.map(({ name, href }) => (
          <li key={href} className="flex items-center gap-2">
            <Link href={href} className="font-medium text-primary hover:underline">{name}</Link>
            <span aria-hidden="true" className="text-slate-400">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-muted-foreground">{name}</li>
      </ol>
    </nav>
  );
}

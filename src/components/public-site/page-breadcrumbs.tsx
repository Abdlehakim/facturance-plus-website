import { buildBreadcrumbs } from "@/lib/seo";

export function PageBreadcrumbs({ name }: { name: string }) {
  const breadcrumbs = buildBreadcrumbs([{ name: "Accueil", href: "/" }], name);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
    />
  );
}

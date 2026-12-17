import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NosClientsPage, pageHref } from "@/components/public-site/nos-clients-page";
import { buildPageMetadata } from "@/lib/seo";
import { SHOWCASE_MAX_PAGE } from "@/lib/showcase-api";

type DirectoryPageProps = {
  searchParams: Promise<{ page?: string | string[]; secteur?: string | string[] }>;
};

export async function generateMetadata(props: DirectoryPageProps): Promise<Metadata> {
  const { page, sector } = await readParams(props);
  const metadata = buildPageMetadata({
    title: `Nos clients | Entreprises utilisant Facturance Plus${page > 1 ? ` – Page ${page}` : ""}`,
    description:
      "Découvrez les entreprises qui utilisent Facturance Plus en Tunisie et qui ont choisi de présenter leur activité dans notre annuaire.",
    path: pageHref(page),
    brandedTitle: true,
  });
  // Sector filters are browsing aids and can produce arbitrary empty combinations.
  if (sector) return { ...metadata, alternates: undefined, robots: { index: false, follow: true } };
  return metadata;
}

/**
 * Rendered per request, never prerendered and never revalidated.
 *
 * Reading `searchParams` would already opt this route out of static
 * generation, and the fetch behind it is `cache: "no-store"` - but the
 * requirement here is a property of the page, not a side effect of how it
 * happens to read its data. Stated explicitly so a later refactor that drops
 * the search parameter cannot silently turn the directory into a build
 * artefact: a consent withdrawal has to take effect on the next request, and
 * a prerendered page would keep serving a company that asked to be removed.
 */
export const dynamic = "force-dynamic";

function readPage(value: string | string[] | undefined): number {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9]\d{0,3}$/.test(value)) {
    notFound();
  }
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed > SHOWCASE_MAX_PAGE) notFound();
  return parsed;
}

async function readParams({ searchParams }: DirectoryPageProps) {
  const resolved = await searchParams;
  const sector = resolved.secteur;
  if (Array.isArray(sector) || (sector && sector.length > 120)) notFound();
  return { page: readPage(resolved.page), sector: sector || undefined };
}

export default async function Page(props: DirectoryPageProps) {
  const { page, sector } = await readParams(props);
  return <NosClientsPage page={page} sector={sector} />;
}

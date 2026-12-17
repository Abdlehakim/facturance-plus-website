import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Globe, Info, Mail, MapPin, Phone, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { DirectorySectorFilter } from "./directory-sector-filter";
import { DirectoryCompanyLogo } from "./directory-company-logo";

import { HomepageNavigation } from "./homepage-navigation";
import styles from "./nos-clients-page.module.css";
import {
  fetchPublicShowcase,
  safeExternalUrl,
  SHOWCASE_PAGE_SIZE,
  SHOWCASE_MAX_PAGE,
  type PublicShowcaseCard,
} from "@/lib/showcase-api";

/**
 * The public directory at /nos-clients.
 *
 * A server component that reads the public endpoint on every render. It holds
 * no list, has no fallback dataset and passes the selected sector to the API: the set
 * it displays is exactly the set the server returned for this request, and a
 * company withdrawn since the last render is simply absent from the next one.
 *
 * The public allowlist is rebuilt field by field. An optional approved logo
 * uses the local live proxy; no pending bytes or private company asset enters
 * the card, and every new image request rechecks server eligibility.
 *
 */
function CompanyCard({ company }: { company: PublicShowcaseCard }) {
  const locality = [company.postalCode, company.city].filter(Boolean).join(" ");
  const main = safeExternalUrl(company.websiteUrl);
  const additional = Array.from(new Set((company.websiteUrls ?? [])
    .map(safeExternalUrl)
    .filter((url): url is string => url !== null && url !== main))).slice(0, 3);

  return (
    <li className="flex w-full max-w-[320px] min-w-0 flex-col gap-4 rounded-[10px] border border-slate-200 bg-white p-5 text-sm text-[#173451] shadow-[0_8px_24px_rgba(11,41,77,0.055)] [overflow-wrap:anywhere]">
      <DirectoryCompanyLogo
        key={company.logoUrl ?? "none"}
        src={company.logoUrl}
        name={company.displayName}
      />
      {company.sector && (
        <span className="self-center rounded-full bg-blue-50 px-3 py-1 text-center text-xs font-semibold text-primary">
          {company.sector}
        </span>
      )}
      {company.description && (
        <p dir="auto" className="border-b border-slate-200 pb-4 text-center leading-[1.6] text-muted-foreground">
          {company.description}
        </p>
      )}
      {(company.street || locality) && (
        <div className="flex items-start gap-3 leading-5">
          <MapPin className="mt-px size-[18px] shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            {company.street && <p dir="auto">{company.street}</p>}
            {locality && <p dir="auto" className={company.street ? "mt-1 text-muted-foreground" : undefined}>{locality}</p>}
          </div>
        </div>
      )}
      {!!company.phones?.length && (
        <ul className="grid list-none gap-2 rounded-xl border border-slate-100 bg-[#f5f8fc] p-3">
          {company.phones.map(phone => (
            <li key={phone} className="flex items-center justify-between gap-2">
              <bdi dir="ltr" className="font-medium">{phone}</bdi>
              <a
                href={"tel:" + phone.replace(/[(). -]/g, "")}
                title={"Appeler le " + phone}
                aria-label={"Appeler le " + phone}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-[9px] bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Phone className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {company.email && (
        <div className="flex items-center gap-3">
          <Mail className="size-[18px] shrink-0 text-primary" aria-hidden="true" />
          <a href={"mailto:" + company.email} className="min-w-0 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <bdi>{company.email}</bdi>
          </a>
        </div>
      )}
      {(main || additional.length > 0) && (
        <div className="mt-auto flex flex-col gap-4">
          {main && (
            <a
              href={main}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[43px] items-center justify-center gap-2 rounded-[10px] bg-primary px-3 py-2 text-center font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <Globe className="size-[18px] shrink-0" aria-hidden="true" />
              <span>Visiter le site Internet<span className="sr-only"> de {company.displayName} (nouvel onglet)</span></span>
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
            </a>
          )}
          {additional.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3">
              {additional.map(url => {
                const domain = new URL(url).hostname;
                return (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={domain}
                    aria-label={`Visiter ${domain} (nouvel onglet)`}
                    className="grid size-[38px] place-items-center rounded-full border border-slate-300 bg-white text-primary transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <Globe className="size-[18px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}
    </li>
  );
}

function StateCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-10 rounded-2xl border bg-white p-8 text-center">
      <span
        aria-hidden="true"
        className="mx-auto grid size-11 place-items-center rounded-full bg-[#f5f8fc] text-[#0b294d]/60"
      >
        <Info className="size-5" />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-[#0b294d]">{title}</h2>
      <div className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

export function pageHref(page: number, sector?: string): string {
  const params = new URLSearchParams();
  if (sector) params.set("secteur", sector);
  if (page > 1) params.set("page", String(page));
  return params.size ? `/nos-clients?${params}` : "/nos-clients";
}

export async function NosClientsPage({ page, sector }: { page: number; sector?: string }) {
  if (!Number.isSafeInteger(page) || page < 1 || page > SHOWCASE_MAX_PAGE) {
    notFound();
  }
  const safePage = page;
  const result = await fetchPublicShowcase({
    sector,
    limit: SHOWCASE_PAGE_SIZE,
    offset: (safePage - 1) * SHOWCASE_PAGE_SIZE,
  });

  /**
   * The API carries no total, on purpose: a count of what is published is
   * still a measurement of the set, and nothing about excluded companies may
   * be inferable from metadata. Its own contract says a caller paginates "by
   * reading until a short page comes back", so a full page means another may
   * exist and a short one means this is the last. No count is displayed.
   */
  const companies = result.status === "ok" ? result.companies : [];
  const hasNextPage =
    result.status === "ok" && companies.length === SHOWCASE_PAGE_SIZE &&
    safePage < SHOWCASE_MAX_PAGE;

  const rowSize = 4;
  // Keep the heading and empty state as the first stop even without results.
  const rows = Array.from({ length: Math.max(1, Math.ceil(companies.length / rowSize)) },
    (_, index) => companies.slice(index * rowSize, (index + 1) * rowSize));

  return (
    <div className="homepage-sections">
      <HomepageNavigation directoryRows={rows.length} />
      {rows.map((row, index) => (
        <section
          key={index}
          id={index === 0 ? "accueil" : "clients-" + (index + 1)}
          aria-labelledby={index === 0 ? "directory-title" : undefined}
          aria-label={index > 0 ? "Nos clients · Ligne " + (index + 1) : undefined}
          className={styles.directory}
        >
          {index === 0 && (
            <>
              <header className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Nos clients</p>
                <h1 id="directory-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl lg:text-5xl">
                  Ils nous font confiance
                </h1>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Découvrez les entreprises qui ont choisi Facturance Plus pour accompagner leur activité.
                </p>
              </header>
              {result.status === "ok" && result.sectors.length > 0 && (
                <DirectorySectorFilter sectors={result.sectors} sector={sector} />
              )}
            </>
          )}

          {result.status === "unavailable" ? (
            <StateCard title="Annuaire momentanément indisponible">
              <p>
                La liste des entreprises n’a pas pu être affichée pour le moment.
                Merci de réessayer dans quelques instants.
              </p>
            </StateCard>
          ) : companies.length === 0 ? (
            sector ? (
              <div className="mx-auto mt-4 w-full max-w-[320px] rounded-[10px] border border-blue-100 bg-white p-5 text-center shadow-sm">
                <SearchX aria-hidden="true" className="mx-auto size-6 text-primary" />
                <h2 role="status" className="mt-3 text-base font-semibold text-[#0b294d]">
                  {safePage > 1 ? "Aucune entreprise sur cette page" : "Aucune entreprise dans ce secteur"}
                </h2>
                <Link href={safePage > 1 ? pageHref(1, sector) : "/nos-clients"} scroll={false}
                  className={buttonVariants({ className: "mt-4 w-full" })}>
                  {safePage > 1 ? "Revenir à la première page" : "Voir tous les secteurs"}
                </Link>
              </div>
            ) : safePage > 1 ? (
              <StateCard title="Aucune entreprise sur cette page">
                <p>
                  Cette page de l’annuaire ne contient plus d’entreprise.{" "}
                  <Link
                    href={pageHref(1)}
                    className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                  >
                    Revenir au début de l’annuaire
                  </Link>
                  .
                </p>
              </StateCard>
            ) : (
              <StateCard title="Aucune entreprise publiée pour le moment">
                <p>
                  Aucune entreprise n’a encore choisi de présenter son activité
                  dans cet annuaire. Cette page se remplira à mesure que des
                  entreprises donneront leur autorisation.
                </p>
              </StateCard>
            )
          ) : (
            <ul className={styles.companies}>
              {row.map(company => <CompanyCard key={company.slug} company={company} />)}
            </ul>
          )}

          {row.length > 0 && index === rows.length - 1 && (safePage > 1 || hasNextPage) && (
            <nav
              className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6"
              aria-label="Pagination de l’annuaire"
            >
              {safePage > 1 ? (
                <Link
                  href={pageHref(safePage - 1, sector)}
                  className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Page précédente
                </Link>
              ) : (
                <span />
              )}

              <span className="text-sm text-muted-foreground">
                Page {safePage}
              </span>

              {hasNextPage ? (
                <Link
                  href={pageHref(safePage + 1, sector)}
                  className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Page suivante
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </section>
      ))}
    </div>
  );
}

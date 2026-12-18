import { Suspense } from "react";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Globe, Info, MapPin, SearchX } from "lucide-react";
import { DirectoryEmail } from "./directory-email";
import { DirectoryPhone } from "./directory-phone";
import { buttonVariants } from "@/components/ui/button";
import { DirectorySectorFilter } from "./directory-sector-filter";
import { DirectoryCompanyLogo } from "./directory-company-logo";

import { HomepageNavigation } from "./homepage-navigation";
import { HomepageClientCarousel } from "./homepage-client-carousel";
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
function CompanyCard({ company, carousel = false }: { company: PublicShowcaseCard; carousel?: boolean }) {
  const locality = [company.postalCode, company.city].filter(Boolean).join(" ");
  const main = safeExternalUrl(company.websiteUrl);
  const additional = Array.from(new Set((company.websiteUrls ?? [])
    .map(safeExternalUrl)
    .filter((url): url is string => url !== null && url !== main))).slice(0, 3);

  return (
    <li
      data-scroll-local=""
      className={`${styles.companyCard} flex flex-col gap-4 p-5 text-sm text-[#173451] [overflow-wrap:anywhere]`}
    >
      {carousel && (
        <div className={styles.profileMotion} aria-hidden="true">
          <svg viewBox="0 0 160 140" width="160" height="140" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="80" cy="70" r="63" fill="#edf6ff" />
            <rect x="24" y="32" width="112" height="76" rx="12" fill="white" stroke="#bddbff" strokeWidth="3" />
            <g stroke="#0054a6" strokeWidth="4">
              <path pathLength="1" d="M24 74V44Q24 32 36 32H124Q136 32 136 44V96Q136 108 124 108H36Q24 108 24 96V74" />
              <path pathLength="1" d="M42 87V60L58 50V87M58 64H72V87M38 87H76M50 64V67M50 75V78" />
              <path pathLength="1" d="M88 55H119M88 68H111M88 81H103" stroke="#4095ec" />
            </g>
            <g className={styles.profileCheck}>
              <circle cx="127" cy="101" r="20" fill="#0054a6" stroke="white" strokeWidth="4" />
              <path d="m119 101 5 5 11-12" stroke="white" strokeWidth="3.5" />
            </g>
          </svg>
        </div>
      )}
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
        <DirectoryPhone phones={company.phones} name={company.displayName} />
      )}
      {company.email && <DirectoryEmail email={company.email} />}
      {(main || additional.length > 0) && (
        <div className="flex flex-col gap-4">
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
            <header className={styles.directoryHeader}>
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Nos clients</p>
                <h1 id="directory-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl lg:text-5xl">
                  Ils nous font confiance
                </h1>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Découvrez les entreprises qui ont choisi Facturance Plus pour accompagner leur activité.
                </p>
              </div>
              {result.status === "ok" && result.sectors.length > 0 && (
                <DirectorySectorFilter sectors={result.sectors} sector={sector} />
              )}
            </header>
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

export function HomepageClients() {
  return (
    <section id="nos-clients" aria-labelledby="clients-title" className={styles.directory}>
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_36%] lg:grid-rows-[1fr_auto_1fr] lg:gap-x-12">
        <Suspense fallback={<HomepageClientCarousel cards={[]} />}>
          <HomepageClientCards />
        </Suspense>
        <div className="order-first mb-4 max-w-md text-center lg:col-start-2 lg:row-start-2 lg:mb-0 lg:text-left">
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-primary" />
            Nos clients
          </p>
          <h2 id="clients-title" className="mt-4 text-3xl leading-[1.1] font-bold tracking-[-0.04em] text-balance text-[#0b294d] sm:text-4xl xl:text-[2.6rem]">
            Faisons grandir votre entreprise <span className="text-primary">ensemble</span>
          </h2>
          <p className="mt-5 leading-7 text-pretty text-muted-foreground">
            Avec Facturance Plus, passez moins de temps sur vos devis et vos factures et consacrez-en plus à vos clients.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href={CLIENT_SIGNUP_URL} className={buttonVariants({ className: "h-11 rounded-[10px] font-semibold" })}>
              Démarrer l’essai gratuit <ArrowRight aria-hidden="true" />
            </a>
            <Link href="/nos-clients" className={buttonVariants({ variant: "outline", className: "h-11 rounded-[10px] border-blue-200 bg-white font-semibold text-primary hover:bg-blue-50" })}>
              Voir tous les clients
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

async function HomepageClientCards() {
  const result = await fetchPublicShowcase({ limit: SHOWCASE_PAGE_SIZE });
  return (
    <HomepageClientCarousel
      cards={result.status === "ok"
        ? result.companies.map(company => <CompanyCard key={company.slug} company={company} carousel />)
        : []}
      unavailable={result.status === "unavailable"}
    />
  );
}

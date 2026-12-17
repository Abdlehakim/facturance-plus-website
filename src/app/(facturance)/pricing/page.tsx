import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  CheckCircle2,
  FileText,
  PackageCheck,
  Printer,
  ReceiptText,
  RefreshCw,
  UserRoundCheck,
} from "lucide-react";

import {
  HomepageBusinessOffers,
  getStructuredPricingOffers,
  PricingComparison,
} from "@/components/public-site/pricing-offers";
import { HomepageNavigation } from "@/components/public-site/homepage-navigation";
import { PageBreadcrumbs } from "@/components/public-site/page-breadcrumbs";
import { Button } from "@/components/ui/button";
import { publicSiteConfig } from "@/lib/public-site-config";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

const PATH = "/pricing";

/*
 * Held in constants so the WebPage node below and the page metadata cannot
 * state different things.
 */
const PAGE_TITLE = "Tarifs du logiciel de facturation en Tunisie";
const PAGE_DESCRIPTION =
  "Comparez les prix en dinars tunisiens pour Windows, le web ou les deux. Paiement mensuel ou annuel, remise de 10 % dès 3 entreprises et essai gratuit de 3 jours.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
});

/**
 * The offers this page publishes, attached to the product entity that already
 * owns them elsewhere.
 *
 * Nothing is restated by hand: the amounts, the currency and the billing unit
 * all come from `getStructuredPricingOffers()`, the same source the visible
 * cards read, so the structured price cannot drift from the published one. The
 * custom plan has no fixed amount and that helper already excludes it, so no
 * price is invented for it. No availability, discount, rating or guarantee is
 * asserted - the page states none of those as a fact a crawler could verify.
 */
function PricingStructuredData() {
  const homeUrl = `${publicSiteConfig.siteUrl}/`;
  const pageUrl = absoluteUrl(PATH);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "fr",
        isPartOf: { "@id": `${homeUrl}#website` },
      },
      {
        // Same @id as the homepage and /logiciel-facturation-tunisie graphs:
        // one product described on three pages, not three entities. Every
        // field also stated there is repeated verbatim; `operatingSystem` in
        // particular must stay identical across all three.
        "@type": "SoftwareApplication",
        "@id": `${homeUrl}#software-application`,
        name: publicSiteConfig.brandName,
        url: homeUrl,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows 10, Windows 11, Web",
        inLanguage: "fr",
        publisher: { "@id": `${homeUrl}#organization` },
        mainEntityOfPage: { "@id": pageUrl },
        offers: getStructuredPricingOffers().map((offer) => ({
          "@type": "Offer",
          name: offer.name,
          price: String(offer.price),
          priceCurrency: offer.priceCurrency,
          url: pageUrl,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: offer.price,
            priceCurrency: offer.priceCurrency,
            unitText: offer.unitText,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Serialized from values this repository controls, never from input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  );
}

/** The capabilities the product section already lists, unchanged. */
const includedFeatures: { label: string; icon: LucideIcon }[] = [
  { label: "Factures et devis", icon: ReceiptText },
  { label: "Bons de commande et de livraison", icon: FileText },
  { label: "Clients et fournisseurs", icon: UserRoundCheck },
  { label: "Articles et stocks", icon: PackageCheck },
  { label: "Paiements et échéances", icon: CheckCircle2 },
  { label: "Gestion multi-entreprises", icon: Building2 },
  { label: "Génération et impression PDF", icon: Printer },
  { label: "Synchronisation sécurisée", icon: RefreshCw },
];

/** Only questions the repository can actually answer. */
const faqs = [
  {
    question: "Combien de temps dure l’essai gratuit ?",
    answer:
      "L’essai gratuit dure trois jours. Aucune reconduction n’est appliquée automatiquement à son terme.",
  },
  {
    question: "Combien d’entreprises puis-je associer pendant l’essai ?",
    answer:
      "L’inscription à l’essai permet d’associer entre une et trois entreprises au compte.",
  },
  {
    question: "L’essai gratuit fonctionne-t-il avec la synchronisation serveur ?",
    answer:
      "Non. Pendant l’essai, vos données restent sur votre ordinateur et la synchronisation avec le serveur est désactivée.",
  },
  {
    question: "Sur quelles versions de Windows Facturance Plus fonctionne-t-il ?",
    answer: "Facturance Plus fonctionne sur Windows 10 et Windows 11, en 64 bits.",
  },
  {
    question: "Puis-je gérer plusieurs entreprises ?",
    answer:
      "Oui. Un même compte client donne accès aux entreprises autorisées, et une remise de 10 % s’applique à partir de trois entreprises, quel que soit le mode de fonctionnement.",
  },
];

export default function PricingPage() {
  return (
    <div className="homepage-sections">
      <PageBreadcrumbs name="Tarifs" />
      <PricingStructuredData />
      <HomepageNavigation pricing />
      <PricingComparison standalone />
      <HomepageBusinessOffers />

      <section id="inclus" aria-labelledby="included-title" className="flex min-h-[calc(100svh-var(--home-header))] items-center bg-white px-5 py-10 lg:px-16">
        <div className="mx-auto w-full max-w-6xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Fonctionnalités</p>
          <h2 id="included-title" className="mt-3 text-2xl font-bold tracking-tight text-[#0b294d] sm:text-3xl">
            Ce que vous pouvez faire avec Facturance Plus
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-muted-foreground">
            Les trois formules couvrent la gestion quotidienne de votre entreprise.
            Le stockage et la synchronisation dépendent du mode choisi.
          </p>
          <ul className="my-8 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {includedFeatures.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-blue-100 bg-slate-50 p-4 lg:flex-col lg:items-start lg:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-100 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-5 text-[#0b294d]">{label}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <Button asChild className="h-11 px-5">
              <Link href="/features">Découvrir les fonctionnalités <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Link href="/logiciel-facturation-tunisie" className="font-semibold text-primary hover:underline">
              Logiciel de facturation en Tunisie
            </Link>
          </div>
        </div>
      </section>

      <section id="questions" aria-labelledby="questions-title" className="flex min-h-[calc(100svh-var(--home-header))] items-center bg-slate-50 px-5 py-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Questions fréquentes</p>
            <h2 id="questions-title" className="mb-6 mt-3 text-2xl font-bold tracking-tight text-[#0b294d] sm:text-3xl">
              Avant de commencer
            </h2>
            <div className="divide-y divide-blue-100 rounded-xl border border-blue-100 bg-white px-5">
              {faqs.map((faq) => (
                <details key={faq.question} name="pricing-faq" className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-[#0b294d] hover:text-primary">
                    {faq.question}
                    <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary motion-safe:transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-4 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-linear-to-br from-[#104d91] to-[#08264b] p-7 text-white shadow-lg sm:p-9">
            <h2 className="text-2xl font-bold tracking-tight">Essayez Facturance Plus gratuitement pendant 3 jours</h2>
            <p className="mt-4 text-sm leading-6 text-blue-100">
              Créez votre compte et installez l’application sur Windows pour gérer jusqu’à trois entreprises en local, sans engagement.
            </p>
            <Button asChild className="mt-6 h-11 w-full bg-white text-[#0b294d] hover:bg-blue-50">
              <a href={CLIENT_SIGNUP_URL}>Démarrer l’essai gratuit <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

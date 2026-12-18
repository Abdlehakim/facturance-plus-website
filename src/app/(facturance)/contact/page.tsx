import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { HomepageNavigation } from "@/components/public-site/homepage-navigation";
import { TrialSection } from "@/components/public-site/trial-section";
import {
  getSupportEmail,
  getSupportPhone,
  getSupportPhoneHref,
  getWhatsAppUrl,
  publicSiteConfig,
} from "@/lib/public-site-config";
import { buildPageMetadata } from "@/lib/seo";
import { PageBreadcrumbs } from "@/components/public-site/page-breadcrumbs";


export const metadata: Metadata = buildPageMetadata({
  title: "Contact en Tunisie – Téléphone, WhatsApp et e-mail",
  description:
    "Contactez l’équipe Facturance Plus en Tunisie pour choisir une offre, demander un devis personnalisé ou obtenir de l’aide sur votre compte.",
  path: "/contact",
});

/**
 * Only the channels the public site config actually defines are rendered. The
 * previous contact page carried a form that posted nowhere, so it is not
 * reproduced here: every route below reaches a real inbox or number.
 */
type Channel = {
  label: string;
  value: string;
  href: string;
  description: string;
  icon: LucideIcon;
  openInNewTab?: boolean;
};

const sections = [
  ["accueil", "Nous contacter"],
  ["essai", "Essai gratuit"],
  ["pied-de-page", "Pied de page"],
] as const;

export default function ContactPage() {
  const supportEmail = getSupportEmail();
  const supportPhone = getSupportPhone();
  const supportPhoneHref = getSupportPhoneHref();
  const whatsAppUrl = getWhatsAppUrl();

  const channels: Channel[] = [
    ...(supportEmail
      ? [
          {
            label: "E-mail",
            value: supportEmail,
            href: `mailto:${supportEmail}`,
            description:
              "Pour toute question sur le produit, une offre ou votre compte.",
            icon: Mail,
          },
        ]
      : []),
    ...(supportPhone && supportPhoneHref
      ? [
          {
            label: "Téléphone",
            value: supportPhone,
            href: supportPhoneHref,
            description: "Pour joindre directement l’équipe Facturance Plus.",
            icon: Phone,
          },
        ]
      : []),
    ...(whatsAppUrl && supportPhone
      ? [
          {
            label: "WhatsApp",
            value: supportPhone,
            href: whatsAppUrl,
            description: "Pour échanger par message avec l’assistance.",
            icon: MessageCircle,
            openInNewTab: true,
          },
        ]
      : []),
  ];

  return (
    <div className="homepage-sections">
      <PageBreadcrumbs name="Contact" />
      <HomepageNavigation customSections={sections} navigationLabel="Sections de la page de contact" />
      <section id="accueil" aria-labelledby="contact-title"
        className="flex min-h-[calc(100svh-var(--home-header))] items-center bg-linear-to-b from-blue-50 to-slate-50 px-5 py-8 sm:px-8 xl:px-16">
        <div className="mx-auto w-full max-w-6xl">
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Contact</p>
            <h1 id="contact-title" className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl">
              Comment pouvons-nous vous aider ?
            </h1>
            <p className="mt-3 text-balance leading-7 text-muted-foreground">
              L’équipe {publicSiteConfig.brandName} répond à vos questions sur les{" "}
              <Link href="/pricing" className="font-medium text-primary underline underline-offset-4">tarifs</Link>,
              l’installation et votre compte.
            </p>
          </header>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {channels.map(({ label, value, description, icon: Icon, href, openInNewTab }) => (
              <a key={label} href={href}
                target={openInNewTab ? "_blank" : undefined}
                rel={openInNewTab ? "noreferrer" : undefined}
                className="group flex w-full min-w-0 flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition-colors hover:border-blue-300 focus-visible:outline-primary sm:max-w-sm sm:flex-[1_1_17rem] lg:p-6">
                <div className="flex items-center gap-3">
                  <span className={"grid size-10 shrink-0 place-items-center rounded-lg " +
                    (openInNewTab ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-primary")}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold text-[#0b294d]">{label}</h2>
                </div>
                <p className="my-4 text-sm leading-6 text-muted-foreground">{description}</p>
                <span className="mt-auto flex items-center justify-between gap-2 border-t border-blue-100 pt-4 font-semibold text-primary">
                  <span className="[overflow-wrap:anywhere]">{value}</span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-6 grid gap-4 text-sm md:grid-cols-2">
            <Link href="/centre-aide" className="flex items-center gap-3 rounded-xl bg-blue-100/60 p-4 text-primary hover:bg-blue-100">
              <CircleHelp className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-semibold">Centre d’aide</span>
                <span className="text-muted-foreground">Consultez les réponses aux questions fréquentes.</span>
              </span>
              <ArrowRight className="ml-auto size-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link href="/legal" className="flex items-center gap-3 rounded-xl bg-blue-100/60 p-4 text-primary hover:bg-blue-100">
              <MapPin className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-semibold">Éditeur et mentions légales</span>
                <span className="text-muted-foreground">
                  {[publicSiteConfig.publisherName, publicSiteConfig.postalAddress, publicSiteConfig.country].filter(Boolean).join(" · ")}
                </span>
              </span>
              <ArrowRight className="ml-auto size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <TrialSection />
    </div>
  );
}

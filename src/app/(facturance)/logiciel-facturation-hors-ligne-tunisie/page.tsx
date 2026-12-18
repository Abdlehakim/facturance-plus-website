import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MonitorDown, WifiOff, RefreshCw } from "lucide-react";
import { PageBreadcrumbs } from "@/components/public-site/page-breadcrumbs";
import { plans } from "@/components/public-site/pricing-data";
import { Button } from "@/components/ui/button";
import { offlinePath } from "@/lib/help-guides";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

export const metadata = buildPageMetadata({
  title: "Logiciel de facturation hors ligne sur Windows en Tunisie",
  description: "Créez vos devis et factures sur PC pendant une coupure Internet. Comparez les tarifs et les modes local et synchronisé de Facturance Plus en Tunisie.",
  path: offlinePath,
});

const workflow = [
  {
    icon: MonitorDown,
    title: "Avant de partir",
    text: "À l’atelier, connectez votre PC à Internet. Ouvrez la bonne entreprise et vérifiez que le devis et la fiche du client sont disponibles sur ce poste.",
    href: "/centre-aide/installer-facturance-windows",
    link: "Installer l’application",
  },
  {
    icon: WifiOff,
    title: "Chez le client",
    text: "Le réseau est coupé après la pose de deux fenêtres. Retrouvez le devis sur le PC, vérifiez les quantités livrées et préparez la facture. Conservez sa référence.",
    href: "/centre-aide/travailler-hors-ligne",
    link: "Préparer le travail hors ligne",
  },
  {
    icon: RefreshCw,
    title: "De retour à l’atelier",
    text: "En mode synchronisé, reconnectez le PC et attendez le statut « À jour ». Vérifiez la référence sur le web avant toute nouvelle saisie. En mode local, la facture reste sur votre PC.",
    href: "/centre-aide/lire-etat-synchronisation",
    link: "Vérifier la synchronisation",
  },
];

export default function OfflinePage() {
  return (
    <>
      <PageBreadcrumbs name="Facturation hors ligne sur Windows" />
      <header className="border-b border-blue-100 bg-gradient-to-br from-white to-blue-100/70">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Windows 10 et 11 · 64 bits</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#0b294d] lg:text-5xl">
              Logiciel de facturation hors ligne sur Windows en Tunisie
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Une coupure Internet au moment de livrer un client ? Retrouvez son devis et préparez sa facture sur votre PC avec Facturance Plus.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button asChild className="h-11 px-5">
                <a href={CLIENT_SIGNUP_URL}>Essai gratuit de 3 jours <ArrowRight aria-hidden="true" /></a>
              </Button>
              <a href="#offres" className="font-semibold text-primary hover:underline">Comparer les tarifs</a>
            </div>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Internet est nécessaire pour la première connexion sur ce PC et pour renouveler une autorisation hors ligne expirée.
            </p>
          </div>
          <a href="/img-main-page.png" target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-blue-100 bg-white p-2 shadow-xl shadow-blue-900/10">
            <Image src="/img-main-page.png" alt="Écran Windows de Facturance Plus avec les documents, les clients et les articles. Agrandir dans un nouvel onglet."
              width={1350} height={875} sizes="(min-width: 1280px) 580px, (min-width: 1024px) 46vw, 95vw" className="h-auto w-full rounded-xl" />
          </a>
        </div>
      </header>
      <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 sm:px-8">
        <section>
          <h2 className="text-3xl font-bold tracking-tight">Du devis à la facture sur un chantier sans réseau</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {workflow.map(({ icon: Icon, title, text, href, link }) => (
              <div key={title} className="flex flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <Icon className="size-11 rounded-xl bg-blue-50 p-2.5 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-3 mb-5 leading-7 text-muted-foreground">{text}</p>
                <Link href={href} className="mt-auto font-semibold text-primary hover:underline">{link} →</Link>
              </div>
            ))}
          </div>
        </section>
        <section id="offres" className="scroll-mt-28">
          <h2 className="text-3xl font-bold tracking-tight">Sur votre PC uniquement ou aussi sur le web ?</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[plans[0], plans[2]].map((plan) => (
              <div key={plan.name} className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="my-4 leading-7 text-muted-foreground">{plan.description}</p>
                <p><strong className="text-2xl text-primary">{plan.monthlyPrice}</strong> par mois ou <strong>{plan.annualTotal}</strong> par an, par entreprise.</p>
              </div>
            ))}
          </div>
          <p className="mt-5 leading-7">La version web seule nécessite Internet.
            {" "}<Link href="/pricing" className="font-semibold text-primary hover:underline">Voir les trois offres et les remises</Link>
          </p>
        </section>
        <section className="rounded-2xl bg-[#0b294d] p-7 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Que se passe-t-il si le PC tombe en panne ?</h2>
          <p className="mt-3 max-w-3xl leading-7 text-blue-50">
            En mode local, organisez des sauvegardes régulières sur un support distinct du PC. En mode synchronisé, les dernières saisies effectuées sans réseau peuvent encore manquer sur le serveur. Vérifiez leur présence avant de changer de poste.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 font-semibold underline underline-offset-4">
            <Link href="/blog/logiciel-facturation-local-web-synchronise-tunisie">Choisir son mode de stockage</Link>
            <Link href="/logiciel-facturation-tunisie">Explorer les fonctions de facturation</Link>
            <Link href="/centre-aide">Consulter les guides Windows</Link>
          </div>
        </section>
      </div>
    </>
  );
}

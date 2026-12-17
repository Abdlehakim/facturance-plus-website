import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, FileSpreadsheet, FileText, Printer } from "lucide-react";

import { ToolBreadcrumbs } from "@/components/public-site/tool-breadcrumbs";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

export const metadata = buildPageMetadata({
  title: "Modèle de facture Tunisie gratuit – Word, Excel et PDF",
  description:
    "Téléchargez gratuitement un modèle de facture en dinars tunisiens. Personnalisez le fichier Word, calculez la TVA avec Excel ou imprimez le PDF au format A4.",
  path: "/modele-facture-tunisie",
});

const template = "/modeles/modele-facture-tunisie";
const formats = [
  { name: "Excel", ext: "xlsx", icon: FileSpreadsheet, hint: "Calcul automatique des totaux et de la TVA" },
  { name: "Word", ext: "docx", icon: FileText, hint: "Mise en page et coordonnées personnalisables" },
  { name: "PDF", ext: "pdf", icon: Printer, hint: "Format A4 à imprimer et à remplir à la main" },
];

export default function InvoiceTemplatePage() {
  return (
    <div className="text-[#0b294d]">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-16">
        <div>
          <ToolBreadcrumbs name="Modèle de facture" />
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Modèle de facture gratuit en Tunisie
          </h1>
          <p className="mt-5 text-lg leading-7 text-muted-foreground">
            Téléchargez votre facture vierge en dinars tunisiens (TND) au format
            Word, Excel ou PDF, sans inscription.
          </p>
          <ul className="mt-7 space-y-3">
            {formats.map(({ name, ext, icon: Icon, hint }) => (
              <li key={ext}>
                <a
                  href={`${template}.${ext}`}
                  download
                  className="group flex items-center gap-3 rounded-xl border border-blue-100 bg-white p-4 shadow-sm transition hover:border-primary focus-visible:ring-2 focus-visible:ring-primary sm:gap-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-primary">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="flex-1">
                    <span className="font-semibold">Télécharger le modèle {name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{hint}</span>
                  </span>
                  <Download aria-hidden="true" className="size-5 shrink-0 text-primary" />
                </a>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-5">
            <Link href="/generateur-facture-tunisie">Créer une facture en ligne <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <a href={`${template}.pdf`} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-sm text-center text-sm font-semibold text-primary hover:underline">
          <Image
            src={`${template}.webp`}
            alt="Aperçu de la facture vierge en dinars tunisiens"
            width={834}
            height={1179}
            sizes="(max-width: 424px) 90vw, 384px"
            className="mb-4 w-full rounded-lg border border-blue-100 shadow-lg"
          />
          Ouvrir l’aperçu PDF dans un nouvel onglet
        </a>
      </section>
      <section className="border-t border-blue-100 bg-white px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6 leading-7">
          <h2 className="text-3xl font-bold tracking-tight">Comment remplir votre facture ?</h2>
          <ol className="list-decimal space-y-3 pl-5 marker:font-bold marker:text-primary">
            <li>Indiquez le numéro de facture dans votre série continue, la date d’émission et la date de l’opération.</li>
            <li>Renseignez vos coordonnées, votre matricule fiscal et les informations du client.</li>
            <li>Pour chaque produit ou service, précisez la désignation, la quantité, le prix unitaire hors taxes et le taux de TVA applicable. Dans Excel, saisissez le taux avec le signe %.</li>
            <li>Vérifiez les montants HT, la TVA et le total TTC. Ajoutez le timbre éventuel et déduisez l’acompte versé pour obtenir le net à payer.</li>
            <li>Pour écrire le net à payer en toutes lettres, utilisez le <Link className="text-primary underline" href="/montant-en-lettres-tunisie">convertisseur de dinars et millimes en lettres</Link>.</li>
          </ol>
          <h2 className="text-2xl font-bold">Exemple de facture avec acompte en dinars tunisiens</h2>
          <p>
            Vous facturez 3 articles à 80,000 TND HT chacun. Dans le modèle Excel,
            indiquez <strong>3</strong> en quantité, <strong>80</strong> en prix unitaire HT et{" "}
            <strong>19 %</strong> en TVA pour cet exemple.
          </p>
          <p>
            Le total HT atteint 240,000 TND. Avec 45,600 TND de TVA, le total TTC s’élève à
            285,600 TND. Si le client a déjà versé 100,000 TND et qu’aucun timbre ne s’applique,
            le <strong>net à payer est de 185,600 TND</strong>.
          </p>
          <h2 className="text-2xl font-bold">Que vérifier avant d’envoyer la facture ?</h2>
          <p>
            Utilisez notre <Link className="text-primary underline" href="/calcul-tva-tunisie">calculateur de TVA</Link> pour vérifier vos totaux.
            Consultez notre guide des{" "}
            <Link className="text-primary underline" href="/blog/mentions-obligatoires-facture-tunisie">mentions obligatoires sur une facture en Tunisie</Link>
            {" "}et les{" "}
            <a className="text-primary underline" href="https://www.finances.gov.tn/fr/node/75">indications du ministère des Finances</a>.
            Adaptez le modèle à votre régime fiscal. Si votre opération relève de la{" "}
            <Link className="text-primary underline" href="/blog/facture-electronique-tunisie-2026">facturation électronique en Tunisie</Link>,
            l’envoi du modèle rempli par e-mail ne suffit pas.
          </p>
          <div className="flex flex-wrap items-center gap-5 border-t border-blue-100 pt-6">
            <Button asChild>
              <a href={CLIENT_SIGNUP_URL}>Essai gratuit de 3 jours sur PC <ArrowRight aria-hidden="true" /></a>
            </Button>
            <Link href="/logiciel-facturation-tunisie" className="font-semibold text-primary hover:underline">Découvrir le logiciel de facturation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

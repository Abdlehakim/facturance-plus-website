import Link from "next/link";
import { ToolBreadcrumbs } from "@/components/public-site/tool-breadcrumbs";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import { DocumentEditor } from "../_documents/document-editor";
import styles from "../_documents/document.module.css";

export const metadata = buildPageMetadata({
  title: "Devis gratuit en Tunisie – Modèle en ligne et export PDF",
  description: "Créez un devis gratuit en dinars tunisiens sans inscription. Ajoutez vos prestations, calculez les totaux HT, TVA et TTC et enregistrez votre devis en PDF.",
  path: "/modele-devis-tunisie",
});

export default function QuotePage() {
  return (
    <div className={styles.page}>
      <div className="mx-auto max-w-7xl px-4 py-10 text-[#0b294d] sm:px-8 print:p-0">
        <div className="mb-8 text-center print:hidden">
          <ToolBreadcrumbs name="Modèle de devis" />
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">Modèle de devis gratuit en Tunisie</h1>
          <p className="mt-4 text-muted-foreground">
            Remplissez votre devis en ligne, sans inscription. Les totaux HT, TVA et TTC
            se calculent en dinars tunisiens à mesure que vous ajoutez vos prestations.
          </p>
        </div>
        <DocumentEditor />
      </div>
      <section className="border-t border-blue-100 bg-white px-5 py-12 text-[#0b294d] print:hidden">
        <div className="mx-auto max-w-3xl space-y-5 leading-7">
          <h2 className="text-2xl font-bold">Comment préparer votre devis ?</h2>
          <p>
            Indiquez vos coordonnées et celles du client, la référence du devis et sa date.
            Précisez les produits ou prestations, les quantités, les prix unitaires hors taxes et le taux applicable à chaque ligne.
            Ajoutez vos délais de livraison et vos modalités de paiement dans les conditions.
          </p>
          <p>
            Le modèle arrondit le montant HT puis la TVA de chaque ligne au millime avant de les additionner.
            Le total TTC exclut les autres taxes et frais éventuels. Pour vérifier un prix, utilisez le{" "}
            <Link href="/calcul-tva-tunisie" className="text-primary underline">calculateur de TVA</Link>.
          </p>
          <h2 className="text-2xl font-bold">Exemple de devis pour une imprimerie en Tunisie</h2>
          <p>
            Pour cinq affiches à 42,500 TND HT chacune, saisissez « Impression d’affiches »
            dans la désignation, puis 5 en quantité et 42,500 en prix unitaire.
            Avec un taux de 19 % dans cet exemple, le devis affiche 212,500 TND HT,
            40,375 TND de TVA et <strong>252,875 TND TTC</strong>.
          </p>
          <p>
            Pour ajouter ce total aux conditions du devis, vous pouvez{" "}
            <Link href="/montant-en-lettres-tunisie" className="text-primary underline">écrire le montant en lettres</Link>
            {" "}puis copier le résultat dans le champ « Conditions ».
          </p>
          <h2 className="text-2xl font-bold">Comment préciser la validité du devis et le délai de livraison ?</h2>
          <p>
            Dans « Valable jusqu’au », indiquez la date limite à laquelle le client peut accepter
            votre offre. Dans « Conditions », précisez quand le délai de livraison commence.
          </p>
          <blockquote className="border-l-4 border-primary bg-blue-50 p-4">
            Livraison sous cinq jours ouvrés après validation du bon à tirer.
            Acompte de 30 % à la commande, solde à la livraison.
          </blockquote>
          <h2 className="text-2xl font-bold">Comment enregistrer le devis en PDF ?</h2>
          <p>
            Vérifiez l’aperçu, cliquez sur « Imprimer ou enregistrer en PDF » puis choisissez « Enregistrer au format PDF »
            dans la fenêtre d’impression. Désactivez les en-têtes et pieds de page du navigateur si l’adresse du site apparaît.
          </p>
          <h2 className="text-2xl font-bold">Comment passer du devis accepté à la facture ?</h2>
          <p>
            Reprenez les quantités et les prix acceptés, indiquez la référence du devis
            et déduisez tout acompte déjà versé. Notre guide explique le rôle du{" "}
            <Link className="text-primary underline" href="/blog/devis-bon-commande-bon-livraison-facture">devis, du bon de commande et du bon de livraison</Link>.
            Vous pouvez ensuite{" "}
            <Link className="text-primary underline" href="/generateur-facture-tunisie">créer une facture en ligne</Link>
            {" "}ou télécharger le <Link className="text-primary underline" href="/modele-facture-tunisie">modèle de facture</Link>.
            Pour retrouver vos devis et gérer vos clients, découvrez notre{" "}
            <Link className="text-primary underline" href="/logiciel-facturation-tunisie">logiciel de facturation en Tunisie</Link>.
          </p>
          <Button asChild><a href={CLIENT_SIGNUP_URL}>Essai gratuit de 3 jours sur PC</a></Button>
        </div>
      </section>
    </div>
  );
}

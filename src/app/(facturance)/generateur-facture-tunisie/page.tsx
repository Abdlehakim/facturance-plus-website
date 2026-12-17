import Link from "next/link";
import { ToolBreadcrumbs } from "@/components/public-site/tool-breadcrumbs";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import { DocumentEditor } from "../_documents/document-editor";
import styles from "../_documents/document.module.css";

export const metadata = buildPageMetadata({
  title: "Générateur de facture gratuit en Tunisie – Facture PDF",
  description:
    "Créez une facture en ligne en dinars tunisiens sans inscription. Calculez la TVA et le net à payer en chiffres et en lettres, puis enregistrez votre PDF.",
  path: "/generateur-facture-tunisie",
});

export default function InvoiceGeneratorPage() {
  return (
    <div className={styles.page}>
      <div className="mx-auto max-w-7xl px-4 py-10 text-[#0b294d] sm:px-8 print:p-0">
        <div className="mb-8 text-center print:hidden">
          <ToolBreadcrumbs name="Générateur de facture" />
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Générateur de facture gratuit en Tunisie
          </h1>
          <p className="mt-4 text-muted-foreground">
            Créez gratuitement une facture en dinars tunisiens, sans inscription.
            Saisissez vos articles et vos taux de TVA pour calculer le net à payer et enregistrer la facture en PDF.
          </p>
        </div>
        <DocumentEditor invoice />
      </div>
      <section className="border-t border-blue-100 bg-white px-5 py-12 text-[#0b294d] print:hidden">
        <div className="mx-auto max-w-3xl space-y-5 leading-7">
          <h2 className="text-2xl font-bold">Comment préparer votre facture ?</h2>
          <p>
            Saisissez le numéro prévu dans votre série, les dates et les coordonnées des deux parties.
            Le générateur ne réserve aucun numéro et ne conserve pas d’historique.
            Vérifiez les <Link href="/blog/mentions-obligatoires-facture-tunisie" className="text-primary underline">mentions à faire figurer sur votre facture</Link> avant de l’envoyer.
          </p>
          <h2 className="text-2xl font-bold">Comment le net à payer est-il calculé ?</h2>
          <p>
            Pour chaque ligne, le générateur multiplie la quantité par le prix unitaire HT et arrondit
            le résultat au millime. Il calcule ensuite la TVA de cette ligne au taux sélectionné,
            avec le même arrondi. Le net à payer correspond au total TTC augmenté du timbre saisi,
            moins l’acompte déjà versé.
          </p>
          <p>
            Par exemple, pour 200,000 TND HT à 19 %, le total TTC est de 238,000 TND.
            Avec un acompte de 50,000 TND et sans timbre, il reste 188,000 TND à payer.
          </p>
          <p>
            Pour vérifier un montant séparément, vous pouvez{" "}
            <Link href="/calcul-tva-tunisie" className="text-primary underline">retrouver le prix HT à partir du TTC</Link>
            {" "}ou{" "}
            <Link href="/montant-en-lettres-tunisie" className="text-primary underline">écrire le net à payer en lettres</Link>.
          </p>
          <h2 className="text-2xl font-bold">Comment enregistrer la facture en PDF ?</h2>
          <p>
            Vérifiez l’aperçu puis cliquez sur « Imprimer ou enregistrer en PDF ».
            Sélectionnez « Enregistrer au format PDF » dans la fenêtre d’impression et choisissez le format A4.
            Le générateur ne signe ni ne transmet votre facture. Consultez notre guide sur la{" "}
            <Link href="/blog/facture-electronique-tunisie-2026" className="text-primary underline">facturation électronique en Tunisie</Link>{" "}
            pour comprendre la différence entre un PDF et un fichier TEIF.
          </p>
          <p>
            Vous préférez travailler hors ligne ? Téléchargez le{" "}
            <Link href="/modele-facture-tunisie" className="text-primary underline">modèle de facture Word ou Excel</Link>.
          </p>
          <h2 className="text-2xl font-bold">Le logiciel de facturation est-il gratuit ?</h2>
          <p>
            Ce générateur PDF est gratuit et sans inscription. Conservez une copie de chaque facture,
            car vous ne pourrez pas la retrouver ici. Pour consulter votre historique et suivre les
            règlements, notre{" "}
            <Link href="/logiciel-facturation-tunisie" className="text-primary underline">logiciel de facturation Facturance Plus</Link>{" "}
            propose un essai gratuit de trois jours sur PC, puis un{" "}
            <Link href="/pricing" className="text-primary underline">abonnement mensuel ou annuel</Link>.
          </p>
          <Button asChild><a href={CLIENT_SIGNUP_URL}>Essai gratuit de 3 jours sur PC</a></Button>
        </div>
      </section>
    </div>
  );
}

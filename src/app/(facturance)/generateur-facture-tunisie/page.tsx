import { ToolGuide, ToolSection } from "@/components/public-site/tool-guide";
import Link from "next/link";
import { ToolHeader } from "@/components/public-site/tool-header";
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
    <div className={styles.page + " homepage-sections"}>
      <ToolHeader breadcrumb="Générateur de facture" title="Générateur de facture gratuit en Tunisie">
        Créez gratuitement une facture en dinars tunisiens, sans inscription.
        Saisissez vos articles et vos taux de TVA pour calculer le net à payer et enregistrer la facture en PDF.
      </ToolHeader>
      <section id="outil" className="mx-auto max-w-7xl px-4 pt-7 pb-10 text-[#0b294d] sm:px-8 print:p-0">
        <DocumentEditor kind="invoice" />
      </section>
      <ToolGuide>
        <ToolSection title="Comment préparer votre facture ?">
          <p>
            Saisissez le numéro prévu dans votre série, la date de la facture et les coordonnées des deux parties.
            Le générateur ne réserve aucun numéro et ne conserve pas d’historique.
            Vérifiez les <Link href="/blog/mentions-obligatoires-facture-tunisie" className="text-primary underline">mentions à faire figurer sur votre facture</Link> avant de l’envoyer.
          </p>
        </ToolSection>
        <ToolSection title="Comment le net à payer est-il calculé ?">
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
        </ToolSection>
        <ToolSection title="Comment enregistrer la facture en PDF ?">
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
        </ToolSection>
        <ToolSection title="Le logiciel de facturation est-il gratuit ?">
          <p>
            Ce générateur PDF est gratuit et sans inscription. Conservez une copie de chaque facture,
            car vous ne pourrez pas la retrouver ici. Pour consulter votre historique et suivre les
            règlements, notre{" "}
            <Link href="/logiciel-facturation-tunisie" className="text-primary underline">logiciel de facturation Facturance Plus</Link>{" "}
            propose un essai gratuit de trois jours sur PC, puis un{" "}
            <Link href="/pricing" className="text-primary underline">abonnement mensuel ou annuel</Link>.
          </p>
          <Button asChild><a href={CLIENT_SIGNUP_URL}>Essai gratuit de 3 jours sur PC</a></Button>
        </ToolSection>
      </ToolGuide>
    </div>
  );
}

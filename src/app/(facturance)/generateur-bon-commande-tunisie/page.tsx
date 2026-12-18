import { buildPageMetadata } from "@/lib/seo";
import { FreeToolPage } from "../_documents/free-tool-page";
import { DocumentEditor } from "../_documents/document-editor";

const title = "Bon de commande gratuit en Tunisie – PDF";
const description = "Préparez une commande fournisseur en dinars tunisiens avec prix HT, TVA par ligne, date souhaitée et adresse de livraison.";

export const metadata = buildPageMetadata({ title, description, path: "/generateur-bon-commande-tunisie" });

export default function Page() {
  return (
    <FreeToolPage document
      title={title}
      description={description}
      guideTitle="Préparer votre commande fournisseur"
      instructions="Reprenez la référence du devis et vérifiez les unités avant de saisir les quantités. Si le fournisseur vend par carton, utilisez le prix du carton pour toute la ligne. Précisez le lieu de livraison et la date souhaitée dans les conditions."
      example="Vous commandez 10 boîtes à 12,500 TND HT chacune. Avec un taux de TVA de 19 % dans cet exemple, le total HT est de 125,000 TND, la TVA de 23,750 TND et le total TTC de 148,750 TND."
      questions={[
        ["Qui renseigner comme fournisseur ?", "Votre entreprise passe la commande. Inscrivez les coordonnées de l’entreprise qui doit fournir les produits dans le champ Fournisseur."],
        ["Comment contrôler les montants ?", "Le prix HT multiplié par la quantité est arrondi au millime sur chaque ligne. La TVA est ensuite arrondie par ligne. Comparez les totaux et les conditions au devis avant de signer."],
      ]}
      article="logiciel-gestion-achats-fournisseurs-tunisie"
      articleLabel="Suivre ses achats et ses fournisseurs"
    >
      <DocumentEditor kind="order" />
    </FreeToolPage>
  );
}

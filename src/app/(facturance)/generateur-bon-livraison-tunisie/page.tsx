import { buildPageMetadata } from "@/lib/seo";
import { FreeToolPage } from "../_documents/free-tool-page";
import { DocumentEditor } from "../_documents/document-editor";

const title = "Bon de livraison gratuit en Tunisie – PDF";
const description = "Créez un bon de livraison sans prix avec les quantités remises, la référence de commande et un espace pour la signature du destinataire.";

export const metadata = buildPageMetadata({ title, description, path: "/generateur-bon-livraison-tunisie" });

export default function Page() {
  return (
    <FreeToolPage document
      title={title}
      description={description}
      guideTitle="Préparer une livraison"
      instructions="Rapprochez les articles du bon de commande et comptez les unités réellement remises au client. En cas de livraison partielle, notez ce qui reste à livrer dans les observations. Faites vérifier les quantités au destinataire avant la signature."
      example="Un magasin commande 30 cartons et en reçoit 24 ce matin. Indiquez 24 cartons sur ce bon. Mentionnez les six cartons restants dans les observations et utilisez une autre référence lors de la seconde livraison."
      questions={[
        ["Pourquoi les prix ne figurent-ils pas sur ce bon ?", "Ce modèle sert au contrôle des marchandises reçues. Les montants et la TVA figurent sur les documents commerciaux chiffrés."],
        ["Comment préciser les unités ?", "Indiquez le conditionnement dans la désignation, par exemple « Câble réseau – rouleau de 50 m ». Saisissez ensuite le nombre de rouleaux livrés."],
      ]}
      article="devis-bon-commande-bon-livraison-facture"
      articleLabel="Du bon de livraison à la facture"
    >
      <DocumentEditor kind="delivery" />
    </FreeToolPage>
  );
}

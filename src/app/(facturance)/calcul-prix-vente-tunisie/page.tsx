import { buildPageMetadata } from "@/lib/seo";
import { FreeToolPage } from "../_documents/free-tool-page";
import { BusinessCalculator } from "../_calculators/business-calculator";

const title = "Calcul du prix de vente HT et TTC en Tunisie";
const description = "Déterminez votre prix de vente à partir du coût unitaire, du taux de marge ou de marque souhaité et de la TVA choisie.";

export const metadata = buildPageMetadata({ title, description, path: "/calcul-prix-vente-tunisie" });

export default function Page() {
  return (
    <FreeToolPage
      title={title}
      description={description}
      guideTitle="Choisir une méthode de calcul"
      instructions="Saisissez le coût hors taxes d’une unité. Choisissez le taux de marge si votre objectif est exprimé en pourcentage du coût, ou le taux de marque si vous raisonnez en pourcentage du prix de vente. Sélectionnez ensuite le taux de TVA à utiliser pour la simulation."
      example="Avec un coût de 80,000 TND et une marge de 25 % sur ce coût, le prix HT atteint 100,000 TND. À 19 % de TVA, le prix TTC atteint 119,000 TND. Un taux de marque de 20 % donne le même résultat."
      questions={[
        ["Comment obtenir le prix HT ?", "Pour une marge de 25 %, multipliez le coût par 1,25. Pour une marque de 20 %, divisez le coût par 0,80. Le prix HT est arrondi au millime avant de calculer la TVA."],
        ["Pourquoi le taux de marque doit-il rester inférieur à 100 % ?", "Avec un coût positif, une marque de 100 % demanderait de diviser le coût par zéro. Le taux de marge sur coût, lui, peut dépasser 100 %."],
      ]}
      article="logiciel-gestion-commerciale-magasins-boutiques-tunisie"
      articleLabel="Organiser ses ventes en boutique"
    >
      <BusinessCalculator mode="price" />
    </FreeToolPage>
  );
}

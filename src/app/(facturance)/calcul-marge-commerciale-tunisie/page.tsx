import { buildPageMetadata } from "@/lib/seo";
import { FreeToolPage } from "../_documents/free-tool-page";
import { BusinessCalculator } from "../_calculators/business-calculator";

const title = "Calcul de marge commerciale en Tunisie";
const description = "Comparez votre coût d’achat et votre prix de vente hors taxes pour connaître la marge unitaire, le taux de marge et le taux de marque.";

export const metadata = buildPageMetadata({ title, description, path: "/calcul-marge-commerciale-tunisie" });

export default function Page() {
  return (
    <FreeToolPage
      title={title}
      description={description}
      guideTitle="Comparer vos prix hors taxes"
      instructions="Choisissez une même unité pour les deux prix. Si vous achetez un lot et revendez les articles à l’unité, divisez le coût du lot par le nombre d’articles. Saisissez ensuite le coût et le prix de vente d’un seul article, tous deux hors taxes."
      example="Pour un achat à 80,000 TND HT et une vente à 100,000 TND HT, la marge est de 20,000 TND. Elle représente 25 % du coût et 20 % du prix de vente."
      questions={[
        ["Pourquoi les deux taux diffèrent-ils ?", "Le taux de marge divise la marge par le coût d’achat. Le taux de marque la divise par le prix de vente. Un prix de vente nul ne permet pas de calculer ce dernier taux."],
        ["Comment tenir compte des frais de transport ?", "Répartissez les frais d’achat sur les unités concernées et ajoutez la part unitaire au coût HT. Une vente sous ce coût fait apparaître une perte."],
      ]}
      article="logiciel-gestion-commerciale-grossistes-distributeurs-tunisie"
      articleLabel="Vérifier vos prix de vente et vos unités"
    >
      <BusinessCalculator mode="margin" />
    </FreeToolPage>
  );
}

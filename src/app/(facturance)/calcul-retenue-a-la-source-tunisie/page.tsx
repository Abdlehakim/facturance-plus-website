import { buildPageMetadata } from "@/lib/seo";
import { FreeToolPage } from "../_documents/free-tool-page";
import { BusinessCalculator } from "../_calculators/business-calculator";

const title = "Calcul de la retenue à la source en Tunisie";
const description = "Estimez la retenue et le montant net à verser en dinars avec la base et le taux que vous avez vérifiés pour votre opération.";

export const metadata = buildPageMetadata({ title, description, path: "/calcul-retenue-a-la-source-tunisie" });

export default function Page() {
  return (
    <FreeToolPage
      title={title}
      description={description}
      guideTitle="Préparer votre simulation"
      instructions="Repérez le montant du règlement et la base de calcul dans vos documents. Saisissez ces deux montants séparément, en dinars, puis indiquez le taux que vous avez vérifié pour cette opération. Comparez le net affiché au montant prévu pour le virement."
      example="Pour un règlement de 2 000,000 TND, une base de 1 500,000 TND et un taux purement illustratif de 2 %, la retenue est de 30,000 TND et le net à verser de 1 970,000 TND."
      questions={[
        ["Quelle base saisir ?", "La retenue correspond à la base multipliée par le taux et divisée par 100. Laissez la base vide uniquement si elle est égale au règlement avant retenue. Le calcul arrondit au millime puis déduit la retenue du règlement."],
        ["Ce résultat remplace-t-il un certificat ?", "Non. Cet outil effectue une simulation arithmétique pour une seule retenue. Il ne détermine ni votre obligation, ni le seuil, ni le taux et ne produit aucun certificat fiscal."],
      ]}
      article="gestion-tresorerie-pme-tunisie"
      articleLabel="Prévoir les décaissements de votre PME"
    >
      <p className="mb-5 rounded-xl border border-blue-100 bg-white p-4 text-sm leading-6">
        Confirmez la base et le taux applicables auprès de votre comptable ou du{" "}
        <a className="text-primary underline" href="https://www.finances.gov.tn/fr/fiscalite-service" target="_blank" rel="noopener noreferrer">ministère des Finances</a>.
        Aucun taux fiscal n’est présélectionné.
      </p>
      <BusinessCalculator mode="withholding" />
    </FreeToolPage>
  );
}

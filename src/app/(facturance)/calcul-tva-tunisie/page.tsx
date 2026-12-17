import Link from "next/link";
import { ToolBreadcrumbs } from "@/components/public-site/tool-breadcrumbs";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import { calculateVat, money } from "@/lib/website-vat";
import { VatCalculator } from "./vat-calculator";

export const metadata = buildPageMetadata({
  title: "Calcul TVA Tunisie – Convertisseur HT et TTC en dinars",
  description:
    "Calculez gratuitement la TVA en Tunisie à 7 %, 13 % ou 19 %. Passez du HT au TTC ou retrouvez le montant HT à partir du TTC, au millime près.",
  path: "/calcul-tva-tunisie",
});

export default function VatPage() {
  return (
    <div className="text-[#0b294d]">
      <section className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-8 lg:py-14">
        <ToolBreadcrumbs name="Calcul de la TVA" />
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Calcul de la TVA en Tunisie</h1>
        <p className="mb-8 mt-4 text-muted-foreground">
          Choisissez HT → TTC pour ajouter la TVA ou TTC → HT pour retrouver le prix hors taxes.
          Saisissez votre montant en dinars et sélectionnez le taux applicable.
        </p>
        <VatCalculator />
        <p className="mt-4 text-sm text-muted-foreground">
          Calcul au millime près, hors droit de timbre et autres taxes. Les montants restent dans votre navigateur.
        </p>
      </section>
      <section className="border-t border-blue-100 bg-white px-5 py-12">
        <div className="mx-auto max-w-3xl space-y-5 leading-7">
          <h2 className="text-2xl font-bold">Comment passer du HT au TTC ?</h2>
          <p>
            Multipliez le prix HT par le taux de TVA, puis ajoutez cette taxe au prix HT.
            À 19 %, une prestation de 100,000 TND HT donne 19,000 TND de TVA et 119,000 TND TTC.
          </p>
          <h2 className="text-2xl font-bold">Comment retrouver le HT à partir du TTC ?</h2>
          <p>
            Divisez le TTC par 1,19 pour un taux de 19 %, par 1,13 pour 13 % ou par 1,07 pour 7 %.
            Par exemple, 226,000 TND TTC à 13 % correspondent à 200,000 TND HT et 26,000 TND de TVA.
          </p>
          <table className="w-full text-right text-sm tabular-nums sm:text-base">
            <caption className="pb-3 text-left text-xl font-bold">
              Quelle part de TVA contient un prix de 100 TND TTC ?
            </caption>
            <thead className="bg-blue-50">
              <tr>
                <th scope="col" className="p-2 text-left">Taux</th>
                <th scope="col" className="p-2">Prix HT (TND)</th>
                <th scope="col" className="p-2">TVA (TND)</th>
              </tr>
            </thead>
            <tbody>
              {[7, 13, 19].map((rate) => {
                const { ht, vat } = calculateVat(100_000, rate, true);
                return (
                  <tr key={rate} className="border-b border-blue-100">
                    <th scope="row" className="p-2 text-left">{rate} %</th>
                    <td className="p-2">{money.format(ht / 1000)}</td>
                    <td className="p-2">{money.format(vat / 1000)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p>
            À 19 %, le prix TTC représente 119 % du prix HT. Pour retrouver le prix HT,
            divisez 100 par 1,19. Vous obtenez <strong>84,034 TND HT</strong> et 15,966 TND de TVA.
          </p>
          <h2 className="text-2xl font-bold">Quel taux de TVA choisir en Tunisie ?</h2>
          <p>
            Le taux général est de 19 %. Les taux de 7 % et de 13 % concernent certaines opérations.
            Vérifiez le régime de votre opération dans{" "}
            <a className="text-primary underline" href="https://lois.tn/doc/3857">l’article 7 du Code de la TVA</a>.
            Si votre facture comporte plusieurs taux, calculez chaque groupe séparément ou utilisez le{" "}
            <Link className="text-primary underline" href="/generateur-facture-tunisie">générateur de facture PDF</Link>{" "}
            pour choisir un taux sur chaque ligne.
          </p>
          <p>
            Reportez vos montants sur notre{" "}
            <Link className="text-primary underline" href="/modele-facture-tunisie">modèle de facture gratuit</Link>
            {" "}ou découvrez notre{" "}
            <Link className="text-primary underline" href="/logiciel-facturation-tunisie">logiciel de facturation en Tunisie</Link>.
          </p>
          <Button asChild>
            <a href={CLIENT_SIGNUP_URL}>Essayer Facturance Plus gratuitement</a>
          </Button>
        </div>
      </section>
    </div>
  );
}

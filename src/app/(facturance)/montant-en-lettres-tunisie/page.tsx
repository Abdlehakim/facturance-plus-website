import Link from "next/link";
import { ToolBreadcrumbs } from "@/components/public-site/tool-breadcrumbs";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import { money } from "@/lib/website-vat";
import { amountInWords } from "./amount-in-words";
import { Converter } from "./converter";

export const metadata = buildPageMetadata({
  title: "Montant en lettres – Dinars tunisiens et millimes",
  description:
    "Convertissez gratuitement un montant en dinars tunisiens et millimes en toutes lettres. Copiez le résultat en français sur votre facture, devis ou chèque.",
  path: "/montant-en-lettres-tunisie",
});

export default function AmountInWordsPage() {
  return (
    <div className="text-[#0b294d]">
      <section className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-8 lg:py-14">
        <ToolBreadcrumbs name="Montant en lettres" />
        <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Écrire un montant en lettres en dinars tunisiens
        </h1>
        <p className="mb-8 mt-4 text-muted-foreground">
          Saisissez votre montant, puis copiez le texte en français sur votre facture, devis ou chèque.
        </p>
        <Converter />
        <p className="mt-4 text-sm text-muted-foreground">
          La conversion est gratuite et se fait dans votre navigateur.
        </p>
      </section>
      <section className="border-t border-blue-100 bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl space-y-5 leading-7 sm:px-8">
          <h2 className="text-2xl font-bold">Comment saisir les millimes ?</h2>
          <p>
            Un dinar vaut 1 000 millimes. Pour écrire un dinar et cinq millimes, saisissez
            <strong> 1,005</strong>. Si vous saisissez <strong>1,5</strong>, vous obtenez un dinar
            et cinq cents millimes. Le convertisseur refuse les montants de plus de trois décimales.
          </p>
          <h2 className="text-2xl font-bold">Comment écrire 1 000 dinars en lettres ?</h2>
          <p>
            Saisissez <strong>1000</strong> ou <strong>1 000</strong> pour obtenir « Mille dinars tunisiens ».
            Dans ce convertisseur, le point et la virgule séparent les dinars des millimes.
            Ainsi, <strong>1.000</strong> correspond à un seul dinar.
          </p>
          <h2 className="text-2xl font-bold">Exemples de montants en toutes lettres</h2>
          <dl className="divide-y divide-blue-100 border-y border-blue-100">
            {[1, 1_005, 1_050, 1_500, 71_080, 200_500, 252_875, 1_000_000_000].map((amount) => (
              <div key={amount} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
                <dt className="font-semibold tabular-nums">{money.format(amount / 1000)} TND</dt>
                <dd>{amountInWords(amount)}</dd>
              </div>
            ))}
          </dl>
          <h2 className="text-2xl font-bold">Quel montant reporter sur votre facture ?</h2>
          <p>
            Pour indiquer le solde dû, reprenez le net à payer après déduction des acomptes.
            Vérifiez que le montant en chiffres correspond au texte copié dans votre{" "}
            <Link href="/modele-facture-tunisie" className="text-primary underline">modèle de facture</Link>.
            Le <Link href="/generateur-facture-tunisie" className="text-primary underline">générateur de facture PDF</Link>{" "}
            écrit automatiquement le net à payer en lettres. Pour un{" "}
            <Link href="/modele-devis-tunisie" className="text-primary underline">devis</Link>,
            vous pouvez convertir le total TTC proposé au client.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild><a href={CLIENT_SIGNUP_URL}>Essayer Facturance Plus</a></Button>
            <Link href="/logiciel-facturation-tunisie" className="text-primary underline">
              Découvrir le logiciel de facturation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

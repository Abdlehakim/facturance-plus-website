import { ToolGuide, ToolSection } from "@/components/public-site/tool-guide";
import Link from "next/link";
import { ToolHeader } from "@/components/public-site/tool-header";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import { money } from "@/lib/website-vat";
import { amountInWords } from "./amount-in-words";
import { Converter } from "./converter";

export const metadata = buildPageMetadata({
  title: "Montant en lettres : convertisseur de dinars et millimes",
  description:
    "Écrivez un montant en dinars tunisiens et millimes en toutes lettres. Convertissez et copiez le résultat en français pour un chèque, un devis ou une facture.",
  path: "/montant-en-lettres-tunisie",
});

export default function AmountInWordsPage() {
  return (
    <div className="homepage-sections text-[#0b294d]">
      <ToolHeader breadcrumb="Montant en lettres" title="Écrire un montant en lettres en dinars tunisiens">
        Saisissez votre montant, puis copiez le texte en français sur votre facture, devis ou chèque.
      </ToolHeader>
      <section id="outil" className="mx-auto flex min-h-[calc(100dvh-var(--home-header))] max-w-6xl flex-col justify-center px-4 py-8 text-center sm:px-8">
        <Converter />
        <p className="mt-4 text-sm text-muted-foreground">
          La conversion est gratuite et se fait dans votre navigateur.
        </p>
        <Link href="/logiciel-facturation-tunisie" className="mt-3 self-center text-sm font-semibold text-primary underline">
          Découvrir le logiciel de facturation
        </Link>
      </section>
      <ToolGuide>
        <ToolSection title="Comment saisir les millimes ?">
          <p>
            Un dinar vaut 1 000 millimes. Pour écrire un dinar et cinq millimes, saisissez
            <strong> 1,005</strong>. Si vous saisissez <strong>1,5</strong>, vous obtenez un dinar
            et cinq cents millimes. Le convertisseur refuse les montants de plus de trois décimales.
          </p>
        </ToolSection>
        <ToolSection title="Comment écrire 1 000 dinars en lettres ?">
          <p>
            Saisissez <strong>1000</strong> ou <strong>1 000</strong> pour obtenir « Mille dinars tunisiens ».
            Dans ce convertisseur, le point et la virgule séparent les dinars des millimes.
            Ainsi, <strong>1.000</strong> correspond à un seul dinar.
          </p>
        </ToolSection>
        <ToolSection title="Exemples de montants en toutes lettres">
          <dl className="divide-y divide-blue-100 border-y border-blue-100">
            {[1, 1_005, 1_050, 1_500, 71_080, 200_500, 252_875, 1_000_000_000].map((amount) => (
              <div key={amount} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
                <dt className="font-semibold tabular-nums">{money.format(amount / 1000)} TND</dt>
                <dd>{amountInWords(amount)}</dd>
              </div>
            ))}
          </dl>
        </ToolSection>
        <ToolSection title="Quel montant reporter sur votre facture ?">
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
          </div>
        </ToolSection>
      </ToolGuide>
    </div>
  );
}

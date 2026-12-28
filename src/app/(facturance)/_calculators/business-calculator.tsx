"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { calculateVat, money, parseMillimes } from "@/lib/website-vat";
import { plainAmount, useCopyValue } from "./copy-value";

type Mode = "margin" | "price" | "withholding";
const field = "mt-2 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-normal outline-primary";
const percent = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 3 });
// Each value comes with the text its copy icon puts on the clipboard.
const tnd = (millimes: number): [string, string] => [money.format(millimes / 1000) + " TND", plainAmount(millimes)];
const pct = (value: number): [string, string] => {
  const text = percent.format(value);
  return [text + " %", text.replace(/\s/g, "")];
};

// Non-negative integer inputs. Round the ratio once, half up, without losing
// precision on large amounts multiplied by a rate with three decimal places.
function roundedProduct(a: number, b: number, divisor: number) {
  const d = BigInt(divisor);
  return Number((BigInt(a) * BigInt(b) + d / BigInt(2)) / d);
}

export function BusinessCalculator({ mode }: { mode: Mode }) {
  const withholding = mode === "withholding";
  const price = mode === "price";
  const [first, setFirst] = useState(withholding ? "" : "80");
  const [second, setSecond] = useState(withholding ? "" : price ? "25" : "100");
  const [base, setBase] = useState("");
  const [onSale, setOnSale] = useState(false);
  const [vat, setVat] = useState(19);
  const { copyIcon, copyMessage } = useCopyValue();
  const a = parseMillimes(first);
  const b = parseMillimes(second);
  const basis = base.trim() ? parseMillimes(base) : a;
  const badFirst = !!first.trim() && (a === null || (!withholding && a === 0));
  const badSecond = !!second.trim() && (b === null || (withholding && b > 100000) || (price && onSale && b >= 100000));
  const badBase = withholding && !!base.trim() && basis === null;
  const results: [label: string, value: string, copy?: string][] = [];
  let error = "";

  if (!badFirst && !badSecond && !badBase && a !== null && b !== null && basis !== null) {
    if (withholding) {
      const retained = roundedProduct(basis, b, 100000);
      if (retained > a) error = "La retenue dépasse le règlement. Vérifiez la base et le taux.";
      else results.push(["Base de calcul", ...tnd(basis)], ["Retenue à la source", ...tnd(retained)], ["Net à verser", ...tnd(a - retained)]);
    } else if (price) {
      const ht = onSale ? roundedProduct(a, 100000, 100000 - b) : a + roundedProduct(a, b, 100000);
      if (ht >= 1_000_000_000_000) error = "Le prix HT doit rester inférieur à un milliard de dinars.";
      else {
        const totals = calculateVat(ht, vat, false);
        results.push(["Marge unitaire", ...tnd(ht - a)], ["Prix de vente HT", ...tnd(ht)], ["TVA (" + vat + " %)", ...tnd(totals.vat)], ["Prix de vente TTC", ...tnd(totals.ttc)]);
      }
    } else {
      const margin = b - a;
      results.push(["Taux de marge", ...pct(margin / a * 100)],
        b === 0 ? ["Taux de marque", "Non défini"] : ["Taux de marque", ...pct(margin / b * 100)],
        [margin < 0 ? "Perte unitaire" : "Marge unitaire", ...tnd(Math.abs(margin))]);
    }
  }

  function input(label: string, value: string, update: (value: string) => void, invalid: boolean, message: string, placeholder = "0,000") {
    return (
      <label className="block text-sm font-semibold">{label}
        <input className={field} value={value} inputMode="decimal" placeholder={placeholder}
          aria-invalid={invalid} onChange={(event) => update(event.target.value)} />
        {invalid && <span role="alert" className="mt-1 block font-normal text-red-700">{message}</span>}
      </label>
    );
  }

  return (
    <div className="grid overflow-hidden rounded-2xl border border-blue-100 bg-white text-left shadow-lg lg:min-h-[clamp(18rem,40dvh,24rem)] lg:grid-cols-2">
      <div className="min-w-0 self-center space-y-5 p-5 sm:p-8 lg:p-10">
        {input(withholding ? "Règlement avant retenue (TND)" : "Coût d’achat unitaire HT (TND)", first, setFirst, badFirst,
          withholding ? "Saisissez un montant positif ou nul." : "Saisissez un coût supérieur à zéro.")}
        {withholding && input("Base de retenue (TND, facultatif)", base, setBase, badBase, "Vérifiez la base de calcul.", "Par défaut, montant du règlement")}
        {price && <label className="block text-sm font-semibold">Méthode de calcul
          <select className={field} value={onSale ? "sale" : "cost"} onChange={(e) => setOnSale(e.target.value === "sale")}>
            <option value="cost">Taux de marge sur le coût</option>
            <option value="sale">Taux de marque sur la vente</option>
          </select>
        </label>}
        {input(withholding ? "Taux de retenue (%)" : price ? "Taux souhaité (%)" : "Prix de vente unitaire HT (TND)", second, setSecond, badSecond,
          withholding ? "Saisissez un taux de 0 à 100 %." : price && onSale ? "Le taux de marque doit être positif ou nul et inférieur à 100 %." : "Saisissez une valeur positive ou nulle.",
          withholding ? "Votre taux confirmé" : "0,000")}
        {price && <label className="block text-sm font-semibold">Taux de TVA
          <select className={field} value={vat} onChange={(e) => setVat(Number(e.target.value))}>
            {[0, 7, 13, 19].map((rate) => <option key={rate} value={rate}>{rate} %</option>)}
          </select>
        </label>}
        <p className="text-sm text-muted-foreground">Jusqu’à neuf chiffres avant la virgule et trois après. Le point est aussi accepté.</p>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-6 bg-[#0b294d] p-5 text-white sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Résultat</h2>
          <button type="button" className="inline-flex items-center gap-2 text-sm text-blue-100 hover:underline"
            onClick={() => { setFirst(""); setSecond(""); setBase(""); setOnSale(false); setVat(19); }}>
            <RotateCcw className="size-4" aria-hidden="true" /> Réinitialiser
          </button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {results.length ? (
            <dl className="space-y-4 tabular-nums [overflow-wrap:anywhere]">
              {results.map(([label, value, copy], index) => {
                const last = index === results.length - 1;
                return (
                  <div key={label} className={last ? "border-t border-white/20 pt-5 text-xl font-bold" : "flex flex-wrap justify-between gap-2"}>
                    <dt>{label}</dt>
                    <dd className={last ? "flex flex-wrap items-center justify-between gap-2" : "flex items-center gap-1"}>
                      {value}{copy && copyIcon(label, "Copier : " + label, copy)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          ) : <p>{error || "Complétez les champs pour afficher le résultat."}</p>}
        </div>
        <span role="status" className="sr-only">{copyMessage}</span>
      </div>
    </div>
  );
}

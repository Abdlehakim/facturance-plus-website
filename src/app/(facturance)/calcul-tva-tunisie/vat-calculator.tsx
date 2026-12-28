"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import { calculateVat, money, parseMillimes } from "@/lib/website-vat";
import { plainAmount, useCopyValue } from "../_calculators/copy-value";

const option = "flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-blue-100 text-sm font-semibold has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2";

export function VatCalculator() {
  const [mode, setMode] = useState("HT");
  const [input, setInput] = useState("100");
  const [rate, setRate] = useState(19);
  const { copyIcon, copyMessage } = useCopyValue();
  const amount = parseMillimes(input);
  const invalid = amount === null && input.trim() !== "";
  const result = amount === null ? null : calculateVat(amount, rate, mode === "TTC");

  return (
    <div className="grid overflow-hidden rounded-2xl border border-blue-100 bg-white text-left shadow-lg lg:min-h-[clamp(18rem,40dvh,24rem)] lg:grid-cols-2">
      <div className="min-w-0 self-center space-y-5 p-5 sm:p-8 lg:p-10">
        <fieldset>
          <legend className="mb-2 font-semibold">Montant de départ</legend>
          <div className="flex gap-2">
            {["HT", "TTC"].map((value) => (
              <label key={value} className={option}>
                <input type="radio" className="sr-only" name="mode" checked={mode === value} onChange={() => setMode(value)} />
                {value === "HT" ? "HT → TTC" : "TTC → HT"}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="amount" className="font-semibold">Montant {mode} en dinars</label>
          <div className="relative mt-2">
            <input
              id="amount"
              inputMode="decimal"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="0,000"
              aria-invalid={invalid}
              aria-describedby={invalid ? "amount-error" : undefined}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-16 text-lg font-semibold tabular-nums focus:outline-2 focus:outline-primary"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">TND</span>
          </div>
          {invalid && <p id="amount-error" role="alert" className="mt-2 text-sm text-red-700">Saisissez un montant de 0 à 999 999 999,999 avec trois décimales au maximum.</p>}
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">Taux de TVA</legend>
          <div className="flex gap-2">
            {[7, 13, 19].map((value) => (
              <label key={value} className={option}>
                <input type="radio" className="sr-only" name="rate" checked={rate === value} onChange={() => setRate(value)} />
                {value} %
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-6 bg-[#0b294d] p-5 text-white sm:p-8 lg:p-10">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">Résultat</h2>
          <button type="button" className="inline-flex items-center gap-2 text-sm text-blue-100 hover:underline" onClick={() => {
            setMode("HT");
            setInput("");
            setRate(19);
          }}>
            <RotateCcw className="size-4" aria-hidden="true" /> Réinitialiser
          </button>
        </div>
        <dl aria-live="polite" aria-atomic="true" className="space-y-4 tabular-nums">
          <div className="flex flex-wrap justify-between gap-2">
            <dt>{mode === "HT" ? "Hors taxes" : "Toutes taxes comprises"}</dt>
            <dd className="flex items-center gap-1">
              {amount === null ? "—" : money.format(amount / 1000) + " TND"}
              {amount !== null && copyIcon("amount", mode === "HT" ? "Copier le montant hors taxes" : "Copier le montant toutes taxes comprises", plainAmount(amount))}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt>TVA ({rate} %)</dt>
            <dd className="flex items-center gap-1">
              {result ? money.format(result.vat / 1000) + " TND" : "—"}
              {result && copyIcon("vat", "Copier le montant de la TVA", plainAmount(result.vat))}
            </dd>
          </div>
          <div className="border-t border-white/20 pt-5">
            <dt className="text-sm font-semibold text-blue-100">Total {mode === "HT" ? "TTC" : "HT"}</dt>
            <dd className="mt-1 flex flex-wrap items-center justify-between gap-2 text-2xl font-bold sm:text-3xl">
              {result ? money.format((mode === "HT" ? result.ttc : result.ht) / 1000) + " TND" : "—"}
              {result && copyIcon("total", mode === "HT" ? "Copier le total TTC" : "Copier le total HT", plainAmount(mode === "HT" ? result.ttc : result.ht))}
            </dd>
          </div>
        </dl>
        <span role="status" className="sr-only">{copyMessage}</span>
      </div>
    </div>
  );
}

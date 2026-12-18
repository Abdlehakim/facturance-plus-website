"use client";

import { useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, parseMillimes } from "@/lib/website-vat";
import { amountInWords } from "./amount-in-words";

export function Converter() {
  const [input, setInput] = useState("1 250,750");
  const [copied, setCopied] = useState<"idle" | "done" | "manual">("idle");
  const field = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const amount = parseMillimes(input);
  const invalid = input.trim() !== "" && amount === null;
  const words = amount === null ? "" : amountInWords(amount);

  function change(value: string) {
    setInput(value);
    setCopied("idle");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(words);
      if (output.current?.value === words) setCopied("done");
    } catch {
      if (output.current?.value !== words) return;
      output.current.select();
      setCopied("manual");
    }
  }

  return (
    <section aria-label="Convertisseur" className="grid overflow-hidden rounded-2xl border border-blue-100 bg-white text-left shadow-lg lg:min-h-[clamp(18rem,40dvh,24rem)] lg:grid-cols-2">
      <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-10">
        <label htmlFor="dinars" className="font-semibold">Montant en dinars tunisiens</label>
        <div className="mt-2 flex items-center rounded-lg border border-slate-300 focus-within:ring-2 focus-within:ring-primary">
          <input
            ref={field}
            id="dinars"
            inputMode="decimal"
            className="min-w-0 flex-1 px-4 py-3 text-xl font-semibold tabular-nums outline-none"
            placeholder="0,000"
            value={input}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => change(event.target.value)}
            aria-invalid={invalid}
            aria-describedby="amount-help"
          />
          <span className="text-sm font-medium text-muted-foreground">TND</span>
          <Button variant="ghost" type="button" aria-label="Effacer le montant" className="mx-1"
            onClick={() => { change(""); field.current?.focus(); }}>
            <X aria-hidden="true" />
          </Button>
        </div>
        <p id="amount-help" aria-live="polite" className={`mt-2 text-sm ${invalid ? "text-red-700" : "text-muted-foreground"}`}>
          {invalid
            ? "Saisissez un montant de 0 à 999 999 999,999 avec trois décimales au maximum."
            : "Utilisez une virgule ou un point pour séparer les dinars des millimes."}
        </p>
      </div>
      <div className="flex min-w-0 flex-col justify-center bg-[#0b294d] p-5 text-white sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-blue-100">
          <label htmlFor="words" className="font-semibold">Montant en lettres</label>
          <span className="tabular-nums">{amount !== null && money.format(amount / 1000) + " TND"}</span>
        </div>
        <span className="sr-only" role="status">{words}</span>
        <textarea
          ref={output}
          id="words"
          readOnly
          value={words}
          placeholder="Le montant apparaîtra ici."
          className="my-4 block min-h-20 w-full resize-y bg-transparent text-xl font-semibold leading-relaxed placeholder:text-blue-200 focus-visible:outline-blue-200 [field-sizing:content]"
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" disabled={!words} onClick={copy} className="h-11 bg-white text-primary hover:bg-blue-50">
            {copied === "done" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            Copier le texte
          </Button>
          <span role="status" className="text-sm text-blue-100">
            {copied === "done" && "Texte copié."}
            {copied === "manual" && "Utilisez la commande Copier de votre appareil."}
          </span>
        </div>
      </div>
    </section>
  );
}

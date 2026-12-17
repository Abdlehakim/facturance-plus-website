"use client";

import { useRef, useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { calculateVat, money, parseMillimes } from "@/lib/website-vat";
import { amountInWords } from "../montant-en-lettres-tunisie/amount-in-words";

const field = "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal outline-primary";
const panel = "rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6";
const rates = [0, 7, 13, 19];

function newLine(id: number) {
  return { id, description: "", quantity: "1", price: "", rate: 19 };
}

type Line = ReturnType<typeof newLine>;

function lineTotals(line: Line) {
  const quantity = parseMillimes(line.quantity);
  const price = parseMillimes(line.price);
  if (!quantity || price === null) return null;
  // Both inputs are scaled by 1,000. Limit the line to the calculator's TND range.
  const product = quantity * price;
  const ht = Math.round(product / 1000);
  if (ht >= 1_000_000_000_000) return null;
  return { price, ...calculateVat(ht, line.rate, false) };
}

function dateLabel(value: string) {
  return value.split("-").reverse().join("/");
}

export function DocumentEditor({ invoice = false }: { invoice?: boolean }) {
  const documentLabel = invoice ? "de la facture" : "du devis";
  const [details, setDetails] = useState({
    reference: "", date: "", expiry: "", seller: "", client: "", terms: "",
    operation: "", taxId: "", stamp: "", advance: "",
  });
  const [lines, setLines] = useState([newLine(1)]);
  const nextId = useRef(2);
  const rows = lines.map((line) => ({ ...line, amounts: lineTotals(line) }));
  const invalidExpiry = details.expiry !== "" && details.expiry < details.date;
  const ht = rows.reduce((sum, row) => sum + (row.amounts?.ht ?? 0), 0);
  const vat = rows.reduce((sum, row) => sum + (row.amounts?.vat ?? 0), 0);
  const complete = rows.every((row) => row.amounts);
  const stamp = parseMillimes(details.stamp.trim() || "0");
  const advance = parseMillimes(details.advance.trim() || "0");
  const net = complete && stamp !== null && advance !== null ? ht + vat + stamp - advance : null;
  const invalidNet = net !== null && (net < 0 || net >= 1_000_000_000_000);
  const valid = rows.every((row) => row.amounts && row.description.trim()) &&
    details.reference.trim() && details.seller.trim() && details.client.trim() &&
    details.date && !invalidExpiry &&
    (!invoice || (details.operation && details.taxId.trim() && net !== null && !invalidNet));

  function bind(key: keyof typeof details) {
    return {
      className: field,
      value: details[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setDetails({ ...details, [key]: event.target.value }),
    };
  }

  function update(id: number, change: Partial<Line>) {
    setLines(lines.map((line) => line.id === id ? { ...line, ...change } : line));
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.15fr] print:block">
      <form
        className="min-w-0 space-y-4 text-sm font-medium print:hidden"
        onSubmit={(event) => {
          event.preventDefault();
          if (valid) window.print();
        }}
      >
        <div className={panel}>
          <h2 className="mb-4 text-lg font-bold">Informations {documentLabel}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="sm:col-span-2">{invoice ? "Numéro de facture" : "Référence"}
              <input {...bind("reference")} placeholder={invoice ? "Numéro de votre série" : "DEV-001"} required maxLength={50} />
            </label>
            <label className="min-w-0">Date {documentLabel}<input {...bind("date")} type="date" required /></label>
            {invoice ? (
              <>
                <label className="min-w-0">Date de l’opération<input {...bind("operation")} type="date" required /></label>
                <label className="sm:col-span-2">Votre matricule fiscal<input {...bind("taxId")} required maxLength={50} /></label>
              </>
            ) : (
              <label className="min-w-0">Valable jusqu’au (facultatif)<input {...bind("expiry")} type="date" min={details.date} /></label>
            )}
            {invalidExpiry && <p role="alert" className="text-red-700 sm:col-span-2">La fin de validité doit être égale ou postérieure à la date du devis.</p>}
            <label>Votre entreprise
              <textarea {...bind("seller")} rows={4} required maxLength={500} placeholder={invoice ? "Nom, adresse et contact" : "Nom, adresse, matricule fiscal et contact"} />
            </label>
            <label>Client
              <textarea {...bind("client")} rows={4} required maxLength={500} placeholder={invoice ? "Nom, adresse et matricule fiscal si applicable" : "Nom et coordonnées du client"} />
            </label>
          </div>
        </div>
        <div className={panel}>
          <h2 className="text-lg font-bold">Produits et prestations</h2>
          {rows.map((row, index) => (
            <fieldset key={row.id} className="mt-4 min-w-0 space-y-3 border-t border-blue-100 pt-3">
              <legend className="sr-only">Ligne {index + 1}</legend>
              <div className="flex items-end gap-2">
                <label className="flex-1">Désignation {index + 1}
                  <input className={field} required maxLength={180} value={row.description} placeholder="Produit ou prestation"
                    onChange={(e) => update(row.id, { description: e.target.value })} />
                </label>
                {lines.length > 1 && (
                  <Button type="button" variant="outline" className="h-11 text-red-700" aria-label={`Supprimer la ligne ${index + 1}`}
                    onClick={() => setLines(lines.filter((line) => line.id !== row.id))}>
                    <Trash2 aria-hidden="true" />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-[1fr_1.5fr_1fr] gap-2">
                <label className="min-w-0">Quantité
                  <input className={field} inputMode="decimal" required value={row.quantity}
                    onChange={(e) => update(row.id, { quantity: e.target.value })} />
                </label>
                <label className="min-w-0">P.U. HT (TND)
                  <input className={field} inputMode="decimal" required value={row.price} placeholder="0,000"
                    onChange={(e) => update(row.id, { price: e.target.value })} />
                </label>
                <label className="min-w-0">TVA
                  <select className={field} value={row.rate} onChange={(e) => update(row.id, { rate: Number(e.target.value) })}>
                    {rates.map((rate) => <option key={rate} value={rate}>{rate} %</option>)}
                  </select>
                </label>
              </div>
              {!row.amounts && (row.price || !parseMillimes(row.quantity)) && (
                <p role="alert" className="text-red-700">Vérifiez la quantité positive et le prix HT positif ou nul. Trois décimales maximum et moins d’un milliard de dinars par ligne.</p>
              )}
            </fieldset>
          ))}
          <Button type="button" variant="outline" className="mt-4 w-full text-primary"
            onClick={() => setLines([...lines, newLine(nextId.current++)])}>
            <Plus aria-hidden="true" /> Ajouter une ligne
          </Button>
          {invoice && (
            <div className="mt-5 grid gap-3 border-t border-blue-100 pt-4 sm:grid-cols-2">
              <label>Timbre éventuel (TND)<input {...bind("stamp")} inputMode="decimal" placeholder="0,000" aria-invalid={stamp === null} /></label>
              <label>Acompte versé (TND)<input {...bind("advance")} inputMode="decimal" placeholder="0,000" aria-invalid={advance === null} /></label>
              {(stamp === null || advance === null) && <p role="alert" className="text-red-700 sm:col-span-2">Saisissez des montants positifs ou nuls avec trois décimales au maximum.</p>}
              {invalidNet && <p role="alert" className="text-red-700 sm:col-span-2">
                {net < 0 ? "L’acompte dépasse le total TTC augmenté du timbre." : "Le net à payer doit être inférieur à un milliard de dinars."}
              </p>}
            </div>
          )}
          <label className="mt-5 block">Conditions (facultatif)
            <textarea {...bind("terms")} rows={3} maxLength={1000} placeholder="Délais, acompte et conditions de règlement" />
          </label>
        </div>
        <p className="text-center font-normal text-muted-foreground">Ce brouillon reste dans votre navigateur. Enregistrez le PDF avant de quitter la page.</p>
        <Button type="submit" disabled={!valid} className="h-12 w-full whitespace-normal">
          <Printer aria-hidden="true" /> Imprimer ou enregistrer en PDF
        </Button>
        {!valid && <p className="text-center text-muted-foreground">{invoice ? "Vérifiez le numéro, les dates, le matricule fiscal, les coordonnées et les montants de chaque ligne avant d’imprimer." : "Complétez la référence, la date du devis, les coordonnées et chaque ligne pour imprimer."}</p>}
      </form>
      <article aria-label={"Aperçu " + documentLabel} className="min-w-0 rounded-2xl border border-blue-100 bg-white p-4 text-sm shadow-lg sm:p-8 lg:sticky lg:top-24 print:static print:border-0 print:p-0 print:shadow-none">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-primary pb-5">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">{invoice ? "FACTURE" : "DEVIS"}</h2>
            <p className="mt-1 font-semibold">{invoice ? "N° " + (details.reference || "—") : details.reference || "Référence"}</p>
          </div>
          <div>
            <p>Date {documentLabel} · {dateLabel(details.date) || "—"}</p>
            {invoice && <p>Date de l’opération · {dateLabel(details.operation) || "—"}</p>}
            {details.expiry && <p>Valable jusqu’au {dateLabel(details.expiry)}</p>}
          </div>
        </div>
        {!valid && <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Brouillon à compléter</p>}
        <div className="my-6 grid grid-cols-2 gap-4 whitespace-pre-line">
          <div><h3 className="mb-2 font-bold text-primary">Émetteur</h3>{details.seller || "Votre entreprise"}
            {invoice && <p>Matricule fiscal · {details.taxId || "—"}</p>}
          </div>
          <div><h3 className="mb-2 font-bold text-primary">Destinataire</h3>{details.client || "Votre client"}</div>
        </div>
        <table className="w-full table-fixed text-right text-xs tabular-nums sm:text-sm">
          <caption className="mb-2 text-right text-xs text-muted-foreground">Montants en TND</caption>
          <thead className="border-y border-blue-100 bg-blue-50 text-primary">
            <tr>
              <th className="w-[30%] py-3 text-left">Désignation</th><th className="w-[14%]">Qté</th>
              <th className="w-[21%]">P.U. HT</th><th className="w-[13%]">TVA</th><th>Total HT</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-blue-100 align-top">
                <td className="py-3 text-left">{row.description || "—"}</td>
                <td className="py-3">{row.quantity}</td>
                <td className="py-3">{row.amounts ? money.format(row.amounts.price / 1000) : "—"}</td>
                <td className="py-3">{row.rate} %</td>
                <td className="py-3">{row.amounts ? money.format(row.amounts.ht / 1000) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="ml-auto mt-6 max-w-xs break-inside-avoid space-y-2 tabular-nums" aria-live="polite">
          <div className="flex justify-between gap-2"><dt>Total HT</dt><dd>{complete ? money.format(ht / 1000) : "—"}</dd></div>
          {invoice && complete && rates.map((rate) => {
            const group = rows.filter((row) => row.rate === rate);
            if (!group.length) return null;
            const tax = group.reduce((sum, row) => sum + (row.amounts?.vat ?? 0), 0);
            return <div key={rate} className="flex justify-between gap-2 text-muted-foreground"><dt>TVA à {rate} %</dt><dd>{money.format(tax / 1000)}</dd></div>;
          })}
          <div className="flex justify-between gap-2"><dt>Total TVA</dt><dd>{complete ? money.format(vat / 1000) : "—"}</dd></div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-blue-200 pt-3 text-lg font-bold text-primary">
            <dt>Total TTC</dt><dd>{complete ? money.format((ht + vat) / 1000) + " TND" : "—"}</dd>
          </div>
          {invoice && (
            <>
              <div className="flex justify-between gap-2"><dt>Timbre</dt><dd>{stamp === null ? "—" : money.format(stamp / 1000)}</dd></div>
              <div className="flex justify-between gap-2"><dt>Acompte versé</dt><dd>{advance === null ? "—" : money.format(advance / 1000)}</dd></div>
              <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-blue-50 p-3 font-bold text-primary">
                <dt>Net à payer</dt><dd>{net === null || invalidNet ? "—" : money.format(net / 1000) + " TND"}</dd>
              </div>
            </>
          )}
        </dl>
        {invoice && net !== null && !invalidNet && (
          <p className="mt-5 break-inside-avoid"><strong>Net à payer en lettres</strong><br />{amountInWords(net)}</p>
        )}
        {details.terms && <div className="mt-8 whitespace-pre-line"><h3 className="mb-2 font-bold">Conditions</h3>{details.terms}</div>}
        <p className="mt-8 break-inside-avoid border-t border-dashed border-slate-300 pb-12 pt-3 text-muted-foreground">{invoice ? "Cachet et signature de l’émetteur" : "Bon pour accord · Date et signature du client"}</p>
      </article>
    </div>
  );
}

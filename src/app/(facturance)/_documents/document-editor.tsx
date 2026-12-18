"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import sheet from "./invoice.module.css";
import { DocumentDate } from "./document-date";
import styles from "./document.module.css";
import { Plus, Printer, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { calculateVat, money, parseMillimes } from "@/lib/website-vat";
import { amountInWords } from "../montant-en-lettres-tunisie/amount-in-words";

const field = styles.field;
const panel = "rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm";
const rates = [0, 7, 13, 19];

function newLine(id: number) {
  return { id, reference: "", unit: "", description: "", quantity: "1", price: "", rate: 19 };
}

type Line = ReturnType<typeof newLine>;

function dinars(value: number | null) {
  return value === null ? "—" : money.format(value / 1000) + " DT";
}

const contacts = [
  ["Téléphone", "phone", "clientPhone"],
  ["E-mail", "email", "clientEmail"],
  ["Adresse", "sellerAddress", "clientAddress"],
] as const;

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

export function DocumentEditor({ kind = "quote" }: { kind?: "quote" | "invoice" | "delivery" | "order" }) {
  const invoice = kind === "invoice";
  const quote = kind === "quote";
  const invoiceOrQuote = invoice || quote;
  const delivery = kind === "delivery";
  const order = kind === "order";
  const title = { invoice: "Facture", quote: "Devis", delivery: "Bon de livraison", order: "Bon de commande" }[kind];
  const documentLabel = invoice ? "de la facture" : "du " + title.toLowerCase();
  const tabId = useId();
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [title, "Entreprise", order ? "Fournisseur" : "Client", "Articles"];
  if (invoiceOrQuote) tabs.push("Conditions");
  function panelProps(index: number) {
    return {
      role: "tabpanel",
      id: tabId + "-panel-" + index,
      "aria-labelledby": tabId + "-tab-" + index,
      "data-tab": index,
      hidden: activeTab !== index,
      className: panel,
    };
  }
  const [details, setDetails] = useState({
    phone: "", email: "", sellerAddress: "", clientCode: "", clientTaxId: "",
    clientPhone: "", clientEmail: "", clientAddress: "",
    reference: "", date: "", expiry: "", seller: "", client: "", terms: "",
    operation: "", taxId: "", stamp: "", advance: "", address: "", source: "",
  });
  const [lines, setLines] = useState([newLine(1)]);
  const [logo, setLogo] = useState("");
  const [logoError, setLogoError] = useState(false);
  useEffect(() => () => { if (logo) URL.revokeObjectURL(logo); }, [logo]);
  const nextId = useRef(2);
  const rows = lines.map((line) => ({ ...line, amounts: delivery ? null : lineTotals(line) }));
  const showReference = rows.some((row) => row.reference.trim() !== "");
  const showUnit = rows.some((row) => row.unit.trim() !== "");
  const showVat = !delivery && rows.some((row) => row.rate !== 0);
  const invalidExpiry = details.expiry !== "" && details.expiry < details.date;
  const ht = rows.reduce((sum, row) => sum + (row.amounts?.ht ?? 0), 0);
  const vat = rows.reduce((sum, row) => sum + (row.amounts?.vat ?? 0), 0);
  const complete = rows.every((row) => row.amounts);
  const stamp = parseMillimes(details.stamp.trim() || "0");
  const advance = parseMillimes(details.advance.trim() || "0");
  const net = complete && stamp !== null && advance !== null ? ht + vat + stamp - advance : null;
  const invalidNet = net !== null && (net < 0 || net >= 1_000_000_000_000);
  const documentTotal = invoice ? (invalidNet ? null : net) : (complete ? ht + vat : null);
  const valid = rows.every((row) => (delivery ? parseMillimes(row.quantity) : row.amounts) && row.description.trim()) &&
    details.reference.trim() && details.seller.trim() && details.client.trim() &&
    details.date && !invalidExpiry &&
    (!invoice || (details.taxId.trim() && net !== null && !invalidNet));

  function bind(key: keyof typeof details) {
    return {
      className: field,
      value: details[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setDetails({ ...details, [key]: event.target.value }),
    };
  }

  function bindDate(key: "date" | "operation" | "expiry") {
    return {
      value: details[key],
      onChange: (value: string) => setDetails(previous => ({ ...previous, [key]: value })),
    };
  }

  function update(id: number, change: Partial<Line>) {
    setLines(lines.map((line) => line.id === id ? { ...line, ...change } : line));
  }

  const termsField = (
    <label className={quote ? "block" : "mt-5 block"}>{delivery ? "Observations" : "Conditions"} (facultatif)
      <textarea {...bind("terms")} rows={3} maxLength={1000} placeholder={delivery ? "Colis, état des articles ou réserves" : "Délais, acompte et conditions de règlement"} />
    </label>
  );

  return (
    <div className={styles.editor + " grid items-start gap-6 lg:grid-cols-[1fr_1.15fr] print:block"}>
      <form
        className="flex min-w-0 flex-col gap-3 text-sm font-medium print:hidden"
        onInvalidCapture={(event) => {
          const input = event.target as HTMLInputElement;
          const hiddenPanel = input.closest('[role="tabpanel"][hidden]');
          if (!hiddenPanel) return;
          event.preventDefault();
          setActiveTab(Number(hiddenPanel.getAttribute("data-tab")));
          requestAnimationFrame(() => {
            if (!hiddenPanel.hasAttribute("hidden")) input.reportValidity();
          });
        }}
        onSubmit={(event) => {
          event.preventDefault();
          if (valid) window.print();
        }}
      >
        <div className={styles.tabs} role="tablist" aria-label={"Saisie " + documentLabel}>
          {tabs.map((label, index) => (
            <button
              key={label}
              type="button"
              role="tab"
              id={tabId + "-tab-" + index}
              aria-controls={tabId + "-panel-" + index}
              aria-selected={activeTab === index}
              tabIndex={activeTab === index ? 0 : -1}
              onClick={(event) => {
                setActiveTab(index);
                event.currentTarget.form?.scrollTo({ top: 0 });
              }}
              onKeyDown={(event) => {
                if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                event.preventDefault();
                const step = event.key === "ArrowRight" ? 1 : -1;
                const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1
                  : (index + step + tabs.length) % tabs.length;
                const button = event.currentTarget.parentElement?.querySelectorAll("button")[next];
                button?.focus();
                button?.click();
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div {...panelProps(0)}>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={invoice ? undefined : "sm:col-span-2"}>{invoice ? "Numéro de facture" : "Référence"}
              <input {...bind("reference")} placeholder={invoice ? "Numéro de votre série" : delivery ? "BL-001" : order ? "BC-001" : "DEV-001"} required maxLength={50} />
            </label>
            <DocumentDate label={"Date " + documentLabel} {...bindDate("date")} required />
            {delivery || order ? (
              <>
                <DocumentDate label={(order ? "Livraison souhaitée" : "Date de livraison") + " (facultatif)"}
                  {...bindDate("operation")} min={order ? details.date : undefined} />
                <label className="sm:col-span-2">{order ? "Référence du devis" : "Référence de la commande"} (facultatif)
                  <input {...bind("source")} maxLength={80} />
                </label>
                <label className="sm:col-span-2">Adresse de livraison (facultatif)
                  <textarea {...bind("address")} rows={2} maxLength={350} />
                </label>
              </>
            ) : quote && (
              <DocumentDate label="Valable jusqu’au (facultatif)" {...bindDate("expiry")} min={details.date} />
            )}
            {invalidExpiry && <p role="alert" className="text-red-700 sm:col-span-2">La fin de validité doit être égale ou postérieure à la date du devis.</p>}
          </div>
        </div>
        <div {...panelProps(1)}>
          <div className="grid gap-3">
            {invoiceOrQuote ? <>
              <div className="flex min-w-0 items-end gap-2">
                <label className="flex-1">Logo de l’entreprise (facultatif)
                  <input type="file" className={field} accept="image/png,image/jpeg,image/webp"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    event.target.value = "";
                    const allowed = ["image/png", "image/jpeg", "image/webp"].includes(file.type) && file.size <= 2 * 1024 * 1024;
                    setLogoError(!allowed);
                    if (allowed) setLogo(URL.createObjectURL(file));
                  }} />
                </label>
                {logo && (
                  <button type="button"
                    className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-[5px] border border-red-200 bg-red-50 text-red-700 transition-colors hover:border-red-300 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    aria-label="Retirer le logo" title="Retirer le logo" onClick={() => setLogo("")}>
                    <Trash2 className="size-5" aria-hidden="true" />
                  </button>
                )}
              </div>
              {logoError && <p role="alert" className="text-red-700">Choisissez une image PNG, JPEG ou WebP valide de 2 Mo maximum.</p>}
              <label>Nom de l’entreprise<input {...bind("seller")} required maxLength={150} /></label>
              <label>Votre matricule fiscal{quote && " (facultatif)"}<input {...bind("taxId")} required={invoice} maxLength={50} /></label>
              {contacts.map(([label, key]) => <label key={key}>{label}<input {...bind(key)} maxLength={200} /></label>)}
            </> : <label>Votre entreprise
              <textarea {...bind("seller")} rows={4} required maxLength={500} placeholder="Nom, adresse, matricule fiscal et contact" />
            </label>}
          </div>
        </div>
        <div {...panelProps(2)}>
          {invoiceOrQuote ? <div className="grid gap-3">
            <label>Nom du client<input {...bind("client")} required maxLength={150} /></label>
            <label>Code client<input {...bind("clientCode")} maxLength={50} /></label>
            <label>Matricule fiscal du client<input {...bind("clientTaxId")} maxLength={50} /></label>
            {contacts.map(([label, , key]) => <label key={key}>{label}<input {...bind(key)} maxLength={200} /></label>)}
          </div> : <label>{order ? "Fournisseur" : "Client"}
            <textarea {...bind("client")} rows={4} required maxLength={500} placeholder={order ? "Nom et coordonnées du fournisseur" : "Nom et coordonnées du client"} />
          </label>}
        </div>
        <div {...panelProps(3)}>
          {rows.map((row, index) => (
            <fieldset key={row.id} className="min-w-0 space-y-3 not-first:mt-4 not-first:border-t border-blue-100 not-first:pt-3">
              <legend className="sr-only">Ligne {index + 1}</legend>
              <div className="flex items-end gap-2">
                <label className="flex-1">Désignation {index + 1}
                  <input className={field} required maxLength={180} value={row.description} placeholder="Produit ou prestation"
                    onChange={(e) => update(row.id, { description: e.target.value })} />
                </label>
                {lines.length > 1 && (
                  <Button type="button" variant="outline" className="h-10 text-red-700" aria-label={`Supprimer la ligne ${index + 1}`}
                    onClick={() => setLines(lines.filter((line) => line.id !== row.id))}>
                    <Trash2 aria-hidden="true" />
                  </Button>
                )}
              </div>
              <div className={invoiceOrQuote ? styles.invoiceFields : delivery ? "" : "grid grid-cols-[1fr_1.5fr_1fr] gap-2"}>
                {invoiceOrQuote && <>
                  <label>Référence<input className={field} value={row.reference} maxLength={40} onChange={(e) => update(row.id, { reference: e.target.value })} /></label>
                  <label>Unité<input className={field} value={row.unit} maxLength={15} placeholder="kg, h…" onChange={(e) => update(row.id, { unit: e.target.value })} /></label>
                </>}
                <label className="min-w-0">Quantité
                  <input className={field} inputMode="decimal" required value={row.quantity}
                    onChange={(e) => update(row.id, { quantity: e.target.value })} />
                </label>
                {!delivery && <>
                <label className="min-w-0">P.U. HT (TND)
                  <input className={field} inputMode="decimal" required value={row.price} placeholder="0,000"
                    onChange={(e) => update(row.id, { price: e.target.value })} />
                </label>
                <label className="min-w-0">TVA
                  <select className={field} value={row.rate} onChange={(e) => update(row.id, { rate: Number(e.target.value) })}>
                    {rates.map((rate) => <option key={rate} value={rate}>{rate} %</option>)}
                  </select>
                </label>
                </>}
              </div>
              {delivery && !parseMillimes(row.quantity) && (
                <p role="alert" className="text-red-700">Saisissez une quantité positive avec trois décimales maximum.</p>
              )}
              {!delivery && !row.amounts && (row.price || !parseMillimes(row.quantity)) && (
                <p role="alert" className="text-red-700">Vérifiez la quantité positive et le prix HT positif ou nul. Trois décimales maximum et moins d’un milliard de dinars par ligne.</p>
              )}
            </fieldset>
          ))}
          <Button type="button" variant="outline" className="mt-4 w-full text-primary"
            onClick={() => setLines([...lines, newLine(nextId.current++)])}>
            <Plus aria-hidden="true" /> Ajouter une ligne
          </Button>
          {!invoiceOrQuote && termsField}
        </div>
        {invoiceOrQuote && (
          <div {...panelProps(4)}>
            {invoice && <div className="grid gap-3 sm:grid-cols-2">
              <label>Timbre éventuel (TND)<input {...bind("stamp")} inputMode="decimal" placeholder="0,000" aria-invalid={stamp === null} /></label>
              <label>Acompte versé (TND)<input {...bind("advance")} inputMode="decimal" placeholder="0,000" aria-invalid={advance === null} /></label>
              {(stamp === null || advance === null) && <p role="alert" className="text-red-700 sm:col-span-2">Saisissez des montants positifs ou nuls avec trois décimales au maximum.</p>}
              {invalidNet && <p role="alert" className="text-red-700 sm:col-span-2">
                {net < 0 ? "L’acompte dépasse le total TTC augmenté du timbre." : "Le net à payer doit être inférieur à un milliard de dinars."}
              </p>}
            </div>}
            {termsField}
          </div>
        )}
        <div className={styles.printActions}>
          {!valid && <p className="mb-3 text-center text-muted-foreground">{invoice ? "Vérifiez le numéro, la date, le matricule fiscal, les coordonnées et les montants de chaque ligne avant d’imprimer." : "Complétez la référence, la date " + documentLabel + ", les coordonnées et chaque ligne pour imprimer."}</p>}
          <Button type="submit" disabled={!valid} className="h-12 w-full whitespace-normal">
            <Printer aria-hidden="true" /> Imprimer ou enregistrer en PDF
          </Button>
        </div>
      </form>
      <article tabIndex={0} aria-label={"Aperçu " + documentLabel} className="min-w-0 rounded-2xl border border-blue-100 bg-white p-4 text-sm shadow-lg sm:p-8 lg:sticky lg:top-24 print:static print:border-0 print:p-0 print:shadow-none">
        <section className={sheet.invoice} data-paper="a4">
          <header>
            {invoiceOrQuote ? <div className={sheet.brand}>
              {logo ? (
                <Image unoptimized src={logo} width={220} height={72} alt={details.seller.trim() || "Logo de l’entreprise"}
                  onError={() => { setLogo(""); setLogoError(true); }} />
              ) : details.seller.trim() || "Votre entreprise"}
            </div> : <h2 className="text-left">{title}</h2>}
            <div>
              {invoiceOrQuote && <h2>{title}</h2>}
              <p><b>Date :</b> {dateLabel(details.date) || "—"}</p>
              <p><b>N° :</b> {details.reference || "—"}</p>
              {quote && details.expiry && <p><b>Valable jusqu’au :</b> {dateLabel(details.expiry)}</p>}
              {(order || delivery) && details.operation && <p><b>{order ? "Livraison souhaitée" : "Livraison"} :</b> {dateLabel(details.operation)}</p>}
              {details.source && <p><b>{order ? "Devis" : "Commande"} :</b> {details.source}</p>}
            </div>
          </header>
          <div className={sheet.parties}>
            <div>
              {!invoiceOrQuote && <>
                <h3>{order ? "Acheteur" : "Émetteur"}</h3>
                <p className="whitespace-pre-line">{details.seller || "Votre entreprise"}</p>
              </>}
              {(invoice || details.taxId.trim()) && <p><b>MF :</b> {details.taxId || "—"}</p>}
              {contacts.map(([label, key]) => details[key] && <p key={key}><b>{label} :</b> {details[key]}</p>)}
            </div>
            <fieldset>
              <legend>{order ? "Fournisseur" : delivery ? "Destinataire" : "Client"}</legend>
              {invoiceOrQuote ? <h3>{details.client || "Votre client"}</h3> :
                <p className="whitespace-pre-line">{details.client || (order ? "Votre fournisseur" : "Votre client")}</p>}
              {details.clientCode && <p><b>Code client :</b> {details.clientCode}</p>}
              {details.clientTaxId && <p><b>MF :</b> {details.clientTaxId}</p>}
              {contacts.map(([label, , key]) => details[key] && <p key={key}><b>{label} :</b> {details[key]}</p>)}
            </fieldset>
          </div>
          {details.address && <p className="whitespace-pre-line"><b>Adresse de livraison</b><br />{details.address}</p>}
          <div className={sheet.items}>
            <table aria-label={"Articles " + documentLabel}>
              <thead><tr>
                {showReference && <th className={sheet.reference}>Réf.</th>}
                <th className={sheet.description}>Désignation</th>
                {delivery ? <th className={sheet.delivered}>Quantité livrée</th> : <th className={sheet.compact}>Qté</th>}
                {showUnit && <th className={sheet.compact}>Unité</th>}
                {!delivery && <th>P.U. HT</th>}
                {showVat && <th className={sheet.compact}>TVA</th>}
                {!delivery && <th>Total HT</th>}
                {showVat && <th>Total TTC</th>}
              </tr></thead>
              <tbody>{rows.map((row) => (
                <tr key={row.id}>
                  {showReference && <td>{row.reference.trim() || "—"}</td>}
                  <td className={sheet.description}>{row.description || "—"}</td>
                  <td>{row.quantity}</td>
                  {showUnit && <td>{row.unit.trim() || "—"}</td>}
                  {!delivery && <td>{dinars(row.amounts?.price ?? null)}</td>}
                  {showVat && <td>{row.rate} %</td>}
                  {!delivery && <td>{dinars(row.amounts?.ht ?? null)}</td>}
                  {showVat && <td>{dinars(row.amounts?.ttc ?? null)}</td>}
                </tr>
              ))}</tbody>
            </table>
          </div>
          {!delivery && <div className={sheet.summary} aria-live="polite">
            {showVat && <table aria-label="Détail de la TVA">
              <thead><tr><th>Taxes</th><th>Bases</th><th>Montants</th></tr></thead>
              <tbody>{rates.map((rate) => {
                const group = rows.filter((row) => row.rate === rate);
                if (!group.length) return null;
                const base = group.reduce((sum, row) => sum + (row.amounts?.ht ?? 0), 0);
                const tax = group.reduce((sum, row) => sum + (row.amounts?.vat ?? 0), 0);
                return <tr key={rate}><td>TVA {rate} %</td><td>{dinars(complete ? base : null)}</td><td>{dinars(complete ? tax : null)}</td></tr>;
              })}</tbody>
              <tfoot><tr><th colSpan={2}>Total TVA</th><td>{dinars(complete ? vat : null)}</td></tr></tfoot>
            </table>}
            <table aria-label={"Totaux " + documentLabel}>
              <tbody>
                {(invoice || showVat) && <tr><th>Total HT</th><td>{dinars(complete ? ht : null)}</td></tr>}
                {showVat && <tr><th>Total TVA</th><td>{dinars(complete ? vat : null)}</td></tr>}
                {invoice && showVat && <tr className={sheet.highlight}><th>Total TTC</th><td>{dinars(complete ? ht + vat : null)}</td></tr>}
                {invoice && stamp !== 0 && <tr><th>Timbre</th><td>{dinars(stamp)}</td></tr>}
                {invoice && advance !== 0 && <tr><th>Acompte versé</th><td>{dinars(advance)}</td></tr>}
              </tbody>
              <tfoot><tr>
                <th>{invoice ? "Net à payer" : showVat ? "Total TTC" : "Total HT"}</th>
                <td>{dinars(documentTotal)}</td>
              </tr></tfoot>
            </table>
          </div>}
          {invoiceOrQuote && documentTotal !== null && documentTotal < 1_000_000_000_000 && <p className="break-inside-avoid">{quote ? "Montant du devis en lettres" : "Net à payer en lettres"}<br /><strong>{amountInWords(documentTotal)}</strong></p>}
          {details.terms && <p className="whitespace-pre-line"><b>{delivery ? "Observations" : "Conditions"}</b><br />{details.terms}</p>}
          <p className={sheet.signature}>
            {quote ? "Bon pour accord · Date et signature du client" :
              delivery ? "Réception · Date, réserves, nom et signature du destinataire" :
              order ? "Cachet et signature de l’acheteur" : "Cachet et signature de l’émetteur"}
          </p>
        </section>
      </article>
    </div>
  );
}

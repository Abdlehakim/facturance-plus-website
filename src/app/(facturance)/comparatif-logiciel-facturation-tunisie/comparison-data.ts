/**
 * Data behind the Tunisian invoicing-software comparison.
 *
 * Every competitor value comes from the vendor's own public pages, consulted
 * on the dates in REVIEW_DATES. Nothing is inferred: where a page does not state
 * something, the value is "unknown" and renders as "Non communiqué", never as
 * "no". "no" is reserved for cases where absence is established.
 *
 * Facturance Plus is held to the same standard, and its electronic-invoicing
 * row is read from the application rather than from marketing copy: the
 * desktop build ships `buildUnsignedTeifXml` (TEIF 1.8.7) and signs the result
 * through the bundled IDTrust signer, while no code path transmits anything to
 * TTN and no homologation is claimed anywhere. That is why its grid reads
 * yes/yes/no/no rather than a single blanket verdict.
 */

import { plans } from "@/components/public-site/pricing-data";

const desktopPlan = plans[0];

/** The date the vendor pages were consulted. */
export const CHECKED_AT = "1er octobre 2026";
export const REVIEW_DATES = `Comparatif initial du ${CHECKED_AT}. Fiche Clic2Up actualisée le 17 décembre 2026. Tarifs de Clic2Up, Finco, Hesabi, Swifto et Swiver consultés le 29 décembre 2026.`;

export type Verdict = "yes" | "no" | "partial" | "unknown";

export type ComparisonSource = {
  label: string;
  url: string;
};

export type CriterionId =
  | "web"
  | "windows"
  | "offline"
  | "documents"
  | "tiers"
  | "stock"
  | "multiDepot"
  | "payments"
  | "multiCompany"
  | "pos"
  | "accounting"
  | "payroll"
  | "mobile";

export const criteria: { id: CriterionId; label: string }[] = [
  { id: "web", label: "Version Web" },
  { id: "windows", label: "Application Windows" },
  { id: "offline", label: "Fonctionnement hors ligne" },
  { id: "documents", label: "Devis, bons et factures" },
  { id: "tiers", label: "Clients et fournisseurs" },
  { id: "stock", label: "Articles et stock" },
  { id: "multiDepot", label: "Multi-dépôt" },
  { id: "payments", label: "Suivi des paiements" },
  { id: "multiCompany", label: "Multi-entreprises" },
  { id: "pos", label: "Point de vente (caisse)" },
  { id: "accounting", label: "Comptabilité intégrée" },
  { id: "payroll", label: "Paie" },
  { id: "mobile", label: "Application mobile" },
];

/**
 * Electronic invoicing, split into the four steps a single "oui" would hide.
 * A solution can cover one without covering the next, and the step that is
 * most often assumed - transmission - is the one least often documented.
 */
export type EInvoiceCriterionId =
  | "teif"
  | "signature"
  | "transmission"
  | "certification";

export const eInvoiceCriteria: {
  id: EInvoiceCriterionId;
  label: string;
  help: string;
}[] = [
  {
    id: "teif",
    label: "Génération du fichier TEIF",
    help: "Produire le fichier XML au format TEIF à partir d’une facture.",
  },
  {
    id: "signature",
    label: "Signature électronique",
    help: "Signer ce fichier au moyen d’un certificat, qui reste dans tous les cas à la charge de l’entreprise.",
  },
  {
    id: "transmission",
    label: "Transmission à TTN / El Fatoora",
    help: "Envoyer la facture signée à la plateforme officielle depuis le logiciel.",
  },
  {
    id: "certification",
    label: "Homologation ou certification",
    help: "Une reconnaissance officielle, qui ne découle pas des trois étapes précédentes.",
  },
];

export type ComparedProduct = {
  id: string;
  name: string;
  /** True for the product published by this site. */
  isPublisher?: boolean;
  website: string;
  focus: string;
  pricing: string;
  trial: string;
  values: Record<CriterionId, Verdict>;
  /** The four electronic-invoicing steps, scored under the same rules. */
  eInvoice: Record<EInvoiceCriterionId, Verdict>;
  /** Free text: what the vendor actually writes, kept for nuance. */
  electronicInvoice: string;
  strengths: string[];
  limits: string[];
  sources: ComparisonSource[];
};

export const products: ComparedProduct[] = [
  {
    id: "facturance-plus",
    name: "Facturance Plus",
    isPublisher: true,
    website: "https://facturance.com",
    focus:
      "Facturation et gestion commerciale, avec une application Windows utilisable hors ligne en plus de l’accès par navigateur.",
    pricing: `Desktop à ${desktopPlan.monthlyPrice} par mois ou ${desktopPlan.annualTotal} par an, par entreprise. Autres tarifs pour la version Web et la synchronisation.`,
    trial: "3 jours",
    values: {
      web: "yes",
      windows: "yes",
      offline: "yes",
      documents: "yes",
      tiers: "yes",
      stock: "yes",
      multiDepot: "yes",
      payments: "yes",
      multiCompany: "yes",
      pos: "no",
      accounting: "no",
      payroll: "no",
      mobile: "unknown",
    },
    eInvoice: {
      teif: "yes",
      signature: "yes",
      transmission: "no",
      certification: "no",
    },
    electronicInvoice:
      "L’application Windows génère le fichier XML au format TEIF à partir d’une facture et permet de le signer avec un certificat IDTrust détenu par l’entreprise. Elle ne transmet pas la facture à El Fatoora : cette étape reste à la charge de l’entreprise. Aucune homologation n’est revendiquée, et ces fonctions ne sont pas disponibles depuis la version Web.",
    strengths: [
      "Application de bureau Windows 10 et 11, utilisable sans connexion en mode Local uniquement",
      "Devis, bons de commande, bons de livraison, factures et avoirs depuis les mêmes fiches",
      "Articles, services, dépôts avec emplacements, seuils et alertes par article",
      "Paiements clients et fournisseurs, charges et vue trésorerie",
      "Plusieurs entreprises par compte, chacune avec ses documents et sa numérotation",
    ],
    limits: [
      "Pas de transmission à TTN : le fichier signé reste à déposer par l’entreprise",
      "Génération et signature TEIF réservées à l’application Windows, absentes de la version Web",
      "Pas de module de caisse, de comptabilité ni de paie",
      "Essai gratuit de trois jours, plus court que la plupart des solutions comparées",
    ],
    sources: [
      { label: "Fonctionnalités", url: "https://facturance.com/features" },
      { label: "Tarifs", url: "https://facturance.com/pricing" },
    ],
  },
  {
    id: "swiver",
    name: "Swiver",
    website: "https://swiver.io",
    focus:
      "Gestion commerciale en ligne pour TPE et PME, avec une offre de facturation électronique mise en avant.",
    pricing:
      "450 DT HT par an (Economic), 600 DT HT par an (Premium), 7 000 DT en abonnement à vie (VIP)",
    trial: "14 jours sur l’offre gratuite, 15 jours sur les offres payantes",
    values: {
      web: "yes",
      windows: "unknown",
      offline: "unknown",
      documents: "yes",
      tiers: "yes",
      stock: "yes",
      multiDepot: "yes",
      payments: "yes",
      multiCompany: "unknown",
      pos: "yes",
      accounting: "unknown",
      payroll: "unknown",
      mobile: "unknown",
    },
    eInvoice: {
      teif: "yes",
      signature: "yes",
      transmission: "yes",
      // Claimed by the vendor on its own page; we have not seen independent
      // evidence, so it is not recorded as established.
      certification: "partial",
    },
    electronicInvoice:
      "L’éditeur annonce la conversion automatique au format XML-TEIF, la signature électronique via Tuntrust et l’envoi direct à TTN, et se présente comme « Certifié par le Réseau Tunisien de Commerce (TTN) ».",
    strengths: [
      "Offre de facturation électronique détaillée publiquement",
      "Gestion de stock et multi-dépôt annoncées dès les offres payantes",
      "Module de caisse inclus selon la page tarifs",
    ],
    limits: [
      "Offre gratuite limitée à 14 jours et 10 documents par mois",
      "Nombre d’utilisateurs limité à 1 puis 3 selon l’offre",
    ],
    sources: [
      { label: "Tarifs", url: "https://swiver.io/plans-et-tarification/" },
      {
        label: "Facture électronique",
        url: "https://swiver.io/facture-electronique-tunisie/",
      },
    ],
  },
  {
    id: "hesabi",
    name: "Hesabi",
    website: "https://hesabi.tn",
    focus:
      "Plateforme de gestion plus large, incluant comptabilité et paie en plus de la facturation.",
    pricing:
      "390 DT HT par an (Starter), 790 DT HT par an (Pro), 2 490 DT HT par an (Cabinet)",
    trial: "14 jours, sans carte bancaire",
    values: {
      web: "yes",
      windows: "unknown",
      offline: "unknown",
      documents: "yes",
      tiers: "yes",
      stock: "yes",
      multiDepot: "unknown",
      payments: "yes",
      multiCompany: "yes",
      pos: "yes",
      accounting: "yes",
      payroll: "yes",
      mobile: "unknown",
    },
    eInvoice: {
      teif: "yes",
      signature: "unknown",
      // Described, but performed with the company's own El Fatoora access
      // after enrolment rather than end to end by the editor.
      transmission: "partial",
      certification: "unknown",
    },
    electronicInvoice:
      "L’éditeur annonce la génération de fichiers XML au format TEIF conformes aux spécifications TTN El Fatoora, le dépôt s’effectuant avec les accès de l’entreprise après enrôlement.",
    strengths: [
      "Comptabilité et paie intégrées, rares dans cette gamme de prix",
      "Offre Cabinet pensée pour les experts-comptables, avec plusieurs dossiers clients",
      "Caisse et gestion de stock annoncées",
    ],
    limits: [
      "Le dépôt sur TTN suppose un enrôlement et des accès propres à l’entreprise",
      "Pas d’application de bureau mentionnée sur les pages consultées",
    ],
    sources: [
      { label: "Site officiel", url: "https://hesabi.tn/" },
      { label: "Tarifs", url: "https://hesabi.tn/tarifs" },
    ],
  },
  {
    id: "iberis",
    name: "Iberis",
    website: "https://www.iberis.io",
    focus:
      "Facturation et suivi financier en ligne, avec une offre gratuite permanente mais plafonnée.",
    pricing: "0 DT par mois (Free), 39 DT par mois (Premium)",
    trial: "Offre gratuite permanente, plafonnée en volume",
    values: {
      web: "yes",
      windows: "unknown",
      offline: "unknown",
      documents: "yes",
      tiers: "yes",
      stock: "yes",
      multiDepot: "unknown",
      payments: "yes",
      multiCompany: "unknown",
      pos: "unknown",
      accounting: "partial",
      payroll: "unknown",
      mobile: "unknown",
    },
    eInvoice: {
      teif: "unknown",
      signature: "unknown",
      // An El Fatoora integration is announced, without the technical detail
      // that would let us record the step as established.
      transmission: "partial",
      certification: "unknown",
    },
    electronicInvoice:
      "L’éditeur se présente comme conforme à la facturation électronique via une intégration El Fatoora. Le détail technique n’est pas précisé sur la page consultée.",
    strengths: [
      "Offre gratuite permanente, utile pour démarrer sans engagement",
      "Achats, dépenses et trésorerie en plus de la facturation",
      "Synchronisation comptable annoncée",
    ],
    limits: [
      "Offre gratuite limitée à 5 clients, 5 factures et 10 articles",
      "Mention HT ou TTC non précisée sur la page tarifs consultée",
    ],
    sources: [
      { label: "Tarifs et fonctionnalités", url: "https://finances.iberis.io/fr/" },
    ],
  },
  {
    id: "finco",
    name: "Finco",
    website: "https://finco.tn",
    focus:
      "Facturation en ligne avec application mobile, orientée simplicité d’usage.",
    pricing: "Découverte gratuite (20 factures par mois), offre gratuite pour les auto-entrepreneurs, Pro à 49 DT TTC par mois",
    trial: "14 jours, sans carte bancaire",
    values: {
      web: "yes",
      windows: "unknown",
      offline: "unknown",
      documents: "yes",
      tiers: "yes",
      stock: "yes",
      multiDepot: "yes",
      payments: "yes",
      multiCompany: "unknown",
      pos: "unknown",
      accounting: "unknown",
      payroll: "unknown",
      mobile: "yes",
    },
    eInvoice: {
      teif: "unknown",
      signature: "unknown",
      transmission: "unknown",
      // An ANCE approval is claimed by the vendor. ANCE is the certification
      // authority for electronic signatures, which is not the same thing as a
      // TTN approval, so the claim is recorded without being equated to one.
      certification: "partial",
    },
    electronicInvoice:
      "L’éditeur se présente comme « homologué par l’ANCE » pour la facturation électronique et mentionne une intégration de la plateforme TEJ. Le détail El Fatoora et TEIF n’est pas précisé sur la page consultée.",
    strengths: [
      "Application mobile en plus de l’accès navigateur",
      "Utilisateurs et entrepôts annoncés sans limite sur l’offre Pro",
      "Offre gratuite plafonnée à 20 factures par mois",
    ],
    limits: [
      "Tarif Pro annoncé en TTC, à comparer avec les tarifs HT des autres éditeurs",
      "Détail technique de la facturation électronique peu documenté publiquement",
    ],
    sources: [
      { label: "Site officiel", url: "https://finco.tn/" },
      { label: "Tarifs", url: "https://finco.tn/tarifs" },
    ],
  },
  {
    id: "clic2up",
    name: "Clic2Up",
    website: "https://clic2up.com",
    focus:
      "Facturation en ligne, achats, stock, trésorerie et paie, avec un espace dédié au comptable.",
    pricing: "Dès janvier 2027, Starter à 9 DT HT par mois ou 100 DT HT par an, PRO à 19 DT HT par mois ou 200 DT HT par an",
    trial: "Accès gratuit jusqu’au 31 décembre 2026",
    values: {
      web: "yes",
      windows: "unknown",
      offline: "unknown",
      documents: "yes",
      tiers: "unknown",
      stock: "yes",
      multiDepot: "unknown",
      payments: "unknown",
      multiCompany: "unknown",
      pos: "unknown",
      accounting: "yes",
      payroll: "yes",
      mobile: "unknown",
    },
    eInvoice: {
      teif: "yes",
      signature: "yes",
      transmission: "yes",
      certification: "unknown",
    },
    electronicInvoice:
      "Après configuration du certificat Digigo ou ID-Trust, Clic2Up annonce la signature des factures, leur conversion en XML et leur transmission à El Fatoora (TTN).",
    strengths: [
      "Inventaires, alertes de réapprovisionnement et suivi des marges par article",
      "Intégration El Fatoora décrite précisément, certificat compris",
      "Notes d’honoraires et bons de sortie en plus des documents habituels",
    ],
    limits: [
      "Starter limite à 10 le nombre total de factures de vente, de factures d’achat et de notes d’honoraires par mois. PRO supprime ce plafond.",
      "La tenue de la comptabilité générale passe par l’espace cabinet du comptable.",
    ],
    sources: [
      { label: "Site officiel", url: "https://clic2up.com/" },
      { label: "Tarifs", url: "https://clic2up.com/pricing/" },
    ],
  },
  {
    id: "swifto",
    name: "Swifto",
    website: "https://www.swifto.io",
    focus:
      "ERP en ligne couvrant vente, achat, stock, finance, RH et CRM pour des structures plus larges.",
    pricing:
      "59,9 DT HT par mois (Premium), 270 DT HT par mois (Diamant), offre sur devis",
    trial: "Démo Diamant de 14 jours sur des données de démonstration, sans carte bancaire",
    values: {
      web: "yes",
      windows: "unknown",
      offline: "partial",
      documents: "yes",
      tiers: "yes",
      stock: "yes",
      multiDepot: "yes",
      payments: "yes",
      multiCompany: "unknown",
      pos: "yes",
      accounting: "partial",
      payroll: "yes",
      mobile: "yes",
    },
    eInvoice: {
      teif: "unknown",
      signature: "unknown",
      transmission: "unknown",
      certification: "unknown",
    },
    electronicInvoice:
      "L’éditeur mentionne « El Fatoora, conformité TTN » sans détail technique sur la page consultée.",
    strengths: [
      "Périmètre ERP : RH, paie, CRM et caisse en plus de la gestion commerciale",
      "Applications mobiles terrain fonctionnant hors ligne puis se synchronisant",
      "Suivi de lots et de dates de péremption annoncé",
    ],
    limits: [
      "Tarif d’entrée nettement plus élevé que les solutions de facturation seule",
      "Périmètre probablement surdimensionné pour une TPE",
    ],
    sources: [
      { label: "Site officiel", url: "https://www.swifto.io/" },
      { label: "Tarifs", url: "https://www.swifto.io/tarifs.html" },
    ],
  },
];

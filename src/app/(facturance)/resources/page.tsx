import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  BookOpen,
  Boxes,
  Calculator,
  ChevronRight,
  CircleHelp,
  Database,
  Download,
  FileSignature,
  FileText,
  LayoutGrid,
  Mail,
  MessageCircle,
  Newspaper,
  PackageCheck,
  ReceiptText,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { CategoryPage } from "@/components/public-site/category-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getSupportEmail,
  getWhatsAppUrl,
} from "@/lib/public-site-config";
import { buildPageMetadata } from "@/lib/seo";
import { CLIENT_DOWNLOADS_URL } from "@/lib/urls";

export const metadata: Metadata = buildPageMetadata({
  title: "Outils gratuits et guides de facturation en Tunisie",
  description:
    "Préparez vos factures, devis et bons en PDF. Calculez TVA, retenue, marge et prix de vente en dinars. Consultez nos guides de gestion en Tunisie.",
  path: "/resources",
});

type ResourceLink = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  /** Leaves this site: rendered as a plain anchor rather than a route. */
  external?: boolean;
  openInNewTab?: boolean;
};

type ResourceGroup = {
  id: string;
  icon: LucideIcon;
  accentClassName: string;
  title: string;
  description: string;
  links: ResourceLink[];
};

/**
 * Every entry points at something that already exists on this site or at a
 * contact channel the public site config actually defines. Nothing here
 * promises documentation or downloads that have not been published.
 */
function buildGroups(): ResourceGroup[] {
  const supportEmail = getSupportEmail();
  const whatsAppUrl = getWhatsAppUrl();

  return [
    {
      id: "aide",
      icon: CircleHelp,
      accentClassName: "bg-blue-50 text-blue-700",
      title: "Aide et accompagnement",
      description:
        "Les canaux par lesquels joindre l’équipe Facturance Plus.",
      links: [
        {
          label: "Centre d’aide",
          description:
            "Guides Windows, facturation, import Excel et synchronisation.",
          href: "/centre-aide",
          icon: CircleHelp,
        },
        {
          label: "Contact",
          description: "Écrire à l’équipe à propos du produit ou d’une offre.",
          href: "/contact",
          icon: MessageCircle,
        },
        ...(whatsAppUrl
          ? [
              {
                label: "WhatsApp",
                description: "Joindre l’assistance directement par message.",
                href: whatsAppUrl,
                icon: MessageCircle,
                external: true,
                openInNewTab: true,
              } satisfies ResourceLink,
            ]
          : []),
        ...(supportEmail
          ? [
              {
                label: "Nous écrire par e-mail",
                description: supportEmail,
                href: `mailto:${supportEmail}`,
                icon: Mail,
                external: true,
              } satisfies ResourceLink,
            ]
          : []),
      ],
    },
    {
      id: "comparatifs",
      icon: BookOpen,
      accentClassName: "bg-violet-50 text-violet-700",
      title: "Guides et comparatifs",
      description:
        "Les pages qui expliquent ce que couvre Facturance Plus, et comment il se situe.",
      links: [
        {
          label: "Logiciel de facturation en Tunisie",
          description: "Ce que couvre un outil de facturation, pas à pas.",
          href: "/logiciel-facturation-tunisie",
          icon: ReceiptText,
        },
        {
          label: "Logiciel de gestion commerciale",
          description: "Tiers, catalogue, stock et règlements au même endroit.",
          href: "/logiciel-gestion-commerciale-tunisie",
          icon: LayoutGrid,
        },
        {
          label: "Logiciel de gestion de stock",
          description: "Articles, dépôts, seuils et alertes.",
          href: "/logiciel-gestion-stock-tunisie",
          icon: PackageCheck,
        },
        {
          label: "Comparatif des logiciels de facturation",
          description: "Sept solutions comparées selon les mêmes critères.",
          href: "/comparatif-logiciel-facturation-tunisie",
          icon: Scale,
        },
      ],
    },
    {
      id: "outils-facturation",
      icon: Calculator,
      accentClassName: "bg-blue-50 text-blue-700",
      title: "Documents commerciaux",
      description: "Préparez vos documents en PDF sans inscription ou téléchargez un modèle de facture.",
      links: [
        {
          label: "Bon de livraison PDF",
          description: "Indiquer les quantités remises et prévoir la signature du destinataire.",
          href: "/generateur-bon-livraison-tunisie",
          icon: PackageCheck,
        },
        {
          label: "Générateur de facture gratuit",
          description: "Créer une facture en dinars avec TVA et net à payer en lettres, puis l’enregistrer en PDF.",
          href: "/generateur-facture-tunisie",
          icon: ReceiptText,
        },
        {
          label: "Modèle de facture en Tunisie",
          description: "Télécharger gratuitement le modèle en Word, Excel ou PDF.",
          href: "/modele-facture-tunisie",
          icon: Download,
        },
        {
          label: "Bon de commande PDF",
          description: "Détailler les achats, les prix HT et la TVA pour votre fournisseur.",
          href: "/generateur-bon-commande-tunisie",
          icon: FileText,
        },
        {
          label: "Modèle de devis gratuit",
          description: "Préparer un devis en dinars, l’imprimer ou l’enregistrer en PDF.",
          href: "/modele-devis-tunisie",
          icon: FileSignature,
        },
      ],
    },
    {
      id: "calculatrices",
      icon: Calculator,
      accentClassName: "bg-teal-50 text-teal-700",
      title: "Calculatrices et simulateurs",
      description: "Vérifiez vos montants en dinars tunisiens et préparez vos prix de vente.",
      links: [
        { label: "Calcul de la TVA", description: "Passer du HT au TTC ou retrouver le HT.", href: "/calcul-tva-tunisie", icon: Calculator },
        { label: "Retenue à la source", description: "Simuler le net à verser selon votre base et votre taux.", href: "/calcul-retenue-a-la-source-tunisie", icon: Banknote },
        { label: "Marge commerciale", description: "Comparer le taux de marge et le taux de marque.", href: "/calcul-marge-commerciale-tunisie", icon: Scale },
        { label: "Prix de vente", description: "Déterminer le prix HT et TTC à partir du coût.", href: "/calcul-prix-vente-tunisie", icon: ReceiptText },
        { label: "Montant en lettres", description: "Écrire un montant en dinars et millimes en français.", href: "/montant-en-lettres-tunisie", icon: FileText },
      ],
    },
    {
      id: "facturation",
      icon: ReceiptText,
      accentClassName: "bg-emerald-50 text-emerald-700",
      title: "Guides de facturation",
      description:
        "Ce qu’il faut savoir pour émettre des documents corrects, et les corriger quand il le faut.",
      links: [
        {
          label: "Les mentions obligatoires d’une facture",
          description:
            "Les informations à contrôler sur chaque facture émise en Tunisie.",
          href: "/blog/mentions-obligatoires-facture-tunisie",
          icon: ReceiptText,
        },
        {
          label: "Devis, bons et factures",
          description:
            "Quatre documents, quatre rôles distincts dans une même vente.",
          href: "/blog/devis-bon-commande-bon-livraison-facture",
          icon: FileText,
        },
        {
          label: "La facture d’avoir",
          description:
            "Quand et comment corriger ou annuler une facture déjà émise.",
          href: "/blog/facture-avoir-tunisie",
          icon: BookOpen,
        },
        {
          label: "Relancer une facture impayée",
          description:
            "Une méthode progressive qui préserve la relation client.",
          href: "/blog/relance-facture-impayee",
          icon: Banknote,
        },
      ],
    },
    {
      id: "facturation-electronique",
      icon: FileSignature,
      accentClassName: "bg-sky-50 text-sky-700",
      title: "Facturation électronique",
      description:
        "Les étapes réelles du dispositif, et ce qu’il faut préparer en amont.",
      links: [
        {
          label: "Facture électronique : guide pratique",
          description:
            "Ce qu’est réellement une facture électronique, et en quoi elle diffère d’un PDF.",
          href: "/blog/facture-electronique-tunisie-2026",
          icon: FileSignature,
        },
        {
          label: "Les dix erreurs à éviter",
          description:
            "Qualité des fiches, numérotation et archivage : la préparation qui compte.",
          href: "/blog/facture-electronique-tunisie-erreurs-2026",
          icon: ShieldCheck,
        },
      ],
    },
    {
      id: "gestion",
      icon: Boxes,
      accentClassName: "bg-amber-50 text-amber-700",
      title: "Gestion, stock et choix d’outil",
      description:
        "Organiser l’activité au-delà de l’émission des documents.",
      links: [
        {
          label: "Sept bonnes pratiques de gestion de stock",
          description:
            "Des habitudes applicables sans outil sophistiqué.",
          href: "/blog/gestion-stock-bonnes-pratiques",
          icon: Boxes,
        },
        {
          label: "Gérer plusieurs entreprises",
          description:
            "Centraliser sans mélanger les clients, documents et stocks.",
          href: "/blog/logiciel-gestion-multi-entreprise",
          icon: LayoutGrid,
        },
        {
          label: "La trésorerie d’une PME",
          description:
            "Suivre les encaissements, les échéances et les besoins réels.",
          href: "/blog/gestion-tresorerie-pme-tunisie",
          icon: Banknote,
        },
        {
          label: "Logiciel ou Excel ?",
          description:
            "À partir de quand le tableur coûte plus qu’il ne rapporte.",
          href: "/blog/logiciel-facturation-ou-excel",
          icon: Scale,
        },
        {
          label: "Local, web ou synchronisé",
          description:
            "Comment trancher sur le mode de fonctionnement.",
          href: "/blog/logiciel-facturation-local-web-synchronise-tunisie",
          icon: Database,
        },
      ],
    },
    {
      id: "produit",
      icon: Newspaper,
      accentClassName: "bg-indigo-50 text-indigo-700",
      title: "Produit et actualités",
      description: "Suivre ce que devient Facturance Plus.",
      links: [
        {
          label: "Blog",
          description: "Articles, annonces et notes de publication.",
          href: "/blog",
          icon: Newspaper,
        },
        {
          label: "Télécharger l’application",
          description:
            "Installation Windows et Microsoft Store, depuis votre espace client.",
          href: CLIENT_DOWNLOADS_URL,
          icon: Download,
          external: true,
        },
      ],
    },
    {
      id: "documents-legaux",
      icon: Scale,
      accentClassName: "bg-slate-50 text-slate-700",
      title: "Documents légaux",
      description:
        "Les conditions et les informations que Facturance Plus publie.",
      links: [
        {
          label: "Conditions d’utilisation",
          description: "Le cadre d’accès et d’utilisation du service.",
          href: "/terms",
          icon: FileText,
        },
        {
          label: "Politique de confidentialité",
          description: "Ce que l’application collecte et comment c’est traité.",
          href: "/privacy",
          icon: ShieldCheck,
        },
        {
          label: "Mentions légales",
          description: "L’éditeur du service et ses informations légales.",
          href: "/legal",
          icon: Scale,
        },
        {
          label: "Demandes relatives aux données",
          description: "Exercer vos droits sur vos données personnelles.",
          href: "/data-requests",
          icon: Database,
        },
      ],
    },
  ];
}

function ResourceCard({
  label,
  description,
  href,
  icon: Icon,
  external,
  openInNewTab,
}: ResourceLink) {
  const content = (
    <Card className="group h-full max-w-none gap-3 border-blue-100/80 transition-colors hover:border-primary/30">
      <CardHeader>
        <span className="mb-3 grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <CardTitle>
          <h3 className="flex items-center justify-between gap-3 leading-snug">
            <span className="min-w-0">{label}</span>
            <ChevronRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="break-words text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );

  if (external) {
    return (
      <a
        href={href}
        target={openInNewTab ? "_blank" : undefined}
        rel={openInNewTab ? "noreferrer" : undefined}
        className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </Link>
  );
}

export default function ResourcesPage() {
  const groups = buildGroups();

  return (
    <CategoryPage
      label="Ressources utiles"
      title="Outils gratuits, guides et aide"
      intro={
        <>
          Choisissez une catégorie ou retrouvez tous nos articles sur le{" "}
          <Link href="/blog" className="font-semibold text-primary hover:underline">blog</Link>.
        </>
      }
      groups={groups.map(group => ({
        ...group,
        cards: (
          <div className={"mx-auto my-6 grid gap-4 sm:grid-cols-2 " +
            (group.links.length === 2 || group.links.length === 4 ? "max-w-4xl" : "lg:grid-cols-3")}>
            {group.links.map(link => (
              <ResourceCard key={link.label} {...link} />
            ))}
          </div>
        ),
      }))}
    />
  );
}

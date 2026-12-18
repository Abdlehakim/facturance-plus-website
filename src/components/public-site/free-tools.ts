const documentTools = [
  {
    title: "Créer une facture PDF",
    description: "Ajoutez vos articles et téléchargez une facture prête à envoyer.",
    href: "/generateur-facture-tunisie",
    kind: "invoice",
    action: "Créer ma facture",
  },
  {
    title: "Créer un devis PDF",
    description: "Détaillez vos prestations et vos tarifs dans un devis personnalisé.",
    href: "/modele-devis-tunisie",
    kind: "quote",
    action: "Préparer mon devis",
  },
  {
    title: "Bon de livraison PDF",
    description: "Listez les quantités livrées et recueillez la signature du client.",
    href: "/generateur-bon-livraison-tunisie",
    kind: "delivery",
    action: "Préparer ma livraison",
  },
  {
    title: "Bon de commande PDF",
    description: "Détaillez vos achats et les conditions de livraison.",
    href: "/generateur-bon-commande-tunisie",
    kind: "order",
    action: "Créer ma commande",
  },
] as const

const calculatorTools = [
  {
    title: "Calculer la TVA",
    description: "Retrouvez le montant de la TVA à partir d’un prix HT ou TTC.",
    href: "/calcul-tva-tunisie",
    kind: "tax",
    action: "Ouvrir le calculateur",
  },
  {
    title: "Retenue à la source",
    description: "Estimez le net à verser avec votre base et votre taux.",
    href: "/calcul-retenue-a-la-source-tunisie",
    kind: "withholding",
    action: "Simuler une retenue",
  },
  {
    title: "Marge commerciale",
    description: "Comparez votre marge et votre taux de marque.",
    href: "/calcul-marge-commerciale-tunisie",
    kind: "margin",
    action: "Calculer ma marge",
  },
  {
    title: "Prix de vente",
    description: "Fixez un prix HT et TTC selon la marge souhaitée.",
    href: "/calcul-prix-vente-tunisie",
    kind: "price",
    action: "Calculer mon prix",
  },
  {
    title: "Écrire un montant en lettres",
    description: "Convertissez vos chiffres en toutes lettres, en dinars et millimes tunisiens.",
    href: "/montant-en-lettres-tunisie",
    kind: "words",
    action: "Convertir un montant",
  },
] as const

export const freeToolGroups = [
  { label: "Documents commerciaux", tools: documentTools },
  { label: "Calculatrices et simulateurs", tools: calculatorTools },
] as const

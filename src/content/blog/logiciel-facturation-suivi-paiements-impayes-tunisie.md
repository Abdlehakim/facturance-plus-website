---
title: "Logiciel de facturation avec suivi des paiements et des impayés en Tunisie"
seoTitle: "Suivi des paiements et des factures impayées"
imageAlt: "Sur 1 200 DT de solde client, 600 DT sont en retard et 600 DT restent à échoir."
trialPrompt: "Enregistrez un règlement partiel et retrouvez le solde de la facture avant la relance."
slug: "logiciel-facturation-suivi-paiements-impayes-tunisie"
image: "cloudinary"
description: "Un client vous doit 1 200 DT, mais seuls 600 DT sont en retard. Apprenez à répartir un virement entre plusieurs factures et à vérifier les échéances avant la relance."
category: "Facturation"
publishedAt: "2026-12-18"
author: "Équipe Facturance Plus"
readTime: "5 min de lecture"
---

Le 15 décembre, vous ouvrez la fiche d’un client. Son solde affiche 1 200 DT. Vous préparez une relance pour ce montant quand votre collègue vous rappelle que la dernière facture arrive à échéance le 30 décembre. Combien pouvez-vous lui réclamer au titre du retard ?

Dans notre exemple, **600 DT sont en retard et 600 DT restent à échoir**. Pour retrouver ces montants, il faut d’abord savoir quelles factures le client a réglées avec son dernier virement.

Avant d’envoyer le message, ouvrez l’avis de règlement. Une seule référence bancaire peut correspondre à plusieurs factures, et le choix de la facture à relancer dépend de cette répartition.

## Exemple de suivi client avec trois factures et un seul virement

Une imprimerie de Sfax travaille avec une chaîne de restaurants. En novembre et décembre, elle livre des menus, des affiches et des cartes de fidélité. Voici les montants nets à payer dans ce dossier fictif.

- **F-101, menus** — 900 DT à régler le 20 novembre.
- **F-108, affiches** — 750 DT à régler le 5 décembre.
- **F-115, cartes de fidélité** — 600 DT à régler le 30 décembre.

Le 10 décembre, l’imprimerie reçoit un virement de **1 050 DT**. L’avis de règlement du client précise qu’il solde les menus et verse 150 DT sur les affiches. Aucun autre règlement ni avoir n’est intervenu au 15 décembre.

Le calcul global est rapide. Sur 2 250 DT facturés, l’imprimerie a encaissé 1 050 DT. Il reste donc 1 200 DT à recevoir. Pour préparer la relance, il faut maintenant revenir aux trois factures.

### F-101 est soldée

Les 900 DT affectés aux menus couvrent toute la facture. Elle a été payée après son échéance, mais son solde actuel est nul. Elle doit disparaître de la liste des factures à relancer tout en restant consultable dans l’historique.

### F-108 est partiellement réglée et en retard

Les affiches ont coûté 750 DT. Le client a versé 150 DT. Il reste **600 DT à relancer**. Au 15 décembre, l’échéance du 5 décembre est dépassée de dix jours. Le versement du 10 décembre n’a pas modifié la date convenue dans cet exemple.

### F-115 reste ouverte et son échéance approche

Les 600 DT des cartes de fidélité figurent dans le solde client. L’imprimerie les inscrit dans sa [prévision de trésorerie](/blog/gestion-tresorerie-pme-tunisie#chapitre-5) pour la fin du mois. Elle attend le 30 décembre pour vérifier si le règlement arrive à la date prévue.

## Comment répartir un virement entre plusieurs factures ?

Commencez par retrouver la référence bancaire, la date et le montant effectivement reçu. Rapprochez ces informations de l’avis de règlement du client. Dans le dossier de l’imprimerie, la somme des deux montants affectés doit correspondre au virement unique de 1 050 DT.

1. Retrouvez la facture F-101 et affectez-lui 900 DT.
2. Affectez les 150 DT restants à la facture F-108.
3. Vérifiez que l’historique permet de retrouver les deux affectations à partir de la même référence bancaire.
4. Contrôlez le total encaissé. Il doit rester à 1 050 DT, même si la fiche client affiche deux lignes de règlement.

Si votre outil crée déjà un encaissement lors de l’import bancaire, demandez comment le rattacher aux factures existantes. En saisissant une deuxième fois les 1 050 DT à la main, vous feriez tomber le solde apparent à 150 DT.

### Que faire si le virement ne précise aucun numéro de facture ?

Dans cet exemple, le montant seul laisse plusieurs possibilités. Le client pourrait aussi avoir réglé les 750 DT des affiches et 300 DT sur les cartes de fidélité. Le solde global serait toujours de 1 200 DT, mais les 900 DT des menus seraient alors intégralement en retard.

Si le libellé bancaire et vos échanges ne permettent pas de trancher, demandez le détail au client avant de lui adresser une relance ciblée.

> Bonjour, nous avons bien reçu votre virement de 1 050 DT du 10 décembre. Pour mettre à jour votre relevé, pourriez-vous nous indiquer les références des factures concernées et le montant à affecter à chacune ? Merci.

## Comment lire une balance âgée clients ?

Une balance âgée regroupe les sommes encore dues selon leur ancienneté. Si vous l’utilisez pour préparer des relances, vérifiez que le classement repose sur la date d’échéance. Une facture émise il y a trente jours peut encore être dans les délais.

Avec une date de consultation fixée au 15 décembre et la répartition confirmée par le client, voici le résultat attendu pour l’imprimerie.

- **À échoir** — 600 DT pour les cartes de fidélité.
- **De 1 à 30 jours de retard** — 600 DT pour les affiches.
- **Au-delà de 30 jours de retard** — 0 DT.

Avancez ensuite la date au 31 décembre en supposant qu’aucun autre paiement n’arrive. Le solde total reste de 1 200 DT. Les deux factures sont désormais en retard, l’une de 26 jours et l’autre d’un jour. Cette simulation permet de vérifier si votre outil tient compte de la date choisie pour le relevé.

## Quel montant indiquer dans une relance après paiement partiel ?

Au 15 décembre, le message peut tenir en trois phrases. Rappelez le montant déjà reçu sur la facture concernée pour que le client comprenne le calcul.

> Bonjour, merci pour votre virement du 10 décembre. Après déduction des 150 DT affectés à la facture F-108 de 750 DT, il reste 600 DT à régler sur cette facture échue le 5 décembre. Pourriez-vous nous confirmer la date prévue pour le solde ?

Si le client demande le détail de son compte, joignez un relevé qui distingue les deux échéances. Pour les échanges suivants, retrouvez nos [modèles de relance de facture impayée](/blog/relance-facture-impayee).

## Que vérifier dans Facturance Plus avant de choisir ?

Le [logiciel de facturation Facturance Plus](/logiciel-facturation-tunisie) distingue les factures payées, partiellement payées et impayées. Le [suivi des paiements clients et fournisseurs](/logiciel-gestion-commerciale-tunisie#paiements-title) permet de retrouver les règlements et les soldes.

Reprenez les trois factures dans un dossier d’essai. Demandez à un collègue de retrouver les 600 DT à relancer sans lui donner le numéro de la facture. Vérifiez ensuite ensemble qu’il peut expliquer le solde de 1 200 DT au client.

Si vous traitez régulièrement des virements groupés, [demandez une démonstration](/contact) de la répartition d’un encaissement entre plusieurs factures. Faites aussi préciser les possibilités d’import bancaire, d’édition d’une balance âgée à une date donnée et de relance automatique. Pour cette dernière, vérifiez le contenu du message proposé avant tout envoi. Dans notre exemple, seule la facture des affiches doit y figurer le 15 décembre.

---
title: "Facture différente sur PC et en ligne, que vérifier ?"
slug: "cloud-data-source-of-truth"
image: "cloudinary"
description: "Comparez le dossier, la référence de facture et les paiements avant de relancer une synchronisation entre votre ordinateur et la version web."
category: "Ingénierie"
publishedAt: "2026-06-18"
author: "Ingénierie Facturance"
updatedAt: "2026-12-17"
readTime: "1 min de lecture"
---

Une facture de 600 DT apparaît comme réglée sur le poste de vente. Sur le web, le client doit encore 200 DT. Avant de le relancer, il faut déterminer quelle information manque et où elle a été enregistrée.

## Comparer exactement le même document

Vérifiez le nom de l’entreprise active, l’exercice, le type de document et son numéro complet. Deux sociétés peuvent avoir une facture portant le même numéro. Comparez ensuite le client, la date et le total.

Un total identique avec deux soldes différents oriente la recherche vers les règlements. Si les totaux diffèrent aussi, comparez les lignes, les quantités et les remises du document.

## Reconstituer les encaissements

Dans notre exemple, le poste de vente présente deux opérations.

- Le premier versement de 400 DT figure aussi sur le web.
- Le second versement de 200 DT apparaît seulement sur le poste.

Cherchez la référence du second versement dans les paiements reçus. Vérifiez à quelle facture il est rattaché. Un paiement reçu mais affecté à une autre pièce peut expliquer l’écart même après une synchronisation réussie.

## Déterminer la prochaine action

Comparez l’heure du dernier échange réussi avec celle de la saisie. Si le paiement a été enregistré [pendant une coupure Internet](/blog/why-offline-desktop-workflows-still-matter-for-erp-teams), laissez le poste terminer la synchronisation puis actualisez la vue web.

Si l’écart persiste, transmettez au [support Facturance Plus](/support) les références utiles, les heures et le message d’erreur. Évitez de ressaisir le versement ou de remplacer la base locale tant que l’origine de l’écart reste inconnue.

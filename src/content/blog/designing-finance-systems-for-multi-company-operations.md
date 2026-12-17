---
title: "Factures et stocks de deux sociétés, comment les séparer ?"
slug: "designing-finance-systems-for-multi-company-operations"
image: "cloudinary"
description: "Un client commun et deux sociétés distinctes. Vérifiez les références, les stocks, les paiements et les exports de chaque entreprise avec un exemple simple."
category: "Ingénierie"
publishedAt: "2026-06-10"
author: "Équipe produit Facturance"
updatedAt: "2026-12-17"
readTime: "1 min de lecture"
---

Un atelier à Sfax et une société de distribution à Tunis vendent au même client. Celui-ci commande dix présentoirs à l’atelier et cinq à la société de distribution. Comment vérifier que chaque entreprise retrouve uniquement sa part de la commande ?

## Contrôler la société qui vend

Avant d’établir le devis, relisez la commande pour identifier le vendeur. Vérifiez le nom et le matricule fiscal qui figurent sur l’aperçu du document. Au changement de société, contrôlez aussi l’exercice et la série de numérotation.

Pour retrouver une pièce, conservez ensemble la société, l’exercice, le type et le numéro du document. Le nom du client seul ne permet pas de distinguer les deux ventes.

## Comparer les mouvements de stock

Supposons que chaque société dispose de 20 présentoirs avant la livraison. En l’absence d’autres mouvements, le contrôle après livraison doit donner les quantités suivantes.

- L’atelier a livré dix unités. Il lui en reste dix.
- Le distributeur a livré cinq unités. Il lui en reste quinze.

Le total de 25 unités pourrait aussi masquer une erreur si les quinze sorties avaient toutes été imputées à l’atelier. Comparez les bons de livraison avec les [mouvements de stock](/logiciel-gestion-stock-tunisie) de chaque société.

## Vérifier les paiements et les exports

Si le client règle seulement l’atelier, vérifiez que la créance du distributeur reste ouverte. Exportez ensuite les ventes de chaque société sur la même période et contrôlez le nom de l’émetteur sur chaque fichier.

Pour organiser le passage d’un dossier à l’autre, consultez le guide de [gestion de plusieurs entreprises dans un même logiciel](/blog/logiciel-gestion-multi-entreprise).

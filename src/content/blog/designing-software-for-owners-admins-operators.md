---
title: "Qui fait quoi entre le devis, la facture et le paiement ?"
slug: "designing-software-for-owners-admins-operators"
image: "cloudinary"
description: "Un exemple de répartition des tâches entre vente, caisse et direction pour suivre un devis accepté, un acompte et le solde d’une facture."
category: "Ingénierie"
publishedAt: "2026-06-21"
author: "Équipe produit Facturance"
updatedAt: "2026-12-17"
readTime: "1 min de lecture"
---

Dans une petite entreprise, plusieurs personnes interviennent sur la même vente. Un commercial promet une remise, la caisse reçoit un acompte et la direction consulte les impayés. Une référence commune permet à chacun de retrouver la décision prise à l’étape précédente.

## La vente garde la trace de l’accord

Prenons un devis de 1 000 DT ramené à 950 DT après une remise approuvée. Le commercial conserve la version acceptée, sa référence et la date de l’accord. La personne qui prépare la facture peut ainsi vérifier le prix retenu avant de l’envoyer.

Si la livraison est partielle, précisez aussi les quantités livrées. Notre guide explique [le rôle du devis, du bon de commande, du bon de livraison et de la facture](/blog/devis-bon-commande-bon-livraison-facture).

## La caisse enregistre ce qui a été reçu

Le client verse 300 DT sur les 950 DT convenus. La personne qui reçoit le paiement relève sa date, son mode et sa référence. Elle vérifie que l’acompte est rattaché au bon dossier et que le solde attendu est de 650 DT.

Quand le commercial reçoit ensuite une copie du justificatif, il peut retrouver le règlement existant sans le saisir une seconde fois.

## La direction contrôle les écarts

En fin de journée, rapprochez les règlements des justificatifs. Si le tableau affiche encore 950 DT à recevoir, recherchez d’abord l’acompte. Si le solde est nul, vérifiez sur quelle base la facture a été soldée.

Dans une équipe réduite, une seule personne peut assurer plusieurs tâches. Prévoyez une seconde lecture des corrections sensibles et [vérifiez les droits d’accès aux factures](/blog/building-permission-first-saas-products) à chaque changement de poste.

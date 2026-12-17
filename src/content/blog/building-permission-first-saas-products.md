---
title: "Droits d’accès aux factures dans un logiciel SaaS"
slug: "building-permission-first-saas-products"
image: "cloudinary"
description: "Comment vérifier qui peut consulter, modifier ou exporter les factures de chaque société ? Une méthode pour contrôler les droits au départ et à l’arrivée d’un salarié."
category: "Ingénierie"
publishedAt: "2026-06-14"
author: "Équipe sécurité Facturance"
updatedAt: "2026-12-17"
readTime: "1 min de lecture"
---

Une commerciale prépare les devis d’une société et remplace ponctuellement une collègue dans une seconde. À la fin du remplacement, elle doit conserver ses accès habituels. Comment retirer uniquement les droits temporaires ?

## Décrire chaque accès par une action et un dossier

Pour chaque personne, notez l’entreprise concernée, les documents accessibles et les actions autorisées. Ajoutez une date de révision pour les remplacements. Une fiche de suivi peut tenir en trois lignes.

- Société A — préparer les devis et consulter les factures des clients suivis.
- Société B — consulter les devis pendant le remplacement.
- Les deux sociétés — réserver les exports complets à la personne chargée du contrôle.

Cette liste décrit les droits souhaités. Comparez-la aux possibilités réelles du logiciel avant d’attribuer un rôle.

## Vérifier les droits avec des documents fictifs

Dans un environnement de démonstration, créez un devis par société avec des références distinctes. Utilisez un compte de test ayant le rôle de la commerciale. Vérifiez les actions prévues dans chaque dossier, puis contrôlez les résultats de recherche, les aperçus et les exports.

Le service qui fournit les documents doit contrôler l’identité, l’entreprise et l’action demandée à chaque opération. Masquer une commande à l’écran ne suffit pas à protéger les données.

## Fermer les accès temporaires

À la fin du remplacement, retirez les droits sur la société B. Vérifiez que ses documents ne figurent plus dans les recherches et que les devis de la société A restent accessibles. Conservez la date du changement et le nom de la personne qui l’a validé.

Pour répartir les tâches au quotidien, voyez [comment organiser les rôles entre vente, caisse et direction](/blog/designing-software-for-owners-admins-operators).

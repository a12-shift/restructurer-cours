<h1 align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="docs/images/accueil-mobile-fixe.svg">
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/accueil-fixe.svg">
    <source media="(max-width: 600px) and (prefers-color-scheme:dark)" srcset="docs/images/accueil-mobile-sombre.svg">
    <source media="(max-width: 600px)" srcset="docs/images/accueil-mobile.svg">
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/accueil-sombre.svg">
    <img src="docs/images/accueil.svg" width="100%" alt="restructurer-cours : vos notes de cours remises au propre dans Word, sans perdre une idée. Des notes tapées vite deviennent une page structurée, et leurs 15 dates, noms et chiffres surlignés s'y retrouvent tous.">
  </picture>
</h1>

<p align="center">
  <a href="https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip"><img src="docs/images/telecharger.svg" height="50" alt="Télécharger le skill (restructurer-cours.zip)"></a>
</p>

<p align="center">
  <a href="docs/installation.md">Installation</a> ·
  <a href="docs/fonctionnement.md">Fonctionnement</a> ·
  <a href="docs/depannage.md">Dépannage</a> ·
  <a href="CHANGELOG.md">Nouveautés</a>
</p>

<p align="center">
  <a href="https://github.com/a12-shift/restructurer-cours/releases/latest"><img src="https://img.shields.io/github/v/release/a12-shift/restructurer-cours?label=version&color=0F4761" alt="Dernière version"></a>
  <a href="https://github.com/a12-shift/restructurer-cours/actions/workflows/skill.yml"><img src="https://github.com/a12-shift/restructurer-cours/actions/workflows/skill.yml/badge.svg" alt="État des tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/a12-shift/restructurer-cours?label=licence&color=0F4761" alt="Licence MIT"></a>
</p>

Un skill Claude qui restructure vos notes de cours directement dans Word. Sur l'exemple ci-dessus, les 15 repères des notes (dates, noms, chiffres, mots en capitales) sont tous dans la version finale, et rien n'a été ajouté.

<details>
<summary>Lire les deux pages côte à côte</summary>
<br>
<img src="docs/images/avant-apres.png" alt="À gauche, des notes de cours tapées vite, sans majuscules ni structure. À droite, la même séance dans Word, avec des sous-titres, des puces, les notions en gras et les noms en italique." width="100%">
</details>

## Ce qu'il fait

Vous sélectionnez une partie de votre cours dans Word, ou vous la nommez (« la séance 4 »). Claude lit vos notes, rapproche les phrases qui parlent du même sujet, ajoute des sous-titres et des puces, et corrige la langue. Si une date, un prénom ou un nom lui paraît faux, il cherche sur le web, corrige et vous donne la source dans le chat. Avant d'effacer l'ancien texte, il compare les deux versions : chaque nom, date, chiffre et citation doit s'y retrouver.

Ce qu'il ne fait jamais :

- raccourcir vos notes ou en faire un résumé ;
- ajouter une information qui n'y est pas ;
- reformuler vos titres, les définitions ou les citations ;
- corriger un fait de mémoire : s'il ne trouve pas deux sources d'accord, il laisse votre version et vous le signale.

Les tableaux, images, notes de bas de page et liens restent en place.

## Installation

Il faut un abonnement Claude (Pro, Max, Team ou Enterprise) et le complément [Claude pour Word](https://marketplace.microsoft.com/en-us/product/office/WA200010725?tab=Overview).

1. Téléchargez [restructurer-cours.zip](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip), sans le décompresser.
2. Sur [claude.ai/customize/skills](https://claude.ai/customize/skills), cliquez sur **+**, puis **Create skill › Upload a skill**, et choisissez le fichier.
3. Ouvrez votre cours dans Word, puis le volet Claude.

Le [guide d'installation](docs/installation.md) détaille chaque étape, la mise à jour et le cas des comptes d'université. Si quelque chose bloque, voyez le [dépannage](docs/depannage.md).

## Ce que vous pouvez lui demander

| Vous écrivez | Il fait |
|---|---|
| « Restructure la partie sélectionnée » | la réécriture complète de la sélection |
| « Réorganise la séance sur Foucault » | la même chose, pour la partie qui porte ce titre |
| « Mets au propre la séance 3, sans réécrire » | la langue et la mise en page seulement, dans votre ordre |
| « Fais de même pour la séance suivante » | la partie d'après, avec les mêmes choix |
| « Qu'est-ce que ChatGPT a changé dans ce chapitre ? » | un repérage dans le chat, sans toucher au document |

## Si une IA est déjà passée dans votre cours

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/reperes-sombre.svg">
  <img src="docs/images/reperes.svg" width="100%" alt="Trois cours de licence réécrits par un chatbot : 702 repères conservés, 174 perdus.">
</picture>

Un carré, un repère : une date, un nom, un chiffre ou une citation. En comparant trois cours avant et après leur réécriture par un chatbot, j'ai compté 174 repères perdus sur 876, dont 33 citations de plus de huit mots.

Demandez « Qu'est-ce que ChatGPT a changé dans ce chapitre ? ». Si vous joignez une version plus ancienne du cours, le skill retrouve ce qui a disparu et repart de vos notes. La méthode et ses limites sont dans [Fonctionnement](docs/fonctionnement.md#le-repérage-des-passages-dia).

## Rien de caché dans votre fichier

Le skill n'écrit dans le document que votre cours. Il pose deux signets pour repérer la zone pendant le travail, puis les retire. Je l'ai vérifié en ouvrant le .docx obtenu : ni signet, ni commentaire, ni texte masqué, ni donnée ajoutée.

Word peut en revanche noter dans le fichier quel complément était ouvert dans le volet. Pour l'enlever avant de partager un document, allez dans **Fichier › Informations**, bouton **Vérifier…**, puis **Inspecter le document**, et cochez **Compléments du volet Office**.

## Après la restructuration

Relisez la partie et les points signalés dans le chat, puis faites-en des questions (fiches, Anki, quiz). Relire et surligner comptent parmi les techniques de révision les moins efficaces, se tester et espacer ses révisions parmi les plus efficaces, d'après la synthèse de [Dunlosky et al. (2013)](https://journals.sagepub.com/doi/10.1177/1529100612453266).

## Participer

Un bug, une idée, un cours qui se passe mal : ouvrez une [issue](https://github.com/a12-shift/restructurer-cours/issues/new/choose). Pour modifier le skill, tout est dans [`SKILL.md`](SKILL.md) et les tests se lancent avec `node --test` ; voir [CONTRIBUTING.md](CONTRIBUTING.md). L'historique des versions est dans le [CHANGELOG](CHANGELOG.md).

Licence [MIT](LICENSE).

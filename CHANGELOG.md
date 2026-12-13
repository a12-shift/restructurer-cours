# Historique des versions

## 1.4.0 (2026-12-13)

- Les dates, prénoms, noms, titres d'œuvres et chiffres faux sont maintenant corrigés dans le document, titres compris, au lieu d'être seulement signalés. Chaque correction demande deux sources concordantes trouvées sur le web et figure dans le compte rendu avec sa source.
- Un fait que le skill n'a pas pu vérifier reste tel quel et vous est signalé.

## 1.3.0 (2026-12-13)

- « Qu'est-ce que ChatGPT a changé dans cette partie ? » : le skill repère ce qu'une IA a changé, ajouté ou perdu dans un cours. Avec une version plus ancienne jointe au chat, il repart de vos notes au lieu de réécrire la réécriture.
- Le contrôle marche dans les deux sens : il vérifie aussi qu'aucun nom, date ou citation n'a été ajouté. Les citations entre “ ” et " " sont prises en compte, et une correction d'accent ou de majuscule ne passe plus pour un oubli.
- Rien ne reste dans le fichier après le travail, et le nouveau texte garde le vocabulaire et le niveau de langue de vos notes.
- Corrigé : un tableau recopié pouvait disparaître avec l'ancien texte.
- Corrigé : le contrôle pouvait comparer l'ancien texte à du vide.
- Corrigé : le style de puces `List Bullet` était refusé par Word en français. Les puces reprennent maintenant celles du document.
- Corrigé : un paragraphe vide restait à la fin quand la partie terminait le document.

## 1.2.0 (2026-12-01)

- Contrôle des noms, dates, chiffres et citations avant de supprimer l'ancien texte.
- Zone de travail repérée par des signets : vous pouvez écrire ailleurs pendant ce temps.
- Tableaux, images, notes de bas de page et liens conservés.
- Typographie française, mode « sans réécrire », et faux titres passés en style de titre.

## 1.1.2 (2026-11-04)

- Corrigé : erreur `InvalidArgument` sur `styleBuiltIn` pendant l'insertion.

## 1.1.1 (2026-11-04)

- Ajout de la licence MIT.

## 1.1.0 (2026-11-04)

- Zip prêt à importer et guide d'installation pour Word.

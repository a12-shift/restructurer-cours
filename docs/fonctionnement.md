# Fonctionnement

Le skill travaille sur la sélection, ou sur une partie désignée par son titre : le titre et son contenu, jusqu'au titre suivant de même niveau. Il procède en six étapes.

1. Il lit la partie, ses styles (titres, puces, encadrés, police) et ce qu'elle contient (tableaux, images, notes, liens, commentaires), puis pose deux signets autour de la zone. Vous pouvez écrire ailleurs dans le document pendant ce temps.
2. Il cherche ce qu'une IA a déjà changé dans le texte.
3. Il prépare le nouveau plan : idées regroupées par thème, sous-titres, énumérations en puces.
4. Il insère le nouveau texte, contrôle les repères, puis supprime l'ancien.
5. Il vérifie le rendu et retire ses signets.
6. Il résume dans le chat ce qu'il a fait et ce qui reste à vérifier.

## Le contrôle des repères

Un repère est un nombre, une date, un nom propre, un sigle ou une citation. Le skill relève ceux de l'ancien texte et les cherche dans le nouveau, puis fait l'inverse, pour attraper aussi ce qui aurait été inventé. Une faute corrigée, un accent ajouté ou un « 3 » écrit « trois » ne comptent pas comme une perte.

Ce contrôle ne voit pas une idée qui ne contient aucun repère. Si le nouveau texte fait moins de 90 % des mots de l'ancien, le skill le signale et cherche l'oubli.

## La correction des faits

Une date mal notée ou un nom mal entendu se retrouve facilement dans une copie. Quand un fait lui paraît faux (date, prénom, nom, titre d'œuvre, lieu, chiffre), le skill le cherche sur le web. Il le corrige si deux sources fiables disent la même chose, y compris dans un titre, et cite dans le chat l'ancienne version, la nouvelle et la source.

Il laisse votre texte et vous prévient quand les sources se contredisent, quand il ne trouve rien ou quand l'erreur est dans une citation. Même chose si la recherche web n'est pas disponible sur votre compte. Seul le fait à vérifier part dans la recherche, pas vos notes.

Votre professeur a pu donner la date d'une traduction ou d'une réédition. En cas de désaccord avec le cours, c'est la version du cours qui compte pour l'examen : relisez les corrections signalées.

## Le repérage des passages d'IA

Si vous joignez une version plus ancienne du cours, le skill la compare au texte actuel et liste ce qui a été perdu ou ajouté. Les définitions et les citations reprennent alors votre formulation.

Sans version d'avant, il cherche des indices : codes de citation, Markdown, phrases adressées à l'utilisateur, espaces typiques d'un texte collé depuis un chat. Il signale ce qui semble ajouté et ne supprime rien sans votre accord.

J'ai mesuré ces indices sur trois cours de licence, en comparant la version d'avant et celle d'après une réécriture par un chatbot :

| Mesure | Résultat |
|---|---|
| Parties réécrites que les indices signalent | 173 sur 219 (79 %) |
| Fausses alertes dans les versions d'avant | 1 partie sur 317 |
| Repères perdus par la réécriture | 174 sur 876 |
| Citations de plus de huit mots perdues | 33 |

J'ai choisi les indices sur ces mêmes cours : sur d'autres, les résultats seront sans doute un peu moins bons. Seule la comparaison avec une version plus ancienne retrouve ce qui a été perdu.

## Les outils utilisés

Dans Word, le skill passe par les outils du complément Claude : `read_doc_section`, `search_doc_text`, `execute_office_js`, `web_search`, `web_fetch`, `verify_doc`, `verify_doc_visual` et `ask_user_question`. Toutes les instructions sont dans [`SKILL.md`](../SKILL.md).

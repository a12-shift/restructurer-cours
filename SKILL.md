---
name: restructurer-cours
description: "Restructure une partie de cours dans Word (la sélection, ou une séance ou un chapitre désigné par son titre) : sous-titres, puces, gras et italique, langue et typographie corrigées, sans supprimer aucune idée, sans raccourcir et sans changer le texte des titres existants. À utiliser dès qu'on demande de restructurer, réorganiser, réécrire, refaire, mettre au propre ou mettre en page une partie, une séance ou un chapitre de cours ou de notes, même sans nommer le skill. Pas pour résumer ni pour faire une fiche de révision : le texte n'est jamais raccourci."
license: MIT
metadata:
  version: "1.2.0"
---

## When to use
Quand l'utilisateur demande de restructurer, réorganiser, réécrire, refaire, mettre au propre ou mettre en page une partie de cours : « restructure la partie sélectionnée », « réorganise la séance sur Foucault », « refais la partie sélectionnée », « fais de même pour la séance suivante ».

Pas pour résumer, faire une fiche ou un quiz : ce skill ne raccourcit jamais. Pas non plus pour corriger une phrase isolée : une correction directe suffit.

## Environment
Ce skill s'appuie sur les outils du complément Claude pour Word :
- `read_doc_section` pour lire une partie par son titre, avec `include_formatting: true` pour voir ses styles ;
- `search_doc_text` pour retrouver un titre ou vérifier qu'un texte a disparu ;
- `execute_office_js` pour poser les signets, insérer, copier et supprimer ;
- `verify_doc` pour un contrôle rapide des styles et des listes, `verify_doc_visual` pour le rendu (indisponible dans Word pour le web) ;
- `ask_user_question` pour lever une ambiguïté.

Le plan du document, la sélection et les modifications récentes de l'utilisateur sont fournis à chaque tour : inutile d'appeler `read_surface_context`.

Hors de Word, ces outils n'existent pas : le dire à l'utilisateur. Si un fichier .docx est fourni, produire une copie restructurée avec le skill docx, selon les mêmes règles, sans écraser l'original. Sinon, rendre la partie restructurée dans le chat, en Markdown.

## Inputs
- `cible` : la sélection, étendue aux paragraphes entiers. Sans sélection, la partie nommée : son titre et tout son contenu jusqu'au titre suivant de même niveau ou de niveau supérieur. « La séance suivante » est la partie de même niveau qui suit la dernière traitée. Sans sélection ni partie nommée, demander laquelle avant toute modification.
- `mode` : complet par défaut (regrouper, réécrire, corriger, mettre en forme). Léger si l'utilisateur dit « sans réécrire », « garde l'ordre » ou « juste la mise en page » : l'ordre et la formulation restent, seules la langue et la mise en forme changent.

## Goal
La partie ciblée est réécrite et réorganisée dans le document :
- **aucune idée n'est supprimée** et le texte n'est pas raccourci ;
- les définitions, citations, formules et termes techniques gardent la formulation du cours, celle que l'examen attend ;
- le texte des titres existants ne change pas ;
- des sous-titres structurent la partie ;
- les énumérations sont en puces, les définitions et notions clés en **gras**, les noms propres, dates, titres d'œuvres et mots étrangers en *italique* ;
- la langue est corrigée dans un registre académique, sans emoji ;
- les tableaux, images, notes de bas de page, liens et citations bibliographiques sont conservés ;
- rien n'est ajouté qui ne figure dans les notes ; les corrections incertaines et les faits douteux sont signalés dans le chat.

## Steps

### 1. Lire la cible, ses styles et ce qu'elle contient
- Lire la cible : `read_doc_section` avec le titre de la partie et `include_formatting: true`, ou, pour une sélection, `context.document.getSelection().paragraphs` dans `execute_office_js` (`text`, `style`, `styleBuiltIn`, `isListItem`, `tableNestingLevel`). Pour retrouver un titre par script, combiner son style et une sous-chaîne : le texte peut contenir des espaces doubles.
- Relever sur des paragraphes existants le nom exact (propriété `style`) de chaque style à réutiliser : puces maison (ex. « Liste à puces »), titres (Titre 1/2/3), encadrés (ex. « Accentuation intense »), ainsi que la police, la taille et la couleur d'un paragraphe de corps (ex. Aptos 10, #000000). Si une autre partie du document a déjà été restructurée, reprendre ses conventions : niveau des sous-titres, puces, usage du gras et de l'italique.
- Poser deux signets avec `insertBookmark` : `RcAncre` sur le paragraphe qui précède le contenu à remplacer (en général le titre de la partie), `RcAncien` sur ce contenu, du premier au dernier paragraphe. Toute la suite retrouve la zone par `getBookmarkRangeOrNullObject`, jamais par la sélection : l'utilisateur peut cliquer ou écrire ailleurs pendant le travail.
- Si la cible contient déjà des titres, chacun reste en place. Traiter alors la cible bloc par bloc (un titre et son contenu), en reposant les deux signets pour chaque bloc.
- Compter dans `RcAncien` ce qu'une réécriture détruirait : tableaux, images (`inlinePictures`), notes de bas de page, commentaires (`getComments()`), champs (citations Zotero, renvois), liens (`getHyperlinkRanges()`) et contrôles de contenu.
- Si le suivi des modifications est actif, prévenir que l'ancien texte restera barré jusqu'à son acceptation, et ne pas le désactiver.
**Done when:** les deux signets sont posés et l'on connaît le nombre de paragraphes à remplacer, les styles à réutiliser et les compteurs d'éléments.
**Produces:** le nom exact du style pour chaque rôle (corps, puce, sous-titre de chaque niveau, encadré), la police du corps et les compteurs.

### 2. Construire le nouveau plan
- Regrouper les idées par thème, rapprocher les phrases dispersées qui portent sur le même sujet et garder chaque exemple à côté de la notion qu'il illustre.
- Ajouter des sous-titres descriptifs, formulés avec les mots du cours.
- Réécrire ce qui est fautif, confus ou en style télégraphique. Garder mot pour mot les définitions, citations, formules et termes techniques.
- En mode léger, ne rien déplacer ni reformuler : corriger la langue et ajouter seulement sous-titres, puces, gras et italique.
- Corriger l'orthographe, la grammaire et la ponctuation. Le texte inséré par script échappe à la correction automatique de Word : écrire soi-même l'espace insécable (U+00A0) avant « : ; ? ! » et à l'intérieur des guillemets « », l'apostrophe ’ si le document l'emploie, et les majuscules accentuées (État, À).
- Énumérations en puces : un fragment introduit par « : » commence par une minuscule et finit par « ; », la dernière puce par « . » ; une phrase complète garde sa majuscule et son point.
- Gras pour la notion définie ou le concept clé, à sa première apparition dans la sous-partie, jamais pour une phrase entière. Italique pour les noms propres, dates, titres d'œuvres, mots étrangers (*Stück*) et locutions latines.
- **Rule :** ne jamais modifier le texte d'un titre existant ; signaler plutôt les erreurs qu'on y voit (ex. « LTI (1847) » au lieu de 1947). Un faux titre (paragraphe court en gras, sans point final, qui sert de titre) garde son texte mais reçoit le style de titre du niveau adapté ; le signaler.
- **Rule :** ne rien ajouter qui ne figure dans les notes. Un fait douteux (date, chiffre, attribution) reste tel quel dans le document et se signale dans le chat avec la correction probable. Un mot visiblement mal entendu se corrige et se signale (« des schtuk » → *Stück*). L'auteur probable d'une idée peut se suggérer dans le chat, jamais dans le document.
- Pour une partie longue (plus de trois sous-parties), annoncer le plan dans le chat avant d'écrire, une ligne par sous-titre.
**Done when:** chaque paragraphe d'origine a sa place dans le plan.

### 3. Insérer le nouveau contenu, contrôler, puis supprimer l'ancien
- Insérer une sous-partie par appel d'`execute_office_js` (une partie courte tient en un seul appel). Chaque paragraphe se place avec `insertParagraph("", "After")` sur le paragraphe qui précède `RcAncien` : `RcAncre` au départ, puis la dernière insertion. Ne jamais insérer « Before » sur l'ancien contenu, car le signet engloberait le nouveau paragraphe. Après la première insertion, vérifier que `RcAncien` commence toujours par le premier ancien paragraphe.
- Styles :
  - corps : `styleBuiltIn = Word.BuiltInStyleName.normal`, puis `font.bold = false` et `font.italic = false` sur le paragraphe, car le gras d'un titre déborde sur le paragraphe inséré après lui ;
  - puces : `style` = le style de puces relevé à l'étape 1, à défaut `"List Bullet"`, nom anglais accepté quelle que soit la langue de Word (« Liste à puces » en français) ;
  - sous-titres : `style` = le nom relevé sur un titre existant du niveau voulu, à défaut `styleBuiltIn = Word.BuiltInStyleName.heading2` (de `heading1` à `heading9`) ;
  - encadrés : leur `style` d'origine.
- **Rule :** `styleBuiltIn` n'accepte que les valeurs de `Word.BuiltInStyleName`, des identifiants anglais (`Normal`, `Heading1` à `Heading9`, `ListParagraph`, `Quote`…). Un nom localisé (« Titre 2 », « Liste à puces ») ou `ListBullet`, qui n'existe pas, fait échouer le script avec `InvalidArgument`. Tout autre style passe par `style`.
- Gras et italique : découper chaque paragraphe en segments (`**gras**`, `*italique*`) insérés un à un avec `insertText(t, "End")`, en fixant sur chaque segment `bold`, `italic` et la police, la taille et la couleur relevées à l'étape 1.
- Éléments comptés à l'étape 1 :
  - liens : réappliquer `hyperlink` sur le même texte dans le nouveau contenu ;
  - notes de bas de page : recréer chacune, avec son texte exact, par `insertFootnote` à la fin de la phrase concernée ;
  - tableaux, images, équations, champs (citations Zotero, renvois) et contrôles de contenu : ne pas les réécrire ; les copier tels quels à leur place dans le nouveau plan avec `getOoxml()` puis `insertOoxml(…, "After")` sur la plage du paragraphe précédent, et retirer le paragraphe vide qu'`insertOoxml` ajoute parfois ;
  - commentaires : la suppression de l'ancien contenu les effacerait ; demander avant de continuer.
- Contrôle, dans un seul `execute_office_js`, avant toute suppression : lire le texte de `RcAncien` et celui du nouveau contenu (de la fin de `RcAncre` au début de `RcAncien`), puis appeler `controle(ancien, nouveau)` (code ci-dessous). Chaque repère manquant est soit une correction voulue, à citer dans le compte rendu, soit un oubli, à réparer avant d'aller plus loin. Un nouveau texte de moins de 90 % des mots d'origine signale aussi un oubli. Comparer enfin les compteurs de l'étape 1.
- Supprimer l'ancien contenu seulement après ce contrôle : charger `RcAncien.paragraphs`, vérifier que leur nombre est celui relevé à l'étape 1, supprimer chaque paragraphe dans le même `sync` (les tableaux à part, avec `table.delete()`), puis retirer les deux signets avec `deleteBookmark`. Ne pas appeler `collapse_blank_paragraphs`, qui agit sur tout le document.
- **Rule :** si `execute_office_js` échoue pendant une insertion, des paragraphes ont pu être insérés malgré l'erreur. Relire la zone, retirer ces insertions partielles, corriger la cause, puis reprendre à la sous-partie interrompue. Rien ne se supprime de l'ancien contenu tant que tout n'est pas inséré et contrôlé.
- **Rule :** appliquer les styles de titre tels qu'ils sont définis dans le document. Si la numérotation obtenue prolonge à tort la séance précédente (ex. 1.1.6 sous une nouvelle séance), le signaler et demander avant de la retirer.
- **Rule :** un encadré ne doit jamais devenir un élément de liste. Si la relecture montre `isListItem = true`, appeler `detachFromList()` et rétablir son style.
**Done when:** le contrôle ne signale aucun oubli, l'ancien contenu et les signets ont disparu, il ne reste aucun `*` littéral (`search_doc_text`) et chaque puce a `isListItem = true`.

```js
// Repères qui doivent survivre à la réécriture : nombres et dates, citations
// entre guillemets, sigles et noms propres (majuscule hors début de phrase).
function controle(ancien, nouveau) {
  const norm = (s) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const reperes = (s) => {
    const t = norm(s.replace(/[\r\n\v\f]+/g, ". ")), r = new Set();
    for (const m of t.matchAll(/\d+(?:[.,]\d+)*/g)) r.add(m[0]);
    for (const m of t.matchAll(/«\s?([^»]+?)\s?»/g)) r.add(m[1]);
    for (const m of t.matchAll(/\p{Lu}[\p{L}-]*/gu)) {
      const avant = t.slice(Math.max(0, m.index - 2), m.index);
      const sigle = m[0].length > 1 && m[0] === m[0].toUpperCase();
      if (sigle || /['("[]$/.test(avant) || /^[^.!?…:«\s] $/.test(avant)) r.add(m[0]);
    }
    return [...r];
  };
  const mots = (s) => norm(s).split(" ").filter(Boolean).length;
  const n = norm(nouveau), tous = reperes(ancien);
  return { motsAvant: mots(ancien), motsApres: mots(nouveau), reperes: tous.length,
    manquants: tous.filter((x) => !n.includes(x)) };
}
```

### 4. Vérifier
- Appeler `verify_doc` : styles de la zone, puces continues, numérotation des sous-titres.
- Pour une partie longue, ou au moindre doute sur le rendu, appeler `verify_doc_visual` avec `page_hint` sur la partie. Dans Word pour le web, où il n'existe pas, relire les styles et les polices par script.
- Relire le début et la fin de la zone : ni paragraphe vide en trop, ni doublon, et le titre d'ancrage intact.
- Si un appel est interrompu ou si l'utilisateur signale une erreur, relire l'état réel du document avant de refaire quoi que ce soit : ne jamais relancer un script d'insertion sans vérifier qu'il n'a pas déjà été appliqué. Si l'utilisateur a annulé, repartir de l'état actuel. Si le travail s'arrête en route, retirer les signets `RcAncre` et `RcAncien`.
- Ne pas toucher au texte que l'utilisateur écrit hors de la cible. S'il modifie la cible pendant le travail, s'arrêter, relire et le prévenir.
**Done when:** le rendu est propre et sans doublon.

### 5. Compte rendu dans le chat
Un message court, en français, en puces à libellé gras, sans tableau et sans recopier le texte inséré. Omettre les puces sans objet.
- **Sous-parties** : les sous-titres créés, en liens de navigation vers le document ;
- **Regroupements** : ce qui a été déplacé ou rapproché ;
- **Listes** : les énumérations mises en puces ;
- **À vérifier** : les corrections incertaines, citées (« des schtuk » → *Stück*), et les faits douteux laissés tels quels, avec la correction probable ;
- **Titres** : les erreurs repérées, non corrigées, et les faux titres passés en style de titre ;
- **Contrôle** : le nombre de mots avant et après, les repères retrouvés (ex. 42 sur 42) et les éléments conservés (tableaux, images, notes, liens).

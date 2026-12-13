---
name: restructurer-cours
description: "Restructure une partie de cours dans Word (la sélection, ou une séance ou un chapitre désigné par son titre) : sous-titres, puces, gras et italique, langue et typographie corrigées, dates et noms faux corrigés après une recherche, sans supprimer aucune idée ni raccourcir. Repère aussi ce qu'une IA (ChatGPT, Claude, Copilot…) a déjà changé, ajouté ou perdu dans le cours. À utiliser dès qu'on demande de restructurer, réorganiser, réécrire, refaire, mettre au propre ou mettre en page une partie, une séance ou un chapitre de cours ou de notes, ou de vérifier ce qu'une IA y a modifié, même sans nommer le skill. Pas pour résumer ni pour faire une fiche de révision : le texte n'est jamais raccourci."
license: MIT
metadata:
  version: "1.4.0"
---

## When to use
Quand l'utilisateur demande de restructurer, réorganiser, réécrire, refaire, mettre au propre ou mettre en page une partie de cours : « restructure la partie sélectionnée », « réorganise la séance sur Foucault », « refais la partie sélectionnée », « fais de même pour la séance suivante ».

Aussi quand il demande ce qu'une IA a fait de son cours : « qu'est-ce que ChatGPT a changé dans cette partie ? », « repère ce que l'IA a ajouté ».

Pas pour résumer, faire une fiche ou un quiz : ce skill ne raccourcit jamais. Pas non plus pour corriger une phrase isolée : une correction directe suffit.

## Environment
Ce skill s'appuie sur les outils du complément Claude pour Word :
- `read_doc_section` pour lire une partie par son titre, avec `include_formatting: true` pour voir ses styles ;
- `search_doc_text` pour retrouver un titre ou vérifier qu'un texte a disparu ;
- `execute_office_js` pour poser les signets, repérer les traces d'IA, insérer, copier et supprimer ;
- `web_search`, et `web_fetch` pour ouvrir une page, pour vérifier une date, un nom ou un chiffre douteux avant de le corriger ;
- `verify_doc` pour un contrôle rapide des styles et des listes, `verify_doc_visual` pour le rendu (indisponible dans Word pour le web) ;
- `ask_user_question` pour lever une ambiguïté.

Le plan du document, la sélection et les modifications récentes de l'utilisateur sont fournis à chaque tour : inutile d'appeler `read_surface_context`.

Hors de Word, ces outils n'existent pas : le dire à l'utilisateur. Si un fichier .docx est fourni, produire une copie restructurée avec le skill docx, selon les mêmes règles, sans écraser l'original ; les fonctions du premier bloc de Code s'exécutent alors avec Node sur les paragraphes extraits. Sinon, rendre la partie restructurée dans le chat, en Markdown.

## Inputs
- `cible` : la sélection, étendue aux paragraphes entiers. Sans sélection, la partie nommée : son titre et tout son contenu jusqu'au titre suivant de même niveau ou de niveau supérieur. « La séance suivante » est la partie de même niveau qui suit la dernière traitée. Sans sélection ni partie nommée, demander laquelle avant toute modification.
- `mode` : complet par défaut (regrouper, réécrire, corriger, mettre en forme). Léger si l'utilisateur dit « sans réécrire », « garde l'ordre » ou « juste la mise en page » : l'ordre et la formulation restent, seules la langue et la mise en forme changent. Repérage si l'utilisateur veut seulement savoir ce qu'une IA a changé : lire la partie, faire l'étape 2, puis le compte rendu, sans poser de signet ni rien modifier.
- `version d'avant` (facultatif) : une copie plus ancienne du cours, jointe au chat (.docx ou PDF), ou le support du professeur.

## Goal
La partie ciblée est réécrite et réorganisée dans le document :
- **aucune idée n'est supprimée** et le texte n'est pas raccourci ;
- les définitions, citations, formules et termes techniques gardent la formulation du cours, celle que l'examen attend, et non celle d'une IA passée avant ;
- les dates, noms, titres d'œuvres et chiffres faux sont corrigés, chacun après une recherche, jamais de mémoire ;
- le texte des titres existants ne change pas, sauf pour corriger une de ces erreurs ;
- des sous-titres structurent la partie ;
- les énumérations sont en puces, les définitions et notions clés en **gras**, les noms propres, dates, titres d'œuvres et mots étrangers en *italique* ;
- la langue est corrigée dans un registre académique, sans emoji ;
- les tableaux, images, notes de bas de page, liens et citations bibliographiques sont conservés ;
- rien n'est ajouté qui ne figure dans les notes ; chaque correction de fait est citée dans le chat avec sa source, et ce qui n'a pas pu être vérifié y est signalé ;
- **le fichier ne garde aucune trace du travail** : ni signet, ni commentaire, ni propriété, ni partie XML, ni texte masqué, ni caractère invisible. Tout ce qui concerne le travail se dit dans le chat.

## Steps

### 1. Lire la cible, ses styles et ce qu'elle contient
- Chercher d'abord les signets `RcAncre` et `RcAncien`. S'ils existent, une passe précédente s'est interrompue : le nouveau texte partiel, placé entre le titre et `RcAncien`, double l'ancien. Le dire, retirer ce texte partiel et les signets, puis repartir de l'ancien contenu.
- Lire la cible : `read_doc_section` avec le titre de la partie et `include_formatting: true`, ou, pour une sélection, `context.document.getSelection().paragraphs` dans `execute_office_js`. Pour retrouver un titre par script, combiner son style et une sous-chaîne : le texte peut contenir des espaces doubles.
- Relever sur des paragraphes existants le nom exact (propriété `style`) de chaque style à réutiliser : titres (Titre 1/2/3), encadrés (ex. « Accentuation intense »), ainsi que la police, la taille et la couleur d'un paragraphe de corps (ex. Aptos 10, #000000). Pour les puces, relever le style **et** l'identifiant de liste (`paragraph.list.id`) d'une puce existante. Si une autre partie du document a déjà été restructurée, reprendre ses conventions : niveau des sous-titres, puces, usage du gras et de l'italique.
- Poser deux signets avec `insertBookmark` : `RcAncre` sur `getRange("Content")` du paragraphe qui précède le contenu à remplacer (en général le titre de la partie ; au tout début du document, un paragraphe vide à insérer, puis à retirer à la fin), `RcAncien` sur ce contenu, du premier au dernier paragraphe entier. `RcAncre` ne doit pas couvrir la marque de paragraphe, sinon il s'étend à tout ce qui s'insère ensuite et le contrôle compare l'ancien texte à du vide. Toute la suite retrouve la zone par `signet` (voir Code), jamais par la sélection : l'utilisateur peut cliquer ou écrire ailleurs pendant le travail.
- Si la cible contient déjà des titres, chacun reste en place. Traiter alors la cible bloc par bloc (un titre et son contenu), en reposant les deux signets pour chaque bloc.
- Lire le texte de `RcAncien` avec `lire` (voir Code). S'il contient des révisions en attente (`getTrackedChanges()`), `paragraph.text` colle le texte supprimé au texte ajouté (« nouvellerécente ») : seul `lire` donne le texte actuel.
- Compter dans `RcAncien` ce qu'une réécriture détruirait : tableaux, images (`inlinePictures`), notes de bas de page, commentaires (`getComments()`), champs (citations Zotero, renvois), liens (`getHyperlinkRanges()`) et contrôles de contenu.
- Avant la première modification d'un document, conseiller une fois, en une phrase et sans attendre de réponse, d'en garder une copie (**Fichier › Enregistrer une copie**) ou de vérifier l'historique des versions : c'est elle qui servira de version d'avant à la passe suivante.
- Si le suivi des modifications est actif, prévenir que l'ancien texte restera barré jusqu'à son acceptation, et ne pas le désactiver.
**Done when:** les deux signets sont posés et l'on connaît le texte de l'ancien contenu, le nombre de paragraphes à remplacer, les styles à réutiliser et les compteurs d'éléments.
**Produces:** le nom exact du style pour chaque rôle (corps, sous-titre de chaque niveau, encadré), l'identifiant de liste des puces, la police du corps et les compteurs.

### 2. Repérer ce qu'une IA a déjà changé
Une IA passée avant a pu reformuler une définition, inventer un exemple ou perdre une citation. Son texte n'est pas le cours. Chercher, dans cet ordre, la source la plus sûre :
1. **Cette conversation** : si la partie a déjà été traitée ici, le texte d'avant et le texte produit y figurent.
2. **Version d'avant jointe au chat** : en extraire la même partie.
3. **Révisions en attente** : `lire(plage, "Original")` rend le texte d'avant les révisions.
4. **Traces** : appeler `tracesIA` sur les paragraphes lus, et sur les adresses des liens. `residus` liste ce qui vient d'un chatbot presque à coup sûr (codes de citation, Markdown, phrase adressée à l'utilisateur) ; `parties` liste les parties dont les espaces sont ceux d'un texte collé depuis un chat ou une page web.

Avec un texte d'avant (cas 1 à 3), `controle(avant, actuel)` mesure ce que l'IA a fait : `manquants` = ce qu'elle a perdu, `ajoutes` = ce qu'elle a apporté. `ecarts(actuel, avant)` donne les lignes écrites ou modifiées depuis. **Le texte d'avant devient alors la source de la réécriture** ; le texte de l'IA ne sert que de plan. Un passage plus récent qui ne porte aucune trace d'IA vient sans doute de l'utilisateur : le garder avec la même valeur que les notes.

Sans texte d'avant, si `tracesIA` signale la cible, demander une fois par conversation, avec `ask_user_question`, si l'utilisateur a une version d'avant (copie du fichier, **Fichier › Informations › Historique des versions**, diaporama du cours). S'il n'en a pas, continuer avec le tableau ci-dessous.

| Dans le passage | Faire |
|---|---|
| Phrase de conversation, code de citation, Markdown, caractère invisible | Retirer. Pour un lien, retirer seulement `utm_source=chatgpt.com` ou l'équivalent. |
| Étiquette creuse (« Idée importante : », « À retenir : »), une phrase par paragraphe | Fondre dans des paragraphes suivis, en gardant l'idée. |
| Définition ou citation | Reprendre celle du texte d'avant, mot pour mot. Sans lui, la garder, sans ajouter de guillemets, et la signaler : « formulation peut-être due à l'IA, à comparer au cours ». |
| Nom, date, chiffre ou exemple sans écho ailleurs dans les notes | Garder et signaler : « ajout possible de l'IA ». Ne pas supprimer sans accord. |
| Tableau absent du texte d'avant | Le garder s'il compare vraiment des notions, en corrigeant ses cellules d'après le texte d'avant. Sinon, reprendre son contenu en phrases ou en puces. |
| Les notes et leur version par l'IA, l'une après l'autre | Fusionner à partir des notes, puis contrôler contre les deux. |

- **Rule :** une trace est un indice, pas une preuve, et l'absence de trace ne prouve rien : un texte d'IA retapé ou collé sans mise en forme n'en laisse pas. Écrire « semble venir d'une IA » et citer l'indice. Ne jamais conclure sur le style seul (phrases lisses, tirets, vocabulaire).
- **Rule :** si la partie a déjà été restructurée dans cette conversation et n'a pas changé depuis (`ecarts` vide), le dire et demander quoi changer. Si elle a seulement reçu des ajouts, les intégrer au plan existant sans tout refaire.
- En mode repérage, passer directement au compte rendu.
**Done when:** on sait quel texte fait foi pour chaque passage, et chaque perte ou ajout de l'IA est listé.

### 3. Construire le nouveau plan
- Regrouper les idées par thème, rapprocher les phrases dispersées qui portent sur le même sujet et garder chaque exemple à côté de la notion qu'il illustre.
- Ajouter des sous-titres descriptifs, formulés avec les mots du cours.
- Réécrire ce qui est fautif, confus ou en style télégraphique. Garder mot pour mot les définitions, citations, formules et termes techniques du texte qui fait foi.
- Rendre leur place aux éléments que l'IA précédente avait perdus (étape 2), dans la sous-partie concernée.
- En mode léger, ne rien déplacer ni reformuler : corriger la langue et ajouter seulement sous-titres, puces, gras et italique.
- Corriger l'orthographe, la grammaire et la ponctuation. Le texte inséré par script échappe à la correction automatique de Word : écrire soi-même l'espace insécable (U+00A0) avant « : ; ? ! » et à l'intérieur des guillemets « », l'apostrophe ’ si le document l'emploie, et les majuscules accentuées (État, À).
- Énumérations en puces : un fragment introduit par « : » commence par une minuscule et finit par « ; », la dernière puce par « . » ; une phrase complète garde sa majuscule et son point.
- Gras pour la notion définie ou le concept clé, à sa première apparition dans la sous-partie, jamais pour une phrase entière. Italique pour les noms propres, dates, titres d'œuvres, mots étrangers (*Stück*) et locutions latines.
- **Rule :** écrire comme les notes, avec leur vocabulaire et leur niveau de langue, pas comme un chatbot : pas de phrase qui annonce ou résume (« Il est important de noter que », « En somme »), pas d'étiquette en gras devant chaque puce, pas de tiret long entre deux propositions, pas de liste de trois pour faire nombre, pas de majuscule à chaque mot d'un sous-titre. Une phrase qui n'apporte rien de plus que les notes ne s'écrit pas.
- **Rule :** ne jamais modifier le texte d'un titre existant, sauf un sous-titre créé par ce skill dans la même conversation ou une erreur de fait vérifiée (règle suivante). Un faux titre (paragraphe court en gras, sans point final, qui sert de titre) garde son texte mais reçoit le style de titre du niveau adapté ; le signaler.
- **Rule :** corriger les erreurs de fait, après vérification. Relever dans la cible et dans ses titres les dates, prénoms, noms de famille, titres d'œuvres, lieux, sigles, chiffres et attributions qui semblent faux, mal orthographiés ou contradictoires d'un passage à l'autre. Au moindre doute, chercher avec `web_search` ; la mémoire sert à douter, jamais à corriger.
  - Corriger dans le document si deux sources fiables et indépendantes concordent (bibliothèque nationale, éditeur, université, institution, encyclopédie, article scientifique). Ne changer que l'élément faux, puis le citer dans le compte rendu avec la source.
  - Vérifier d'abord de quoi parle la note : une date peut être celle de la traduction, d'une réédition ou de l'enquête, et non de la première parution. Si elle est juste en ce sens, ne pas y toucher.
  - Sources en désaccord, rien de concluant, ou `web_search` indisponible : laisser tel quel et le signaler, sans proposer de correction comme certaine.
  - Dans une citation entre guillemets, ne rien corriger : signaler. Une thèse ou une interprétation du professeur n'est pas une erreur de fait.
  - Ne mettre dans la requête que le fait à vérifier, jamais un passage des notes ni un nom d'étudiant ou de professeur.
- **Rule :** ne rien ajouter qui ne figure dans les notes : la recherche corrige, elle n'enrichit pas. Un mot visiblement mal entendu se corrige et se signale (« des schtuk » → *Stück*). L'auteur probable d'une idée peut se suggérer dans le chat, jamais dans le document.
- Pour une partie longue (plus de trois sous-parties), annoncer le plan dans le chat avant d'écrire, une ligne par sous-titre.
**Done when:** chaque paragraphe d'origine a sa place dans le plan.

### 4. Insérer le nouveau contenu, contrôler, puis supprimer l'ancien
- Insérer d'abord un paragraphe vide, le tampon, après le titre d'ancrage (`insertParagraph("", "After")`, puis style de corps). Il sépare le nouveau contenu de l'ancien : sans lui, un tableau copié entre dans `RcAncien` et disparaît avec lui.
- Insérer une sous-partie par appel d'`execute_office_js` (une partie courte tient en un seul appel). Chaque paragraphe se place juste avant le tampon : `tampon().insertParagraph("", "Before")` (voir Code). Rappeler `tampon()` à chaque insertion : après un `insertOoxml`, une référence gardée désigne une cellule du tableau copié.
- Styles :
  - corps : `styleBuiltIn = Word.BuiltInStyleName.normal`, puis `font.bold = false` et `font.italic = false` sur le paragraphe, car le gras d'un titre déborde sur le paragraphe voisin ;
  - puces : style de corps, puis `attachToList(id, 0)` avec l'identifiant relevé à l'étape 1, ce qui reprend la puce du document. Si les puces du document viennent d'un style (« Liste à puces »), l'appliquer par `style`. Sans puce existante, `startNewList()` puis `setLevelBullet(0, Word.ListBullet.solid)` sur la première, et les suivantes par `attachToList` ;
  - sous-titres : `style` = le nom relevé sur un titre existant du niveau voulu, à défaut `styleBuiltIn = Word.BuiltInStyleName.heading2` (de `heading1` à `heading9`) ;
  - encadrés : leur `style` d'origine.
- **Rule :** `style` attend le nom affiché par Word, dans sa langue : « Liste à puces » dans un Word français, où `"List Bullet"` échoue. `styleBuiltIn` n'accepte que les valeurs de `Word.BuiltInStyleName`, des identifiants anglais (`Normal`, `Heading1` à `Heading9`, `Quote`…) ; `ListBullet` n'en fait pas partie. Une valeur refusée fait échouer le script avec `InvalidArgument`. « Paragraphe de liste » seul ne met pas de puce.
- Gras et italique : découper chaque paragraphe en segments (`**gras**`, `*italique*`) insérés un à un avec `insertText(t, "End")`, en fixant sur chaque segment `bold`, `italic` et la police, la taille et la couleur relevées à l'étape 1.
- Éléments comptés à l'étape 1 :
  - liens : réappliquer `hyperlink` sur le même texte dans le nouveau contenu ;
  - notes de bas de page : recréer chacune, avec son texte exact, par `insertFootnote` à la fin de la phrase concernée ;
  - tableaux, images, équations, champs (citations Zotero, renvois) et contrôles de contenu : ne pas les réécrire ; les copier tels quels à leur place dans le nouveau plan avec `getOoxml()` puis `insertOoxml(…, "After")` sur `getRange("Whole")` du paragraphe précédent, puis relire la zone et retirer le paragraphe vide qu'`insertOoxml` ajoute parfois ;
  - commentaires : la suppression de l'ancien contenu les effacerait ; demander avant de continuer.
- Contrôle, dans un seul `execute_office_js`, avant toute suppression : lire l'ancien contenu avec `lire` et le nouveau avec `lireNouveau`, les passer par `enTexte`, puis appeler `controle(source, nouveau)`, où `source` est l'ancien contenu, plus le texte d'avant s'il y en a un.
  - `manquants` : chaque repère est soit une correction voulue (langue, ou fait vérifié avec sa source), à citer dans le compte rendu, soit un oubli, à réparer avant d'aller plus loin.
  - `ajoutes` : chaque repère absent de la source est soit une correction voulue, à citer aussi, soit une invention, à retirer.
  - `tracesIA` sur les paragraphes de `lireNouveau` doit rendre `residus` et `parties` vides. Sinon, corriger le passage : Markdown, caractère invisible ou espace de collage.
  - Un nouveau texte de moins de 90 % des mots d'origine signale un oubli, sauf si l'étape 2 a retiré des doublons ou des étiquettes.
  - Comparer enfin les compteurs de l'étape 1.
- Supprimer l'ancien contenu seulement après ce contrôle : charger `RcAncien`, vérifier que son nombre de paragraphes est celui relevé à l'étape 1, puis, dans le même `sync`, supprimer ses tableaux (`table.delete()`), ses paragraphes hors tableau (`tableNestingLevel` à 0) et le tampon. Retirer les deux signets avec `deleteBookmark`, puis relire la zone : une suppression peut échouer sans erreur. Ne pas appeler `collapse_blank_paragraphs`, qui agit sur tout le document.
- **Rule :** si `execute_office_js` échoue pendant une insertion, des paragraphes ont pu être insérés malgré l'erreur. Relire la zone, retirer ces insertions partielles (entre le titre et le tampon), corriger la cause, puis reprendre à la sous-partie interrompue. Rien ne se supprime de l'ancien contenu tant que tout n'est pas inséré et contrôlé.
- **Rule :** appliquer les styles de titre tels qu'ils sont définis dans le document. Si la numérotation obtenue prolonge à tort la séance précédente (ex. 1.1.6 sous une nouvelle séance), le signaler et demander avant de la retirer.
- **Rule :** un encadré ne doit jamais devenir un élément de liste. Si la relecture montre `isListItem = true`, appeler `detachFromList()` et rétablir son style.
**Done when:** le contrôle ne signale ni oubli ni invention, l'ancien contenu, le tampon et les signets ont disparu, il ne reste aucun `*` littéral (`search_doc_text`) et chaque puce a `isListItem = true`.

### 5. Vérifier
- Appeler `verify_doc` : styles de la zone, puces continues, numérotation des sous-titres.
- Pour une partie longue, ou au moindre doute sur le rendu, appeler `verify_doc_visual` avec `page_hint` sur la partie. Dans Word pour le web, où il n'existe pas, relire les styles et les polices par script.
- Relire le début et la fin de la zone : ni paragraphe vide en trop, ni doublon, et le titre d'ancrage intact.
- Si la partie finit le document, Word garde un paragraphe vide que `delete()` ne retire pas. Supprimer alors la plage qui va de la fin du dernier paragraphe à la fin du vide : `dernier.getRange("Content").getRange("End").expandTo(vide.getRange("Whole")).delete()`.
- Corriger maintenant, signets retirés, les erreurs de fait vérifiées dans les titres existants : `titre.search("1847").getFirst().insertText("1947", "Replace")` garde le style et la numérotation. Si le document a un sommaire, dire à l'utilisateur de le mettre à jour (clic droit, **Mettre à jour les champs**).
- Vérifier qu'il ne reste ni `RcAncre`, ni `RcAncien` : `signet(nom)` doit rendre `isNullObject` pour les deux. N'écrire dans le document aucune note sur le travail, y compris dans un commentaire ou une propriété.
- Si un appel est interrompu ou si l'utilisateur signale une erreur, relire l'état réel du document avant de refaire quoi que ce soit : ne jamais relancer un script d'insertion sans vérifier qu'il n'a pas déjà été appliqué. Si l'utilisateur a annulé, repartir de l'état actuel. Si le travail s'arrête en route, retirer le tampon et les signets `RcAncre` et `RcAncien`.
- Ne pas toucher au texte que l'utilisateur écrit hors de la cible. S'il modifie la cible pendant le travail, s'arrêter, relire et le prévenir.
**Done when:** le rendu est propre, sans doublon, et le document ne contient que le cours.

### 6. Compte rendu dans le chat
Un message court, en français, en puces à libellé gras, sans tableau et sans recopier le texte inséré. Omettre les puces sans objet.
- **Passage d'une IA** : les parties concernées, l'indice, ce qu'elle avait perdu et qui a été rétabli, ce qu'elle semble avoir ajouté. En mode repérage, finir par ce que le skill peut faire ensuite (restaurer depuis la version d'avant, restructurer) ;
- **Sous-parties** : les sous-titres créés, en liens de navigation vers le document ;
- **Regroupements** : ce qui a été déplacé ou rapproché ;
- **Listes** : les énumérations mises en puces ;
- **Faits corrigés** : chaque date, nom ou chiffre changé, titres compris, sous la forme « 1847 → 1947 », avec un lien vers la source ;
- **À vérifier** : les faits douteux laissés tels quels et la raison (sources en désaccord, rien trouvé, recherche indisponible, citation), et les mots mal entendus corrigés (« des schtuk » → *Stück*) ;
- **Titres** : les faux titres passés en style de titre ;
- **Contrôle** : le nombre de mots avant et après, les repères retrouvés (ex. 42 sur 42), aucun repère ajouté, et les éléments conservés (tableaux, images, notes, liens).

Si l'utilisateur veut revenir à l'ancien texte : Ctrl+Z, l'historique des versions ou sa copie. À défaut, réinsérer le texte lu à l'étape 1, encore présent dans la conversation, en prévenant que la mise en forme d'origine n'y est pas.

S'il va rendre ou partager le fichier, lui indiquer **Fichier › Informations**, bouton **Vérifier…**, puis **Inspecter le document** : Word peut y noter le nom du volet de complément ouvert, et l'inspecteur le retire (**Compléments du volet Office**). Le faire sur une copie, en ne cochant que les rubriques voulues.

## Code
À recopier tel quel dans `execute_office_js`, avec les seules fonctions utiles à l'appel : `controle` a besoin de `cle`, `CHIFFRES` et `reperes` ; `ecarts` a besoin de `cle`.

```js
// Clé de comparaison, sans casse, accents ni ponctuation : une correction ne passe pas pour une perte.
const cle = (s) => " " + s.replace(/\b\d{1,3}(?:[ \u00A0\u202F]\d{3})+\b/g, (m) => m.replace(/\D/g, ""))
  .normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae")
  .replace(/\b([ivx]+|\d+) ?i?eme\b/g, "$1e").replace(/\d(?=\p{L})|\p{L}(?=\d)/gu, "$& ").replace(/[^\p{L}\d]+/gu, " ").trim() + " ";
const CHIFFRES = ["zero", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];

// Repères d'un texte : nombres et dates, citations, sigles et noms propres hors début de phrase.
function reperes(texte) {
  const r = new Map(), garder = (x) => cle(x).trim() && r.set(cle(x), x.trim());
  for (const brut of texte.split(/[\r\n\v\f]+/)) {
    const p = brut.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
    for (const m of p.matchAll(/\b\d{1,3}(?: \d{3})+\b|\d+(?:[.,]\d+)*/g)) garder(m[0]);
    for (const m of p.matchAll(/«([^»]+)»|“([^”]+)”|"([^"]+)"/g)) garder(m[1] || m[2] || m[3]);
    const nb = (re) => (p.match(re) || []).length;
    if (p.split(" ").length > 2 && nb(/\p{Lu}/gu) > nb(/\p{Ll}/gu)) continue; // titre en capitales
    for (const m of p.matchAll(/\p{Lu}[\p{L}-]+/gu)) {
      const avant = p.slice(Math.max(0, m.index - 2), m.index);
      if (m[0] === m[0].toUpperCase() || /['("“[]$/.test(avant) || /^[^.!?…:«#\s] $/.test(avant)) garder(m[0]);
    }
  }
  return r;
}

// Ce que `nouveau` a perdu (manquants) et ce qu'il apporte (ajoutes) par rapport à `source`.
function controle(source, nouveau) {
  const mots = (s) => s.split(/\s+/).filter(Boolean).length;
  const absents = (r, texte) => {
    const t = cle(texte);
    return [...r].filter(([k]) => !t.includes(k) && !t.includes(` ${CHIFFRES[k.trim()]} `)).map(([, x]) => x);
  };
  const r = reperes(source);
  return { motsAvant: mots(source), motsApres: mots(nouveau), reperes: r.size,
    manquants: absents(r, nouveau), ajoutes: absents(reperes(nouveau), source) };
}

// Lignes de `a` absentes de `b` : ce qui a été écrit ou modifié depuis.
const ecarts = (a, b) => {
  const connues = new Set(b.split(/[\r\n]+/).map(cle));
  return a.split(/[\r\n]+/).filter((l) => cle(l).trim() && !connues.has(cle(l)));
};

// Traces d'un passage par une IA dans les paragraphes rendus par `lire`.
function tracesIA(paras) {
  const CODE = /contentReference|oaicite|oai_citation|attributableIndex|turn\d+(?:search|news|image|file|view|fetch)\d+|\[cite(?:_start)?[:\]]|\[span_\d+\]|grok[-_](?:card|render)|\[(?:attached_file|web):\d+\]|【\d+†|:::\s?(?:writing|écriture)|utm_source=(?:chatgpt|openai|copilot)|referrer=grok|[\uE200-\uE2FF]/i;
  const MARKDOWN = /\*\*[^*\s][^*]*\*\*|^#{1,6} |^`{3}|^-{3,}$|\]\(https?:/;
  const CHAT = /^(?:bien sûr\s?[,!]|voici (?:une|la|le|ta|ton|votre) (?:\S+ )?(?:version|texte|partie|cours|résumé|reformulation|restructuration|synthèse|fiche)|souhait(?:es|ez)-(?:tu|vous) que je|(?:veux-tu|voulez-vous) que je|si (?:tu veux|vous voulez|tu le souhaites|vous le souhaitez), je peux|en tant qu['’]ia)/i;
  const residus = [], parties = [];
  let partie;
  const ouvrir = (titre) => parties.push(partie = { titre, vue: false, espaceDebut: false, pucesCollees: 0 });
  ouvrir("(début)");
  paras.forEach(({ text, titre, puce }, i) => {
    const t = text.trim();
    if (!t) return;
    const motif = CODE.test(t) ? "code de chatbot" : MARKDOWN.test(t) ? "Markdown" : CHAT.test(t) ? "phrase de conversation"
      : /[\u200B\u2060\uFEFF]/.test(t) ? "caractère invisible" : "";
    if (motif) residus.push({ i, motif, extrait: t.slice(0, 80) });
    if (titre) return ouvrir(t);
    if (!partie.vue && /^[ \u00A0]/.test(text)) partie.espaceDebut = true;
    if (puce && /[;.,][ \u00A0]+$/.test(text)) partie.pucesCollees++;
    partie.vue = true;
  });
  return { residus, parties: parties.filter((p) => p.espaceDebut || p.pucesCollees > 1)
    .map(({ titre, espaceDebut, pucesCollees }) => ({ titre, espaceDebut, pucesCollees })) };
}
```

Zone de travail :

```js
const signet = (nom) => context.document.getBookmarkRangeOrNullObject(nom);
const tampon = () => signet("RcAncien").paragraphs.getFirst().getPrevious();

// Paragraphes d'une plage : texte actuel, ou texte d'avant les révisions en attente avec "Original".
async function lire(plage, version = "Current") {
  const ps = plage.paragraphs;
  ps.load("items/styleBuiltIn,items/isListItem");
  await context.sync();
  const textes = ps.items.map((p) => p.getReviewedText(version));
  await context.sync();
  return ps.items.map((p, i) => ({ text: textes[i].value.replace(/[\r\t]$/, ""),
    titre: /^(Heading|Title|Subtitle)/.test(p.styleBuiltIn), puce: p.isListItem }));
}
// Nouveau contenu, sans le titre d'ancrage ni le tampon.
const lireNouveau = async () =>
  (await lire(signet("RcAncre").getRange("End").expandTo(signet("RcAncien").getRange("Start")))).slice(1, -1);
const enTexte = (paras) => paras.map((p) => (p.titre ? "# " : "") + p.text).join("\n");
```

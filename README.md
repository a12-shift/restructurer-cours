# restructurer-cours

Skill Claude pour **Word** : il réécrit et réorganise une partie de cours (sous-titres, puces, **gras** et *italique*, langue corrigée) **sans supprimer aucune idée** ni modifier les titres existants.

**[Télécharger restructurer-cours.zip](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip)**, puis suivez les trois étapes ci-dessous.

## Nouveautés de la version 1.2.0

- **Contrôle avant suppression** : l'ancien texte n'est supprimé qu'une fois vérifié que ses nombres, dates, noms propres, sigles et citations se retrouvent tous dans la nouvelle version.
- **Vous pouvez continuer à écrire** ailleurs dans le document pendant que Claude travaille : la zone traitée est repérée par deux signets, et non plus par la sélection.
- **Insertion sous-partie par sous-partie** : la progression se voit dans le document et les longues parties échouent moins.
- **Rien ne se perd** : tableaux, images, notes de bas de page, liens et citations Zotero sont conservés. S'il y a des commentaires, Claude demande avant de continuer.
- **Formulation du cours respectée** : définitions, citations et termes techniques restent mot pour mot. Une date ou un chiffre douteux est signalé dans le chat au lieu d'être « corrigé ».
- **Typographie française** du texte inséré : espaces insécables, apostrophe typographique, majuscules accentuées.
- **Mode léger** : « sans réécrire » ou « juste la mise en page » garde l'ordre et la formulation. « Mets au propre » déclenche aussi le skill.
- **Faux titres** (paragraphes en gras qui servent de titre) passés en style de titre, sans changer leur texte, pour qu'ils apparaissent dans le volet de navigation.
- **Compte rendu chiffré** : nombre de mots avant et après, repères retrouvés.

## Installation dans Word

### Avant de commencer

- Un abonnement Claude **Pro, Max, Team ou Enterprise**.
- Le complément **Claude** installé dans Word : ouvrez la fiche [Claude for Microsoft 365 sur Microsoft AppSource](https://marketplace.microsoft.com/en-us/product/office/WA200010725?tab=Overview), cliquez sur **Get it now**, puis connectez-vous à votre compte Claude dans Word.
- Word Microsoft 365 sur Windows ou Mac, ou Word sur le web. Word 2016 ou 2019, Word sur iPad et Word sur Android ne sont pas pris en charge.
- Dans les paramètres de claude.ai, l'option **Code execution and file creation** (ou **Create and edit files**) doit être activée : les skills en ont besoin.
- Avec un compte Team ou Enterprise (université, entreprise), l'administrateur de l'organisation doit avoir autorisé les skills. Si l'option d'import n'apparaît pas, demandez-lui.

### 1. Télécharger le skill

Cliquez sur **[restructurer-cours.zip](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip)**. Gardez le fichier tel quel : **ne le décompressez pas**.

> N'utilisez pas le bouton vert **Code › Download ZIP** de GitHub. L'archive obtenue contient un dossier `restructurer-cours-main` dont le nom ne correspond pas à celui du skill, et Claude peut la refuser.

> Sur Mac, Safari peut décompresser le fichier automatiquement. Dans ce cas, téléchargez-le avec Chrome ou Firefox, ou décochez **Ouvrir les fichiers fiables après téléchargement** (Safari › Réglages › Général), puis téléchargez-le à nouveau. Ne recompressez pas vous-même le dossier.

### 2. Importer le skill dans Claude

1. Ouvrez [claude.ai/customize/skills](https://claude.ai/customize/skills) (menu **Customize › Skills**).
2. Cliquez sur **+**, puis sur **Create skill › Upload a skill**.
3. Choisissez le fichier `restructurer-cours.zip`.
4. Vérifiez que l'interrupteur à côté de **restructurer-cours** est activé.

Le skill est enregistré sur votre compte Claude : il est disponible dans Word sur tous vos ordinateurs.

### 3. L'utiliser dans Word

1. Ouvrez votre cours dans Word, puis le volet Claude (onglet **Accueil**, bouton **Claude** ou **Compléments**).
2. Sélectionnez la partie à restructurer, ou ne sélectionnez rien et nommez-la dans votre demande.
3. Écrivez par exemple :
   - « Restructure la partie sélectionnée » ;
   - « Réorganise la séance sur Foucault » ;
   - « Mets au propre la séance 3, sans réécrire » ;
   - « Fais de même pour la séance suivante ».

Vous pouvez aussi taper `/` dans le volet et choisir **restructurer-cours**.

Claude réécrit la partie directement dans le document, puis résume dans le chat ce qu'il a fait : sous-parties créées, regroupements, listes ajoutées, points à vérifier, erreurs repérées dans les titres et résultat du contrôle.

> Si le document est enregistré sur OneDrive ou SharePoint, **Fichier › Informations › Historique des versions** permet de revenir à l'état d'avant. Sinon, enregistrez une copie avant de restructurer une longue partie. Ctrl+Z (Cmd+Z sur Mac) annule la dernière modification.

### Autre méthode : importer le skill depuis le complément

Dans le volet Claude de Word, cliquez sur le bouton **+** sous la zone de saisie, ouvrez **Skills** et importez `restructurer-cours.zip`.

Un skill importé de cette façon n'est enregistré **que sur cet ordinateur**, et il peut disparaître après certaines mises à jour de Microsoft 365 sous Windows. Pour le conserver, survolez-le dans le menu **Skills** et cliquez sur l'icône en forme de nuage (**Save to claude.ai**). La méthode de l'étape 2 reste préférable.

## Mettre à jour le skill

1. Téléchargez la dernière version : [restructurer-cours.zip](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip). La liste des versions se trouve dans les [Releases](https://github.com/a12-shift/restructurer-cours/releases).
2. Dans [Customize › Skills](https://claude.ai/customize/skills), supprimez l'ancienne version (menu **…** › **Delete**).
3. Importez le nouveau fichier comme à l'étape 2.

## En cas de problème

- **Le fichier est refusé à l'import** : importez le `restructurer-cours.zip` téléchargé depuis le lien ci-dessus, sans l'avoir décompressé ni recompressé.
- **Le skill n'apparaît pas dans Word** : vérifiez que son interrupteur est activé dans [Customize › Skills](https://claude.ai/customize/skills) et que l'option **Code execution and file creation** est active, puis fermez et rouvrez le volet Claude.
- **Claude ne lance pas le skill de lui-même** : tapez `/` dans le volet et choisissez **restructurer-cours**, ou commencez votre demande par « Restructure ».
- **Le skill a disparu après une mise à jour de Windows** : cela concerne les skills importés depuis le complément. Réimportez-le depuis claude.ai (étape 2). Voir la [note d'Anthropic](https://claude.com/docs/office-agents/data-storage#chat-history-and-skills-missing-after-a-microsoft-365-update-on-windows).
- **Claude signale des repères manquants** : avant de supprimer l'ancien texte, le skill vérifie que ses nombres, dates, noms propres, sigles et citations sont tous dans la nouvelle version. Un repère manquant est soit une correction voulue, citée dans le compte rendu, soit un oubli, que Claude répare avant de continuer.
- **Des signets RcAncre ou RcAncien restent dans le document** : ils repèrent la zone pendant le travail et sont retirés à la fin. Après une interruption, demandez à Claude de les retirer, ou supprimez-les dans **Insertion › Signet**. Ils ne s'impriment pas.
- **Claude demande avant de continuer à cause de commentaires** : réécrire la partie effacerait les commentaires qu'elle contient. Répondez-lui, ou traitez d'abord les commentaires.
- **Erreur `InvalidArgument` sur `styleBuiltIn` pendant la restructuration** : ce bug des versions 1.1.1 et antérieures est corrigé depuis la 1.1.2. [Mettez le skill à jour](#mettre-à-jour-le-skill), puis demandez à Claude de relire la partie : des paragraphes ont pu être insérés en partie avant l'erreur.
- **Claude indique que les outils Word ne sont pas disponibles** : la demande a été faite hors de Word (claude.ai, Claude Code). Ouvrez le document dans Word avec le complément. Sinon, Claude rend le texte restructuré dans le chat, ou une copie restructurée si vous lui donnez le fichier .docx.

## Ce que fait le skill

Le skill cible soit la sélection, soit une partie désignée par son titre : le titre et tout son contenu jusqu'au titre suivant de même niveau. Il procède en cinq étapes :

1. **Lecture** de la partie, de ses styles (puces, titres, encadrés, police du corps) et de ce qu'elle contient (tableaux, images, notes, liens, commentaires), puis pose de deux signets qui repèrent la zone.
2. **Nouveau plan** : regroupement des idées par thème, sous-titres descriptifs, langue corrigée, énumérations en puces.
3. **Insertion** du nouveau contenu sous-partie par sous-partie, **contrôle** des repères, puis suppression de l'ancien contenu.
4. **Vérification** du rendu : styles, puces, numérotation, absence de doublons.
5. **Compte rendu** court dans le chat.

Règles principales :

- aucune idée n'est supprimée et le texte n'est pas raccourci ;
- les définitions, citations et termes techniques gardent la formulation du cours ;
- le texte des titres existants n'est jamais modifié (les erreurs repérées sont signalées dans le chat) ;
- aucun fait absent des notes n'est ajouté ; un fait douteux est signalé, pas corrigé ;
- tableaux, images, notes de bas de page, liens et citations sont conservés ;
- les encadrés ne deviennent jamais des éléments de liste.

Le skill utilise les outils du complément Claude pour Word : `read_doc_section`, `search_doc_text`, `execute_office_js`, `verify_doc`, `verify_doc_visual` et `ask_user_question`. Toutes les instructions se trouvent dans [`SKILL.md`](SKILL.md).

## Bien réviser après la restructuration

Un cours bien rangé se relit mieux, mais relire ne suffit pas pour retenir. Dans la synthèse de [Dunlosky et al. (2013)](https://journals.sagepub.com/doi/10.1177/1529100612453266), relire et surligner font partie des techniques les moins efficaces, et se tester et espacer ses révisions, des plus efficaces. Une [expérience de Cambridge University Press & Assessment et Microsoft Research (2025)](https://www.sciencedirect.com/science/article/pii/S0360131525002829) sur 405 élèves va dans le même sens : ceux qui prenaient leurs propres notes comprenaient et retenaient mieux que ceux qui s'appuyaient seulement sur un assistant d'IA.

Après la restructuration, relisez donc la partie et vérifiez les points signalés dans le compte rendu, puis transformez-la en questions (fiches, Anki, quiz) plutôt que de la relire.

## Pour les développeurs

### Installer dans Claude Code

```bash
git clone https://github.com/a12-shift/restructurer-cours.git ~/.claude/skills/restructurer-cours
```

### Tester

`node --test tests/controle.test.mjs` (Node 20 ou plus) teste la fonction de contrôle des repères telle qu'elle est écrite dans `SKILL.md`.

### Publier une nouvelle version

1. Modifiez `SKILL.md` et augmentez `metadata.version` dans l'en-tête (par exemple `1.2.0` → `1.3.0`).
2. Poussez sur `main`. Le workflow [`skill.yml`](.github/workflows/skill.yml) lance les tests, valide le skill avec [`skills-ref`](https://github.com/agentskills/agentskills/tree/main/skills-ref), construit `restructurer-cours.zip` et publie la release `v1.3.0`. Le lien de téléchargement pointe alors automatiquement vers cette version.

Pour construire l'archive en local : `python tools/build_zip.py` produit `dist/restructurer-cours.zip`.

## Licence

[MIT](LICENSE) : vous pouvez utiliser, modifier et partager ce skill librement, à condition de conserver la mention de copyright et le texte de la licence.

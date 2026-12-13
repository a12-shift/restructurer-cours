# Installer restructurer-cours dans Word

## Avant de commencer

- Un abonnement Claude Pro, Max, Team ou Enterprise.
- Word Microsoft 365 sur Windows ou Mac, ou Word sur le web. Word 2016 ou 2019, Word sur iPad et Word sur Android ne sont pas pris en charge.
- Le complément Claude dans Word : ouvrez la fiche [Claude for Microsoft 365](https://marketplace.microsoft.com/en-us/product/office/WA200010725?tab=Overview), cliquez sur **Get it now**, puis connectez-vous à votre compte Claude dans Word.
- Dans les paramètres de claude.ai, l'option **Code execution and file creation** (ou **Create and edit files**) activée : les skills en ont besoin.
- Avec un compte Team ou Enterprise (université, entreprise), l'administrateur de l'organisation doit avoir autorisé les skills. Si l'option d'import n'apparaît pas, demandez-lui.

## 1. Télécharger le skill

Cliquez sur [restructurer-cours.zip](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip) et gardez le fichier tel quel, sans le décompresser.

> [!WARNING]
> N'utilisez pas le bouton vert **Code › Download ZIP** de GitHub. L'archive obtenue contient un dossier `restructurer-cours-main`, dont le nom ne correspond pas à celui du skill, et Claude peut la refuser.

Sur Mac, Safari peut décompresser le fichier tout seul. Téléchargez-le alors avec Chrome ou Firefox, ou décochez **Ouvrir les fichiers fiables après téléchargement** (Safari › Réglages › Général) et recommencez. Ne recompressez pas le dossier vous-même.

## 2. L'importer dans Claude

1. Ouvrez [claude.ai/customize/skills](https://claude.ai/customize/skills) (menu **Customize › Skills**).
2. Cliquez sur **+**, puis sur **Create skill › Upload a skill**.
3. Choisissez `restructurer-cours.zip`.
4. Vérifiez que l'interrupteur à côté de **restructurer-cours** est activé.

Le skill est enregistré sur votre compte Claude : vous le retrouvez dans Word sur tous vos ordinateurs.

## 3. L'utiliser dans Word

1. Ouvrez votre cours, puis le volet Claude (onglet **Accueil**, bouton **Claude** ou **Compléments**).
2. Gardez une copie du document, ou vérifiez que l'historique des versions est actif (OneDrive, SharePoint). Elle vous permettra de revenir en arrière et servira de point de comparaison à la passe suivante.
3. Sélectionnez la partie à restructurer, ou nommez-la dans votre demande, puis écrivez par exemple « Restructure la partie sélectionnée ».

Vous pouvez aussi taper `/` dans le volet et choisir **restructurer-cours**.

Claude réécrit la partie dans le document, puis résume dans le chat ce qu'il a fait et ce qu'il vous reste à vérifier. Ctrl+Z (Cmd+Z sur Mac) annule la dernière modification.

## Mettre à jour

1. Téléchargez la [dernière version](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip).
2. Dans [Customize › Skills](https://claude.ai/customize/skills), supprimez l'ancienne (menu **…** › **Delete**).
3. Importez le nouveau fichier comme à l'étape 2.

## Importer depuis le volet de Word

Dans le volet Claude, le bouton **+** sous la zone de saisie ouvre un menu **Skills** où vous pouvez aussi importer le zip. Le skill n'est alors enregistré que sur cet ordinateur, et il peut disparaître après certaines mises à jour de Microsoft 365 sous Windows. Pour le garder, survolez-le dans le menu **Skills** et cliquez sur le nuage (**Save to claude.ai**).

## Dans Claude Code

```bash
git clone https://github.com/a12-shift/restructurer-cours.git ~/.claude/skills/restructurer-cours
```

Hors de Word, le skill travaille sur une copie du .docx que vous lui donnez, ou rend le texte dans le chat.

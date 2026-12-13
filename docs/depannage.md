# Dépannage

## À l'installation

**Le fichier est refusé à l'import.** Reprenez le [zip de la dernière version](https://github.com/a12-shift/restructurer-cours/releases/latest/download/restructurer-cours.zip), sans le décompresser ni le recompresser.

**Le skill n'apparaît pas dans Word.** Vérifiez que son interrupteur est activé dans [Customize › Skills](https://claude.ai/customize/skills) et que l'option **Code execution and file creation** est active, puis fermez et rouvrez le volet Claude.

**Claude ne lance pas le skill de lui-même.** Tapez `/` dans le volet et choisissez **restructurer-cours**, ou commencez votre demande par « Restructure ».

**Le skill a disparu après une mise à jour de Windows.** Cela touche les skills importés depuis le volet de Word. Réimportez-le depuis claude.ai. Anthropic en parle dans [sa documentation](https://claude.com/docs/office-agents/data-storage#chat-history-and-skills-missing-after-a-microsoft-365-update-on-windows).

**Claude dit que les outils Word ne sont pas disponibles.** La demande a été faite hors de Word, sur claude.ai par exemple. Ouvrez le document dans Word avec le complément.

## Pendant la restructuration

**Claude signale des repères manquants.** C'est le contrôle normal avant suppression de l'ancien texte. Un repère manquant est soit une correction voulue, citée dans le compte rendu, soit un oubli qu'il répare avant de continuer.

**Claude demande avant de continuer à cause de commentaires.** Réécrire la partie effacerait les commentaires qu'elle contient. Répondez-lui, ou traitez-les d'abord.

**Des signets `RcAncre` ou `RcAncien` restent dans le document.** Le travail a été interrompu. Demandez à Claude de les retirer, ou supprimez-les dans **Insertion › Signet**.

**Erreur `InvalidArgument` sur `styleBuiltIn`.** Ce bug est corrigé depuis la 1.1.2. [Mettez le skill à jour](installation.md#mettre-à-jour), puis demandez à Claude de relire la partie : des paragraphes ont pu être insérés avant l'erreur.

## Sur le repérage des passages d'IA

**Claude dit qu'une partie semble venir d'une IA, et c'est faux.** C'est un indice, pas une preuve : un texte copié d'une page web laisse les mêmes espaces qu'un texte copié d'un chat. Dites-lui que le texte est de vous, il le traitera comme vos notes.

**Une partie réécrite par une IA n'est pas repérée.** Un texte retapé, ou collé sans mise en forme, ne laisse aucun indice. Dites-le à Claude ou joignez une version plus ancienne du cours.

Votre problème n'est pas dans la liste ? [Ouvrez une issue](https://github.com/a12-shift/restructurer-cours/issues/new/choose).

# Participer

Les retours les plus utiles sont les cas où le skill se trompe : une idée perdue, un style mal repris, une erreur dans Word. Ouvrez une [issue](https://github.com/a12-shift/restructurer-cours/issues/new/choose) avec un court extrait, sans nom ni donnée personnelle.

## Modifier le skill

Tout le comportement est dans [`SKILL.md`](SKILL.md), code compris. Les tests extraient les fonctions de ce fichier et les exécutent telles quelles (Node 20 ou plus) :

```bash
node --test
```

Pour construire l'archive : `python tools/build_zip.py` crée `dist/restructurer-cours.zip`.

Les tests ne remplacent pas un essai dans Word. La plupart des bugs corrigés en 1.3.0 ne se voyaient que là : essayez toujours sur une copie d'un vrai cours.

## Publier une version

1. Augmentez `metadata.version` dans l'en-tête de `SKILL.md`.
2. Ajoutez la section correspondante dans [`CHANGELOG.md`](CHANGELOG.md) : elle devient le texte de la release.
3. Poussez sur `main`. Le workflow [`skill.yml`](.github/workflows/skill.yml) lance les tests, valide le skill avec [`skills-ref`](https://github.com/agentskills/agentskills/tree/main/skills-ref), construit le zip et publie la release.

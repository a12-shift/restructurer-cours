// Teste la fonction `controle` telle qu'elle est écrite dans SKILL.md :
// le bloc de code est extrait du fichier, pour que le test suive le skill.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const skill = readFileSync(new URL("../SKILL.md", import.meta.url), "utf8");
const bloc = skill.match(/```js\r?\n([\s\S]*?function controle[\s\S]*?)```/);
assert.ok(bloc, "SKILL.md doit contenir le bloc ```js de la fonction controle");
const controle = new Function(`${bloc[1]}\nreturn controle;`)();

// Notes prises en cours, telles que l'étudiant les a tapées.
const ancien = [
  "klemperer est un philologue allemand juif, il a tenu un journal pendant toute la periode nazie. Son livre LTI parait en 1947, LTI veut dire Lingua Tertii Imperii c'est a dire la langue du troisieme reich.",
  "Idée principale : la langue nazie agit sur les gens sans qu'ils s'en rendent compte. Klemperer dit que « les mots peuvent être comme de minuscules doses d'arsenic ».",
  "Exemples de mots : fanatique (devient positif), Volk, le préfixe ent- , les superlatifs, les guillemets ironiques.",
  'On compte les déportés en "des schtuk" comme des objets.',
  "Retour sur Foucault : l'ordre du discours (1970) leçon inaugurale au collège de france. procédures d'exclusion, l'interdit, le partage raison/folie, la volonté de vérité.",
  "La LTI c'est pauvre, monotone, repetitive selon Klemperer. ",
  "Le prof a dit que le livre a été traduit en français en 1996 chez Albin Michel.",
].join("\r");

// Même contenu restructuré : sous-titres, puces, espaces insécables, apostrophes ’.
const fidele = [
  "Victor Klemperer et la LTI",
  "Klemperer est un philologue allemand, juif, qui a tenu un journal pendant toute la période nazie. Son livre LTI paraît en 1947 : LTI signifie Lingua Tertii Imperii, c’est-à-dire la langue du Troisième Reich.",
  "Le professeur a précisé que le livre a été traduit en français en 1996, chez Albin Michel.",
  "Une langue qui agit à l’insu des locuteurs",
  "Idée principale : la langue nazie agit sur les gens sans qu’ils s’en rendent compte. Klemperer écrit que « les mots peuvent être comme de minuscules doses d’arsenic ».",
  "Selon Klemperer, la LTI est une langue pauvre, monotone et répétitive.",
  "Les procédés de la LTI",
  "Exemples de mots et de procédés :",
  "fanatique, qui devient un terme positif ;",
  "Volk ;",
  "le préfixe ent- ;",
  "les superlatifs ;",
  "les guillemets ironiques.",
  "On compte les déportés en « Stück », comme des objets.",
  "Retour sur Foucault : L’Ordre du discours",
  "L’Ordre du discours (1970) est la leçon inaugurale de Foucault au Collège de France. Elle décrit les procédures d’exclusion :",
  "l’interdit ;",
  "le partage entre raison et folie ;",
  "la volonté de vérité.",
].join("\r");

test("une réécriture fidèle ne laisse aucun repère manquant", () => {
  const r = controle(ancien, fidele);
  assert.equal(r.reperes, 13);
  assert.deepEqual(r.manquants, []);
  assert.equal(r.motsAvant, 141);
});

test("une idée perdue est signalée par ses repères", () => {
  const amputee = fidele
    .replace("Le professeur a précisé que le livre a été traduit en français en 1996, chez Albin Michel.\r", "")
    .replace("Volk ;\r", "");
  assert.deepEqual(controle(ancien, amputee).manquants, ["1996", "Volk", "Albin", "Michel"]);
});

test("une citation modifiée est signalée", () => {
  const retouchee = fidele.replace("minuscules doses", "petites doses");
  assert.deepEqual(controle(ancien, retouchee).manquants, [
    "les mots peuvent être comme de minuscules doses d'arsenic",
  ]);
});

test("les débuts de phrase et de paragraphe ne comptent pas comme noms propres", () => {
  const texte = "Le cours commence. Pour Barthes, le mythe est une parole.\rDe plus, Mythologies date de 1957 : Le mythe dépolitise.";
  const r = controle(texte, texte);
  assert.equal(r.reperes, 3);
  assert.deepEqual(r.manquants, []);
  assert.deepEqual(controle(texte, "").manquants, ["1957", "Barthes", "Mythologies"]);
});

test("élisions, sigles, siècles et noms entre parenthèses sont repérés", () => {
  const texte = "le rôle de l'Allemagne face à l'ONU au XIXe siècle (Hobsbawm, 1962)";
  assert.deepEqual(controle(texte, "").manquants, ["1962", "Allemagne", "ONU", "XIXe", "Hobsbawm"]);
});

// Teste les fonctions telles qu'elles sont écrites dans SKILL.md : les blocs de
// code sont extraits du fichier, pour que les tests suivent le skill.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const skill = readFileSync(new URL("../SKILL.md", import.meta.url), "utf8");
const blocs = [...skill.matchAll(/```js\r?\n([\s\S]*?)```/g)].map((m) => m[1]);
const pur = blocs.find((b) => b.includes("function controle"));
const word = blocs.find((b) => b.includes("async function lire("));
assert.ok(pur && word, "SKILL.md doit contenir le bloc de contrôle et celui de la zone de travail");
const { controle, ecarts, tracesIA } = new Function(`${pur}\nreturn { controle, ecarts, tracesIA };`)();
const { enTexte } = new Function(`${word}\nreturn { enTexte };`)();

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
  "# Victor Klemperer et la LTI",
  "Klemperer est un philologue allemand, juif, qui a tenu un journal pendant toute la période nazie. Son livre LTI paraît en 1947 : LTI signifie Lingua Tertii Imperii, c’est-à-dire la langue du Troisième Reich.",
  "Le professeur a précisé que le livre a été traduit en français en 1996, chez Albin Michel.",
  "# Une langue qui agit à l’insu des locuteurs",
  "Idée principale : la langue nazie agit sur les gens sans qu’ils s’en rendent compte. Klemperer écrit que « les mots peuvent être comme de minuscules doses d’arsenic ».",
  "Selon Klemperer, la LTI est une langue pauvre, monotone et répétitive.",
  "# Les procédés de la LTI",
  "Exemples de mots et de procédés :",
  "fanatique, qui devient un terme positif ;",
  "Volk ;",
  "le préfixe ent- ;",
  "les superlatifs ;",
  "les guillemets ironiques.",
  "On compte les déportés en « Stück », comme des objets.",
  "# Retour sur Foucault : L’Ordre du discours",
  "L’Ordre du discours (1970) est la leçon inaugurale de Foucault au Collège de France. Elle décrit les procédures d’exclusion :",
  "l’interdit ;",
  "le partage entre raison et folie ;",
  "la volonté de vérité.",
].join("\r");

test("une réécriture fidèle ne laisse que la correction voulue", () => {
  const r = controle(ancien, fidele);
  assert.equal(r.motsAvant, 141);
  assert.deepEqual(r.manquants, ["des schtuk"]);
  assert.deepEqual(r.ajoutes, ["Stück"]);
});

test("une idée perdue est signalée par ses repères", () => {
  const amputee = fidele
    .replace("Le professeur a précisé que le livre a été traduit en français en 1996, chez Albin Michel.\r", "")
    .replace("Volk ;\r", "");
  assert.deepEqual(controle(ancien, amputee).manquants, ["Volk", "des schtuk", "1996", "Albin", "Michel"]);
});

test("une citation modifiée est signalée, quels que soient les guillemets", () => {
  const citation = "les mots peuvent être comme de minuscules doses d'arsenic";
  const retouchee = fidele.replace("minuscules doses", "petites doses");
  assert.ok(controle(ancien, retouchee).manquants.includes(citation));
  for (const [o, f] of [["“", "”"], ['"', '"']]) {
    const notes = ancien.replace("« ", o).replace(" »", f);
    assert.ok(controle(notes, retouchee).manquants.includes(citation));
    assert.ok(!controle(notes, fidele).manquants.includes(citation));
  }
});

test("un fait inventé par la réécriture est signalé", () => {
  const brodee = `${fidele}\rVictor Klemperer enseignait à Dresde jusqu’en 1935.`;
  assert.deepEqual(controle(ancien, brodee).ajoutes, ["Stück", "1935", "Dresde"]);
});

test("un fait corrigé apparaît des deux côtés, pour être cité avec sa source", () => {
  const r = controle("Le livre de Victore Klemperer, LTI, paraît en 1847.", "Le livre de Victor Klemperer, LTI, paraît en 1947.");
  assert.deepEqual([r.manquants, r.ajoutes], [["1847", "Victore"], ["1947", "Victor"]]);
});

test("un nombre perdu n'est pas masqué par un nombre plus long", () => {
  assert.deepEqual(controle("Cela concerne 26 % des lecteurs, en 1926.", "En 1926, des lecteurs.").manquants, ["26"]);
});

test("une correction de langue ou de typographie ne compte pas comme une perte", () => {
  const notes = "Selon Francois, l'Etat compte 15000 agents et 3 ministères au 18ème siecle puis au XXème, le complexe d'Oedipe.";
  const corrige = "Selon François, l’État compte 15 000 agents et trois ministères au 18e siècle puis au XXe, le complexe d’Œdipe.";
  const r = controle(notes, corrige);
  assert.deepEqual([r.manquants, r.ajoutes], [[], []]);
});

test("les débuts de phrase, de paragraphe et les titres en capitales ne comptent pas", () => {
  const texte = "Le cours commence. Pour Barthes, le mythe est une parole.\rDe plus, Mythologies date de 1957 : Le mythe dépolitise.\rLE MYTHE SELON BARTHES";
  assert.deepEqual(controle(texte, texte).manquants, []);
  assert.deepEqual(controle(texte, "").manquants, ["Barthes", "1957", "Mythologies"]);
});

test("élisions, sigles, siècles et noms entre parenthèses sont repérés", () => {
  const texte = "le rôle de l'Allemagne face à l'ONU au XIXe siècle (Hobsbawm, 1962)";
  assert.deepEqual(controle(texte, "").manquants, ["1962", "Allemagne", "ONU", "XIXe", "Hobsbawm"]);
});

test("ecarts isole les lignes écrites ou modifiées depuis", () => {
  const produit = "# Définition\nLa rumeur circule.\nElle se déforme.";
  const actuel = "# Définition\nLa rumeur circule.\nElle se déforme.\nvu en TD : rumeur d'Orléans";
  assert.deepEqual(ecarts(actuel, produit), ["vu en TD : rumeur d'Orléans"]);
  assert.deepEqual(ecarts(produit, actuel), []);
});

const p = (text, o = {}) => ({ text, titre: false, puce: false, ...o });
const titre = (text) => p(text, { titre: true });
const puce = (text) => p(text, { puce: true });

test("un collage depuis un chat est repéré par ses espaces", () => {
  const r = tracesIA([
    titre("Stern (1902)"), p(" Stern définit la rumeur comme un récit qui circule."),
    titre("Kirkpatrick"), p("Principe :"), puce("une information est donnée à A ; "), puce("A la transmet à B. "),
    titre("Jung"), p("les rumeurs révèlent les craintes d'un groupe"), puce("craintes ;"), puce("aspirations."),
  ]);
  assert.deepEqual(r.parties, [
    { titre: "Stern (1902)", espaceDebut: true, pucesCollees: 0 },
    { titre: "Kirkpatrick", espaceDebut: false, pucesCollees: 2 },
  ]);
  assert.deepEqual(r.residus, []);
});

test("les résidus de chatbot sont repérés", () => {
  const motifs = (text) => tracesIA([p(text)]).residus.map((x) => x.motif);
  for (const t of [
    "La rumeur circule. :contentReference[oaicite:0]{index=0}",
    "La rumeur circule. \uE200cite\uE202turn0search3\uE201",
    "La rumeur circule [cite: 2, 6].",
    "La rumeur circule【85†L261-269】.",
    "https://www.ina.fr/rumeur?utm_source=chatgpt.com",
  ]) assert.deepEqual(motifs(t), ["code de chatbot"], t);
  assert.deepEqual(motifs("Une **rumeur** circule."), ["Markdown"]);
  assert.deepEqual(motifs("### Les rumeurs"), ["Markdown"]);
  assert.deepEqual(motifs("Voici une version restructurée de ton cours :"), ["phrase de conversation"]);
  assert.deepEqual(motifs("Une ru\u200Bmeur circule."), ["caractère invisible"]);
});

test("des notes ordinaires ne laissent aucune trace", () => {
  const r = tracesIA([
    titre("Séance 3"), p("Voici la définition du cours : la rumeur [1] est un récit (voir p. 12) ;"),
    puce("bruit qui court ;"), puce("sans origine claire ; "), p("N'hésitez pas à relire Morin *** important"),
    p("→ cf. https://www.ina.fr/rumeur"), p("Si tu veux la paix, prépare la guerre"),
  ]);
  assert.deepEqual(r, { residus: [], parties: [] });
});

test("le code du skill n'écrit rien de caché dans le document", () => {
  for (const api of ["customXmlParts", "customProperties", "insertComment", "document.settings", "document.properties"])
    assert.ok(!blocs.join("\n").includes(api), api);
});

test("enTexte marque les titres d'un #", () => {
  assert.equal(enTexte([titre("Stern"), p("récit")]), "# Stern\nrécit");
});

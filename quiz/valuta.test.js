const assert = require("assert");
const { grade, pickQuiz, pickHint } = require("./valuta.js");
const species = require("./data/species.json");

function byName(name) {
  const found = species.find((item) => item.name === name);
  assert.ok(found, name);
  return found;
}

assert.strictEqual(species.length, 83);
assert.deepStrictEqual(byName("Infundibulicybe geotropa").photos, ["foto/s60/01.jpg"]);
assert.ok(species.every((item) => item.photos.length > 0));
assert.deepStrictEqual(
  species.filter((item) => item.variety.length).map((item) => item.name),
  ["Amanita phalloides var. alba"]
);

const phalloides = byName("Amanita phalloides");
const alba = byName("Amanita phalloides var. alba");
const regius = byName("Boletus regius");
const rubellus = byName("Cortinarius speciosissimus");
const terreum = byName("Tricholoma terreum");
const edulis = byName("Boletus edulis");
const judas = byName("Auricularia auricola-judae");
const tromba = byName("Craterellus cornucopioides");

assert.strictEqual(grade(phalloides, "Amanita phalloides").status, "correct");
assert.strictEqual(grade(phalloides, "phalloides amanita").status, "correct");
assert.strictEqual(grade(phalloides, "amaníta phalloídes").status, "correct");
assert.strictEqual(grade(phalloides, "Amanita phalloides var. alba").status, "wrong");
assert.strictEqual(grade(phalloides, "Amanita").status, "incomplete");
assert.strictEqual(grade(phalloides, "phalloides").status, "incomplete");
assert.strictEqual(grade(phalloides, "").status, "empty");
assert.strictEqual(grade(phalloides, "porcino").status, "wrong");
assert.strictEqual(grade(edulis, "porcino").status, "wrong");
assert.strictEqual(grade(edulis, "Boletus edulis").status, "correct");

assert.strictEqual(grade(alba, "Amanita phalloides").status, "wrong");
assert.strictEqual(grade(alba, "Amanita phalloides var. alba").status, "correct");
assert.strictEqual(grade(alba, "Amanita phalloides varietà alba").status, "correct");
assert.strictEqual(grade(alba, "amanita phalloides alba").status, "correct");

assert.strictEqual(grade(regius, "Boletus regius").status, "correct");
assert.strictEqual(grade(regius, "Butyriboletus regius").status, "correct");
assert.strictEqual(grade(rubellus, "Cortinarius rubellus").status, "correct");
assert.strictEqual(grade(terreum, "Tricholoma terrum").status, "correct");
assert.strictEqual(grade(terreum, "Tricholoma terreum").status, "correct");
assert.strictEqual(grade(judas, "Auricularia auricula-judae").status, "correct");
assert.strictEqual(grade(judas, "Auricularia auricola-judae").status, "correct");
assert.strictEqual(grade(tromba, "Craterellus curnocopioides").status, "correct");
assert.strictEqual(grade(tromba, "Cantharellus cornucopioides").status, "correct");

const collisions = [];
for (const item of species) {
  const hits = species.filter((other) => grade(other, item.name).status === "correct");
  if (hits.length !== 1 || hits[0].id !== item.id) {
    collisions.push(item.name + " -> " + hits.map((hit) => hit.name).join(", "));
  }
}
assert.deepStrictEqual(collisions, []);

for (let run = 0; run < 20; run++) {
  const nine = pickQuiz(species, "nove");
  assert.strictEqual(nine.length, 9);
  for (const allegato of ["2a", "2b", "2c"]) {
    assert.strictEqual(nine.filter((item) => item.allegato === allegato).length, 3);
  }
  const fifty = pickQuiz(species, "cinquanta");
  assert.strictEqual(fifty.length, 50);
  assert.strictEqual(new Set(fifty.map((item) => item.id)).size, 50);
}

const albaHintGenus = pickHint(alba, function () { return 0; });
const albaHintSpecies = pickHint(alba, function () { return 0.9; });
assert.deepStrictEqual(albaHintGenus, { kind: "genere", text: "Il genere è Amanita." });
assert.deepStrictEqual(albaHintSpecies, {
  kind: "specie",
  text: "La specie è phalloides var. alba.",
});
assert.strictEqual(pickHint(edulis, function () { return 0.2; }).text, "Il genere è Boletus.");
assert.strictEqual(pickHint(edulis, function () { return 0.8; }).text, "La specie è edulis.");

  const fiftyA = pickQuiz(species.filter((item) => item.allegato === "2a"), "cinquanta");
  assert.strictEqual(fiftyA.length, species.filter((item) => item.allegato === "2a").length);
  const onlyA = pickQuiz(species.filter((item) => item.allegato === "2a"), "nove");
  assert.strictEqual(onlyA.length, 9);
  assert.ok(onlyA.every((item) => item.allegato === "2a"));
  const two = pickQuiz(
    species.filter((item) => item.allegato === "2a" || item.allegato === "2b"),
    "nove"
  );
  assert.strictEqual(two.filter((item) => item.allegato === "2a").length, 5);
  assert.strictEqual(two.filter((item) => item.allegato === "2b").length, 4);

console.log("valuta.test.js ok");

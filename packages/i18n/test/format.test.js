import { test } from "node:test";
import assert from "node:assert/strict";
import { format, latnZuCyrl, setzeTexte, t } from "../src/index.js";

test("Platzhalter", () => {
  assert.equal(format("Aufgabe {n} von {total}", { n: 3, total: 10 }), "Aufgabe 3 von 10");
  assert.equal(format("Fehlt {x}", {}), "Fehlt {x}");
});

test("Mehrzahl nach CLDR (Deutsch)", () => {
  const m = "{n, plural, one {# Heft} other {# Hefte}}";
  assert.equal(format(m, { n: 1 }), "1 Heft");
  assert.equal(format(m, { n: 2 }), "2 Hefte");
});

test("Mehrzahl mit drei Formen (Serbisch)", () => {
  const m = "{n, plural, one {tačka} few {tačke} other {tačaka}}";
  const f = (n) => format(m, { n }, "sr");
  assert.deepEqual([1, 2, 5, 11, 21, 22, 25].map(f),
    ["tačka", "tačke", "tačaka", "tačaka", "tačka", "tačke", "tačaka"]);
});

test("Genaue Zahl und Auswahl", () => {
  assert.equal(format("{a, plural, =1 {ein Heft} other {{a} Hefte}}", { a: 1 }), "ein Heft");
  assert.equal(format("{a, plural, =1 {ein Heft} other {{a} Hefte}}", { a: 4 }), "4 Hefte");
  assert.equal(format("{art, select, plus {mehr} other {weniger}}", { art: "plus" }), "mehr");
});

test("Kyrillisch lässt HTML und Einheiten stehen", () => {
  assert.equal(latnZuCyrl('<b class="x">Ljubav 5 km</b>'), '<b class="x">Љубав 5 km</b>');
});

test("Rückfall auf die Standardsprache", () => {
  setzeTexte({ sprache: "it", standard: "de", info: { code: "it" }, texte: { a: "Ciao" }, rueckfall: { a: "Hallo", b: "Nur Deutsch" } });
  assert.equal(t("a"), "Ciao");
  assert.equal(t("b"), "Nur Deutsch");
  assert.equal(t("gibtsnicht"), "gibtsnicht");
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setzeTexte } from "@lernwerkstatt/i18n";
import * as b from "../src/index.js";

const de = JSON.parse(readFileSync(new URL("../locales/de.json", import.meta.url)));
setzeTexte({ sprache: "de", texte: de });

test("Alle Bildhilfen liefern SVG ohne feste Farben", () => {
  const bilder = [
    b.zwanzigerfeld(7, 5, "plus"), b.zwanzigerfeld(12, 4, "minus"),
    b.punktefeld(3, 14, { teil: 10 }), b.punktefeld(2, 3, { einheit: "100" }),
    b.bruchstreifen(6, 8, 2),
    b.balken([{ links: "2 h", teile: b.kaestchen(2, b.FARBEN.BLAU, "1 h"), rechts: "= ? km", frage: true }]),
    b.zehnerHolz(34, 25, "plus"), b.zehnerHolz(57, 23, "minus"),
    b.rechenstrich(340, [200, 50]), b.rechenstrich(350, [50, 600], "boegen", "strich_ergaenzen")
  ];
  for (const svg of bilder) {
    assert.match(svg, /<svg class="bild"/);
    assert.doesNotMatch(svg, /#[0-9a-f]{3,6}\b/i, "Farbe muss aus dem Theme kommen");
    assert.doesNotMatch(svg, /aria_|zf_|holz_|strich_/, "Text-Schlüssel ohne Übersetzung");
  }
});

// Prüft alle Aufgaben-Generatoren in allen Sprachen: jede Aufgabe hat Frage und Antwort,
// und kein Text-Schlüssel oder Platzhalter bleibt unübersetzt stehen.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { setzeTexte } from "@lernwerkstatt/i18n";

const site = JSON.parse(readFileSync(new URL("../../../packages/config/site.json", import.meta.url)));
const ordner = ["../locales/", "../../../packages/bildhilfen/locales/", "../../../packages/ui/locales/", "../../../packages/katalog/locales/"];
const lade = (code) => Object.assign({}, ...ordner.map((o) => {
  try { return JSON.parse(readFileSync(new URL(`${o}${code}.json`, import.meta.url))); } catch { return {}; }
}));
const alleSchluessel = new Set(Object.keys(lade("de")));

// Module erst nach setzeTexte importieren (Geschichten werden beim ersten Gebrauch erzeugt).
const generatoren = async () => {
  const r2 = await import("../src/klasse-2/rechnen-bis-20/_aufgaben.js");
  const e4 = await import("../src/klasse-4/einmaleins/_aufgaben.js");
  const pm = await import("../src/klasse-4/_gemeinsam/plus-minus.js");
  const e6 = await import("../src/klasse-6/einmaleins/_stufen.js");
  const br = await import("../src/klasse-6/brueche-kuerzen/_aufgaben.js");
  const pr = await import("../src/klasse-6/proportionalitaet/_aufgaben.js");
  const be = await import("../src/klasse-6/proportionalitaet/_bereiche.js");
  return {
    "rechnen-bis-20": r2.neueAufgabe, "einmaleins-4": e4.neueAufgabe,
    ...Object.fromEntries(pm.stufen("plus").map((s, i) => [`addieren-${i + 1}`, s.neueAufgabe])),
    ...Object.fromEntries(pm.stufen("minus").map((s, i) => [`subtrahieren-${i + 1}`, s.neueAufgabe])),
    ...Object.fromEntries(e6.stufen().map((s, i) => [`training-${i + 1}`, s.neueAufgabe])),
    "brueche": br.neueAufgabe,
    ...Object.fromEntries(["plusSchritt", "verdoppeln", "halbDoppelt", "aufEins", "ueberEins", "plusRegel",
      "proportionalOderNicht", "zug", "tank", "werIstSchneller", "knobelstern"].map((n) => [n, pr[n]])),
    "pruefung": () => be.erstellePruefung(be.bereiche())[0]
  };
};

for (const { code } of site.sprachen.liste) {
  test(`Aufgaben in «${code}»`, async () => {
    const info = site.sprachen.liste.find((s) => s.code === code);
    setzeTexte({ sprache: code, standard: "de", info, texte: lade(code), rueckfall: lade("de") });
    for (const [name, gen] of Object.entries(await generatoren())) {
      for (let i = 0; i < 150; i++) {
        const a = gen();
        assert.ok(a.frage, `${name}: Frage fehlt`);
        assert.ok(a.antwort !== undefined && a.antwort !== "", `${name}: Antwort fehlt`);
        const alles = [a.frage, a.text, a.erklaerung, a.hilfe, ...(a.auswahl ?? [])].filter(Boolean).join(" ");
        assert.doesNotMatch(alles, /\{[a-z0-9]+[},]/, `${name}: Platzhalter nicht ersetzt in ${alles.slice(0, 120)}`);
        for (const wort of alles.match(/\b[a-z]+_[a-z0-9_]+\b/g) ?? [])
          assert.ok(!alleSchluessel.has(wort), `${name}: Schlüssel «${wort}» ohne Text`);
        if (a.auswahl) assert.ok(a.auswahl.includes(a.antwort), `${name}: Antwort nicht unter der Auswahl`);
      }
    }
  });
}

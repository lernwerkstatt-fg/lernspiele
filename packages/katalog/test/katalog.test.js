import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import katalog from "../index.js";

const de = JSON.parse(readFileSync(new URL("../locales/de.json", import.meta.url)));

test("Jeder Titel im Katalog hat einen deutschen Text", () => {
  const schluessel = [katalog.startseite.titel, katalog.startseite.begruessung, katalog.startseite.aufforderung];
  for (const f of katalog.faecher) {
    schluessel.push(f.titel, f.zurueck, f.hinweis);
    for (const k of f.klassen) {
      schluessel.push(k.titel);
      for (const u of k.uebungen) schluessel.push(u.titel);
    }
  }
  for (const s of schluessel.filter(Boolean)) assert.ok(s in de, `Text «${s}» fehlt in locales/de.json`);
});

test("IDs sind pro Ebene eindeutig", () => {
  const eindeutig = (liste, wo) => assert.equal(new Set(liste.map((x) => x.id)).size, liste.length, `doppelte ID in ${wo}`);
  eindeutig(katalog.faecher, "Fächer");
  for (const f of katalog.faecher) {
    eindeutig(f.klassen, f.id);
    for (const k of f.klassen) eindeutig(k.uebungen, `${f.id}/${k.id}`);
  }
});

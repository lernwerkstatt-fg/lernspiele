import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fachSeiten, portalSeiten } from "../src/seiten.js";

const katalog = {
  startseite: { titel: "lernspiele" },
  faecher: [{ id: "mathe", titel: "m", symbol: "1", klassen: [{ id: "klasse-1", titel: "k", symbol: "1",
    uebungen: [{ id: "plus", titel: "p", symbol: "+", seiten: { test: "p_test" } }] }] }]
};

function ordner(dateien) {
  const dir = mkdtempSync(path.join(tmpdir(), "lw-"));
  for (const d of dateien) { mkdirSync(path.join(dir, path.dirname(d)), { recursive: true }); writeFileSync(path.join(dir, d), ""); }
  return dir;
}

test("Portal: Start, Fach und Klasse aus dem Katalog", () => {
  assert.deepEqual(portalSeiten(katalog, "m.js").map((s) => s.pfad), ["index.html", "mathe/index.html", "mathe/klasse-1/index.html"]);
});

test("Fach: Seiten aus Ordnern, Titel weiterer Seiten aus dem Katalog", () => {
  const s = fachSeiten(katalog, "mathe", ordner(["klasse-1/plus/index.js", "klasse-1/plus/test.js", "klasse-1/plus/_hilfe.js"]));
  assert.deepEqual(s.map((x) => [x.pfad, x.titel]), [["mathe/klasse-1/plus/index.html", "p"], ["mathe/klasse-1/plus/test.html", "p_test"]]);
});

test("Fehler, wenn Übung im Katalog fehlt oder Ordner fehlt", () => {
  assert.throws(() => fachSeiten(katalog, "mathe", ordner(["klasse-1/plus/index.js", "klasse-1/minus/index.js"])), /keinen Eintrag im Katalog/);
  assert.throws(() => fachSeiten(katalog, "mathe", ordner(["klasse-1/x/index.js"])), /fehlt/);
});

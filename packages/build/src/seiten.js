// Welche Seiten eine App baut. Kommt vollständig aus dem Katalog und den Ordnern der App.
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

/** Portal: Startseite, eine Seite pro Fach, eine Seite pro Klasse. Ein gemeinsames Modul. */
export function portalSeiten(katalog, modul) {
  const seiten = [{ pfad: "index.html", modul, titel: katalog.startseite.titel, daten: { typ: "start" } }];
  for (const f of katalog.faecher) {
    seiten.push({ pfad: `${f.id}/index.html`, modul, titel: f.titel, daten: { typ: "fach", fach: f.id } });
    for (const k of f.klassen)
      seiten.push({ pfad: `${f.id}/${k.id}/index.html`, modul, titel: k.titel, daten: { typ: "klasse", fach: f.id, klasse: k.id } });
  }
  return seiten;
}

/**
 * Fach-App: jede Datei src/<klasse>/<uebung>/<name>.js wird zur Seite <fach>/<klasse>/<uebung>/<name>.html.
 * Dateien und Ordner mit «_» am Anfang sind Hilfsmodule. Katalog und Ordner müssen übereinstimmen.
 */
export function fachSeiten(katalog, fachId, srcDir) {
  const fach = katalog.faecher.find((f) => f.id === fachId);
  if (!fach) throw new Error(`Fach «${fachId}» steht nicht im Katalog`);
  const seiten = [];
  const fehler = [];
  for (const k of fach.klassen) for (const u of k.uebungen) {
    const ordner = path.join(srcDir, k.id, u.id);
    if (!existsSync(ordner)) { fehler.push(`Übung ${k.id}/${u.id} steht im Katalog, aber ${path.relative(process.cwd(), ordner)} fehlt`); continue; }
    const module = readdirSync(ordner).filter((d) => d.endsWith(".js") && !d.startsWith("_"));
    if (!module.includes("index.js")) fehler.push(`${k.id}/${u.id}: index.js fehlt`);
    for (const m of module) {
      const name = path.basename(m, ".js");
      seiten.push({
        pfad: `${fach.id}/${k.id}/${u.id}/${name}.html`,
        modul: path.join(ordner, m),
        titel: u.seiten?.[name] ?? u.titel,
        daten: { typ: "uebung", fach: fach.id, klasse: k.id, uebung: u.id, seite: name }
      });
    }
  }
  // Umgekehrt: Ordner ohne Katalog-Eintrag
  for (const k of readdirSync(srcDir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith("_"))) {
    const klasse = fach.klassen.find((x) => x.id === k.name);
    for (const u of readdirSync(path.join(srcDir, k.name), { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith("_")))
      if (!klasse?.uebungen.some((x) => x.id === u.name))
        fehler.push(`Ordner ${k.name}/${u.name} hat keinen Eintrag im Katalog (packages/katalog/katalog.json)`);
  }
  if (fehler.length) throw new Error("Katalog und Übungen passen nicht zusammen:\n  " + fehler.join("\n  "));
  return seiten;
}

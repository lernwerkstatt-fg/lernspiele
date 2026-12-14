// Sprachdateien: prüfen, mit Inhalts-Hash in den Ausgabeordner kopieren, Verzeichnis zurückgeben.
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parse } from "@lernwerkstatt/i18n";

const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);

/**
 * Liest locales/<sprache>.json eines Pakets und prüft:
 *  - jede Datei ist gültiges JSON mit gültiger ICU-Syntax (sonst Fehler)
 *  - Schlüssel, die es in der Standardsprache nicht gibt (Fehler: Tippfehler)
 *  - fehlende Übersetzungen (nur Hinweis; es gilt dann die Standardsprache)
 */
export function leseNamespace(dir, ns, sprachen) {
  const ordner = path.join(dir, "locales");
  const dateien = Object.fromEntries(readdirSync(ordner).filter((f) => f.endsWith(".json"))
    .map((f) => [path.basename(f, ".json"), readFileSync(path.join(ordner, f), "utf8")]));
  const codes = sprachen.liste.map((s) => s.code);
  for (const code of Object.keys(dateien))
    if (!codes.includes(code)) throw new Error(`${ns}: locales/${code}.json gehört zu keiner Sprache in site.json`);
  const std = sprachen.standard;
  if (!dateien[std]) throw new Error(`${ns}: locales/${std}.json (Standardsprache) fehlt`);
  const texte = {};
  for (const [code, roh] of Object.entries(dateien)) {
    try { texte[code] = JSON.parse(roh); } catch (e) { throw new Error(`${ns}/${code}.json: ${e.message}`); }
    for (const [k, v] of Object.entries(texte[code])) {
      if (typeof v !== "string") throw new Error(`${ns}/${code}.json: «${k}» ist kein Text`);
      try { parse(v); } catch (e) { throw new Error(`${ns}/${code}.json «${k}»: ${e.message}`); }
    }
  }
  const hinweise = [];
  const stdKeys = Object.keys(texte[std]);
  for (const code of codes) {
    if (code === std) continue;
    const eigen = texte[code] ?? {};
    for (const k of Object.keys(eigen))
      if (!(k in texte[std])) throw new Error(`${ns}/${code}.json: Schlüssel «${k}» gibt es in ${std}.json nicht`);
    const fehlt = stdKeys.filter((k) => !(k in eigen) && texte[std][k] !== "");
    if (fehlt.length) hinweise.push(`${ns}/${code}: ${fehlt.length} Text(e) noch nicht übersetzt (${fehlt.slice(0, 4).join(", ")}${fehlt.length > 4 ? ", …" : ""})`);
  }
  return { texte, hinweise };
}

/** Schreibt die Dateien nach <out>/locales/<ns>/<code>.<hash>.json und gibt { code: pfad } zurück. */
export function schreibeNamespace(out, ns, texte) {
  const verzeichnis = {};
  mkdirSync(path.join(out, "locales", ns), { recursive: true });
  for (const [code, inhalt] of Object.entries(texte)) {
    const json = JSON.stringify(inhalt);
    const datei = `locales/${ns}/${code}.${hash(json)}.json`;
    writeFileSync(path.join(out, datei), json);
    verzeichnis[code] = datei;
  }
  return verzeichnis;
}

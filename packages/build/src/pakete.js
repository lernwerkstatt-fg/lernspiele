// Findet Workspace-Pakete und ihre Abhängigkeiten (für Sprachdateien und Themes).
import { existsSync, readFileSync, realpathSync } from "node:fs";
import path from "node:path";

export function lesePaket(dir) {
  return JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
}

/** Ordner eines Pakets, gesucht wie Node es tut (node_modules aufwärts, Workspace-Links aufgelöst). */
export function paketOrdner(name, vonDir) {
  let dir = vonDir;
  for (;;) {
    const kandidat = path.join(dir, "node_modules", name);
    if (existsSync(path.join(kandidat, "package.json"))) return realpathSync(kandidat);
    const hoch = path.dirname(dir);
    if (hoch === dir) throw new Error(`Paket ${name} nicht gefunden (von ${vonDir}). «npm install» ausgeführt?`);
    dir = hoch;
  }
}

/**
 * Alle @lernwerkstatt-Pakete, von denen `dir` abhängt (rekursiv), inklusive `dir` selbst.
 * @returns {Array<{ name: string, dir: string, pkg: object }>}
 */
export function abhaengigkeiten(dir) {
  const gesehen = new Map();
  const besuche = (d) => {
    const pkg = lesePaket(d);
    if (gesehen.has(pkg.name)) return;
    gesehen.set(pkg.name, { name: pkg.name, dir: d, pkg });
    for (const name of Object.keys({ ...pkg.dependencies }))
      if (name.startsWith("@lernwerkstatt/")) besuche(paketOrdner(name, d));
  };
  besuche(dir);
  return [...gesehen.values()];
}

export const hatOrdner = (dir, name) => existsSync(path.join(dir, name));

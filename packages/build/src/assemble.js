import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { weiterleitungHtml } from "./html.js";

function alleDateien(dir, basis = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? alleDateien(p, basis) : [path.relative(basis, p)];
  });
}

export async function assemble(root, { log = console.log } = {}) {
  const out = path.join(root, "dist");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const site = JSON.parse(readFileSync(path.join(root, "packages/config/site.json"), "utf8"));

  // 1. Alle Apps zusammenführen. Gleicher Pfad mit anderem Inhalt ist ein Fehler.
  const herkunft = new Map();
  const apps = readdirSync(path.join(root, "apps")).filter((a) => existsSync(path.join(root, "apps", a, "dist")));
  for (const app of apps) {
    const dist = path.join(root, "apps", app, "dist");
    for (const datei of alleDateien(dist)) {
      const ziel = path.join(out, datei);
      if (herkunft.has(datei)) {
        if (!readFileSync(ziel).equals(readFileSync(path.join(dist, datei))))
          throw new Error(`${datei} kommt von ${herkunft.get(datei)} und ${app} mit verschiedenem Inhalt`);
        continue;
      }
      herkunft.set(datei, app);
      mkdirSync(path.dirname(ziel), { recursive: true });
      cpSync(path.join(dist, datei), ziel);
    }
  }

  // 2. Weiterleitungen alter Adressen: HTML-Seite (GitHub Pages) + _redirects (Cloudflare Pages)
  const redirects = [];
  for (const { von, nach } of site.weiterleitungen ?? []) {
    const datei = von.endsWith("/") ? `${von}index.html` : von;
    if (herkunft.has(datei)) throw new Error(`Weiterleitung ${von}: dort liegt schon eine Seite`);
    const ziel = nach.endsWith("/") ? `${nach}index.html` : nach;
    const rel = path.relative(path.dirname(datei), ziel).split(path.sep).join("/");
    mkdirSync(path.join(out, path.dirname(datei)), { recursive: true });
    writeFileSync(path.join(out, datei), weiterleitungHtml(rel));
    redirects.push(`/${von} /${nach} 301`);
    if (von.endsWith("/")) redirects.push(`/${datei} /${ziel} 301`);
  }
  writeFileSync(path.join(out, "_redirects"), redirects.join("\n") + "\n");

  // 3. Cache-Regeln für Cloudflare: Dateien mit Hash im Namen ewig, HTML immer frisch.
  writeFileSync(path.join(out, "_headers"), [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "",
    "/assets/*", "  Cache-Control: public, max-age=31536000, immutable", "",
    "/*/assets/*", "  Cache-Control: public, max-age=31536000, immutable", "",
    "/locales/*", "  Cache-Control: public, max-age=31536000, immutable", "",
    "/*.html", "  Cache-Control: no-cache", ""
  ].join("\n"));

  // 4. GitHub Pages: keine Jekyll-Verarbeitung (Ordner mit «_» bleiben erhalten)
  writeFileSync(path.join(out, ".nojekyll"), "");

  const anzahl = alleDateien(out).length;
  const groesse = alleDateien(out).reduce((s, f) => s + statSync(path.join(out, f)).size, 0);
  log(`dist/: ${anzahl} Dateien, ${(groesse / 1024).toFixed(0)} KB aus ${apps.join(", ")}`);
}

// Baut eine App der Lernwerkstatt.
//
// Eine App steht in apps/<name>/ und beschreibt sich in package.json unter "lernwerkstatt":
//   { "rolle": "portal" }                       → Startseite, Fach- und Klassenseiten aus dem Katalog
//   { "rolle": "fach", "fach": "mathematik" }   → Übungsseiten aus src/<klasse>/<uebung>/*.js
// Optional "namespace": Name der eigenen Sprachdateien (locales/).
//
// Ergebnis in apps/<name>/dist/, mit denselben Pfaden wie auf der fertigen Seite.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import { themesCss } from "@lernwerkstatt/theme-core/css";
import { fruehSkript } from "@lernwerkstatt/theme-core";
import { format } from "@lernwerkstatt/i18n";
import { abhaengigkeiten, lesePaket, paketOrdner } from "./pakete.js";
import { leseNamespace, schreibeNamespace } from "./sprachen.js";
import { seiteHtml } from "./html.js";
import { fachSeiten, portalSeiten } from "./seiten.js";

export { weiterleitungHtml } from "./html.js";

const relWurzel = (pfad) => "../".repeat(pfad.split("/").length - 1);

export async function baueApp(appDir, { minify = true, log = console.log } = {}) {
  const pkg = lesePaket(appDir);
  const lw = pkg.lernwerkstatt ?? {};
  const out = path.join(appDir, "dist");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  const site = JSON.parse(readFileSync(path.join(paketOrdner("@lernwerkstatt/config", appDir), "site.json"), "utf8"));
  const katalog = JSON.parse(readFileSync(path.join(paketOrdner("@lernwerkstatt/katalog", appDir), "katalog.json"), "utf8"));

  // ---- Themes: Pakete aus site.json → CSS-Variablen ----
  const themes = site.themes.pakete.map((name) =>
    JSON.parse(readFileSync(path.join(paketOrdner(name, appDir), "theme.json"), "utf8")));
  const themeCss = themesCss(themes, site.themes.standard);

  // ---- Sprachdateien aller Pakete, von denen die App abhängt ----
  const pakete = abhaengigkeiten(appDir).filter((p) => p.pkg.lernwerkstatt?.namespace);
  const locales = {};
  const deutsch = {};
  for (const p of pakete) {
    const ns = p.pkg.lernwerkstatt.namespace;
    const { texte, hinweise } = leseNamespace(p.dir, ns, site.sprachen);
    hinweise.forEach((h) => log(`  Hinweis: ${h}`));
    locales[ns] = schreibeNamespace(out, ns, texte);
    Object.assign(deutsch, texte[site.sprachen.standard]);
  }

  // ---- Seiten ----
  let seiten;
  if (lw.rolle === "portal") seiten = portalSeiten(katalog, path.join(appDir, lw.modul ?? "src/main.js"));
  else if (lw.rolle === "fach") seiten = fachSeiten(katalog, lw.fach, path.join(appDir, "src"));
  else throw new Error(`${pkg.name}: "lernwerkstatt.rolle" muss "portal" oder "fach" sein`);

  const assets = lw.rolle === "portal" ? "assets" : `${lw.fach}/assets`;
  const module = [...new Set(seiten.map((s) => s.modul))];
  const eintragName = (m) => path.relative(path.join(appDir, "src"), m).replace(/\.js$/, "").replace(/[\\/]/g, "-");

  const build = {
    sprachen: site.sprachen,
    themes: {
      standard: site.themes.standard,
      speicherSchluessel: site.themes.speicherSchluessel,
      liste: themes.map((t) => ({ id: t.id, name: t.name }))
    },
    namespaces: Object.keys(locales),
    locales
  };

  const ergebnis = await esbuild.build({
    entryPoints: Object.fromEntries(module.map((m, i) => [eintragName(m), `lw-seite:${i}`])),
    bundle: true,
    format: "esm",
    target: ["es2020", "safari14"],
    minify,
    outdir: path.join(out, assets),
    entryNames: "[name]-[hash]",
    assetNames: "[name]-[hash]",
    metafile: true,
    legalComments: "none",
    define: { __LW__: JSON.stringify(build) },
    absWorkingDir: appDir,
    logLevel: "warning",
    plugins: [{
      name: "lernwerkstatt",
      setup(b) {
        b.onResolve({ filter: /^lw-seite:/ }, (a) => ({ path: a.path, namespace: "lw-seite" }));
        b.onLoad({ filter: /.*/, namespace: "lw-seite" }, (a) => {
          const modul = module[Number(a.path.split(":")[1])];
          return {
            resolveDir: appDir,
            loader: "js",
            contents: [
              `import "lw:themes.css";`,
              `import "@lernwerkstatt/ui/styles.css";`,
              `import { starteSeite } from "@lernwerkstatt/ui";`,
              `import start from ${JSON.stringify(modul)};`,
              `starteSeite(start);`
            ].join("\n")
          };
        });
        b.onResolve({ filter: /^lw:themes\.css$/ }, () => ({ path: "themes.css", namespace: "lw-themes" }));
        b.onLoad({ filter: /.*/, namespace: "lw-themes" }, () => ({ contents: themeCss, loader: "css" }));
      }
    }]
  });

  // Ausgabedateien pro Modul aus der Metadatei
  const dateien = {};
  for (const [datei, info] of Object.entries(ergebnis.metafile.outputs)) {
    if (!info.entryPoint) continue;
    const i = Number(info.entryPoint.split(":").pop());
    dateien[module[i]] = {
      js: path.relative(out, path.join(appDir, datei)).split(path.sep).join("/"),
      css: info.cssBundle ? [path.relative(out, path.join(appDir, info.cssBundle)).split(path.sep).join("/")] : []
    };
  }

  const fs = fruehSkript({ themes: build.themes.liste, standard: build.themes.standard, speicherSchluessel: build.themes.speicherSchluessel });
  for (const s of seiten) {
    const ziel = path.join(out, s.pfad);
    mkdirSync(path.dirname(ziel), { recursive: true });
    const d = dateien[s.modul];
    const titelText = deutsch[s.titel] !== undefined ? format(deutsch[s.titel]) : s.titel;
    writeFileSync(ziel, seiteHtml({
      wurzel: relWurzel(s.pfad), titel: titelText, sprache: site.sprachen.standard,
      js: d.js, css: d.css, daten: { ...s.daten, titel: s.titel }, fruehSkript: fs, statistik: site.statistik
    }));
  }

  // Statische Dateien (Bilder) unverändert übernehmen
  const pub = path.join(appDir, "public");
  if (existsSync(pub)) cpSync(pub, out, { recursive: true });

  log(`${pkg.name}: ${seiten.length} Seiten, ${module.length} Bundle(s), Textbereiche: ${Object.keys(locales).join(", ")}`);
  return { seiten: seiten.map((s) => s.pfad) };
}

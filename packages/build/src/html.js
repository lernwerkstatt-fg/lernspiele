// HTML-Gerüst einer Seite. Alle Pfade sind relativ, darum läuft die Seite unter jeder Adresse
// (GitHub Pages /lernspiele/, Cloudflare Pages /, lokal als Datei-Server).
const escHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const escJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

export function seiteHtml({ wurzel, titel, sprache, js, css, daten, fruehSkript, statistik }) {
  return `<!DOCTYPE html>
<html lang="${sprache}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="lw-root" content="${wurzel}">
  <title>${escHtml(titel)}</title>
  <script>${fruehSkript}</script>
  ${css.map((c) => `<link rel="stylesheet" href="${wurzel}${c}">`).join("\n  ")}
  <script type="module" src="${wurzel}${js}"></script>
  <script type="application/json" id="lw-seite">${escJson(daten)}</script>
</head>
<body>
  <main id="app"><noscript>Bitte JavaScript einschalten.</noscript></main>
${statistik?.goatcounter ? `  <!-- Besucherzähler: GoatCounter (ohne Cookies, keine Personendaten) -->
  <script data-goatcounter="${statistik.goatcounter}" async src="//gc.zgo.at/count.js"></script>
` : ""}</body>
</html>
`;
}

export function weiterleitungHtml(ziel) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Weiterleitung</title>
  <meta http-equiv="refresh" content="0; url=${ziel}">
  <script>location.replace(${JSON.stringify(ziel)} + location.search + location.hash);</script>
</head>
<body><p><a href="${ziel}">Weiter</a></p></body>
</html>
`;
}

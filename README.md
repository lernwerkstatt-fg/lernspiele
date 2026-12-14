# Lernwerkstatt

Interaktive Übungen im Browser für die 2., 4. und 6. Klasse, in sieben Sprachen.
Aufgebaut als **Monorepo mit Turborepo**: kleine, getrennte Pakete statt grosser Dateien,
Texte und Farben nie im Code, alles Inhaltliche in Konfigurationsdateien.

## Schnellstart

```bash
npm install          # einmalig
npm run build        # baut alles nach dist/
npm test             # alle Tests
npm run dev          # bauen und unter http://localhost:8080 anschauen
```

## Aufbau

```
apps/                         Micro-Frontends: jede App baut ihren Teil der Seite selbst
  portal/                     Startseite, Fach- und Klassenseiten (aus dem Katalog erzeugt)
  mathematik/                 Übungen Mathematik: src/<klasse>/<übung>/<seite>.js
packages/
  config/site.json            Einstellungen: Sprachen, Themes, Statistik, alte Adressen
  katalog/katalog.json        Inhaltsverzeichnis: Fächer → Klassen → Übungen (+ Titel-Texte)
  i18n/                       Mehrsprachigkeit (ICU-Texte, Mehrzahl nach CLDR, Kyrillisch)
  themes/core/                Macht aus Theme-Paketen CSS-Variablen, Theme-Wahl im Browser
  themes/lernwerkstatt/       Theme «Standard» (nur Design-Tokens)
  themes/kontrast/            Theme «Hoher Kontrast» (erbt vom Standard)
  ui/                         Seitengerüst: Sprach- und Theme-Leiste, Karten, Grundstil
  quiz-engine/                Quiz-Runden, Stufenmenü, Zufall, Antwortvergleich
  bildhilfen/                 SVG-Bildhilfen (ein Modul pro Bild)
  build/                      Build-Werkzeug (lw-build pro App, lw-assemble für das Ganze)
scripts/neue-uebung.mjs       Legt eine neue Übung an
```

Turborepo baut die Apps parallel und merkt sich Ergebnisse (unveränderte Apps werden nicht neu gebaut).
`lw-assemble` setzt danach alle `apps/*/dist` zu `dist/` zusammen.

## Neue Übung

```bash
npm run neue-uebung -- mathematik klasse-4 division "Division" ➗
```

Das legt `apps/mathematik/src/klasse-4/division/` an (mit `index.js` und `_aufgaben.js`),
trägt die Übung im Katalog ein und schreibt den deutschen Titel in die Sprachdatei.
Danach nur noch `_aufgaben.js` anpassen: `neueAufgabe()` gibt `{ frage, antwort }` zurück,
optional `text`, `hilfe` (Bildhilfe), `erklaerung`, `auswahl`.

- Jede Datei `*.js` im Übungsordner wird eine Seite (`pruefung.js` → `pruefung.html`).
  Dateien mit `_` am Anfang sind Hilfsmodule.
- Katalog und Ordner müssen zusammenpassen, sonst bricht der Build mit einer klaren Meldung ab.
- Neues Fach: Eintrag im Katalog und eine App `apps/<fach>/` (wie `apps/mathematik/`).
  Solange ein Fach keine Klassen hat, zeigt es «Work in Progress».

## Sprachen

- Texte stehen in `locales/<sprache>.json` des Pakets, das sie braucht
  (`packages/ui`, `packages/bildhilfen`, `packages/katalog`, `apps/mathematik`).
- Mehrzahl im ICU-Format, die Regeln kommen aus dem Browser:
  `"{n, plural, one {# Heft} other {# Hefte}}"`, Serbisch/Bosnisch mit `one`, `few`, `other`.
- Neue Sprache: Eintrag in `packages/config/site.json` und Dateien `<code>.json` anlegen.
  Fehlende Texte fallen auf Deutsch zurück; der Build zeigt, was noch fehlt.
- Serbisch wird lateinisch erfasst und kyrillisch angezeigt (`"schrift": "latn-cyrl"`).
- Link mit fester Sprache: `…/?sprache=tr`. Die Übersetzungen sind maschinell erstellt.

## Themes

- Ein Theme ist ein Paket mit `theme.json` (Design-Tokens: Farben, Bildfarben, Schrift, Formen).
- Aktive Themes und Standard stehen in `packages/config/site.json` unter `themes`.
- Alle Stile und Bildhilfen benutzen nur CSS-Variablen wie `--lw-farbe-primaer`.
- Die Kinder wählen oben rechts 🎨; Link mit festem Theme: `…/?theme=kontrast`.

## Veröffentlichen

**GitHub Pages** (bisherige Adresse, QR-Code bleibt gültig): Der Workflow
`.github/workflows/deploy.yml` baut und veröffentlicht bei jedem Push auf `main`.
Einmalig unter *Settings → Pages → Source* «GitHub Actions» wählen.

**Cloudflare Pages**: Im Cloudflare-Dashboard *Workers & Pages → Create → Pages → Connect to Git*,
Repository wählen, Build command `npm run build`, Output directory `dist`.
`dist/_redirects` (alte Adressen) und `dist/_headers` (Cache-Regeln) werden automatisch erzeugt.
Dateien tragen einen Inhalts-Hash im Namen, darum ist keine Versionsnummer von Hand mehr nötig.

## Datenschutz

In diesem Repository werden **keine Schülerdaten** gespeichert: keine Namen, Förderpläne, Diagnosen
oder Ergebnisse einzelner Kinder. Im Browser werden nur Sprach- und Theme-Wahl gemerkt.
Prüfungsantworten bleiben im Arbeitsspeicher und sind beim Schliessen weg.

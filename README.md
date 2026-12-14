# Lernspiele

Kleine interaktive Übungen im Browser für die 2., 4. und 6. Klasse.
Läuft ohne Installation: `index.html` im Browser öffnen oder über GitHub Pages veröffentlichen.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `klasse-2/` | Übungen für die 2. Klasse (z. B. Rechnen bis 20) |
| `klasse-4/` | Übungen für die 4. Klasse (z. B. Einmaleins) |
| `klasse-6/` | Übungen für die 6. Klasse (z. B. Brüche kürzen, Einmaleins-Training, Proportionalität) |
| `shared/` | Gemeinsame Übungs-Engine (`quiz.js`), Bildhilfen als SVG (`bilder.js`), Gestaltung (`style.css`), Sprachen (`i18n.js`, `texte.js`) |

## Neue Übung hinzufügen

1. Einen bestehenden Übungsordner kopieren, z. B. `klasse-4/einmaleins` nach `klasse-4/division`.
2. In der neuen `index.html` die Funktion `neueAufgabe()` anpassen. Sie gibt `{ frage, antwort }` zurück.
3. Optional eine Bildhilfe mitgeben: `hilfe: punktefeld(3, 4)` (siehe `shared/bilder.js`: `zwanzigerfeld`, `punktefeld`, `bruchstreifen`, `balken`). Dann erscheint der Knopf «💡 Hilfe zeigen», und bei einer falschen Antwort öffnet sich das Bild von selbst.
4. Auf der Startseite `index.html` eine neue Karte verlinken.
5. Texte nicht direkt ins HTML schreiben, sondern in `shared/texte.js` eintragen und mit `t("schluessel")` holen (siehe unten).

## Sprachen

Alle Seiten gibt es auf Deutsch, Italienisch, Spanisch, Albanisch, Serbisch (kyrillisch), Bosnisch und Türkisch.
Die Auswahl 🌐 steht oben rechts auf jeder Seite. Der Browser merkt sich die Wahl (nur der Sprachcode, keine Personendaten).

- Alle Texte stehen in `shared/texte.js`, pro Text alle Sprachen nebeneinander. Korrekturen einfach dort ändern.
- Serbisch ist in `texte.js` lateinisch erfasst und wird auf der Seite automatisch kyrillisch angezeigt.
- Link mit fester Sprache, z. B. für einen Elternbrief: `…/lernspiele/?sprache=tr` (`de`, `it`, `es`, `sq`, `sr`, `bs`, `tr`).
- Die Übersetzungen sind maschinell erstellt und sollten von Muttersprachigen gegengelesen werden.

## Datenschutz

In diesem Repository werden **keine Schülerdaten** gespeichert: keine Namen, Förderpläne, Diagnosen oder Ergebnisse einzelner Kinder.

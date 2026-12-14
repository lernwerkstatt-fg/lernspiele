# Lernspiele

Kleine interaktive Übungen im Browser für die 2., 4. und 6. Klasse.
Läuft ohne Installation: `index.html` im Browser öffnen oder über GitHub Pages veröffentlichen.

## Aufbau

Die Seite ist in drei Stufen gegliedert: **Startseite (Fach wählen) → Fach (Klasse wählen) → Klasse (Übung wählen)**.

| Ordner / Datei | Inhalt |
|---|---|
| `index.html` | Startseite mit Titelbild, Begrüssung und den Fächern (bisher Mathematik) |
| `mathematik/index.html` | Klassenwahl für Mathematik |
| `deutsch/index.html` | Fach Deutsch, vorerst nur Hinweis «Work in Progress» |
| `mathematik/klasse-2/` | Übungen 2. Klasse (Rechnen bis 20), `index.html` = Übersicht der Klasse |
| `mathematik/klasse-4/` | Übungen 4. Klasse (Einmaleins) |
| `mathematik/klasse-6/` | Übungen 6. Klasse (Einmaleins-Training, Brüche kürzen, Proportionalität) |
| `klasse-2/`, `klasse-4/`, `klasse-6/` | Nur noch Weiterleitungen von den alten Adressen (für Lesezeichen) |
| `shared/` | Gemeinsame Übungs-Engine (`quiz.js`), Bildhilfen als SVG (`bilder.js`), Gestaltung (`style.css`), Sprachen (`i18n.js`, `texte.js`) |

Ein neues Fach (z. B. Deutsch) bekommt einen eigenen Ordner wie `mathematik/` und eine Karte auf der Startseite.

## Neue Übung hinzufügen

1. Einen bestehenden Übungsordner kopieren, z. B. `mathematik/klasse-4/einmaleins` nach `mathematik/klasse-4/division`.
2. In der neuen `index.html` die Funktion `neueAufgabe()` anpassen. Sie gibt `{ frage, antwort }` zurück.
3. Optional eine Bildhilfe mitgeben: `hilfe: punktefeld(3, 4)` (siehe `shared/bilder.js`: `zwanzigerfeld`, `punktefeld`, `bruchstreifen`, `balken`). Dann erscheint der Knopf «💡 Hilfe zeigen», und bei einer falschen Antwort öffnet sich das Bild von selbst.
4. Auf der Klassenseite (z. B. `mathematik/klasse-4/index.html`) eine neue Karte verlinken. Der Zurück-Knopf der Übung führt automatisch dorthin.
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

# Lernspiele

Kleine interaktive Übungen im Browser für die 2., 4. und 6. Klasse.
Läuft ohne Installation: `index.html` im Browser öffnen oder über GitHub Pages veröffentlichen.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `klasse-2/` | Übungen für die 2. Klasse (z. B. Rechnen bis 20) |
| `klasse-4/` | Übungen für die 4. Klasse (z. B. Einmaleins) |
| `klasse-6/` | Übungen für die 6. Klasse (z. B. Brüche kürzen, Einmaleins-Training, Proportionalität) |
| `shared/` | Gemeinsame Übungs-Engine (`quiz.js`) und Gestaltung (`style.css`) |

## Neue Übung hinzufügen

1. Einen bestehenden Übungsordner kopieren, z. B. `klasse-4/einmaleins` nach `klasse-4/division`.
2. In der neuen `index.html` die Funktion `neueAufgabe()` anpassen. Sie gibt `{ frage, antwort }` zurück.
3. Auf der Startseite `index.html` eine neue Karte verlinken.

## Datenschutz

In diesem Repository werden **keine Schülerdaten** gespeichert: keine Namen, Förderpläne, Diagnosen oder Ergebnisse einzelner Kinder.

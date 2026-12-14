#!/usr/bin/env node
// Legt eine neue Übung an: Ordner, index.js, _aufgaben.js, Katalog-Eintrag und deutschen Titel.
//
//   npm run neue-uebung -- mathematik klasse-4 division "Division" ➗
//
// Danach nur noch die Aufgaben in _aufgaben.js schreiben und «npm run build».
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [fach, klasse, id, titel, symbol = "⭐"] = process.argv.slice(2);
if (!fach || !klasse || !id || !titel) {
  console.log('Aufruf: npm run neue-uebung -- <fach> <klasse> <id> "<Titel>" [Symbol]');
  console.log('Beispiel: npm run neue-uebung -- mathematik klasse-4 division "Division" ➗');
  process.exit(1);
}
const root = process.cwd();
const katalogDatei = path.join(root, "packages/katalog/katalog.json");
const katalog = JSON.parse(readFileSync(katalogDatei, "utf8"));
const f = katalog.faecher.find((x) => x.id === fach);
if (!f?.app) throw new Error(`Fach «${fach}» hat keine App im Katalog`);
const k = f.klassen.find((x) => x.id === klasse);
if (!k) throw new Error(`Klasse «${klasse}» gibt es in «${fach}» nicht (zuerst im Katalog ergänzen)`);
if (k.uebungen.some((u) => u.id === id)) throw new Error(`Übung «${id}» gibt es schon`);

const schluessel = id.replace(/-/g, "_");
const appDir = path.join(root, "apps", fach);
const ordner = path.join(appDir, "src", klasse, id);
if (existsSync(ordner)) throw new Error(`${ordner} gibt es schon`);
mkdirSync(ordner, { recursive: true });

writeFileSync(path.join(ordner, "_aufgaben.js"), `// ${titel}: Aufgaben erzeugen.
// neueAufgabe() gibt { frage, antwort } zurück, optional text, hilfe, erklaerung, auswahl.
import { zufall } from "@lernwerkstatt/quiz-engine";

export function neueAufgabe() {
  const a = zufall(1, 10), b = zufall(1, 10);
  return { frage: \`\${a} + \${b}\`, antwort: a + b };
}
`);
writeFileSync(path.join(ordner, "index.js"), `import "../../_stil.css";
import { t } from "@lernwerkstatt/i18n";
import { startQuiz } from "@lernwerkstatt/quiz-engine";
import { neueAufgabe } from "./_aufgaben.js";

export default function (app) {
  startQuiz(app, { titel: t("${schluessel}"), neueAufgabe });
}
`);

k.uebungen.push({ id, titel: schluessel, symbol });
writeFileSync(katalogDatei, JSON.stringify(katalog, null, 2) + "\n");

const deDatei = path.join(root, "packages/katalog/locales/de.json");
const de = JSON.parse(readFileSync(deDatei, "utf8"));
de[schluessel] = titel;
writeFileSync(deDatei, JSON.stringify(de, null, 2) + "\n");

console.log(`✔ Übung angelegt: apps/${fach}/src/${klasse}/${id}/`);
console.log(`  Titel «${titel}» steht in packages/katalog/locales/de.json (Schlüssel ${schluessel}).`);
console.log("  Übersetzungen in den anderen Sprachdateien ergänzen; bis dahin erscheint Deutsch.");

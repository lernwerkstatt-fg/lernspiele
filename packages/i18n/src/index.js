// Mehrsprachigkeit zur Laufzeit.
//
// Die Sprachen selbst (Code, Name, Schrift …) kommen aus der Konfiguration
// (@lernwerkstatt/config, site.json), die Texte aus JSON-Dateien pro Bereich
// («Namespace») und Sprache. Hier steht kein einziger Text und keine Sprache fest.
//
//   await initI18n({ sprachen, standard, laden })
//   t("schluessel", { n: 3 })   → Text in der gewählten Sprache (Rückfall: Standardsprache)
//   tn("Lea")                   → Wort aus dem Code in der Schrift der Sprache (z. B. kyrillisch)

import { format } from "./format.js";
import { latnZuCyrl } from "./kyrillisch.js";

export { format, parse } from "./format.js";
export { latnZuCyrl } from "./kyrillisch.js";

/** Umwandlungen der Schrift, die eine Sprache in site.json mit "schrift" wählen kann. */
export const SCHRIFTEN = { "latn-cyrl": latnZuCyrl };

const zustand = {
  sprache: null,
  standard: null,
  info: null,
  texte: {},        // gewählte Sprache
  rueckfall: {}     // Standardsprache
};

/**
 * Wählt die Sprache aus URL (?sprache=xx), gespeicherter Wahl oder Standard.
 * @param {{ sprachen: Array<object>, standard: string, speicherSchluessel?: string }} opt
 */
export function waehleSprache({ sprachen, standard, speicherSchluessel = "lernspiele-sprache" }) {
  const gueltig = (c) => sprachen.some((s) => s.code === c);
  const ausUrl = new URLSearchParams(globalThis.location?.search ?? "").get("sprache");
  let s = null;
  try {
    if (gueltig(ausUrl)) localStorage.setItem(speicherSchluessel, ausUrl);
    s = localStorage.getItem(speicherSchluessel);
  } catch { /* localStorage gesperrt: dann ohne Merken */ }
  if (gueltig(ausUrl)) s = ausUrl;
  return gueltig(s) ? s : standard;
}

/**
 * Lädt die Texte. `laden(namespace, sprache)` liefert ein Objekt { schluessel: text }.
 * @param {{ sprachen: Array<object>, standard: string, sprache: string,
 *           namespaces: string[], laden: (ns: string, sprache: string) => Promise<object> }} opt
 */
export async function initI18n({ sprachen, standard, sprache, namespaces, laden }) {
  zustand.sprache = sprache;
  zustand.standard = standard;
  zustand.info = sprachen.find((s) => s.code === sprache) ?? sprachen.find((s) => s.code === standard);
  const holen = (code) =>
    Promise.all(namespaces.map((ns) => laden(ns, code).catch(() => ({})))).then((teile) => Object.assign({}, ...teile));
  const [texte, rueckfall] = await Promise.all([holen(sprache), sprache === standard ? null : holen(standard)]);
  zustand.texte = texte;
  zustand.rueckfall = rueckfall ?? texte;
  if (globalThis.document) document.documentElement.lang = zustand.info.html ?? sprache;
}

/** Nur für Tests und Werkzeuge: Texte direkt setzen. */
export function setzeTexte({ sprache, standard = sprache, info = { code: sprache }, texte, rueckfall = texte }) {
  Object.assign(zustand, { sprache, standard, info, texte, rueckfall });
}

export const aktuelleSprache = () => zustand.sprache;
export const sprachInfo = () => zustand.info;
export const hatText = (schluessel) => schluessel in zustand.texte || schluessel in zustand.rueckfall;

function schrift(text) {
  const umwandeln = SCHRIFTEN[zustand.info?.schrift];
  return umwandeln ? umwandeln(text) : text;
}

/** Text holen. Fehlt der Schlüssel ganz, kommt der Schlüssel selbst zurück (fällt beim Testen auf). */
export function t(schluessel, werte = {}) {
  const eigen = zustand.texte[schluessel];
  if (eigen !== undefined) return schrift(format(eigen, werte, zustand.info?.intl ?? zustand.sprache));
  const ersatz = zustand.rueckfall[schluessel];
  if (ersatz !== undefined) return format(ersatz, werte, zustand.standard);
  return schluessel;
}

/** Wörter aus dem Code (z. B. Namen auf Knöpfen) in der Schrift der Sprache. */
export const tn = (wort) => schrift(wort);

/** Datum in der Sprache der Seite. */
export const datum = (d = new Date()) => d.toLocaleDateString(zustand.info?.intl ?? zustand.sprache);

// Geschichten und Bausteine für Proportionalität (6. Klasse).
// Drei Stufen wie im Arbeitsblatt «Proportionalität – vereinfachte Lernaufgaben».
// Zahlen bleiben in der 2er-, 4er-, 5er- und 10er-Reihe (Stufe 3 etwas grösser).
//
// Eine Geschichte: Grösse oben, Grösse unten, Einheiten (eo/eu), mögliche Werte pro 1 (v),
// Satz mit Wertepaar und Frage. Die Texte kommen aus locales/ und werden erst beim ersten
// Gebrauch erzeugt (dann sind die Sprachdateien geladen).
import { aktuelleSprache, t } from "@lernwerkstatt/i18n";
import { kaestchen, notiz } from "@lernwerkstatt/bildhilfen";

let cache = null, cacheSprache = null;
export function geschichten() {
  if (cache && cacheSprache === aktuelleSprache()) return cache;
  cacheSprache = aktuelleSprache();
  cache = {
    fuss: {
      gleich: t("fuss_gleich"), oben: t("zeit_h"), unten: t("weg_km"), eo: () => "h", eu: "km", v: [4, 5],
      satz: (a, b) => t("fuss_satz", { a, b }), frage: (x) => t("fuss_frage", { x })
    },
    velo: {
      gleich: t("velo_gleich"), oben: t("zeit_h"), unten: t("weg_km"), eo: () => "h", eu: "km", v: [10, 20],
      satz: (a, b) => t("velo_satz", { a, b }), frage: (x) => t("velo_frage", { x })
    },
    aepfel: {
      oben: t("gewicht_kg"), unten: t("preis_fr"), eo: () => "kg", eu: "Fr.", v: [2, 4, 5],
      satz: (a, b) => t("aepfel_satz", { a, b }), frage: (x) => t("aepfel_frage", { x })
    },
    hefte: {
      gleich: t("hefte_gleich"), oben: t("hefte"), unten: t("preis_fr"), eo: (n) => t("heft_einheit", { n }), eu: "Fr.", v: [2, 5],
      satz: (a, b) => t("hefte_satz", { a, b }), frage: (x) => t("hefte_frage", { x })
    },
    wasser: {
      gleich: t("wasser_gleich"), oben: t("zeit_min"), unten: t("wasser_l"), eo: () => "min", eu: "l", v: [2, 4, 5, 10],
      satz: (a, b) => t("wasser_satz", { a, b }), frage: (x) => t("wasser_frage", { x })
    }
  };
  return cache;
}

/** Wertetabelle; "?" wird als Lücke markiert, null bleibt leer. */
export function tabelle(k, oben, unten) {
  const zelle = (w) => (w === "?" ? `<td class="luecke">?</td>` : `<td>${w ?? ""}</td>`);
  return `<table class="wt">
    <tr><th class="name">${k.oben}</th>${oben.map((o) => `<th>${o}</th>`).join("")}</tr>
    <tr><td class="name">${k.unten}</td>${unten.map(zelle).join("")}</tr>
  </table>`;
}

export const pfeil = (k, x) => `${x} ${k.eo(x)} → ? ${k.eu}`;
export const tipp = (text) => `<p class="tipp">💡 ${text}</p>`;
export const anz = (k, n) => `${n} ${k.eo(n)}`;
export const bt = notiz;

/** Eine Zeile im Balkenbild: jedes Kästchen ist gleich viel (z. B. 1 h). */
export const zeile = (links, n, farbe, text, rechts, frage = false) =>
  ({ links, teile: kaestchen(n, farbe, text), rechts, frage });

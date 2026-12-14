// Gemeinsame Bausteine für alle Bildhilfen.
// Farben kommen immer aus dem Theme (CSS-Variablen --lw-bild-*), nie als feste Werte.
import { t } from "@lernwerkstatt/i18n";

/** Farbe aus dem Theme, z. B. farbe("blau") → var(--lw-bild-blau) */
export const farbe = (name) => `var(--lw-bild-${name})`;

/** Benannte Farben für Aufgaben (z. B. Kästchen im Balkenmodell). */
export const FARBEN = {
  BLAU: farbe("blau"), ROT: farbe("rot"), GRUEN: farbe("gruen"), ORANGE: farbe("orange"), LEER: farbe("leer")
};

/** style-Attribut für SVG-Formen: stil({ fill: "blau", stroke: "linie" }) */
export function stil({ fill, stroke, breite } = {}) {
  const teile = [];
  if (fill) teile.push(`fill:${fill.startsWith("var(") || fill === "none" ? fill : farbe(fill)}`);
  if (stroke) teile.push(`stroke:${stroke.startsWith("var(") ? stroke : farbe(stroke)}`);
  if (breite) teile.push(`stroke-width:${breite}`);
  return `style="${teile.join(";")}"`;
}

export function svgBox(breite, hoehe, inhalt, beschreibung) {
  // Etwas grösser darstellen (gut sichtbar), auf schmalen Bildschirmen schrumpft es per CSS
  const anzeige = Math.round(breite * Math.min(1.6, 600 / breite));
  return `<svg class="bild" viewBox="0 0 ${breite} ${hoehe}" width="${anzeige}" role="img" aria-label="${beschreibung}">${inhalt}</svg>`;
}

export const notiz = (text) => `<p class="bild-text">${text}</p>`;

export const kreuz = (cx, cy, d, breite = 4) =>
  `<path d="M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}" ${stil({ fill: "none", stroke: "rot", breite })} stroke-linecap="round"/>`;

export { t };

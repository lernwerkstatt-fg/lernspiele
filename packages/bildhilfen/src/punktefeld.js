// Punktefeld für das Einmaleins: zeilen Reihen mit je spalten Punkten, Lücke nach jedem 5er-Block.
// teil: ab dieser Spalte andere Farbe (z. B. 10 beim grossen Einmaleins: 14 = 10 + 4).
// einheit: Beschriftung in jedem Punkt (z. B. "10" für Zehnerpunkte).
import { stil, svgBox, t } from "./svg.js";

export function punktefeld(zeilen, spalten, { teil = 0, einheit = "" } = {}) {
  const r = einheit ? 12 : spalten > 12 ? 7 : 9, abstand = 2 * r + 5, rand = 12, luecke = 8;
  const pos = (i) => rand + r + i * abstand + Math.floor(i / 5) * luecke;
  let s = "";
  for (let z = 0; z < zeilen; z++)
    for (let sp = 0; sp < spalten; sp++) {
      const f = teil && sp >= teil ? "orange" : "blau";
      s += `<circle cx="${pos(sp)}" cy="${pos(z)}" r="${r}" ${stil({ fill: f, stroke: "linie", breite: 1.5 })}/>`;
      if (einheit) s += `<text x="${pos(sp)}" y="${pos(z) + 4}" font-size="${einheit.length > 2 ? 9 : 11}" text-anchor="middle" ${stil({ fill: "auf-farbe" })} font-weight="700">${einheit}</text>`;
    }
  const breite = pos(spalten - 1) + r + rand, hoehe = pos(zeilen - 1) + r + rand;
  return svgBox(breite, hoehe, s, `${t("aria_punktefeld")}: ${zeilen} × ${spalten}`);
}

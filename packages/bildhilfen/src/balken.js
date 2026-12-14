// Balkenmodell (Proportionalität).
// zeilen: [{ links: "2 h", teile: [{ l: 1, farbe, text }], rechts: "= 12 km", frage: true }]
// Die Länge l jedes Kästchens ist proportional; so sieht man «doppelt so lange → doppelt so weit».
// farbe: ein Wert aus FARBEN (Theme-Variable).
import { stil, svgBox, t } from "./svg.js";

export const kaestchen = (n, farbe, text = "") => Array.from({ length: n }, () => ({ l: 1, farbe, text }));

export function balken(zeilen) {
  const links = 100, rechts = 120, platz = 430, hoeheZeile = 46, rand = 8;
  const max = Math.max(...zeilen.map((z) => z.teile.reduce((s, x) => s + x.l, 0)));
  const einheit = Math.min(60, platz / max);
  let s = "";
  zeilen.forEach((z, j) => {
    const y = rand + j * hoeheZeile;
    s += `<text x="${links - 10}" y="${y + 24}" font-size="15" text-anchor="end" font-weight="600" ${stil({ fill: "schrift" })}>${z.links}</text>`;
    let x = links;
    z.teile.forEach((teil) => {
      const w = teil.l * einheit;
      s += `<rect x="${x}" y="${y}" width="${w}" height="34" rx="4" ${stil({ fill: teil.farbe, stroke: "linie", breite: 1.5 })}/>`;
      if (teil.text && w >= 30) s += `<text x="${x + w / 2}" y="${y + 22}" font-size="${w >= 44 ? 12 : 10}" text-anchor="middle" ${stil({ fill: "schrift" })}>${teil.text}</text>`;
      x += w;
    });
    s += `<text x="${x + 8}" y="${y + 24}" font-size="17" font-weight="700" ${stil({ fill: z.frage ? "frage" : "schrift" })}>${z.rechts}</text>`;
  });
  const breite = links + max * einheit + rechts, hoehe = 2 * rand + zeilen.length * hoeheZeile - 12;
  return svgBox(breite, hoehe, s, t("aria_balken") + ": " + zeilen.map((z) => `${z.links} ${z.rechts}`).join(", "));
}

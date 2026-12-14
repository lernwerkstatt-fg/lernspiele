// Zehnerstangen und Einerwürfel (Zehnersystem-Holz, Zahlen bis 100).
// plus: a blau, b rot daneben. minus: a blau, b davon durchgestrichen (ohne Übertrag).
import { kreuz, notiz, stil, svgBox, t } from "./svg.js";

export function zehnerHolz(a, b, art) {
  const w = 16, rand = 12, luecke = 6, gruppe = 22, hoehe = 2 * rand + 10 * w;
  let x = rand, s = "";
  const stange = (f, weg) => {
    let out = "";
    for (let i = 0; i < 10; i++)
      out += `<rect x="${x}" y="${rand + i * w}" width="${w}" height="${w}" ${stil({ fill: weg ? "weg" : f, stroke: "linie", breite: 1.2 })}/>`;
    if (weg) out += `<line x1="${x - 3}" y1="${rand + 5 * w + 40}" x2="${x + w + 3}" y2="${rand + 5 * w - 40}" ${stil({ stroke: "rot", breite: 4 })} stroke-linecap="round"/>`;
    x += w + luecke;
    return out;
  };
  // Einerwürfel in Spalten zu 5, von unten nach oben
  const wuerfel = (n, f, weg = 0) => {
    let out = "";
    for (let i = 0; i < n; i++) {
      const sp = Math.floor(i / 5), z = i % 5;
      const wx = x + sp * (w + 4), wy = hoehe - rand - (z + 1) * (w + 4) + 4;
      const istWeg = i >= n - weg;
      out += `<rect x="${wx}" y="${wy}" width="${w}" height="${w}" rx="2" ${stil({ fill: istWeg ? "weg" : f, stroke: "linie", breite: 1.2 })}/>`;
      if (istWeg) out += kreuz(wx + w / 2, wy + w / 2, w * 0.4);
    }
    if (n) x += Math.ceil(n / 5) * (w + 4) + luecke;
    return out;
  };
  const az = Math.floor(a / 10), ae = a % 10, bz = Math.floor(b / 10), be = b % 10;
  if (art === "plus") {
    for (let i = 0; i < az; i++) s += stange("blau");
    s += wuerfel(ae, "blau");
    x += gruppe;
    for (let i = 0; i < bz; i++) s += stange("rot");
    s += wuerfel(be, "rot");
  } else {
    for (let i = 0; i < az; i++) s += stange("blau", i >= az - bz);
    s += wuerfel(ae, "blau", be);
  }
  const breite = x - luecke + rand;
  const text = t(art === "plus" ? "holz_plus" : "holz_minus", { a, b });
  return svgBox(breite, hoehe, s, `${t("aria_holz")}: ${a} ${art === "plus" ? "+" : "−"} ${b}`) + notiz(text);
}

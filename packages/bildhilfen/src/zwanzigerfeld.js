// Zwanzigerfeld (2 Reihen à 10, Lücke nach 5).
// plus: a blaue + b rote Punkte. minus: a blaue Punkte, die letzten b durchgestrichen.
import { kreuz, notiz, stil, svgBox, t } from "./svg.js";

export function zwanzigerfeld(a, b, art) {
  const r = 13, abstand = 32, rand = 18;
  const x = (i) => rand + r + (i % 10) * abstand + (i % 10 >= 5 ? 14 : 0);
  const y = (i) => rand + r + Math.floor(i / 10) * abstand;
  const breite = 2 * rand + 9 * abstand + 14 + 2 * r, hoehe = 2 * rand + abstand + 2 * r;
  let s = `<rect x="3" y="3" width="${breite - 6}" height="${hoehe - 6}" rx="10" ${stil({ fill: "leer", stroke: "rahmen", breite: 2 })}/>`;
  for (let i = 0; i < 20; i++) {
    let f = "leer", weg = false;
    if (art === "plus") f = i < a ? "blau" : i < a + b ? "rot" : "leer";
    else { f = i < a ? "blau" : "leer"; weg = i >= a - b && i < a; }
    s += `<circle cx="${x(i)}" cy="${y(i)}" r="${r}" ${stil({ fill: weg ? "weg" : f, stroke: "linie", breite: 2 })}/>`;
    if (weg) s += kreuz(x(i), y(i), r * 0.75);
  }
  const text = t(art === "plus" ? "zf_plus" : "zf_minus", { a, b });
  return svgBox(breite, hoehe, s, `${t("aria_zwanziger")}: ${a} ${art === "plus" ? "+" : "−"} ${b}`) + notiz(text);
}

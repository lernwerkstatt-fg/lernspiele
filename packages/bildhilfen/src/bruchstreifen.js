// Bruchstreifen: nenner Teile, zaehler davon gefärbt. gruppe > 1: dicke Striche nach je gruppe Teilen.
import { stil, svgBox, t } from "./svg.js";

export function bruchstreifen(zaehler, nenner, gruppe = 1) {
  const breite = 520, hoehe = 60, rand = 10, w = (breite - 2 * rand) / nenner;
  let s = "";
  for (let i = 0; i < nenner; i++)
    s += `<rect x="${rand + i * w}" y="${rand}" width="${w}" height="${hoehe - 2 * rand}" ${stil({ fill: i < zaehler ? "blau" : "leer", stroke: "teil", breite: 1 })}/>`;
  if (gruppe > 1)
    for (let i = 0; i <= nenner; i += gruppe)
      s += `<line x1="${rand + i * w}" y1="${rand - 6}" x2="${rand + i * w}" y2="${hoehe - rand + 6}" ${stil({ stroke: "kontur", breite: 4 })}/>`;
  s += `<rect x="${rand}" y="${rand}" width="${breite - 2 * rand}" height="${hoehe - 2 * rand}" ${stil({ fill: "none", stroke: "kontur", breite: 3 })}/>`;
  return svgBox(breite, hoehe, s, `${t("aria_bruch")}: ${zaehler}/${nenner}`);
}

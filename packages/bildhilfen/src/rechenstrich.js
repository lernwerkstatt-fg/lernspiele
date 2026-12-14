// Rechenstrich (ohne Massstab, Sprünge als Bögen).
// start: Startzahl, schritte: z. B. [200, 50] oder [-200, -30].
// verstecke: "ende" → letzte Zahl als «?»; "boegen" → Sprungweiten als «?» (Ergänzen).
import { notiz, stil, svgBox, t } from "./svg.js";

export function rechenstrich(start, schritte, verstecke = "ende", textSchluessel = "strich_text") {
  const zahlen = [start];
  schritte.forEach((d) => zahlen.push(zahlen[zahlen.length - 1] + d));
  const max = Math.max(...schritte.map(Math.abs));
  const weiten = schritte.map((d) => 90 + 110 * Math.sqrt(Math.abs(d) / max));
  const rand = 50, breite = 2 * rand + weiten.reduce((s, w) => s + w, 0), linieY = 110;
  const minus = schritte[0] < 0;
  const bogen = minus ? "rot" : "gruen", schrift = minus ? "minus" : "plus";
  const xs = [minus ? breite - rand : rand];
  weiten.forEach((w) => xs.push(xs[xs.length - 1] + (minus ? -w : w)));
  let s = `<line x1="${rand - 25}" y1="${linieY}" x2="${breite - rand + 25}" y2="${linieY}" ${stil({ stroke: "linie", breite: 3 })}/>`;
  schritte.forEach((d, i) => {
    const x1 = xs[i], x2 = xs[i + 1], mitte = (x1 + x2) / 2, hoch = 70;
    s += `<path d="M${x1} ${linieY} Q${mitte} ${linieY - hoch} ${x2} ${linieY}" ${stil({ fill: "none", stroke: bogen, breite: 3 })}/>`;
    const r = minus ? 1 : -1; // Pfeilspitze am Ende des Bogens
    s += `<path d="M${x2} ${linieY}l${12 * r} -4M${x2} ${linieY}l${3 * r} -12" ${stil({ fill: "none", stroke: bogen, breite: 3 })} stroke-linecap="round"/>`;
    const label = verstecke === "boegen" ? "?" : (d > 0 ? "+" : "−") + Math.abs(d);
    s += `<text x="${mitte}" y="${linieY - hoch / 2 - 8}" font-size="20" font-weight="700" text-anchor="middle" ${stil({ fill: schrift })}>${label}</text>`;
  });
  zahlen.forEach((z, i) => {
    const zeige = !(verstecke === "ende" && i === zahlen.length - 1);
    s += `<line x1="${xs[i]}" y1="${linieY - 9}" x2="${xs[i]}" y2="${linieY + 9}" ${stil({ stroke: "linie", breite: 3 })}/>`;
    s += `<text x="${xs[i]}" y="${linieY + 34}" font-size="20" font-weight="700" text-anchor="middle" ${stil({ fill: zeige ? "schrift" : "frage" })}>${zeige ? z : "?"}</text>`;
  });
  return svgBox(breite, linieY + 48, s, t("aria_strich")) + notiz(t(textSchluessel));
}

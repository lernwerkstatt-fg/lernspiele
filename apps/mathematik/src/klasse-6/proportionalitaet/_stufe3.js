// Stufe 3 – wie die Klasse
import { t, tn } from "@lernwerkstatt/i18n";
import { waehle, zufall as z } from "@lernwerkstatt/quiz-engine";
import { balken, FARBEN, kaestchen } from "@lernwerkstatt/bildhilfen";
import { bt, geschichten, pfeil, tabelle, tipp, zeile } from "./_geschichten.js";

const { BLAU, GRUEN } = FARBEN;

/** Namenpaare für «Wer ist schneller?» */
export const NAMEN = [["Lea", "Tim"], ["Noah", "Elif"], ["Sara", "Luca"], ["Mia", "Jan"]];

export function zug() {
  const v = waehle([40, 60, 80, 100]), n = z(3, 4);
  const oben = [0.5, 1, 2, n, 5];
  const x = waehle(oben.filter((o) => o !== n));
  const k = { oben: t("zeit_h"), unten: t("weg_km"), eo: () => "h", eu: "km" };
  const erkl = x === 1 ? "" : x === 0.5 ? ` ${t("dann")} ${v} : 2 = ${v / 2} km.` : ` ${t("dann")} ${x} · ${v} = ${x * v} km.`;
  return {
    text: `<p>${t("zug_satz", { n, w: n * v })}</p>` +
      tabelle(k, oben, oben.map((o) => (o === n ? n * v : o === x ? "?" : null))) +
      `<p>${t("zug_frage", { x })}</p>`,
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${t("zuerst")} 1 h: ${n * v} : ${n} = ${v} km.${erkl}`,
    hilfe: balken([
      zeile(`${n} h`, n, BLAU, "1 h", `= ${n * v} km`),
      x === 0.5
        ? { links: "½ h", teile: [{ l: 0.5, farbe: GRUEN, text: "½ h" }], rechts: "= ? km", frage: true }
        : zeile(`${x} h`, x, GRUEN, "1 h", "= ? km", true)
    ]) + bt(t("zug_bild"))
  };
}

export function werIstSchneller() {
  const [a, b] = waehle(NAMEN).map(tn);
  const va = z(4, 8);
  let vb = z(4, 8);
  while (vb === va) vb = z(4, 8);
  const na = z(2, 3), nb = na === 2 ? 3 : 2;
  return {
    text: `<p>${t("laeuft", { name: a, d: va * na, n: na })} ${t("laeuft", { name: b, d: vb * nb, n: nb })}</p>` +
      tipp(t("schneller_tipp")),
    frage: t("schneller_frage"), auswahl: [a, b], antwort: va > vb ? a : b,
    erklaerung: `${a}: ${va * na} : ${na} = ${t("km_in_1h", { v: va })}. ${b}: ${vb * nb} : ${nb} = ${t("km_in_1h", { v: vb })}. ` +
      t("ist_schneller", { name: va > vb ? a : b }),
    hilfe: balken([zeile(a, na, BLAU, "1 h", `= ${va * na} km`), zeile(b, nb, GRUEN, "1 h", `= ${vb * nb} km`)]) +
      bt(t("schneller_bild", { a, b }))
  };
}

export function tank() {
  const { wasser } = geschichten();
  const v = waehle([3, 5, 6, 8]), x = waehle([1, 6, 10, 15]);
  const oben = [1, 4, 6, 10, 15];
  return {
    text: `<p>${wasser.satz(4, 4 * v)}</p>` +
      tabelle(wasser, oben, oben.map((o) => (o === 4 ? 4 * v : o === x ? "?" : null))) +
      `<p>${wasser.frage(x)}</p>`,
    frage: pfeil(wasser, x), antwort: x * v,
    erklaerung: `1 min: ${4 * v} : 4 = ${v} l.` + (x === 1 ? "" : ` ${x} min: ${x} · ${v} = ${x * v} l.`),
    hilfe: balken([zeile("4 min", 4, BLAU, "1 min", `= ${4 * v} l`), zeile(`${x} min`, x, GRUEN, "1 min", "= ? l", true)]) +
      bt(t("tank_bild"))
  };
}

// variante: "acht" (Plus-Regel) oder "eins" (auf 1 zurück); ohne Angabe zufällig.
export function knobelstern(variante) {
  const k = z(3, 9), acht = variante ? variante === "acht" : Math.random() < 0.5;
  const xy = { oben: "x", unten: "y" };
  return {
    text: `<p>${t("knobel_satz")}</p>` + tabelle(xy, [1, 3, 5, 8], [acht ? null : "?", 3 * k, 5 * k, acht ? "?" : null]),
    frage: `x = ${acht ? 8 : 1} → y = ?`, antwort: acht ? 8 * k : k,
    erklaerung: acht ? t("knobel_acht", { a: 3 * k, b: 5 * k, s: 8 * k }) : t("knobel_eins", { a: 3 * k, k }),
    hilfe: acht
      ? balken([
          zeile("x = 3", 3, BLAU, "", `y = ${3 * k}`),
          zeile("x = 5", 5, GRUEN, "", `y = ${5 * k}`),
          { links: "x = 8", teile: [...kaestchen(3, BLAU), ...kaestchen(5, GRUEN)], rechts: "y = ?", frage: true }
        ]) + bt(t("knobel_bild_acht"))
      : balken([zeile("x = 3", 3, BLAU, "", `y = ${3 * k}`), zeile("x = 1", 1, GRUEN, "", "y = ?", true)]) +
        bt(t("knobel_bild_eins", { w: 3 * k }))
  };
}

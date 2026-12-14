// Stufe 1 – mit Hilfe
import { t } from "@lernwerkstatt/i18n";
import { waehle, zufall as z } from "@lernwerkstatt/quiz-engine";
import { balken, FARBEN, kaestchen } from "@lernwerkstatt/bildhilfen";
import { anz, bt, geschichten, pfeil, tabelle, tipp, zeile } from "./_geschichten.js";

const { BLAU, GRUEN } = FARBEN;

export function plusSchritt() {
  const { fuss, velo, wasser, aepfel } = geschichten();
  const k = waehle([fuss, velo, wasser, aepfel]), v = waehle(k.v), x = z(3, 5);
  const oben = [], unten = [];
  for (let i = 1; i <= x; i++) { oben.push(i); unten.push(i < x ? i * v : "?"); }
  return {
    text: `<p>${k.satz(1, v)}</p>${tabelle(k, oben, unten)}<p>${k.frage(x)}</p>` +
      tipp(t("plus_tipp", { v, eu: k.eu })),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${x - 1} ${k.eo(x - 1)} → ${(x - 1) * v} ${k.eu}. ${t("noch_dazu", { v })}: ${(x - 1) * v} + ${v} = ${x * v} ${k.eu}.`,
    hilfe: balken([zeile(anz(k, 1), 1, BLAU, v, `= ${v} ${k.eu}`), zeile(anz(k, x), x, BLAU, v, `= ? ${k.eu}`, true)]) +
      bt(t("plus_bild", { e1: anz(k, 1), v, eu: k.eu, x }))
  };
}

export function verdoppeln() {
  const { aepfel, hefte, wasser, fuss } = geschichten();
  const k = waehle([aepfel, hefte, wasser, fuss]), v = waehle(k.v), i = z(1, 3);
  const oben = [1, 2, 4, 8];
  const unten = oben.map((o, j) => (j < i ? o * v : j === i ? "?" : null));
  const x = oben[i];
  return {
    text: `<p>${k.satz(1, v)}</p>${tabelle(k, oben, unten)}<p>${k.frage(x)}</p>` + tipp(t("doppel_tipp")),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${x / 2} ${k.eo(x / 2)} → ${(x / 2) * v} ${k.eu}. ${t("mal2")}: ${(x / 2) * v} · 2 = ${x * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, x / 2), x / 2, BLAU, v, `= ${(x / 2) * v} ${k.eu}`),
      { links: anz(k, x), teile: [...kaestchen(x / 2, BLAU, v), ...kaestchen(x / 2, GRUEN, v)], rechts: `= ? ${k.eu}`, frage: true }
    ]) + bt(t("doppel_bild"))
  };
}

export function halbDoppelt() {
  const b = waehle([6, 8, 10, 12, 20]), halb = Math.random() < 0.5;
  const k = { oben: t("zeit_min"), unten: t("weg_km"), eo: () => "min", eu: "km" };
  const x = halb ? 30 : 120, antwort = halb ? b / 2 : b * 2;
  const op = halb ? ": 2" : "· 2";
  return {
    text: `<p>${t("halb_satz", { b })}</p>` +
      tabelle(k, [30, 60, 120], [halb ? "?" : null, b, halb ? null : "?"]) +
      `<p>${t("halb_frage", { x })}</p>` +
      tipp(t("halb_tipp", { op, x, b })),
    frage: pfeil(k, x), antwort,
    erklaerung: `60 min ${op} = ${x} min. ${t("also")} ${b} km ${op} = ${antwort} km.`,
    hilfe: balken([zeile("60 min", 2, BLAU, "30 min", `= ${b} km`), zeile(`${x} min`, x / 30, GRUEN, "30 min", "= ? km", true)]) +
      bt(t(halb ? "halb_bild_halb" : "halb_bild_doppelt"))
  };
}

// Aufgaben für Addieren bzw. Subtrahieren, 4. Klasse (Mathematik 4, Themen 12/13, 14, 21, 23).
// 3 Stufen: bis 100 mit Zehnersystem-Holz → Analogie mit einer Wertziffer
// (5 + 7 → 50 + 70 → 500 + 700) → Rechenstrich bis 10 000 und Ergänzen bis 1000.
// Ohne Übertrag, ausser in Stufe 2 (dort hilft die kleine Aufgabe).
import { t } from "@lernwerkstatt/i18n";
import { waehle, zufall } from "@lernwerkstatt/quiz-engine";
import { rechenstrich, zehnerHolz } from "@lernwerkstatt/bildhilfen";

/** Grosse Zahlen mit Leerzeichen als Tausendertrennung (10 000). */
export const zahl = (n) => (n >= 10000 ? n.toLocaleString("de-CH").replace(/[’']/g, " ") : String(n));

// ---------- Stufe 1: bis 100, ohne Übertrag, mit Zehnerstangen ----------
export function plusBis100() {
  const az = zufall(1, 7), ae = zufall(0, 8);
  const bz = zufall(waehle([0, 1]), 9 - az), be = bz === 0 ? zufall(1, 9 - ae) : zufall(0, 9 - ae);
  const a = az * 10 + ae, b = bz * 10 + be;
  return { frage: `${a} + ${b}`, antwort: a + b, hilfe: zehnerHolz(a, b, "plus") };
}
export function minusBis100() {
  const az = zufall(2, 9), ae = zufall(0, 9);
  const bz = zufall(0, az - 1);
  if (bz === 0 && ae === 0) return minusBis100();
  const be = zufall(bz === 0 ? 1 : 0, ae);
  const a = az * 10 + ae, b = bz * 10 + be;
  return { frage: `${a} − ${b}`, antwort: a - b, hilfe: zehnerHolz(a, b, "minus") };
}

// ---------- Stufe 2: kleine Aufgabe → grosse Aufgabe (Zahlen mit einer Wertziffer) ----------
export function analogie(plus) {
  const f = waehle([10, 100, 100, 1000]);
  let x = zufall(2, 9), y = zufall(2, 9);
  if (f === 1000) while (x + y > 10) { x = zufall(1, 9); y = zufall(1, 9); }
  const [k1, k2, kErg] = plus ? [x, y, x + y] : [x + y, x, y];
  const op = plus ? "+" : "−";
  const reihe = [1, 10, 100, 1000].filter((g) => g <= f).map((g) => {
    const zeile = `${zahl(k1 * g)} ${op} ${zahl(k2 * g)} = `;
    return g === f ? `${zeile}<span class="f-frage">?</span>` : zeile + zahl(kErg * g);
  });
  return {
    text: `<p class="tipp">${t("kleine_aufgabe", { k: `${k1} ${op} ${k2} = ${kErg}` })}</p>`,
    frage: `${zahl(k1 * f)} ${op} ${zahl(k2 * f)}`,
    antwort: kErg * f,
    hilfe: `<p class="bild-text bild-reihe">${reihe.join("<br>")}</p>
            <p class="bild-text">${t("kleine_hilft")}</p>`
  };
}

// ---------- Stufe 3: Rechenstrich (zwei Wertziffern), Ergänzen bis 1000 ----------
export function zweiWertziffern(f, plus) {
  // f = 10: Hunderter und Zehner (340 + 250), f = 100: Tausender und Hunderter (3200 + 1500)
  const ah = zufall(plus ? 1 : 3, plus ? 7 : 9), az = zufall(plus ? 0 : 2, plus ? 8 : 9);
  const bh = plus ? zufall(1, 9 - ah) : zufall(1, ah - 1), bz = plus ? zufall(1, 9 - az) : zufall(1, az);
  const a = (ah * 10 + az) * f, b = (bh * 10 + bz) * f;
  const hz = bh * 10 * f, zz = bz * f;
  return plus
    ? { frage: `${a} + ${b}`, antwort: a + b, hilfe: rechenstrich(a, [hz, zz]) }
    : { frage: `${a} − ${b}`, antwort: a - b, hilfe: rechenstrich(a, [-hz, -zz]) };
}
// Ergänzen bis 1000: plus → «350 + ? = 1000», minus → «1000 − 350» (Ergänzen als Strategie)
export function ergaenzen(plus) {
  const a = zufall(1, 9) * 100 + waehle([0, 50, zufall(1, 9) * 10]);
  if (a >= 1000) return ergaenzen(plus);
  const bisHundert = (100 - (a % 100)) % 100, rest = 1000 - a - bisHundert;
  const schritte = [bisHundert, rest].filter(Boolean);
  return {
    frage: plus ? `${a} + ? = 1000` : `1000 − ${a}`, antwort: 1000 - a,
    hilfe: rechenstrich(a, schritte, "boegen", "strich_ergaenzen")
  };
}

// Stufe 2 – Schritt für Schritt
import { t } from "@lernwerkstatt/i18n";
import { waehle, zufall as z } from "@lernwerkstatt/quiz-engine";
import { balken, FARBEN, kaestchen } from "@lernwerkstatt/bildhilfen";
import { anz, bt, geschichten, pfeil, tabelle, tipp, zeile } from "./_geschichten.js";

const { BLAU, GRUEN, LEER } = FARBEN;

export function aufEins() {
  const { fuss, velo, hefte, wasser, aepfel } = geschichten();
  const k = waehle([fuss, velo, hefte, wasser, aepfel]), v = waehle(k.v), n = z(2, 4);
  return {
    text: `<p>${k.satz(n, n * v)}</p>${tabelle(k, [1, n], ["?", n * v])}<p>${k.frage(1)}</p>` + tipp(t("eins_tipp", { n })),
    frage: pfeil(k, 1), antwort: v,
    erklaerung: `${n} ${k.eo(n)} : ${n} = 1 ${k.eo(1)}. ${t("also")} ${n * v} ${k.eu} : ${n} = ${v} ${k.eu}.`,
    hilfe: balken([zeile(anz(k, n), n, BLAU, anz(k, 1), `= ${n * v} ${k.eu}`), zeile(anz(k, 1), 1, GRUEN, anz(k, 1), `= ? ${k.eu}`, true)]) +
      bt(t("eins_bild", { n, w: n * v, eu: k.eu }))
  };
}

export function ueberEins() {
  const { fuss, velo, hefte, wasser, aepfel } = geschichten();
  const k = waehle([fuss, velo, hefte, wasser, aepfel]), v = waehle(k.v), n = z(2, 3);
  const x = waehle([4, 5, 6, 9, 10]);
  return {
    text: `<p>${k.satz(n, n * v)}</p>${tabelle(k, [1, n, x], [null, n * v, "?"])}<p>${k.frage(x)}</p>` + tipp(t("ueber_tipp")),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${t("zuerst")} 1 ${k.eo(1)}: ${n * v} : ${n} = ${v} ${k.eu}. ${t("dann")} ${x} · ${v} = ${x * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, n), n, BLAU, anz(k, 1), `= ${n * v} ${k.eu}`),
      zeile(anz(k, 1), 1, LEER, anz(k, 1), `= ? ${k.eu}`),
      zeile(anz(k, x), x, GRUEN, anz(k, 1), `= ? ${k.eu}`, true)
    ]) + bt(t("ueber_bild", { x }))
  };
}

export function plusRegel() {
  const { fuss, velo, wasser, hefte } = geschichten();
  const k = waehle([fuss, velo, wasser, hefte]), v = waehle(k.v);
  const a = z(1, 3), b = z(a + 1, 4);
  return {
    text: `<p>${k.gleich}</p>` + tabelle(k, [a, b, a + b], [a * v, b * v, "?"]) + `<p>${k.frage(a + b)}</p>` +
      tipp(t("plusregel_tipp", { a, b, s: a + b })),
    frage: pfeil(k, a + b), antwort: (a + b) * v,
    erklaerung: `${a} + ${b} = ${a + b}. ${t("also")} ${a * v} + ${b * v} = ${(a + b) * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, a), a, BLAU, "", `= ${a * v} ${k.eu}`),
      zeile(anz(k, b), b, GRUEN, "", `= ${b * v} ${k.eu}`),
      { links: anz(k, a + b), teile: [...kaestchen(a, BLAU), ...kaestchen(b, GRUEN)], rechts: `= ? ${k.eu}`, frage: true }
    ]) + bt(t("plusregel_bild"))
  };
}

export function proportionalOderNicht() {
  const ja = Math.random() < 0.5, v = waehle([2, 3, 4, 5]), g = waehle([3, 4, 5, 6]);
  let k, unten;
  if (ja) {
    k = waehle([
      { oben: t("broetchen"), unten: t("preis_fr"), s: t("broetchen_satz", { v }) },
      { oben: t("kinokarten"), unten: t("preis_fr"), s: t("kino_satz", { v: v * 3 }), f: 3 },
      { oben: t("zeit_h"), unten: t("weg_km"), s: t("sara_satz") }
    ]);
    const w = v * (k.f || 1);
    unten = [w, 2 * w, 3 * w];
  } else {
    k = waehle([
      { oben: t("strecke_km"), unten: t("preis_fr"), s: t("taxi_satz", { g, v }) },
      { oben: t("zeit_h"), unten: t("preis_fr"), s: t("miete_satz", { g, v }) }
    ]);
    unten = [g + v, g + 2 * v, g + 3 * v];
  }
  return {
    text: `<p>${k.s}</p>${tabelle(k, [1, 2, 3], unten)}` + tipp(t("prop_tipp")),
    frage: t("prop_frage"), auswahl: [t("ja"), t("nein")], antwort: ja ? t("ja") : t("nein"),
    erklaerung: ja
      ? t("prop_ja", { u0: unten[0], u1: unten[1] })
      : t("prop_nein", { u0: unten[0], d: unten[0] * 2, u1: unten[1] }),
    hilfe: balken([
      { links: t("bei1"), teile: [{ l: unten[0], farbe: BLAU }], rechts: `${unten[0]}` },
      { links: t("doppelt1"), teile: [{ l: unten[0], farbe: BLAU }, { l: unten[0], farbe: BLAU }], rechts: `${unten[0] * 2}` },
      { links: t("bei2"), teile: [{ l: unten[1], farbe: GRUEN }], rechts: `${unten[1]}` }
    ]) + bt(t("prop_bild"))
  };
}

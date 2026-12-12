// Aufgaben für Proportionalität (6. Klasse). Wird von der Übung (index.html)
// und von der Prüfung (pruefung.html) gemeinsam genutzt.
// Drei Stufen wie im Arbeitsblatt «Proportionalität – vereinfachte Lernaufgaben».
// Zahlen bleiben in der 2er-, 4er-, 5er- und 10er-Reihe (Stufe 3 etwas grösser).
const z = zufall;
const wahl = (liste) => liste[z(0, liste.length - 1)];

// Geschichten: Grösse oben, Grösse unten, Satz mit Wertepaar, Frage.
// Alle Texte kommen aus shared/texte.js (t("…")), damit die Übung mehrsprachig ist.
const fuss = {
  gleich: t("fuss_gleich"),
  oben: t("zeit_h"), unten: t("weg_km"), eo: () => "h", eu: "km", v: [4, 5],
  satz: (a, b) => t("fuss_satz", { a, b }),
  frage: (x) => t("fuss_frage", { x })
};
const velo = {
  gleich: t("velo_gleich"),
  oben: t("zeit_h"), unten: t("weg_km"), eo: () => "h", eu: "km", v: [10, 20],
  satz: (a, b) => t("velo_satz", { a, b }),
  frage: (x) => t("velo_frage", { x })
};
const aepfel = {
  oben: t("gewicht_kg"), unten: t("preis_fr"), eo: () => "kg", eu: "Fr.", v: [2, 4, 5],
  satz: (a, b) => t("aepfel_satz", { a, b }),
  frage: (x) => t("aepfel_frage", { x })
};
const hefte = {
  gleich: t("hefte_gleich"),
  oben: t("hefte"), unten: t("preis_fr"), eo: (n) => t("heft_einheit", { n }), eu: "Fr.", v: [2, 5],
  satz: (a, b) => t("hefte_satz", { a, b }),
  frage: (x) => t("hefte_frage", { x })
};
const wasser = {
  gleich: t("wasser_gleich"),
  oben: t("zeit_min"), unten: t("wasser_l"), eo: () => "min", eu: "l", v: [2, 4, 5, 10],
  satz: (a, b) => t("wasser_satz", { a, b }),
  frage: (x) => t("wasser_frage", { x })
};

function tabelle(k, oben, unten) {
  const zelle = (w) => (w === "?" ? `<td class="luecke">?</td>` : `<td>${w ?? ""}</td>`);
  return `<table class="wt">
    <tr><th class="name">${k.oben}</th>${oben.map((o) => `<th>${o}</th>`).join("")}</tr>
    <tr><td class="name">${k.unten}</td>${unten.map(zelle).join("")}</tr>
  </table>`;
}
const pfeil = (k, x) => `${x} ${k.eo(x)} → ? ${k.eu}`;
const tipp = (t) => `<p class="tipp">💡 ${t}</p>`;

// Bildhilfen: Balkenbild aus shared/bilder.js. Jedes Kästchen ist gleich viel (z. B. 1 h).
const zeile = (links, n, farbe, text, rechts, frage = false) =>
  ({ links, teile: kaestchen(n, farbe, text), rechts, frage });
const bt = (t) => `<p class="bild-text">${t}</p>`;
const anz = (k, n) => `${n} ${k.eo(n)}`;

// ---------- Stufe 1 – mit Hilfe ----------
function plusSchritt() {
  const k = wahl([fuss, velo, wasser, aepfel]), v = wahl(k.v), x = z(3, 5);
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
function verdoppeln() {
  const k = wahl([aepfel, hefte, wasser, fuss]), v = wahl(k.v), i = z(1, 3);
  const oben = [1, 2, 4, 8];
  const unten = oben.map((o, j) => (j < i ? o * v : j === i ? "?" : null));
  const x = oben[i];
  return {
    text: `<p>${k.satz(1, v)}</p>${tabelle(k, oben, unten)}<p>${k.frage(x)}</p>` +
      tipp(t("doppel_tipp")),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${x / 2} ${k.eo(x / 2)} → ${(x / 2) * v} ${k.eu}. ${t("mal2")}: ${(x / 2) * v} · 2 = ${x * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, x / 2), x / 2, BLAU, v, `= ${(x / 2) * v} ${k.eu}`),
      { links: anz(k, x), teile: [...kaestchen(x / 2, BLAU, v), ...kaestchen(x / 2, GRUEN, v)], rechts: `= ? ${k.eu}`, frage: true }
    ]) + bt(t("doppel_bild"))
  };
}
function halbDoppelt() {
  const b = wahl([6, 8, 10, 12, 20]), halb = Math.random() < 0.5;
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

// ---------- Stufe 2 – Schritt für Schritt ----------
function aufEins() {
  const k = wahl([fuss, velo, hefte, wasser, aepfel]), v = wahl(k.v), n = z(2, 4);
  return {
    text: `<p>${k.satz(n, n * v)}</p>${tabelle(k, [1, n], ["?", n * v])}<p>${k.frage(1)}</p>` +
      tipp(t("eins_tipp", { n })),
    frage: pfeil(k, 1), antwort: v,
    erklaerung: `${n} ${k.eo(n)} : ${n} = 1 ${k.eo(1)}. ${t("also")} ${n * v} ${k.eu} : ${n} = ${v} ${k.eu}.`,
    hilfe: balken([zeile(anz(k, n), n, BLAU, anz(k, 1), `= ${n * v} ${k.eu}`), zeile(anz(k, 1), 1, GRUEN, anz(k, 1), `= ? ${k.eu}`, true)]) +
      bt(t("eins_bild", { n, w: n * v, eu: k.eu }))
  };
}
function ueberEins() {
  const k = wahl([fuss, velo, hefte, wasser, aepfel]), v = wahl(k.v), n = z(2, 3);
  const x = wahl([4, 5, 6, 9, 10]);
  return {
    text: `<p>${k.satz(n, n * v)}</p>${tabelle(k, [1, n, x], [null, n * v, "?"])}<p>${k.frage(x)}</p>` +
      tipp(t("ueber_tipp")),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${t("zuerst")} 1 ${k.eo(1)}: ${n * v} : ${n} = ${v} ${k.eu}. ${t("dann")} ${x} · ${v} = ${x * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, n), n, BLAU, anz(k, 1), `= ${n * v} ${k.eu}`),
      zeile(anz(k, 1), 1, LEER, anz(k, 1), `= ? ${k.eu}`),
      zeile(anz(k, x), x, GRUEN, anz(k, 1), `= ? ${k.eu}`, true)
    ]) + bt(t("ueber_bild", { x }))
  };
}
function plusRegel() {
  const k = wahl([fuss, velo, wasser, hefte]), v = wahl(k.v);
  const a = z(1, 3), b = z(a + 1, 4);
  return {
    text: `<p>${k.gleich}</p>` +
      tabelle(k, [a, b, a + b], [a * v, b * v, "?"]) + `<p>${k.frage(a + b)}</p>` +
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
function proportionalOderNicht() {
  const ja = Math.random() < 0.5, v = wahl([2, 3, 4, 5]), g = wahl([3, 4, 5, 6]);
  let k, satz, unten;
  if (ja) {
    k = wahl([
      { oben: t("broetchen"), unten: t("preis_fr"), s: t("broetchen_satz", { v }) },
      { oben: t("kinokarten"), unten: t("preis_fr"), s: t("kino_satz", { v: v * 3 }), f: 3 },
      { oben: t("zeit_h"), unten: t("weg_km"), s: t("sara_satz") }
    ]);
    const w = v * (k.f || 1);
    satz = k.s; unten = [w, 2 * w, 3 * w];
  } else {
    k = wahl([
      { oben: t("strecke_km"), unten: t("preis_fr"), s: t("taxi_satz", { g, v }) },
      { oben: t("zeit_h"), unten: t("preis_fr"), s: t("miete_satz", { g, v }) }
    ]);
    satz = k.s; unten = [g + v, g + 2 * v, g + 3 * v];
  }
  return {
    text: `<p>${satz}</p>${tabelle(k, [1, 2, 3], unten)}` +
      tipp(t("prop_tipp")),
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

// ---------- Stufe 3 – wie die Klasse ----------
function zug() {
  const v = wahl([40, 60, 80, 100]), n = z(3, 4);
  const oben = [0.5, 1, 2, n, 5];
  const x = wahl(oben.filter((o) => o !== n));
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
function werIstSchneller() {
  const [a, b] = wahl([["Lea", "Tim"], ["Noah", "Elif"], ["Sara", "Luca"], ["Mia", "Jan"]]).map(tn);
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
    hilfe: balken([
      zeile(a, na, BLAU, "1 h", `= ${va * na} km`),
      zeile(b, nb, GRUEN, "1 h", `= ${vb * nb} km`)
    ]) + bt(t("schneller_bild", { a, b }))
  };
}
function tank() {
  const v = wahl([3, 5, 6, 8]), x = wahl([1, 6, 10, 15]);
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
function knobelstern(variante) {
  const k = z(3, 9), acht = variante ? variante === "acht" : Math.random() < 0.5;
  const xy = { oben: "x", unten: "y" };
  return {
    text: `<p>${t("knobel_satz")}</p>` +
      tabelle(xy, [1, 3, 5, 8], [acht ? null : "?", 3 * k, 5 * k, acht ? "?" : null]),
    frage: `x = ${acht ? 8 : 1} → y = ?`, antwort: acht ? 8 * k : k,
    erklaerung: acht
      ? t("knobel_acht", { a: 3 * k, b: 5 * k, s: 8 * k })
      : t("knobel_eins", { a: 3 * k, k }),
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

// Aufgabentypen gemischt, ohne dass derselbe Typ zweimal hintereinander kommt.
function mischer(typen) {
  let beutel = [];
  return () => {
    if (beutel.length === 0) beutel = [...typen].sort(() => Math.random() - 0.5);
    return beutel.pop()();
  };
}

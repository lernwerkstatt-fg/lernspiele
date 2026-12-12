// Aufgaben für Proportionalität (6. Klasse). Wird von der Übung (index.html)
// und von der Prüfung (pruefung.html) gemeinsam genutzt.
// Drei Stufen wie im Arbeitsblatt «Proportionalität – vereinfachte Lernaufgaben».
// Zahlen bleiben in der 2er-, 4er-, 5er- und 10er-Reihe (Stufe 3 etwas grösser).
const z = zufall;
const wahl = (liste) => liste[z(0, liste.length - 1)];

// Geschichten: Grösse oben, Grösse unten, Satz mit Wertepaar, Frage.
const fuss = {
  gleich: "Tim geht immer gleich schnell.",
  oben: "Zeit (h)", unten: "Weg (km)", eo: () => "h", eu: "km", v: [4, 5],
  satz: (a, b) => `Tim geht zu Fuss. In <b>${a} h</b> geht er <b>${b} km</b>.`,
  frage: (x) => `Wie weit geht Tim in ${x} h?`
};
const velo = {
  gleich: "Mia fährt immer gleich schnell.",
  oben: "Zeit (h)", unten: "Weg (km)", eo: () => "h", eu: "km", v: [10, 20],
  satz: (a, b) => `Mia fährt Velo. In <b>${a} h</b> fährt sie <b>${b} km</b>.`,
  frage: (x) => `Wie weit fährt Mia in ${x} h?`
};
const aepfel = {
  oben: "Gewicht (kg)", unten: "Preis (Fr.)", eo: () => "kg", eu: "Fr.", v: [2, 4, 5],
  satz: (a, b) => `<b>${a} kg</b> Äpfel ${a === 1 ? "kostet" : "kosten"} <b>${b} Fr.</b>`,
  frage: (x) => `Wie viel ${x === 1 ? "kostet" : "kosten"} ${x} kg Äpfel?`
};
const hefte = {
  gleich: "Jedes Heft kostet gleich viel.",
  oben: "Hefte", unten: "Preis (Fr.)", eo: (n) => (n === 1 ? "Heft" : "Hefte"), eu: "Fr.", v: [2, 5],
  satz: (a, b) => (a === 1 ? `<b>1 Heft</b> kostet <b>${b} Fr.</b>` : `<b>${a} Hefte</b> kosten zusammen <b>${b} Fr.</b>`),
  frage: (x) => `Wie viel ${x === 1 ? "kostet 1 Heft" : `kosten ${x} Hefte`}?`
};
const wasser = {
  gleich: "Das Wasser fliesst immer gleich schnell.",
  oben: "Zeit (min)", unten: "Wasser (l)", eo: () => "min", eu: "l", v: [2, 4, 5, 10],
  satz: (a, b) => `In <b>${a} min</b> fliessen <b>${b} l</b> Wasser in einen Tank.`,
  frage: (x) => `Wie viel Wasser fliesst in ${x} min?`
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
      tipp(`Bei jedem Schritt kommen <b>+ ${v} ${k.eu}</b> dazu.`),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${x - 1} ${k.eo(x - 1)} → ${(x - 1) * v} ${k.eu}. Noch ${v} dazu: ${(x - 1) * v} + ${v} = ${x * v} ${k.eu}.`,
    hilfe: balken([zeile(anz(k, 1), 1, BLAU, v, `= ${v} ${k.eu}`), zeile(anz(k, x), x, BLAU, v, `= ? ${k.eu}`, true)]) +
      bt(`Jedes Kästchen ist ${anz(k, 1)} und ${v} ${k.eu}. Zähle ${x}-mal ${v}.`)
  };
}
function verdoppeln() {
  const k = wahl([aepfel, hefte, wasser, fuss]), v = wahl(k.v), i = z(1, 3);
  const oben = [1, 2, 4, 8];
  const unten = oben.map((o, j) => (j < i ? o * v : j === i ? "?" : null));
  const x = oben[i];
  return {
    text: `<p>${k.satz(1, v)}</p>${tabelle(k, oben, unten)}<p>${k.frage(x)}</p>` +
      tipp(`Von Feld zu Feld: oben <b>· 2</b>, unten auch <b>· 2</b>.`),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `${x / 2} ${k.eo(x / 2)} → ${(x / 2) * v} ${k.eu}. Mal 2: ${(x / 2) * v} · 2 = ${x * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, x / 2), x / 2, BLAU, v, `= ${(x / 2) * v} ${k.eu}`),
      { links: anz(k, x), teile: [...kaestchen(x / 2, BLAU, v), ...kaestchen(x / 2, GRUEN, v)], rechts: `= ? ${k.eu}`, frage: true }
    ]) + bt(`Doppelt so viele Kästchen → doppelt so viel.`)
  };
}
function halbDoppelt() {
  const b = wahl([6, 8, 10, 12, 20]), halb = Math.random() < 0.5;
  const k = { oben: "Zeit (min)", unten: "Weg (km)", eo: () => "min", eu: "km" };
  const x = halb ? 30 : 120, antwort = halb ? b / 2 : b * 2;
  const op = halb ? ": 2" : "· 2";
  return {
    text: `<p>Mia fährt Velo. In <b>60 min</b> fährt sie genau <b>${b} km</b>.</p>` +
      tabelle(k, [30, 60, 120], [halb ? "?" : null, b, halb ? null : "?"]) +
      `<p>Wie weit fährt Mia in ${x} min?</p>` +
      tipp(`60 min <b>${op}</b> = ${x} min. Also auch ${b} km <b>${op}</b>.`),
    frage: pfeil(k, x), antwort,
    erklaerung: `60 min ${op} = ${x} min. Also ${b} km ${op} = ${antwort} km.`,
    hilfe: balken([zeile("60 min", 2, BLAU, "30 min", `= ${b} km`), zeile(`${x} min`, x / 30, GRUEN, "30 min", "= ? km", true)]) +
      bt(`Jedes Kästchen ist 30 min. ${halb ? "Halb so viele" : "Doppelt so viele"} Kästchen → ${halb ? "halb so weit" : "doppelt so weit"}.`)
  };
}

// ---------- Stufe 2 – Schritt für Schritt ----------
function aufEins() {
  const k = wahl([fuss, velo, hefte, wasser, aepfel]), v = wahl(k.v), n = z(2, 4);
  return {
    text: `<p>${k.satz(n, n * v)}</p>${tabelle(k, [1, n], ["?", n * v])}<p>${k.frage(1)}</p>` +
      tipp(`Oben <b>: ${n}</b>, unten auch <b>: ${n}</b>.`),
    frage: pfeil(k, 1), antwort: v,
    erklaerung: `${n} ${k.eo(n)} : ${n} = 1 ${k.eo(1)}. Also ${n * v} ${k.eu} : ${n} = ${v} ${k.eu}.`,
    hilfe: balken([zeile(anz(k, n), n, BLAU, anz(k, 1), `= ${n * v} ${k.eu}`), zeile(anz(k, 1), 1, GRUEN, anz(k, 1), `= ? ${k.eu}`, true)]) +
      bt(`${n} gleiche Kästchen sind zusammen ${n * v} ${k.eu}. Wie viel ist <b>ein</b> Kästchen?`)
  };
}
function ueberEins() {
  const k = wahl([fuss, velo, hefte, wasser, aepfel]), v = wahl(k.v), n = z(2, 3);
  const x = wahl([4, 5, 6, 9, 10]);
  return {
    text: `<p>${k.satz(n, n * v)}</p>${tabelle(k, [1, n, x], [null, n * v, "?"])}<p>${k.frage(x)}</p>` +
      tipp(`Rechne zuerst aus, wie viel es für <b>1</b> ist.`),
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `Zuerst 1 ${k.eo(1)}: ${n * v} : ${n} = ${v} ${k.eu}. Dann ${x} · ${v} = ${x * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, n), n, BLAU, anz(k, 1), `= ${n * v} ${k.eu}`),
      zeile(anz(k, 1), 1, LEER, anz(k, 1), `= ? ${k.eu}`),
      zeile(anz(k, x), x, GRUEN, anz(k, 1), `= ? ${k.eu}`, true)
    ]) + bt(`1. Wie viel ist ein Kästchen? 2. Dann ${x}-mal so viel.`)
  };
}
function plusRegel() {
  const k = wahl([fuss, velo, wasser, hefte]), v = wahl(k.v);
  const a = z(1, 3), b = z(a + 1, 4);
  return {
    text: `<p>${k.gleich}</p>` +
      tabelle(k, [a, b, a + b], [a * v, b * v, "?"]) + `<p>${k.frage(a + b)}</p>` +
      tipp(`Plus-Regel: ${a} + ${b} = ${a + b}. Rechne unten auch plus.`),
    frage: pfeil(k, a + b), antwort: (a + b) * v,
    erklaerung: `${a} + ${b} = ${a + b}. Also ${a * v} + ${b * v} = ${(a + b) * v} ${k.eu}.`,
    hilfe: balken([
      zeile(anz(k, a), a, BLAU, "", `= ${a * v} ${k.eu}`),
      zeile(anz(k, b), b, GRUEN, "", `= ${b * v} ${k.eu}`),
      { links: anz(k, a + b), teile: [...kaestchen(a, BLAU), ...kaestchen(b, GRUEN)], rechts: `= ? ${k.eu}`, frage: true }
    ]) + bt(`Der unterste Balken ist <span class="f-blau">blau</span> + grün zusammen.`)
  };
}
function proportionalOderNicht() {
  const ja = Math.random() < 0.5, v = wahl([2, 3, 4, 5]), g = wahl([3, 4, 5, 6]);
  let k, satz, unten;
  if (ja) {
    k = wahl([
      { oben: "Brötchen", unten: "Preis (Fr.)", s: `1 Brötchen kostet ${v} Fr.` },
      { oben: "Kinokarten", unten: "Preis (Fr.)", s: `1 Kinokarte kostet ${v * 3} Fr.`, f: 3 },
      { oben: "Zeit (h)", unten: "Weg (km)", s: `Sara wandert immer gleich schnell.` }
    ]);
    const w = v * (k.f || 1);
    satz = k.s; unten = [w, 2 * w, 3 * w];
  } else {
    k = wahl([
      { oben: "Strecke (km)", unten: "Preis (Fr.)", s: `Taxi: ${g} Fr. Grundpreis und ${v} Fr. pro km.` },
      { oben: "Zeit (h)", unten: "Preis (Fr.)", s: `Velo mieten: ${g} Fr. Grundgebühr und ${v} Fr. pro Stunde.` }
    ]);
    satz = k.s; unten = [g + v, g + 2 * v, g + 3 * v];
  }
  return {
    text: `<p>${satz}</p>${tabelle(k, [1, 2, 3], unten)}` +
      tipp(`Prüfe mit der Mal-Regel: Oben 1 → 2 ist <b>· 2</b>. Ist es unten auch <b>· 2</b>?`),
    frage: "Ist die Tabelle proportional?", auswahl: ["Ja", "Nein"], antwort: ja ? "Ja" : "Nein",
    erklaerung: ja
      ? `${unten[0]} · 2 = ${unten[1]}. Unten auch · 2, also proportional.`
      : `${unten[0]} · 2 = ${unten[0] * 2}, aber in der Tabelle steht ${unten[1]}. Wegen dem Grundpreis ist es nicht proportional.`,
    hilfe: balken([
      { links: "bei 1", teile: [{ l: unten[0], farbe: BLAU }], rechts: `${unten[0]}` },
      { links: "1 doppelt", teile: [{ l: unten[0], farbe: BLAU }, { l: unten[0], farbe: BLAU }], rechts: `${unten[0] * 2}` },
      { links: "bei 2", teile: [{ l: unten[1], farbe: GRUEN }], rechts: `${unten[1]}` }
    ]) + bt(`Sind die zwei unteren Balken gleich lang? Dann ist es proportional.`)
  };
}

// ---------- Stufe 3 – wie die Klasse ----------
function zug() {
  const v = wahl([40, 60, 80, 100]), n = z(3, 4);
  const oben = [0.5, 1, 2, n, 5];
  const x = wahl(oben.filter((o) => o !== n));
  const k = { oben: "Zeit (h)", unten: "Weg (km)", eo: () => "h", eu: "km" };
  const erkl = x === 1 ? "" : x === 0.5 ? ` Dann ${v} : 2 = ${v / 2} km.` : ` Dann ${x} · ${v} = ${x * v} km.`;
  return {
    text: `<p>Ein Zug fährt immer gleich schnell. In <b>${n} h</b> fährt er <b>${n * v} km</b>.</p>` +
      tabelle(k, oben, oben.map((o) => (o === n ? n * v : o === x ? "?" : null))) +
      `<p>Wie weit fährt der Zug in ${x} h?</p>`,
    frage: pfeil(k, x), antwort: x * v,
    erklaerung: `Zuerst 1 h: ${n * v} : ${n} = ${v} km.${erkl}`,
    hilfe: balken([
      zeile(`${n} h`, n, BLAU, "1 h", `= ${n * v} km`),
      x === 0.5
        ? { links: "½ h", teile: [{ l: 0.5, farbe: GRUEN, text: "½ h" }], rechts: "= ? km", frage: true }
        : zeile(`${x} h`, x, GRUEN, "1 h", "= ? km", true)
    ]) + bt(`Zuerst: Wie viele km fährt der Zug in einem Kästchen (1 h)?`)
  };
}
function werIstSchneller() {
  const [a, b] = wahl([["Lea", "Tim"], ["Noah", "Elif"], ["Sara", "Luca"], ["Mia", "Jan"]]);
  const va = z(4, 8);
  let vb = z(4, 8);
  while (vb === va) vb = z(4, 8);
  const na = z(2, 3), nb = na === 2 ? 3 : 2;
  return {
    text: `<p>${a} läuft <b>${va * na} km in ${na} h</b>. ${b} läuft <b>${vb * nb} km in ${nb} h</b>.</p>` +
      tipp(`Rechne für beide: Wie weit kommen sie in 1 h?`),
    frage: "Wer ist schneller?", auswahl: [a, b], antwort: va > vb ? a : b,
    erklaerung: `${a}: ${va * na} : ${na} = ${va} km in 1 h. ${b}: ${vb * nb} : ${nb} = ${vb} km in 1 h. ` +
      `Also ist ${va > vb ? a : b} schneller.`,
    hilfe: balken([
      zeile(a, na, BLAU, "1 h", `= ${va * na} km`),
      zeile(b, nb, GRUEN, "1 h", `= ${vb * nb} km`)
    ]) + bt(`Jedes Kästchen ist 1 h. Wie viele km sind in <b>einem</b> Kästchen, bei ${a} und bei ${b}?`)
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
      bt(`Zuerst: Wie viele Liter fliessen in einem Kästchen (1 min)?`)
  };
}
// variante: "acht" (Plus-Regel) oder "eins" (auf 1 zurück); ohne Angabe zufällig.
function knobelstern(variante) {
  const k = z(3, 9), acht = variante ? variante === "acht" : Math.random() < 0.5;
  const t = { oben: "x", unten: "y" };
  return {
    text: `<p>⭐ <b>Knobelstern:</b> Diese Tabelle ist proportional.</p>` +
      tabelle(t, [1, 3, 5, 8], [acht ? null : "?", 3 * k, 5 * k, acht ? "?" : null]),
    frage: `x = ${acht ? 8 : 1} → y = ?`, antwort: acht ? 8 * k : k,
    erklaerung: acht
      ? `Plus-Regel: 3 + 5 = 8, also ${3 * k} + ${5 * k} = ${8 * k}.`
      : `3 : 3 = 1, also ${3 * k} : 3 = ${k}.`,
    hilfe: acht
      ? balken([
          zeile("x = 3", 3, BLAU, "", `y = ${3 * k}`),
          zeile("x = 5", 5, GRUEN, "", `y = ${5 * k}`),
          { links: "x = 8", teile: [...kaestchen(3, BLAU), ...kaestchen(5, GRUEN)], rechts: "y = ?", frage: true }
        ]) + bt(`8 Kästchen = 3 blaue + 5 grüne.`)
      : balken([zeile("x = 3", 3, BLAU, "", `y = ${3 * k}`), zeile("x = 1", 1, GRUEN, "", "y = ?", true)]) +
        bt(`3 gleiche Kästchen sind zusammen ${3 * k}. Wie viel ist eines?`)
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

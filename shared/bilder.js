// Bildhilfen als SVG, direkt im Code erzeugt (keine externen Bilder).
// Jede Funktion gibt einen HTML-String zurück, den eine Aufgabe als `hilfe` mitgeben kann.

const BLAU = "#6fa8ec", ROT = "#ef7d6b", GRUEN = "#7cc98d", ORANGE = "#f4a259", LEER = "#ffffff", LINIE = "#555";

function svgBox(breite, hoehe, inhalt, beschreibung) {
  // Etwas grösser darstellen (gut sichtbar), auf schmalen Bildschirmen schrumpft es per CSS
  const anzeige = Math.round(breite * Math.min(1.6, 600 / breite));
  return `<svg class="bild" viewBox="0 0 ${breite} ${hoehe}" width="${anzeige}" role="img" aria-label="${beschreibung}">${inhalt}</svg>`;
}
const notiz = (t) => `<p class="bild-text">${t}</p>`;

// ---------- Zwanzigerfeld (2 Reihen à 10, Lücke nach 5) ----------
// plus: a blaue + b rote Punkte. minus: a blaue Punkte, die letzten b durchgestrichen.
function zwanzigerfeld(a, b, art) {
  const r = 13, abstand = 32, rand = 18;
  const x = (i) => rand + r + (i % 10) * abstand + (i % 10 >= 5 ? 14 : 0);
  const y = (i) => rand + r + Math.floor(i / 10) * abstand;
  const breite = 2 * rand + 9 * abstand + 14 + 2 * r, hoehe = 2 * rand + abstand + 2 * r;
  let s = `<rect x="3" y="3" width="${breite - 6}" height="${hoehe - 6}" rx="10" fill="#fff" stroke="#bbb" stroke-width="2"/>`;
  for (let i = 0; i < 20; i++) {
    let farbe = LEER, weg = false;
    if (art === "plus") farbe = i < a ? BLAU : i < a + b ? ROT : LEER;
    else { farbe = i < a ? BLAU : LEER; weg = i >= a - b && i < a; }
    s += `<circle cx="${x(i)}" cy="${y(i)}" r="${r}" fill="${weg ? "#dfe9f7" : farbe}" stroke="${LINIE}" stroke-width="2"/>`;
    if (weg) {
      const d = r * 0.75;
      s += `<path d="M${x(i) - d} ${y(i) - d}L${x(i) + d} ${y(i) + d}M${x(i) + d} ${y(i) - d}L${x(i) - d} ${y(i) + d}" stroke="${ROT}" stroke-width="4" stroke-linecap="round"/>`;
    }
  }
  const text = art === "plus"
    ? `<span class="f-blau">${a} blaue</span> und <span class="f-rot">${b} rote</span> Punkte. Wie viele sind es zusammen?`
    : `Du hast <span class="f-blau">${a} Punkte</span>. <span class="f-rot">${b} sind weg</span>. Wie viele bleiben?`;
  return svgBox(breite, hoehe, s, `Zwanzigerfeld für ${a} ${art} ${b}`) + notiz(text);
}

// ---------- Punktefeld für das Einmaleins ----------
// zeilen Reihen mit je spalten Punkten. Lücke nach jedem 5er-Block.
// teil: ab dieser Spalte andere Farbe (z. B. 10 beim grossen Einmaleins: 14 = 10 + 4).
function punktefeld(zeilen, spalten, { teil = 0, einheit = "" } = {}) {
  const r = einheit ? 12 : spalten > 12 ? 7 : 9, abstand = 2 * r + 5, rand = 12, luecke = 8;
  const pos = (i) => rand + r + i * abstand + Math.floor(i / 5) * luecke;
  let s = "";
  for (let z = 0; z < zeilen; z++)
    for (let sp = 0; sp < spalten; sp++) {
      const farbe = teil && sp >= teil ? ORANGE : BLAU;
      s += `<circle cx="${pos(sp)}" cy="${pos(z)}" r="${r}" fill="${farbe}" stroke="${LINIE}" stroke-width="1.5"/>`;
      if (einheit) s += `<text x="${pos(sp)}" y="${pos(z) + 4}" font-size="${einheit.length > 2 ? 9 : 11}" text-anchor="middle" fill="#fff" font-weight="700">${einheit}</text>`;
    }
  const breite = pos(spalten - 1) + r + rand, hoehe = pos(zeilen - 1) + r + rand;
  return svgBox(breite, hoehe, s, `Punktefeld ${zeilen} Reihen mit je ${spalten} Punkten`);
}

// ---------- Bruchstreifen ----------
// Ein Streifen mit nenner Teilen, zaehler davon gefärbt. gruppe > 1: dicke Striche nach je gruppe Teilen.
function bruchstreifen(zaehler, nenner, gruppe = 1) {
  const breite = 520, hoehe = 60, rand = 10, w = (breite - 2 * rand) / nenner;
  let s = "";
  for (let i = 0; i < nenner; i++)
    s += `<rect x="${rand + i * w}" y="${rand}" width="${w}" height="${hoehe - 2 * rand}" fill="${i < zaehler ? BLAU : LEER}" stroke="#999" stroke-width="1"/>`;
  if (gruppe > 1)
    for (let i = 0; i <= nenner; i += gruppe)
      s += `<line x1="${rand + i * w}" y1="${rand - 6}" x2="${rand + i * w}" y2="${hoehe - rand + 6}" stroke="#222" stroke-width="4"/>`;
  s += `<rect x="${rand}" y="${rand}" width="${breite - 2 * rand}" height="${hoehe - 2 * rand}" fill="none" stroke="#222" stroke-width="3"/>`;
  return svgBox(breite, hoehe, s, `Streifen mit ${nenner} Teilen, ${zaehler} gefärbt`);
}

// ---------- Balkenmodell (Proportionalität) ----------
// zeilen: [{ links: "2 h", teile: [{ l: 1, farbe, text }], rechts: "= 12 km", frage: true }]
// Die Länge l jedes Kästchens ist proportional; so sieht man «doppelt so lange → doppelt so weit».
const kaestchen = (n, farbe, text = "") => Array.from({ length: n }, () => ({ l: 1, farbe, text }));
function balken(zeilen) {
  const links = 78, rechts = 120, platz = 430, hoeheZeile = 46, rand = 8;
  const max = Math.max(...zeilen.map((z) => z.teile.reduce((s, t) => s + t.l, 0)));
  const einheit = Math.min(60, platz / max);
  let s = "";
  zeilen.forEach((z, j) => {
    const y = rand + j * hoeheZeile;
    s += `<text x="${links - 10}" y="${y + 24}" font-size="15" text-anchor="end" font-weight="600">${z.links}</text>`;
    let x = links;
    z.teile.forEach((t) => {
      const w = t.l * einheit;
      s += `<rect x="${x}" y="${y}" width="${w}" height="34" rx="4" fill="${t.farbe}" stroke="${LINIE}" stroke-width="1.5"/>`;
      if (t.text && w >= 30) s += `<text x="${x + w / 2}" y="${y + 22}" font-size="${w >= 44 ? 12 : 10}" text-anchor="middle">${t.text}</text>`;
      x += w;
    });
    s += `<text x="${x + 8}" y="${y + 24}" font-size="17" font-weight="700" fill="${z.frage ? "#c2571a" : "#2b2b2b"}">${z.rechts}</text>`;
  });
  const breite = links + max * einheit + rechts, hoehe = 2 * rand + zeilen.length * hoeheZeile - 12;
  return svgBox(breite, hoehe, s, "Balkenbild: " + zeilen.map((z) => `${z.links} ${z.rechts}`).join(", "));
}

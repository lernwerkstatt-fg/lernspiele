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
  const text = t(art === "plus" ? "zf_plus" : "zf_minus", { a, b });
  return svgBox(breite, hoehe, s, `${t("aria_zwanziger")}: ${a} ${art === "plus" ? "+" : "−"} ${b}`) + notiz(text);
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
  return svgBox(breite, hoehe, s, `${t("aria_punktefeld")}: ${zeilen} × ${spalten}`);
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
  return svgBox(breite, hoehe, s, `${t("aria_bruch")}: ${zaehler}/${nenner}`);
}

// ---------- Balkenmodell (Proportionalität) ----------
// zeilen: [{ links: "2 h", teile: [{ l: 1, farbe, text }], rechts: "= 12 km", frage: true }]
// Die Länge l jedes Kästchens ist proportional; so sieht man «doppelt so lange → doppelt so weit».
const kaestchen = (n, farbe, text = "") => Array.from({ length: n }, () => ({ l: 1, farbe, text }));
function balken(zeilen) {
  const links = 100, rechts = 120, platz = 430, hoeheZeile = 46, rand = 8;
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
  return svgBox(breite, hoehe, s, t("aria_balken") + ": " + zeilen.map((z) => `${z.links} ${z.rechts}`).join(", "));
}

// ---------- Zehnerstangen und Einerwürfel (Zehnersystem-Holz, Zahlen bis 100) ----------
// plus: a blau, b rot daneben. minus: a blau, b davon durchgestrichen (ohne Übertrag).
function zehnerHolz(a, b, art) {
  const w = 16, rand = 12, luecke = 6, gruppe = 22, hoehe = 2 * rand + 10 * w;
  let x = rand, s = "";
  const kreuz = (cx, cy, d) =>
    `<path d="M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}" stroke="${ROT}" stroke-width="4" stroke-linecap="round"/>`;
  const stange = (farbe, weg) => {
    let t = "";
    for (let i = 0; i < 10; i++)
      t += `<rect x="${x}" y="${rand + i * w}" width="${w}" height="${w}" fill="${weg ? "#dfe9f7" : farbe}" stroke="${LINIE}" stroke-width="1.2"/>`;
    if (weg) t += `<line x1="${x - 3}" y1="${rand + 5 * w + 40}" x2="${x + w + 3}" y2="${rand + 5 * w - 40}" stroke="${ROT}" stroke-width="4" stroke-linecap="round"/>`;
    x += w + luecke;
    return t;
  };
  // Einerwürfel in Spalten zu 5, von unten nach oben
  const wuerfel = (n, farbe, weg = 0) => {
    let t = "";
    for (let i = 0; i < n; i++) {
      const sp = Math.floor(i / 5), z = i % 5;
      const wx = x + sp * (w + 4), wy = hoehe - rand - (z + 1) * (w + 4) + 4;
      const istWeg = i >= n - weg;
      t += `<rect x="${wx}" y="${wy}" width="${w}" height="${w}" rx="2" fill="${istWeg ? "#dfe9f7" : farbe}" stroke="${LINIE}" stroke-width="1.2"/>`;
      if (istWeg) t += kreuz(wx + w / 2, wy + w / 2, w * 0.4);
    }
    if (n) x += Math.ceil(n / 5) * (w + 4) + luecke;
    return t;
  };
  const az = Math.floor(a / 10), ae = a % 10, bz = Math.floor(b / 10), be = b % 10;
  if (art === "plus") {
    for (let i = 0; i < az; i++) s += stange(BLAU);
    s += wuerfel(ae, BLAU);
    x += gruppe;
    for (let i = 0; i < bz; i++) s += stange(ROT);
    s += wuerfel(be, ROT);
  } else {
    for (let i = 0; i < az; i++) s += stange(BLAU, i >= az - bz);
    s += wuerfel(ae, BLAU, be);
  }
  const breite = x - luecke + rand;
  const text = t(art === "plus" ? "holz_plus" : "holz_minus", { a, b });
  return svgBox(breite, hoehe, s, `${t("aria_holz")}: ${a} ${art === "plus" ? "+" : "−"} ${b}`) + notiz(text);
}

// ---------- Rechenstrich (ohne Massstab, Sprünge als Bögen) ----------
// start: Startzahl, schritte: z. B. [200, 50] oder [-200, -30].
// verstecke: "ende" → letzte Zahl als «?»; "boegen" → Sprungweiten als «?» (Ergänzen).
function rechenstrich(start, schritte, verstecke = "ende", textSchluessel = "strich_text") {
  const zahlen = [start];
  schritte.forEach((d) => zahlen.push(zahlen[zahlen.length - 1] + d));
  const max = Math.max(...schritte.map(Math.abs));
  const weiten = schritte.map((d) => 90 + 110 * Math.sqrt(Math.abs(d) / max));
  const rand = 50, breite = 2 * rand + weiten.reduce((s, w) => s + w, 0), linieY = 110;
  const minus = schritte[0] < 0;
  const xs = [minus ? breite - rand : rand];
  weiten.forEach((w) => xs.push(xs[xs.length - 1] + (minus ? -w : w)));
  let s = `<line x1="${rand - 25}" y1="${linieY}" x2="${breite - rand + 25}" y2="${linieY}" stroke="${LINIE}" stroke-width="3"/>`;
  schritte.forEach((d, i) => {
    const x1 = xs[i], x2 = xs[i + 1], mitte = (x1 + x2) / 2, hoch = 70;
    s += `<path d="M${x1} ${linieY} Q${mitte} ${linieY - hoch} ${x2} ${linieY}" fill="none" stroke="${minus ? ROT : GRUEN}" stroke-width="3"/>`;
    const r = minus ? 1 : -1; // Pfeilspitze am Ende des Bogens
    s += `<path d="M${x2} ${linieY}l${12 * r} -4M${x2} ${linieY}l${3 * r} -12" fill="none" stroke="${minus ? ROT : GRUEN}" stroke-width="3" stroke-linecap="round"/>`;
    const label = verstecke === "boegen" ? "?" : (d > 0 ? "+" : "−") + Math.abs(d);
    s += `<text x="${mitte}" y="${linieY - hoch / 2 - 8}" font-size="20" font-weight="700" text-anchor="middle" fill="${minus ? "#c2422c" : "#1e7a34"}">${label}</text>`;
  });
  zahlen.forEach((z, i) => {
    const zeige = !(verstecke === "ende" && i === zahlen.length - 1);
    s += `<line x1="${xs[i]}" y1="${linieY - 9}" x2="${xs[i]}" y2="${linieY + 9}" stroke="${LINIE}" stroke-width="3"/>`;
    s += `<text x="${xs[i]}" y="${linieY + 34}" font-size="20" font-weight="700" text-anchor="middle" fill="${zeige ? "#2b2b2b" : "#c2571a"}">${zeige ? z : "?"}</text>`;
  });
  return svgBox(breite, linieY + 48, s, t("aria_strich")) + notiz(t(textSchluessel));
}

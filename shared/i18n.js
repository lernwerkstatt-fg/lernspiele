// Mehrsprachigkeit für alle Lernspiele.
// Die Texte stehen in shared/texte.js (pro Text alle Sprachen nebeneinander).
// Die gewählte Sprache wird nur im Browser gemerkt (localStorage, Schlüssel «lernspiele-sprache").
// Es werden keine Personendaten gespeichert.
// Link mit fester Sprache, z. B. für einen Elternbrief: index.html?sprache=tr

const SPRACHEN = {
  de: "Deutsch", it: "Italiano", es: "Español", sq: "Shqip", sr: "Српски", bs: "Bosanski", tr: "Türkçe"
};
const LOCALE = { de: "de-CH", it: "it-CH", es: "es-ES", sq: "sq-AL", sr: "sr-Cyrl-RS", bs: "bs-Latn-BA", tr: "tr-TR" };
const SPRACH_SCHLUESSEL = "lernspiele-sprache";

const SPRACHE = (() => {
  const ausUrl = new URLSearchParams(location.search).get("sprache");
  let s = null;
  try {
    if (ausUrl && SPRACHEN[ausUrl]) localStorage.setItem(SPRACH_SCHLUESSEL, ausUrl);
    s = localStorage.getItem(SPRACH_SCHLUESSEL);
  } catch (e) { /* localStorage gesperrt: dann eben ohne Merken */ }
  if (ausUrl && SPRACHEN[ausUrl]) s = ausUrl;
  return SPRACHEN[s] ? s : "de";
})();
document.documentElement.lang = SPRACHE === "sr" ? "sr-Cyrl" : SPRACHE;

// ---------- Serbisch: Texte sind lateinisch erfasst und werden kyrillisch angezeigt ----------
// HTML-Tags und Masseinheiten (km, h, min, l, kg, Fr.) bleiben wie in den Tabellen.
const KYR = {
  "lj": "љ", "nj": "њ", "dž": "џ", "Lj": "Љ", "Nj": "Њ", "Dž": "Џ", "LJ": "Љ", "NJ": "Њ", "DŽ": "Џ",
  a: "а", b: "б", v: "в", g: "г", d: "д", đ: "ђ", e: "е", ž: "ж", z: "з", i: "и", j: "ј", k: "к",
  l: "л", m: "м", n: "н", o: "о", p: "п", r: "р", s: "с", t: "т", ć: "ћ", u: "у", f: "ф", h: "х",
  c: "ц", č: "ч", š: "ш",
  A: "А", B: "Б", V: "В", G: "Г", D: "Д", Đ: "Ђ", E: "Е", Ž: "Ж", Z: "З", I: "И", J: "Ј", K: "К",
  L: "Л", M: "М", N: "Н", O: "О", P: "П", R: "Р", S: "С", T: "Т", Ć: "Ћ", U: "У", F: "Ф", H: "Х",
  C: "Ц", Č: "Ч", Š: "Ш"
};
function kyrillisch(text) {
  return String(text).split(/(<[^>]*>|&\w+;|\b(?:km|kg|min|h|l|x|y)\b|\bFr\.)/).map((teil, i) =>
    i % 2 === 1 ? teil : teil.replace(/[LlNn][jJ]|[Dd][žŽ]|[A-Za-zčćžšđČĆŽŠĐ]/g, (b) => KYR[b] ?? b)
  ).join("");
}
// Für Namen und Wörter, die aus dem Code kommen (z. B. «Lea» auf einem Knopf).
const tn = (wort) => (SPRACHE === "sr" ? kyrillisch(wort) : wort);

// ---------- Text holen ----------
// t("schluessel", { a: 3 }) → Text in der gewählten Sprache. Fehlt eine Übersetzung, kommt Deutsch.
// In texte.js ist ein Eintrag entweder ein Text mit {platzhaltern} oder eine Funktion (für Mehrzahl).
function t(schluessel, werte = {}) {
  const eintrag = TEXTE[schluessel];
  if (!eintrag) return schluessel;
  const v = eintrag[SPRACHE] ?? eintrag.de;
  const text = typeof v === "function"
    ? v(werte)
    : v.replace(/\{(\w+)\}/g, (_, k) => (werte[k] ?? `{${k}}`));
  return SPRACHE === "sr" && eintrag.sr !== undefined ? kyrillisch(text) : text;
}

// ---------- Sprachauswahl oben auf jeder Seite ----------
function zeigeSprachwahl() {
  const leiste = document.createElement("div");
  leiste.className = "sprachleiste";
  leiste.innerHTML = `
    <label>🌐 <span class="unsichtbar">${t("sprache")}</span>
      <select id="sprachwahl" aria-label="${t("sprache")}">
        ${Object.entries(SPRACHEN).map(([code, name]) =>
          `<option value="${code}"${code === SPRACHE ? " selected" : ""}>${name}</option>`).join("")}
      </select>
    </label>
    ${SPRACHE !== "de" ? `<p class="sprachhinweis">${t("hinweis_uebersetzung")}</p>` : ""}`;
  document.body.prepend(leiste);
  leiste.querySelector("select").addEventListener("change", (e) => {
    try { localStorage.setItem(SPRACH_SCHLUESSEL, e.target.value); } catch (err) { /* egal */ }
    const url = new URL(location.href);
    url.searchParams.delete("sprache");
    if (e.target.value !== "de") url.searchParams.set("sprache", e.target.value);
    location.href = url.toString();
  });
}

// Feste Texte im HTML: <span data-t="schluessel"></span> wird ersetzt.
function uebersetzeSeite() {
  // Fehlt ein Schlüssel (z. B. alte texte.js noch im Cache), bleibt der deutsche Text im HTML stehen.
  document.querySelectorAll("[data-t]").forEach((el) => { if (TEXTE[el.dataset.t]) el.innerHTML = t(el.dataset.t); });
  const titel = document.querySelector("title[data-t]");
  if (titel) document.title = t(titel.dataset.t);
}

zeigeSprachwahl();
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", uebersetzeSeite);
else uebersetzeSeite();

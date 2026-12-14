// Kleiner ICU-MessageFormat-Formatierer (Teilmenge, ohne Abhängigkeiten).
//
// Unterstützt:
//   «Hallo {name}»                                  einfacher Platzhalter
//   «{n, plural, one {# Heft} other {# Hefte}}»     Mehrzahl nach CLDR-Regeln (Intl.PluralRules)
//   «{n, plural, =1 {ein Heft} other {…}}»          genaue Zahl
//   «{art, select, plus {…} minus {…} other {…}}»   Auswahl nach Wert
// In einem Plural-Zweig steht # für die Zahl.
//
// Die Mehrzahl-Kategorien (zero, one, two, few, many, other) kommen aus dem Browser,
// darum braucht keine Sprache eigenen Code (Serbisch/Bosnisch: one, few, other).

const cache = new Map();

/** Zerlegt einen Text in Bausteine. Ergebnis wird pro Text zwischengespeichert. */
export function parse(text) {
  if (cache.has(text)) return cache.get(text);
  let i = 0;
  const ast = leseFolge(false);
  if (i < text.length) throw new SyntaxError(`Unerwartetes «}» an Stelle ${i} in: ${text}`);
  cache.set(text, ast);
  return ast;

  function leseFolge(imZweig) {
    const teile = [];
    let roh = "";
    while (i < text.length) {
      const c = text[i];
      if (c === "{") {
        if (roh) { teile.push(roh); roh = ""; }
        teile.push(lesePlatzhalter());
      } else if (c === "}") {
        if (!imZweig) break;
        break;
      } else if (c === "#" && imZweig) {
        if (roh) { teile.push(roh); roh = ""; }
        teile.push({ typ: "zahl" });
        i++;
      } else {
        roh += c;
        i++;
      }
    }
    if (roh) teile.push(roh);
    return teile;
  }

  function lesePlatzhalter() {
    i++; // «{»
    const ende = suche([",", "}"]);
    const name = text.slice(i, ende).trim();
    i = ende;
    if (text[i] === "}") { i++; return { typ: "wert", name }; }
    i++; // «,»
    const ende2 = suche([","]);
    const art = text.slice(i, ende2).trim();
    i = ende2 + 1;
    if (art !== "plural" && art !== "select") throw new SyntaxError(`Unbekannte Art «${art}» in: ${text}`);
    const zweige = {};
    for (;;) {
      while (/\s/.test(text[i])) i++;
      if (text[i] === "}") { i++; break; }
      const auf = text.indexOf("{", i);
      if (auf < 0) throw new SyntaxError(`Fehlendes «{» in: ${text}`);
      const schluessel = text.slice(i, auf).trim();
      i = auf + 1;
      zweige[schluessel] = leseFolge(true);
      if (text[i] !== "}") throw new SyntaxError(`Fehlendes «}» in: ${text}`);
      i++;
    }
    if (!zweige.other) throw new SyntaxError(`Zweig «other» fehlt in: ${text}`);
    return { typ: art, name, zweige };
  }

  function suche(zeichen) {
    let j = i;
    while (j < text.length && !zeichen.includes(text[j])) j++;
    if (j >= text.length) throw new SyntaxError(`Platzhalter nicht geschlossen in: ${text}`);
    return j;
  }
}

const regeln = new Map();
function pluralKategorie(locale, n) {
  if (!regeln.has(locale)) regeln.set(locale, new Intl.PluralRules(locale));
  return regeln.get(locale).select(n);
}

/** Formatiert einen Text mit Werten. Fehlende Werte bleiben als {name} stehen. */
export function format(text, werte = {}, locale = "de") {
  return ausgeben(parse(text), werte, locale, undefined);
}

function ausgeben(teile, werte, locale, zahl) {
  let s = "";
  for (const t of teile) {
    if (typeof t === "string") s += t;
    else if (t.typ === "zahl") s += zahl ?? "#";
    else if (t.typ === "wert") s += t.name in werte ? werte[t.name] : `{${t.name}}`;
    else {
      const v = werte[t.name];
      let zweig;
      if (t.typ === "plural") {
        const n = Number(v);
        zweig = t.zweige[`=${n}`] ?? t.zweige[pluralKategorie(locale, n)] ?? t.zweige.other;
      } else {
        zweig = t.zweige[String(v)] ?? t.zweige.other;
      }
      s += ausgeben(zweig, werte, locale, t.typ === "plural" ? v : zahl);
    }
  }
  return s;
}

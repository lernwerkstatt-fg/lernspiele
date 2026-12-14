// Übungs-Engine: eine Runde mit N Aufgaben, Rückmeldung nach jeder Aufgabe.
//
// startQuiz(app, { titel, runden, neueAufgabe, zurueck, uebersicht })
// neueAufgabe() gibt { frage: "3 + 4", antwort: 7 } zurück.
// Enthält die Frage schon ein "?" (z. B. "7 · ? = 56"), wird kein "= ?" angehängt.
//
// Optionale Felder einer Aufgabe:
//   text:        HTML über der Frage (Geschichte, Tabelle, Tipp)
//   auswahl:     ["Ja", "Nein"] → Knöpfe statt Eingabefeld
//   erklaerung:  wird bei falscher Antwort gezeigt; dann geht es erst mit «Weiter» weiter
//   hilfe:       HTML mit Bildhilfe (@lernwerkstatt/bildhilfen). Erscheint hinter dem Knopf
//                «💡 Hilfe zeigen» und öffnet sich bei falscher Antwort von selbst.
//
// zurueck: Funktion (z. B. Stufenmenü). Dann führt der Zurück-Knopf dorthin, sonst zur Übersicht.
import { t } from "@lernwerkstatt/i18n";
import { istRichtig } from "./zufall.js";

export const PAUSE_NACH_RICHTIG_MS = 1400;

export function frageText(aufgabe) {
  return aufgabe.frage.includes("?") ? aufgabe.frage : aufgabe.frage + " = ?";
}

export function hilfeUmschalter(app) {
  const knopf = app.querySelector("#hilfe-knopf");
  const box = app.querySelector("#hilfe");
  const zeige = (an) => {
    if (!knopf) return;
    box.hidden = !an;
    knopf.setAttribute("aria-expanded", String(an));
    knopf.textContent = an ? t("hilfe_verstecken") : t("hilfe_zeigen");
  };
  knopf?.addEventListener("click", () => zeige(box.hidden));
  return zeige;
}

export function hilfeHtml(hilfe) {
  return hilfe
    ? `<button type="button" class="hilfe-knopf" id="hilfe-knopf" aria-expanded="false" aria-controls="hilfe">${t("hilfe_zeigen")}</button>
       <div id="hilfe" class="hilfe" hidden>${hilfe}</div>`
    : "";
}

export function eingabeHtml(aufgabe, knopfText = t("pruefen")) {
  return aufgabe.auswahl
    ? `<div class="auswahl">${aufgabe.auswahl
        .map((a) => `<button type="button" class="wahl" data-wert="${a}">${a}</button>`).join("")}</div>`
    : `<form id="form">
        <input id="eingabe" inputmode="decimal" autocomplete="off" aria-label="${t("antwort")}">
        <button type="submit">${knopfText}</button>
      </form>`;
}

/** Verbindet Eingabefeld bzw. Auswahlknöpfe mit einer Funktion. */
export function verbindeEingabe(app, aufgabe, weiter) {
  if (aufgabe.auswahl) {
    app.querySelectorAll(".wahl").forEach((b) => b.addEventListener("click", () => weiter(b.dataset.wert)));
    return;
  }
  const feld = app.querySelector("#eingabe");
  feld.focus();
  app.querySelector("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const wert = feld.value.trim();
    if (wert !== "") weiter(wert);
    else feld.focus();
  });
}

export function startQuiz(app, { titel, runden = 10, neueAufgabe, zurueck, uebersicht = "../index.html" }) {
  let runde = 0, punkte = 0, aufgabe, timer;

  const zurueckKnopf = () => zurueck
    ? `<button type="button" class="zurueck" id="zurueck">← ${t("zu_den_stufen")}</button>`
    : `<a class="zurueck" href="${uebersicht}">← ${t("zur_uebersicht")}</a>`;
  const verbindeZurueck = () =>
    app.querySelector("#zurueck")?.addEventListener("click", () => { clearTimeout(timer); zurueck(); });

  function zeigeAufgabe() {
    if (runde >= runden) return zeigeEnde();
    aufgabe = neueAufgabe();
    app.innerHTML = `
      ${zurueckKnopf()}
      <h1>${titel}</h1>
      <p class="fortschritt">${t("aufgabe_von", { n: runde + 1, total: runden })} · ⭐ ${punkte}</p>
      ${aufgabe.text ? `<div class="kontext">${aufgabe.text}</div>` : ""}
      <div class="frage${aufgabe.text ? " mittel" : ""}">${frageText(aufgabe)}</div>
      ${eingabeHtml(aufgabe)}
      ${hilfeHtml(aufgabe.hilfe)}
      <p id="rueckmeldung" class="rueckmeldung" aria-live="polite"></p>
      <div id="erklaerung" class="erklaerung" aria-live="polite"></div>`;
    verbindeZurueck();
    const zeigeHilfe = hilfeUmschalter(app);
    verbindeEingabe(app, aufgabe, (wert) => pruefe(wert, zeigeHilfe));
  }

  function pruefe(wert, zeigeHilfe) {
    const rm = app.querySelector("#rueckmeldung");
    app.querySelectorAll("form button, .wahl, #eingabe").forEach((el) => (el.disabled = true));
    const richtig = istRichtig(wert, aufgabe.antwort);
    if (richtig) {
      punkte++;
      rm.textContent = t("super_richtig");
      rm.className = "rueckmeldung gut";
    } else {
      rm.textContent = t("fast_richtig_ist", { a: aufgabe.antwort });
      rm.className = "rueckmeldung nochmal";
    }
    runde++;
    if (!richtig && (aufgabe.erklaerung || aufgabe.hilfe)) {
      // Bei einem Fehler: Erklärung und Bild zeigen, dann in Ruhe mit «Weiter»
      if (aufgabe.hilfe) zeigeHilfe(true);
      const box = app.querySelector("#erklaerung");
      box.innerHTML = `${aufgabe.erklaerung ? `<p>${aufgabe.erklaerung.replace(/\.\./g, ".")}</p>` : ""}<button id="weiter" type="button">${t("weiter")}</button>`;
      const weiter = box.querySelector("#weiter");
      weiter.addEventListener("click", zeigeAufgabe);
      weiter.focus();
    } else {
      timer = setTimeout(zeigeAufgabe, PAUSE_NACH_RICHTIG_MS);
    }
  }

  function zeigeEnde() {
    app.innerHTML = `
      <h1>${t("geschafft")}</h1>
      <p class="frage">${t("x_von_y_richtig", { p: punkte, n: runden })}</p>
      <button type="button" id="nochmal">${t("nochmal_spielen")}</button>
      ${zurueck ? `<button type="button" id="zurueck">${t("andere_stufe")}</button>` : ""}
      <p><a href="${uebersicht}">${t("zur_uebersicht")}</a></p>`;
    app.querySelector("#nochmal").addEventListener("click", () => { runde = 0; punkte = 0; zeigeAufgabe(); });
    verbindeZurueck();
  }

  zeigeAufgabe();
}

// Prüfung Proportionalität: alle Aufgabentypen aus den drei Stufen.
// Während der Prüfung gibt es keine Rückmeldung. Am Schluss zeigt eine Auswertung,
// was das Kind gut kann und wo es noch üben soll.
// Datenschutz: Antworten bleiben nur im Browser (im Arbeitsspeicher). Nichts wird
// gespeichert oder gesendet. Beim Neuladen ist alles weg.
import "../../_stil.css";
import "./_pruefung.css";
import { t } from "@lernwerkstatt/i18n";
import { eingabeHtml, frageText, hilfeHtml, hilfeUmschalter, istRichtig, verbindeEingabe } from "@lernwerkstatt/quiz-engine";
import { bereiche as bereicheListe, erstellePruefung, ohneTipp } from "./_bereiche.js";
import { auswertungHtml } from "./_auswertung.js";

export default function (app) {
  const bereiche = bereicheListe();
  let aufgaben = [], nr = 0, mitTipps = false;

  function zeigeStart() {
    app.innerHTML = `
      <a class="zurueck" href="index.html">← ${t("zur_uebung")}</a>
      <h1>${t("pruefung_titel")} 📝</h1>
      <div class="kontext">
        <p>${t("pr_start1", { n: bereiche.reduce((s, b) => s + b.typen.length, 0) })}</p>
        <p>${t("pr_start2")}</p>
        <p>${t("pr_start3", { wn: t("weiss_nicht") })}</p>
      </div>
      <div class="karten">
        <button type="button" class="karte start" data-tipps="0"><strong>${t("pr_starten")}</strong>${t("ohne_tipps")}</button>
        <button type="button" class="karte start" data-tipps="1"><strong>${t("pr_mit_tipps")}</strong>${t("mit_tipps_info")}</button>
      </div>`;
    app.querySelectorAll(".start").forEach((b) => b.addEventListener("click", () => {
      mitTipps = b.dataset.tipps === "1";
      aufgaben = erstellePruefung(bereiche);
      nr = 0;
      zeigeAufgabe();
    }));
  }

  function zeigeAufgabe() {
    if (nr >= aufgaben.length) return zeigeAuswertung();
    const a = aufgaben[nr];
    const text = a.text ? (mitTipps ? a.text : ohneTipp(a.text)) : "";
    app.innerHTML = `
      <button type="button" class="zurueck" id="abbrechen">← ${t("abbrechen")}</button>
      <h1>${t("pruefung")}</h1>
      <p class="fortschritt">${t("aufgabe_von", { n: nr + 1, total: aufgaben.length })}</p>
      <div class="balken-fortschritt" aria-hidden="true"><div style="width:${(nr / aufgaben.length) * 100}%"></div></div>
      ${text ? `<div class="kontext">${text}</div>` : ""}
      <div class="frage${text ? " mittel" : ""}">${frageText(a)}</div>
      ${eingabeHtml(a, t("weiter"))}
      ${mitTipps ? hilfeHtml(a.hilfe) : ""}
      <p><button type="button" class="weissnicht" id="weissnicht">${t("weiss_nicht")} ➜</button></p>`;

    const abbr = app.querySelector("#abbrechen");
    abbr.addEventListener("click", () => {
      // Zweimal klicken, damit niemand aus Versehen abbricht
      if (abbr.dataset.sicher) location.href = "index.html";
      abbr.dataset.sicher = "1";
      abbr.textContent = t("wirklich_abbrechen");
    });
    hilfeUmschalter(app);
    app.querySelector("#weissnicht").addEventListener("click", () => antworte(""));
    verbindeEingabe(app, a, antworte);
    window.scrollTo(0, 0);
  }

  function antworte(wert) {
    const a = aufgaben[nr];
    a.gegeben = wert;
    a.richtig = istRichtig(wert, a.antwort);
    nr++;
    zeigeAufgabe();
  }

  function zeigeAuswertung() {
    app.innerHTML = auswertungHtml({ aufgaben, bereiche, mitTipps });
    app.querySelector("#drucken").addEventListener("click", () => {
      app.querySelector("details.alle").open = true;
      window.print();
    });
    app.querySelector("#nochmal").addEventListener("click", zeigeStart);
    window.scrollTo(0, 0);
  }

  zeigeStart();
}

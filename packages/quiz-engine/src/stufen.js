// Übung mit mehreren Stufen: Menü mit Karten, jede Stufe startet eine Quiz-Runde.
// Mit ?stufe=N in der Adresse startet direkt Stufe N (z. B. aus der Prüfungs-Auswertung).
//
// stufenUebung(app, {
//   titel, einleitung?, menueText, nummeriert?, runden?, zusatz?, uebersicht?, zurueckOben?,
//   stufen: [{ name, info, neueAufgabe }]
// })
import { t } from "@lernwerkstatt/i18n";
import { startQuiz } from "./quiz.js";

export function stufenUebung(app, opt) {
  const { titel, einleitung = "", menueText, stufen, runden, nummeriert = false, zusatz = "",
          uebersicht = "../index.html", zurueckOben = true } = opt;

  function zeigeMenue() {
    app.innerHTML = `
      ${zurueckOben ? `<a class="zurueck" href="${uebersicht}">← ${t("zur_uebersicht")}</a>` : ""}
      <h1>${titel}</h1>
      ${einleitung ? `<div class="kontext">${einleitung}</div>` : ""}
      <p>${menueText}</p>
      <div class="karten">
        ${stufen.map((s, i) => `
          <button type="button" class="karte stufe" data-i="${i}">
            <strong>${nummeriert ? `${i + 1}. ` : ""}${s.name}</strong>${s.info}
          </button>`).join("")}
      </div>
      ${zusatz}
      ${zurueckOben ? "" : `<p><a href="${uebersicht}">${t("zur_uebersicht")}</a></p>`}`;
    app.querySelectorAll(".stufe").forEach((knopf) =>
      knopf.addEventListener("click", () => starteStufe(Number(knopf.dataset.i))));
  }

  function starteStufe(i) {
    const s = stufen[i];
    startQuiz(app, { titel: s.name, runden, neueAufgabe: s.neueAufgabe, zurueck: zeigeMenue, uebersicht });
  }

  const gewuenscht = Number(new URLSearchParams(location.search).get("stufe"));
  if (gewuenscht >= 1 && gewuenscht <= stufen.length) starteStufe(gewuenscht - 1);
  else zeigeMenue();
}

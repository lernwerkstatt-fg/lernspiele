// Auswertung am Ende der Prüfung: was gut geht, was noch geübt werden soll, Statistik, alle Aufgaben.
// Datenschutz: alles nur im Arbeitsspeicher des Browsers, nichts wird gespeichert oder gesendet.
import { datum, t } from "@lernwerkstatt/i18n";
import { sicher } from "@lernwerkstatt/quiz-engine";
import { bewertung, ohneTipp } from "./_bereiche.js";

export function auswertungHtml({ aufgaben, bereiche, mitTipps }) {
  const total = aufgaben.length;
  const punkte = aufgaben.filter((a) => a.richtig).length;
  const stat = bereiche.map((b, bi) => {
    const eigene = aufgaben.filter((a) => a.bereich === bi);
    const r = eigene.filter((a) => a.richtig).length;
    return { ...b, r, n: eigene.length, ...bewertung(r, eigene.length) };
  });
  const gut = stat.filter((s) => s.stufe === "gut");
  const offen = stat.filter((s) => s.stufe !== "gut").sort((x, y) => x.r / x.n - y.r / y.n);
  const anteil = punkte / total;
  const lob = t(anteil === 1 ? "lob100" : anteil >= 0.75 ? "lob75" : anteil >= 0.5 ? "lob50" : "lob0");

  return `
    <div class="nur-druck druckkopf">
      <p><b>${t("pruefung_titel")}</b> · ${datum()}${mitTipps ? ` · ${t("mit_tipps")}` : ""}</p>
      <p>${t("name_linie")} ______________________________</p>
    </div>
    <h1>${t("deine_auswertung")}</h1>
    <p class="frage mittel">${t("punkte_von", { p: punkte, n: total })}</p>
    <div class="balken-fortschritt gross" role="img" aria-label="${t("x_von_y_richtig", { p: punkte, n: total })}">
      <div style="width:${anteil * 100}%"></div>
    </div>
    <p class="lob">${lob}</p>

    <section class="block gut-block">
      <h2>${t("kannst_gut")}</h2>
      ${gut.length
        ? `<ul>${gut.map((s) => `<li><b>${s.name}</b> – ${s.was}</li>`).join("")}</ul>`
        : `<p>${t("noch_kein_bereich")}</p>`}
    </section>

    <section class="block ueben-block">
      <h2>${t("noch_ueben")}</h2>
      ${offen.length
        ? offen.map((s) => `
          <div class="uebung">
            <p><b>${s.zeichen} ${s.name}</b> (${t("x_von_y_richtig", { p: s.r, n: s.n })})</p>
            <p>${s.ueben}</p>
            <a class="ueben-link nicht-druck" href="index.html?stufe=${s.stufe}">${t("jetzt_ueben", { s: s.stufe })}</a>
          </div>`).join("")
        : `<p>${t("nichts_offen")}</p>`}
    </section>

    <section class="block">
      <h2>${t("statistik")}</h2>
      <table class="statistik">
        ${stat.map((s) => `
          <tr class="${s.stufe}">
            <th>${s.name}</th>
            <td class="zahl">${s.r} / ${s.n}</td>
            <td class="bar"><div style="width:${(s.r / s.n) * 100}%"></div></td>
            <td>${s.zeichen}</td>
          </tr>`).join("")}
      </table>
      <p class="legende">${t("legende")}</p>
    </section>

    <details class="block alle">
      <summary>${t("alle_aufgaben")}</summary>
      ${aufgaben.map((a, i) => `
        <div class="rueckblick ${a.richtig ? "r-gut" : "r-falsch"}">
          <p><b>${a.richtig ? "✅" : "❌"} ${t("aufgabe_nr", { i: i + 1 })}</b> · ${bereiche[a.bereich].name}</p>
          ${a.text ? `<div class="kontext klein">${ohneTipp(a.text)}</div>` : ""}
          <p><b>${a.frage}</b></p>
          <p>${t("deine_antwort")} <b>${a.gegeben === "" ? "–" : sicher(a.gegeben)}</b>${a.richtig ? "" : ` · ${t("richtig_label")} <b>${a.antwort}</b>`}</p>
          ${!a.richtig && a.erklaerung ? `<p class="erkl">${a.erklaerung.replace(/\.\./g, ".")}</p>` : ""}
        </div>`).join("")}
    </details>

    <div class="nicht-druck">
      <button type="button" id="drucken">${t("drucken")}</button>
      <button type="button" id="nochmal">${t("neue_pruefung")}</button>
      <p><a href="index.html">${t("zur_uebung")}</a> · <a href="../index.html">${t("zur_uebersicht_kurz")}</a></p>
      <p class="hinweis">${t("nichts_gespeichert")}</p>
    </div>`;
}

import { t } from "@lernwerkstatt/i18n";
import { karten, zurueckLink } from "@lernwerkstatt/ui";
import { finde } from "@lernwerkstatt/katalog";

export function fach(app, seite) {
  const { fach: f } = finde(seite);
  const inhalt = f.klassen.length
    ? `<p>${t("waehle_klasse")}</p>
       ${karten(f.klassen.map((k) => ({ href: `${k.id}/index.html`, symbol: k.symbol, titel: k.titel, klasse: "klasse" })))}`
    : `<div class="baustelle">
         <span class="symbol">🚧</span>
         <strong>Work in Progress</strong>
         ${f.hinweis ? `<p>${t(f.hinweis)}</p>` : ""}
       </div>`;
  app.innerHTML = `
    ${zurueckLink("../index.html", "zur_startseite")}
    <h1>${t(f.titel)}&nbsp;${f.symbol}</h1>
    ${inhalt}`;
}

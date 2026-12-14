import { t } from "@lernwerkstatt/i18n";
import { karten } from "@lernwerkstatt/ui";
import katalog from "@lernwerkstatt/katalog";

export function start(app) {
  const s = katalog.startseite;
  app.innerHTML = `
    <header class="kopf">
      ${s.bild ? `<img class="titelbild" src="${s.bild}" alt="" width="180" height="240">` : ""}
      <div class="kopf-text">
        <h1>${t(s.titel)}&nbsp;✔</h1>
        ${s.begruessung ? `<p class="begruessung">${t(s.begruessung)}</p>` : ""}
      </div>
    </header>
    <p>${t(s.aufforderung)}</p>
    ${karten(katalog.faecher.map((f) => ({ href: `${f.id}/index.html`, symbol: f.symbol, titel: f.titel, klasse: "fach" })))}`;
}

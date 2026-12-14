import { t } from "@lernwerkstatt/i18n";
import { karten, zurueckLink } from "@lernwerkstatt/ui";
import { finde } from "@lernwerkstatt/katalog";

export function klasse(app, seite) {
  const { fach: f, klasse: k } = finde(seite);
  app.innerHTML = `
    ${zurueckLink("../index.html", f.zurueck ?? "zur_uebersicht")}
    <h1>${t(f.titel)} · ${t(k.titel)}</h1>
    <p>${t("waehle_uebung")}</p>
    ${karten(k.uebungen.map((u) => ({ href: `${u.id}/index.html`, symbol: u.symbol, titel: u.titel })))}`;
}

// Karten-Raster (Fächer, Klassen, Übungen) und Zurück-Link.
import { t } from "@lernwerkstatt/i18n";

/** karten([{ href, symbol, titel (Text-Schlüssel), klasse? }]) */
export const karten = (liste) => `
  <div class="karten">
    ${liste.map((k) => `
      <a class="karte${k.klasse ? ` ${k.klasse}` : ""}" href="${k.href}">
        <span class="symbol">${k.symbol}</span><strong>${t(k.titel)}</strong>
      </a>`).join("")}
  </div>`;

export const zurueckLink = (href, schluessel) => `<a class="zurueck" href="${href}">← ${t(schluessel)}</a>`;

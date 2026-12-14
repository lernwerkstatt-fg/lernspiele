// Leiste oben rechts: Sprache 🌐 und Darstellung 🎨 (Theme).
// Beide Listen kommen aus der Konfiguration; neue Sprachen/Themes erscheinen von selbst.
import { aktuelleSprache, sprachInfo, t, hatText } from "@lernwerkstatt/i18n";
import { setzeTheme } from "@lernwerkstatt/theme-core";

const auswahl = (id, symbol, label, optionen, aktiv) => `
  <label>${symbol} <span class="unsichtbar">${label}</span>
    <select id="${id}" aria-label="${label}">
      ${optionen.map(([wert, name]) => `<option value="${wert}"${wert === aktiv ? " selected" : ""}>${name}</option>`).join("")}
    </select>
  </label>`;

export function zeigeLeiste({ sprachen, themes }) {
  const leiste = document.createElement("div");
  leiste.className = "sprachleiste";
  const themeName = (th) => (hatText(`theme_${th.id}`) ? t(`theme_${th.id}`) : th.name);
  const aktivTheme = document.documentElement.dataset.theme ?? themes.standard;
  leiste.innerHTML = `
    <div class="wahl-zeile">
      ${themes.liste.length > 1
        ? auswahl("themewahl", "🎨", t("darstellung"), themes.liste.map((th) => [th.id, themeName(th)]), aktivTheme)
        : ""}
      ${sprachen.liste.length > 1
        ? auswahl("sprachwahl", "🌐", t("sprache"), sprachen.liste.map((s) => [s.code, s.name]), aktuelleSprache())
        : ""}
    </div>
    ${sprachInfo()?.maschinell ? `<p class="sprachhinweis">${t("hinweis_uebersetzung")}</p>` : ""}`;
  document.body.prepend(leiste);

  leiste.querySelector("#sprachwahl")?.addEventListener("change", (e) => {
    try { localStorage.setItem(sprachen.speicherSchluessel, e.target.value); } catch { /* egal */ }
    const url = new URL(location.href);
    url.searchParams.delete("sprache");
    if (e.target.value !== sprachen.standard) url.searchParams.set("sprache", e.target.value);
    location.href = url.toString();
  });
  leiste.querySelector("#themewahl")?.addEventListener("change", (e) => {
    setzeTheme(e.target.value, themes.speicherSchluessel);
    const url = new URL(location.href);
    if (url.searchParams.has("theme")) { url.searchParams.delete("theme"); history.replaceState(null, "", url); }
  });
}

// Startet eine Seite: Sprache und Theme wählen, Texte laden, Leiste zeigen, dann die Seite selbst.
//
// Die Build-Informationen (Sprachen, Themes, Pfade der Sprachdateien) setzt das Build-Werkzeug
// als globale Konstante __LW__ ein. Hier ist nichts davon fest eingetragen.
import { initI18n, t, waehleSprache } from "@lernwerkstatt/i18n";
import { zeigeLeiste } from "./leiste.js";

/* global __LW__ */
const LW = typeof __LW__ === "undefined" ? null : __LW__;

/** Weg von der aktuellen Seite zur Wurzel der Seite (aus <meta name="lw-root">). */
export const wurzel = () => document.querySelector('meta[name="lw-root"]')?.content ?? "./";

/** Angaben zur Seite aus <script type="application/json" id="lw-seite">. */
export function seitenDaten() {
  const el = document.getElementById("lw-seite");
  return el ? JSON.parse(el.textContent) : {};
}

/**
 * @param {(app: HTMLElement, ctx: { seite: object, wurzel: string, build: object }) => void} start
 */
export async function starteSeite(start) {
  if (!LW) throw new Error("__LW__ fehlt: Seite muss mit lw-build gebaut werden");
  const { sprachen } = LW;
  const sprache = waehleSprache({
    sprachen: sprachen.liste, standard: sprachen.standard, speicherSchluessel: sprachen.speicherSchluessel
  });
  const basis = wurzel();
  await initI18n({
    sprachen: sprachen.liste,
    standard: sprachen.standard,
    sprache,
    namespaces: LW.namespaces,
    laden: async (ns, code) => {
      const pfad = LW.locales[ns]?.[code];
      if (!pfad) return {};
      const antwort = await fetch(basis + pfad);
      if (!antwort.ok) throw new Error(`${pfad}: ${antwort.status}`);
      return antwort.json();
    }
  });
  const seite = seitenDaten();
  if (seite.titel) document.title = t(seite.titel);
  zeigeLeiste(LW);
  const app = document.getElementById("app");
  start(app, { seite, wurzel: basis, build: LW });
}

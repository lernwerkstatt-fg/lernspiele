// Übung Proportionalität: Stufenwahl. Aus der Prüfungs-Auswertung kommt man mit ?stufe=N direkt hierher.
import "../../_stil.css";
import "./_proportionalitaet.css";
import { t } from "@lernwerkstatt/i18n";
import { mischer, stufenUebung } from "@lernwerkstatt/quiz-engine";
import * as A from "./_aufgaben.js";

export const STUFEN = () => [
  { name: t("ps1_name"), info: t("ps1_info"), typen: [A.plusSchritt, A.verdoppeln, A.halbDoppelt] },
  { name: t("ps2_name"), info: t("ps2_info"), typen: [A.aufEins, A.ueberEins, A.plusRegel, A.proportionalOderNicht] },
  { name: t("ps3_name"), info: t("ps3_info"), typen: [A.zug, A.tank, A.werIstSchneller, A.knobelstern] }
];

export default function (app) {
  const { velo } = A.geschichten();
  stufenUebung(app, {
    titel: `${t("proportionalitaet")} 🚲`,
    einleitung: `<p>${t("so_gehts")}</p>${A.tabelle(velo, [1, 2, 3, 4], [10, 20, 30, 40])}<p>${t("regeln")}</p>`,
    menueText: t("prop_menue"),
    runden: 8,
    zurueckOben: false,
    stufen: STUFEN().map((s) => ({ ...s, neueAufgabe: mischer(s.typen) })),
    zusatz: `<a class="karte pruefung-karte" href="pruefung.html"><strong>📝 ${t("pruefung")}</strong>${t("pruefung_karte")}</a>`
  });
}

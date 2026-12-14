// Übung Addieren bzw. Subtrahieren (art = "plus" | "minus") mit drei Stufen.
import { t } from "@lernwerkstatt/i18n";
import { ohneWiederholung, stufenUebung, waehle } from "@lernwerkstatt/quiz-engine";
import { analogie, ergaenzen, minusBis100, plusBis100, zweiWertziffern } from "./aufgaben.js";

export function stufen(art) {
  const plus = art === "plus";
  const stufe = (name, info, typen) =>
    ({ name, info, neueAufgabe: ohneWiederholung(() => waehle(typen)()) });
  return [
    stufe(t("ps1_name"), t("as1_info"), [plus ? plusBis100 : minusBis100]),
    stufe(t("ps2_name"), t(plus ? "as2_info" : "as2_info_minus"), [() => analogie(plus)]),
    stufe(t("ps3_name"), t(plus ? "as3_info" : "as3_info_minus"), [
      () => zweiWertziffern(10, plus), () => zweiWertziffern(10, plus),
      () => zweiWertziffern(100, plus), () => ergaenzen(plus)
    ])
  ];
}

export function plusMinusUebung(app, art) {
  const plus = art === "plus";
  const beispiel = plus ? "5 + 7 = 12<br>50 + 70 = 120<br>500 + 700 = 1200"
                        : "12 − 5 = 7<br>120 − 50 = 70<br>1200 − 500 = 700";
  stufenUebung(app, {
    titel: `${t(plus ? "addieren" : "subtrahieren")} ${plus ? "➕" : "➖"}`,
    einleitung: `<p>${t("as_so_gehts")}</p><p class="gross">${beispiel}</p>`,
    menueText: t("prop_menue"),
    runden: 8,
    stufen: stufen(art)
  });
}

// Prüfungsbereiche: welche Aufgabentypen, welche Stufe zum Üben empfohlen wird.
import { t } from "@lernwerkstatt/i18n";
import * as A from "./_aufgaben.js";

export const bereiche = () => [
  { name: t("b1_name"), was: t("b1_was"), typen: [A.plusSchritt, A.verdoppeln, A.halbDoppelt], stufe: 1, ueben: t("b1_ueben") },
  { name: t("b2_name"), was: t("b2_was"), typen: [A.aufEins, () => A.knobelstern("eins")], stufe: 2, ueben: t("b2_ueben") },
  { name: t("b3_name"), was: t("b3_was"), typen: [A.ueberEins, A.zug, A.tank], stufe: 2, ueben: t("b3_ueben") },
  { name: t("b4_name"), was: t("b4_was"), typen: [A.plusRegel, () => A.knobelstern("acht")], stufe: 2, ueben: t("b4_ueben") },
  { name: t("b5_name"), was: t("b5_was"), typen: [A.proportionalOderNicht, A.proportionalOderNicht], stufe: 2, ueben: t("b5_ueben") },
  { name: t("b6_name"), was: t("schneller_frage"), typen: [A.werIstSchneller, A.werIstSchneller], stufe: 3, ueben: t("b6_ueben") }
];

/**
 * Pro Bereich Aufgaben erzeugen. Gleiche Aufgabe (bzw. bei Ja/Nein gleiche Antwort)
 * wird im selben Bereich neu gezogen, damit Raten weniger hilft.
 */
export function erstellePruefung(liste) {
  const aufgaben = [];
  liste.forEach((b, bi) => {
    const schon = [];
    b.typen.forEach((typ) => {
      let a, versuche = 0;
      do { a = typ(); versuche++; }
      while (versuche < 30 && schon.some((s) => (a.auswahl ? s.antwort === a.antwort : s.text === a.text)));
      schon.push(a);
      aufgaben.push({ ...a, bereich: bi, gegeben: "" });
    });
  });
  return aufgaben;
}

/** ✅ alles richtig, 🟡 mindestens die Hälfte, 🔴 weniger. */
export function bewertung(r, n) {
  if (r === n) return { stufe: "gut", zeichen: "✅" };
  if (r * 2 >= n) return { stufe: "fast", zeichen: "🟡" };
  return { stufe: "ueben", zeichen: "🔴" };
}

export const ohneTipp = (html) => html.replace(/<p class="tipp">[\s\S]*?<\/p>/g, "");

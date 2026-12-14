// Bruch vollständig kürzen, Antwort als z. B. 3/4.
// Bildhilfe: Streifen mit n·f Teilen, dicke Striche fassen je f Teile zusammen.
import { t } from "@lernwerkstatt/i18n";
import { zufall } from "@lernwerkstatt/quiz-engine";
import { bruchstreifen, notiz } from "@lernwerkstatt/bildhilfen";

const ggt = (a, b) => (b ? ggt(b, a % b) : a);

export function neueAufgabe() {
  let z, n;
  do { z = zufall(1, 9); n = zufall(z + 1, 12); } while (ggt(z, n) !== 1);
  const f = zufall(2, 6);
  return {
    frage: t("kuerzen_frage", { b: `${z * f}/${n * f}` }), antwort: `${z}/${n}`,
    hilfe: bruchstreifen(z * f, n * f) + notiz(t("bruch_gefaerbt", { z: z * f, n: n * f, f })) +
      bruchstreifen(z * f, n * f, f) + notiz(t("bruch_zaehle"))
  };
}

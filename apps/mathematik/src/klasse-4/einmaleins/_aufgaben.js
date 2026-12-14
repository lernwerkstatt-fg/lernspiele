// Kleines Einmaleins, gemischt. Bildhilfe: a Reihen mit je b Punkten.
import { t } from "@lernwerkstatt/i18n";
import { zufall } from "@lernwerkstatt/quiz-engine";
import { notiz, punktefeld } from "@lernwerkstatt/bildhilfen";

export function neueAufgabe() {
  const a = zufall(2, 10), b = zufall(2, 10);
  return { frage: `${a} · ${b}`, antwort: a * b, hilfe: punktefeld(a, b) + notiz(t("mal_bild", { a, b })) };
}

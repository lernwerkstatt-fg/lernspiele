// Plus und Minus im Zahlenraum bis 20, ohne negative Ergebnisse. Bildhilfe: Zwanzigerfeld.
import { t } from "@lernwerkstatt/i18n";
import { zufall } from "@lernwerkstatt/quiz-engine";
import { zwanzigerfeld } from "@lernwerkstatt/bildhilfen";

export function neueAufgabe() {
  if (Math.random() < 0.5) {
    const a = zufall(1, 19), b = zufall(1, 20 - a);
    return { frage: `${a} + ${b}`, antwort: a + b, hilfe: zwanzigerfeld(a, b, "plus") };
  }
  const a = zufall(2, 20), b = zufall(1, a);
  return { frage: `${a} − ${b}`, antwort: a - b, hilfe: zwanzigerfeld(a, b, "minus") };
}

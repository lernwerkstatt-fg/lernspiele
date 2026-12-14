// Einmaleins-Training für die 6. Klasse: sechs Stufen, vom Auffrischen bis zum grossen Einmaleins.
// Jede Stufe liefert eine neueAufgabe()-Funktion für die Übungs-Engine.
import { t } from "@lernwerkstatt/i18n";
import { zufall as z } from "@lernwerkstatt/quiz-engine";
import { notiz, punktefeld } from "@lernwerkstatt/bildhilfen";

const malBild = (a, b) => punktefeld(a, b) + notiz(t("mal_bild", { a, b }));

export const stufen = () => [
  {
    name: t("et1_name"), info: t("et1_info"),
    neueAufgabe() {
      const a = z(2, 10), b = z(2, 10);
      return { frage: `${a} · ${b}`, antwort: a * b, hilfe: malBild(a, b) };
    }
  },
  {
    name: t("et2_name"), info: t("et2_info"),
    neueAufgabe() {
      const a = [6, 7, 8, 9][z(0, 3)], b = z(3, 10);
      return Math.random() < 0.5
        ? { frage: `${a} · ${b}`, antwort: a * b, hilfe: malBild(a, b) }
        : { frage: `${b} · ${a}`, antwort: a * b, hilfe: malBild(b, a) };
    }
  },
  {
    name: t("et3_name"), info: t("et3_info"),
    neueAufgabe() {
      const a = z(2, 10), b = z(2, 10);
      return Math.random() < 0.5
        ? { frage: `${a} · ? = ${a * b}`, antwort: b, hilfe: punktefeld(a, b) + notiz(t("luecke_reihe", { p: a * b, a })) }
        : { frage: `? · ${b} = ${a * b}`, antwort: a, hilfe: punktefeld(a, b) + notiz(t("luecke_reihen", { p: a * b, b })) };
    }
  },
  {
    name: t("et4_name"), info: t("et4_info"),
    neueAufgabe() {
      const a = z(2, 10), b = z(2, 10);
      return { frage: `${a * b} : ${a}`, antwort: b, hilfe: punktefeld(a, b) + notiz(t("geteilt_hilfe", { p: a * b, a })) };
    }
  },
  {
    name: t("et5_name"), info: t("et5_info"),
    neueAufgabe() {
      const a = z(2, 9), b = z(2, 9), f = [10, 100][z(0, 1)];
      const art = z(1, 3);
      const bild = punktefeld(a, b, { einheit: String(f) });
      const malHilfe = bild + notiz(t("zehner_mal", { f, a, b }));
      if (art === 1) return { frage: `${a * f} · ${b}`, antwort: a * f * b, hilfe: malHilfe };
      if (art === 2) return { frage: `${a} · ${b * f}`, antwort: a * b * f, hilfe: malHilfe };
      return { frage: `${a * b * f} : ${a}`, antwort: b * f,
        hilfe: bild + notiz(t("zehner_geteilt", { q: a * b * f, p: a * b, f, a })) };
    }
  },
  {
    name: t("et6_name"), info: t("et6_info"),
    neueAufgabe() {
      const a = z(11, 20), b = z(2, 9);
      return { frage: `${a} · ${b}`, antwort: a * b,
        hilfe: punktefeld(b, a, { teil: 10 }) +
          notiz(`${t("gross_teile", { a, r: a - 10 })} <span class="f-blau">10 · ${b}</span> + <span class="f-orange">${a - 10} · ${b}</span>`) };
    }
  }
];

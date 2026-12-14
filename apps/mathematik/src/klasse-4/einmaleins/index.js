import "../../_stil.css";
import { t } from "@lernwerkstatt/i18n";
import { startQuiz } from "@lernwerkstatt/quiz-engine";
import { neueAufgabe } from "./_aufgaben.js";

export default function (app) {
  startQuiz(app, { titel: t("einmaleins"), neueAufgabe });
}

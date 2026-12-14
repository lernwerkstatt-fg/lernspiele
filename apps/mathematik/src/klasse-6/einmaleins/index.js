import "../../_stil.css";
import { t } from "@lernwerkstatt/i18n";
import { stufenUebung } from "@lernwerkstatt/quiz-engine";
import { stufen } from "./_stufen.js";

export default function (app) {
  stufenUebung(app, {
    titel: `${t("training")} ✖️`,
    menueText: t("training_menue"),
    nummeriert: true,
    zurueckOben: false,
    stufen: stufen()
  });
}

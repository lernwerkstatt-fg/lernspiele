// Portal: eine Seite pro Ebene (Start → Fach → Klasse). Welche Ebene, steht in den Seitendaten.
import "./portal.css";
import { start } from "./seiten/start.js";
import { fach } from "./seiten/fach.js";
import { klasse } from "./seiten/klasse.js";

const SEITEN = { start, fach, klasse };

export default function (app, { seite }) {
  const zeige = SEITEN[seite.typ];
  if (!zeige) throw new Error(`Unbekannte Seite: ${seite.typ}`);
  zeige(app, seite);
}

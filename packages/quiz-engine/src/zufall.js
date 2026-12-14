/** Ganze Zufallszahl von min bis max (beide eingeschlossen). */
export const zufall = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

/** Zufälliges Element einer Liste. */
export const waehle = (liste) => liste[zufall(0, liste.length - 1)];

/** Aufgabentypen gemischt, ohne dass derselbe Typ zweimal hintereinander kommt (Beutel-Prinzip). */
export function mischer(typen) {
  let beutel = [];
  return () => {
    if (beutel.length === 0) beutel = [...typen].sort(() => Math.random() - 0.5);
    return beutel.pop()();
  };
}

/** Nie zweimal dieselbe Frage hintereinander. */
export function ohneWiederholung(erzeuge) {
  let letzte = "";
  return () => {
    let a;
    do a = erzeuge(); while (a.frage === letzte);
    letzte = a.frage;
    return a;
  };
}

/** Antworten vergleichen: Leerzeichen egal, Komma = Punkt. */
export const normal = (s) => String(s).replace(/\s/g, "").replace(",", ".");
export const istRichtig = (gegeben, antwort) => gegeben !== "" && normal(gegeben) === normal(antwort);

/** Text sicher ins HTML setzen (Eingaben der Kinder). */
export const sicher = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

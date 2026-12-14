// Bildhilfen als SVG, direkt im Code erzeugt (keine externen Bilder).
// Jede Funktion gibt HTML zurück, das eine Aufgabe als `hilfe` mitgeben kann.
// Jede Bildhilfe ist ein eigenes Modul; hier werden sie nur gesammelt.
export { FARBEN, farbe, notiz } from "./svg.js";
export { zwanzigerfeld } from "./zwanzigerfeld.js";
export { punktefeld } from "./punktefeld.js";
export { bruchstreifen } from "./bruchstreifen.js";
export { balken, kaestchen } from "./balken.js";
export { zehnerHolz } from "./zehner-holz.js";
export { rechenstrich } from "./rechenstrich.js";

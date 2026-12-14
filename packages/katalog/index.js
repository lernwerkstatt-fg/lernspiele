import katalog from "./katalog.json" with { type: "json" };
export default katalog;

/** Sucht Fach, Klasse und Übung zu einer Seite. */
export function finde({ fach, klasse, uebung } = {}) {
  const f = katalog.faecher.find((x) => x.id === fach);
  const k = f?.klassen.find((x) => x.id === klasse);
  const u = k?.uebungen.find((x) => x.id === uebung);
  return { fach: f, klasse: k, uebung: u };
}

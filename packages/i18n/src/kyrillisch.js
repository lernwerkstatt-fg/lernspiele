// Serbisch wird lateinisch erfasst und kyrillisch angezeigt.
// HTML-Tags, Entities und Masseinheiten (km, h, min, l, kg, Fr.) bleiben unverändert.
const KYR = {
  lj: "љ", nj: "њ", dž: "џ", Lj: "Љ", Nj: "Њ", Dž: "Џ", LJ: "Љ", NJ: "Њ", DŽ: "Џ",
  a: "а", b: "б", v: "в", g: "г", d: "д", đ: "ђ", e: "е", ž: "ж", z: "з", i: "и", j: "ј", k: "к",
  l: "л", m: "м", n: "н", o: "о", p: "п", r: "р", s: "с", t: "т", ć: "ћ", u: "у", f: "ф", h: "х",
  c: "ц", č: "ч", š: "ш",
  A: "А", B: "Б", V: "В", G: "Г", D: "Д", Đ: "Ђ", E: "Е", Ž: "Ж", Z: "З", I: "И", J: "Ј", K: "К",
  L: "Л", M: "М", N: "Н", O: "О", P: "П", R: "Р", S: "С", T: "Т", Ć: "Ћ", U: "У", F: "Ф", H: "Х",
  C: "Ц", Č: "Ч", Š: "Ш"
};

export function latnZuCyrl(text) {
  return String(text)
    .split(/(<[^>]*>|&\w+;|\b(?:km|kg|min|h|l|x|y)\b|\bFr\.)/)
    .map((teil, i) =>
      i % 2 === 1 ? teil : teil.replace(/[LlNn][jJ]|[Dd][žŽ]|[A-Za-zčćžšđČĆŽŠĐ]/g, (b) => KYR[b] ?? b)
    )
    .join("");
}

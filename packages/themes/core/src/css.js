// Macht aus Theme-Paketen (theme.json mit Design-Tokens) CSS-Variablen.
// Läuft beim Bauen in Node. Ein Theme kann mit "basis" ein anderes erweitern.
//
//   tokens.farbe.primaer  →  --lw-farbe-primaer
//
// Alle Seiten-Stile benutzen nur diese Variablen; Farben stehen nirgends sonst.

export const PRAEFIX = "lw";

/** Löst "basis" auf und gibt die vollständigen Tokens zurück. */
export function aufloesen(theme, alle) {
  if (!theme.basis) return theme.tokens;
  const basis = alle.find((t) => t.id === theme.basis);
  if (!basis) throw new Error(`Theme «${theme.id}»: Basis «${theme.basis}» nicht gefunden`);
  const geerbt = aufloesen(basis, alle);
  const out = {};
  for (const gruppe of new Set([...Object.keys(geerbt), ...Object.keys(theme.tokens)]))
    out[gruppe] = { ...geerbt[gruppe], ...theme.tokens[gruppe] };
  return out;
}

export function variablen(tokens) {
  const zeilen = [];
  for (const [gruppe, werte] of Object.entries(tokens))
    for (const [name, wert] of Object.entries(werte)) zeilen.push(`--${PRAEFIX}-${gruppe}-${name}: ${wert};`);
  return zeilen;
}

/**
 * CSS für alle Themes. Das Standard-Theme gilt auch ohne data-theme (falls JavaScript fehlt).
 * Alle Themes müssen dieselben Token-Namen haben wie das Standard-Theme.
 */
export function themesCss(themes, standard) {
  const std = themes.find((t) => t.id === standard);
  if (!std) throw new Error(`Standard-Theme «${standard}» ist nicht unter den Theme-Paketen`);
  const stdTokens = aufloesen(std, themes);
  return themes.map((theme) => {
    const tokens = aufloesen(theme, themes);
    for (const [g, werte] of Object.entries(stdTokens))
      for (const n of Object.keys(werte))
        if (tokens[g]?.[n] === undefined) throw new Error(`Theme «${theme.id}»: Token ${g}.${n} fehlt`);
    const selektor = theme.id === standard ? `:root, :root[data-theme="${theme.id}"]` : `:root[data-theme="${theme.id}"]`;
    return `${selektor} {\n  color-scheme: ${theme.farbschema ?? "light"};\n  ${variablen(tokens).join("\n  ")}\n}`;
  }).join("\n\n") + "\n";
}

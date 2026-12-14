import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { themesCss } from "../src/css.js";

const lade = (n) => JSON.parse(readFileSync(new URL(`../../${n}/theme.json`, import.meta.url)));

test("Alle Themes haben alle Tokens des Standard-Themes", () => {
  const css = themesCss([lade("lernwerkstatt"), lade("kontrast")], "lernwerkstatt");
  assert.match(css, /:root, :root\[data-theme="lernwerkstatt"\]/);
  assert.match(css, /--lw-farbe-primaer: #0033a0;/);
  // geerbt aus der Basis
  assert.match(css, /data-theme="kontrast"[\s\S]*--lw-form-radius: 12px;/);
});

test("Fehlender Token wird gemeldet", () => {
  const kaputt = { id: "kaputt", tokens: { farbe: { text: "#000" } } };
  assert.throws(() => themesCss([lade("lernwerkstatt"), kaputt], "lernwerkstatt"), /fehlt/);
});

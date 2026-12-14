import { test } from "node:test";
import assert from "node:assert/strict";
import { istRichtig, mischer, zufall } from "../src/zufall.js";

test("zufall bleibt im Bereich", () => {
  for (let i = 0; i < 500; i++) { const z = zufall(3, 5); assert.ok(z >= 3 && z <= 5); }
});
test("Antworten: Komma, Leerzeichen, leer", () => {
  assert.ok(istRichtig("2,5", 2.5));
  assert.ok(istRichtig(" 1 000 ", 1000));
  assert.ok(!istRichtig("", ""));
});
test("mischer bringt jeden Typ einmal pro Durchgang", () => {
  const m = mischer([() => "a", () => "b", () => "c"]);
  assert.deepEqual([m(), m(), m()].sort(), ["a", "b", "c"]);
});

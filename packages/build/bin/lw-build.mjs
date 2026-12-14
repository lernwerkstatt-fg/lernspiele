#!/usr/bin/env node
// Baut die App im aktuellen Ordner (wird von Turborepo pro App aufgerufen).
import { baueApp } from "../src/index.js";

baueApp(process.cwd(), { minify: !process.argv.includes("--dev") }).catch((e) => {
  console.error(`\n✖ ${e.message}\n`);
  process.exit(1);
});

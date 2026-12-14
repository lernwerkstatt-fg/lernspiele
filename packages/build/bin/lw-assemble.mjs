#!/usr/bin/env node
// Setzt alle Apps (apps/*/dist) zur fertigen Seite in ./dist zusammen und ergänzt
// Weiterleitungen und Cloudflare-Pages-Dateien (_redirects, _headers).
import { assemble } from "../src/assemble.js";

assemble(process.cwd()).catch((e) => {
  console.error(`\n✖ ${e.message}\n`);
  process.exit(1);
});

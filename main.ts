// Node 22 entry: verifies the static game bundle is present and complete.
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const required = ["game/index.html", "README.md", "LICENSE"];
let ok = true;
for (const rel of required) {
  const p = join(root, rel);
  if (existsSync(p)) console.log(`ok  ${rel}  (${statSync(p).size} bytes)`);
  else { console.error(`MISSING  ${rel}`); ok = false; }
}
console.log(ok
  ? "The Clockmaker's Last Room: open game/index.html in a desktop browser to play (offline)."
  : "Bundle incomplete.");
process.exit(ok ? 0 : 1);

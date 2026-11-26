import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a comment a developer might leave above fragile
// production code, where a magic timeout number was clearly chosen
// by committee rather than by measurement.
const entryLine =
  "// The timeout is 30 seconds because 29 was too short and 31 made the CEO nervous.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
console.log("Wrote entry to /output/entry.txt");

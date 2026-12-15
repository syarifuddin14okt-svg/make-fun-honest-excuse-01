import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I missed Friday's deadline: Tuesday I made the spreadsheet look finished, Wednesday I believed it, and Thursday I finally opened the tab I'd been avoiding — that was the actual job.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must be trimmed");
}
if (line.length < 1 || line.length > 280) {
  throw new Error(`line length must be 1..280, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);

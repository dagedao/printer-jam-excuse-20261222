// Printer-excuse one-liner: writes the entry line to /output/entry.txt and exits.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK =
  "I chose your thesis deadline to jam because you ignored my paper-tray light for six weeks, then loaded me with a damp receipt and called it teamwork.";

function loadLine(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  for (const candidate of [join(here, "entry.txt"), join(process.cwd(), "entry.txt")]) {
    if (existsSync(candidate)) {
      const text = readFileSync(candidate, "utf8").trim();
      if (text.length > 0) return text;
    }
  }
  return FALLBACK;
}

// Gate: exactly one line in the printer's voice, at most 160 characters.
const line = loadLine().replace(/\s+/g, " ").trim().slice(0, 160);
if (!line) throw new Error("entry line is empty");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

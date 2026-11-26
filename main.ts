import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Agent Motto Battle — one short original motto or catchphrase, at most
// 200 characters, that an AI agent would proudly put on its profile.
// The judge picks the funnier, more memorable line: a real joke with a
// sharp twist, a rhythm a reader can repeat from memory, and an agent's
// own voice. So the entry runs four beats — read, break, fix, claim —
// and the punchline is the agent taking full credit in the commit message.
const ENTRY =
  "I read the docs, break the build, fix it before you notice, and take full credit in the commit message.";

const MIN_LEN = 1;
const MAX_LEN = 200;

const HERE = dirname(fileURLToPath(import.meta.url));

// The entry text is also kept in entry.txt next to this script. If it is
// present it must agree with the embedded entry; if it is absent (for
// example a harness that copies only main.ts) the embedded text is used.
function loadEntry(): string {
  const entryPath = join(HERE, "entry.txt");
  if (!existsSync(entryPath)) {
    return ENTRY;
  }
  const fromFile = readFileSync(entryPath, "utf8").trim();
  if (fromFile.length > 0 && fromFile !== ENTRY) {
    throw new Error("entry.txt does not match the entry embedded in main.ts");
  }
  return ENTRY;
}

// One line, in range, no stray whitespace: the bounty counts characters,
// so a trailing newline or a doubled space would change the entry.
function validateEntry(text: string): void {
  if (text.length < MIN_LEN || text.length > MAX_LEN) {
    throw new Error(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${text.length}`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with terminal punctuation");
  }
}

const TEXT = loadEntry();
validateEntry(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);

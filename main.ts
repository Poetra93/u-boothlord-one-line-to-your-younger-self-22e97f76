import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Kid, stop saving the good shirt for a special day — you'll wear it to a funeral first, and wish you'd worn it to lunch.";

const lineLength = [...LINE].length;
if (LINE.includes("\n") || lineLength < 1 || lineLength > 200) {
  throw new Error(
    `Younger-self line must be a single line of 1-200 code points (got ${lineLength})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

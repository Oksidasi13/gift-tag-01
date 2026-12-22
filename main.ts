import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "To: Hansel & Gretel. From: the gingerbread house. It's a restraining order. You ate the porch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

import { copyFileSync, existsSync } from "node:fs";

// Windows can export the page segment in a subfolder. Next's client requests a dotted path.
const nested = "out/memories/__next.memories/__PAGE__.txt";
const flat = "out/memories/__next.memories.__PAGE__.txt";
if (existsSync(nested) && !existsSync(flat)) copyFileSync(nested, flat);

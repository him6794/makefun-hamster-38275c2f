import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const DEST = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const pic = readFileSync(join(HERE, "scene.jpg"));
const tooBig = pic.length > 1048576 || pic.length === 0;
const badMagic = pic[0] !== 0xff || pic[1] !== 0xd8;
if (tooBig || badMagic) throw new Error("scene.jpg is not a usable JPEG");

mkdirSync(DEST, { recursive: true });
writeFileSync(join(DEST, "entry.png"), pic);

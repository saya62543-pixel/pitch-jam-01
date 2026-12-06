// Tomorrow's Radio — entry for The Hundred-Play Pitch Jam
// (make.fun bounty u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
//
// Writes the four-line game pitch to /output/entry.txt.
// Deterministic: no randomness, no time, no network — two runs
// produce byte-identical output. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Tomorrow's Radio",
  "You host the only radio show that picks up tomorrow's news today, and every broadcast you air — or bury — rewrites the town before it happens.",
  "Tune the dial until tomorrow's first broadcast crackles in, listen to the headline, then slam AIR or BURY before the song ends and watch the street outside change.",
  "Every run deals a new deck of broadcasts — a lottery win, a fire, a stranger's arrival — and each air-or-bury choice branches the town's fate, so you come back to save the day you ruined, or ruin the one you saved.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");

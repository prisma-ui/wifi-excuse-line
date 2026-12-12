// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping — the
// router's excuse, in the router's own voice.
//
// What wins here is a sharp twist in the router's voice: blinking
// lights, weak signals, the neighbour's microwave, too many devices.
// The excuse reframes the drop as a blink — one human moment from a
// box whose light never stops — stacks the load it carries (fourteen
// devices, a screaming microwave on the same band), and ends on the
// grievance every user recognises: it only gets looked at when it
// stops.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't drop the connection, I blinked. Fourteen devices, a screaming microwave — and you only look at me when I stop.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 200 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`wifi excuse is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");

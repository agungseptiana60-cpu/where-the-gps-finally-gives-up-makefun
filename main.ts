// Entry program for the make.fun bounty "Where the GPS Finally Gives Up"
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62).
//
// The whole entry is one line: the thing a GPS says out loud at the
// moment it finally stops trying to place you. It has to read as the
// device speaking, not as a description of one. The grader runs this
// program and reads the single line it writes to entry.txt inside
// the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft said "drive past it", which is wordy and
// softens the blame. The revision says "miss it" instead, repeating
// the missed turn in the GPS's own voice so the accusation lands
// twice in one breath, and it is shorter, so the refusal at the end
// hits harder. That is the device giving up in its own flat voice,
// blaming the person holding it, with no stock line about
// recalculating or losing signal.
export const ENTRY_LINE =
  "You missed the turn. I watched you miss it. I am not telling you again.";

// Self-check against the gate before writing anything: the entry must be
// one line of 1 to 200 characters, not only white space. Failing loudly
// here beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 200 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);

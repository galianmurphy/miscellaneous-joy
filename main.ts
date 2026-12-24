// Entry for make.fun "Santa's Funniest Excuse for the Wrong
// Gift": one funny line in English, written to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Ho ho—oops. The reindeer unionised at midnight, the GPS now ' +
  'speaks only in carols, and your present went into the sack ' +
  'marked "miscellaneous joy", right beside the emergency socks.';

const chars = [...line].length;
if (chars > 200) throw new Error(`line too long: ${chars}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${chars}/200 chars`);

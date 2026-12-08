// Entry program for the make.fun boost-x-daily-20261207-2000 bounty.
// Node 22+, standard library only. It validates POSTS.json from the
// repository root (MAKEFUN_BOT_DIR, default /bot), copies it to the
// output directory (MAKEFUN_OUTPUT_DIR, default /output) and exits 0.
// The list must hold 1 to 4 entries, each an https://x.com/.../status/<id>
// link; anything else fails the run with exit code 1 before any copy.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_URL = /^https:\/\/(?:x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

// Validate the list first: a malformed POSTS.json must fail loudly
// instead of being silently copied to the output directory.
const sourcePath = join(BOT_DIR, 'POSTS.json');
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(sourcePath, 'utf8')).posts;
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 posts.');
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    console.error(`Not a valid X post link in POSTS.json: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(sourcePath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

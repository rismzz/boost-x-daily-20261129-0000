// Boost make.fun's newest posts on X — entry program (Node 22, stdlib only).
//
// The entry itself is the posts on X: up to 4 of your own posts, each quoting
// or directly replying to a different post of @makefunai's pool. This program
// only copies POSTS.json (the list of those posts' addresses) from the
// repository into /output, where the gate reads it. Nothing it writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POSTS.json');
if (!existsSync(src)) {
  console.error(`POSTS.json not found in ${BOT_DIR}`);
  process.exit(1);
}

const parsed = JSON.parse(readFileSync(src, 'utf8'));
if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold {"posts": [...]}');
  process.exit(1);
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts');
  process.exit(1);
}
for (const item of parsed.posts) {
  if (typeof item !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/.+\/status\/\d+/.test(item)) {
    console.error(`Not an X post address: ${item}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(src, join(OUTPUT_DIR, 'POSTS.json'));
console.log(`POSTS.json copied: ${parsed.posts.length} post(s) listed`);

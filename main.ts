// Boost X entry for make.fun bounty boost-x-daily-20261218-2000.
// The real entry is the four public X posts named in POSTS.json; this
// program simply validates and prints them, offline, stdlib only.
import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}
const seen = new Set<string>();
for (const post of data.posts) {
  if (!pattern.test(post)) throw new Error(`not an X post address: ${post}`);
  if (seen.has(post)) throw new Error(`duplicate post: ${post}`);
  seen.add(post);
}
console.log(`boost-x entry: ${data.posts.length} posts, all distinct X addresses`);
data.posts.forEach((post, index) => console.log(`${index + 1}. ${post}`));

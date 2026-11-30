import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"));
const parsed = JSON.parse(raw.toString("utf8"));

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POSTS.json must hold an object");
}
if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
for (const item of parsed.posts) {
  if (typeof item !== "string" || item.length === 0) {
    throw new Error("every post in POSTS.json must be a non-empty string");
  }
  if (!item.startsWith("https://") || !item.includes("/status/")) {
    throw new Error("every post in POSTS.json must be an https X status address");
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);

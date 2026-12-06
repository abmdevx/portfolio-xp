#!/usr/bin/env node
/**
 * Lists your public, original repositories from GitHub's REST API and flags the ones that are
 * not in data/projects.ts yet, so new work is easy to spot and curate.
 *
 *   node scripts/sync-github.mjs            # uses the 60 req/h anonymous limit
 *   GITHUB_TOKEN=ghp_xxx node scripts/sync-github.mjs
 */
import { readFileSync } from "node:fs";

const USER = "abmdevx";
const headers = { Accept: "application/vnd.github+json", "User-Agent": `${USER}-portfolio-sync` };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const res = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&sort=pushed&per_page=100`, { headers });
if (!res.ok) {
  console.error(`GitHub API answered ${res.status}. ${res.status === 403 ? "Rate limited: set GITHUB_TOKEN." : ""}`);
  process.exit(1);
}

const repos = (await res.json()).filter((r) => !r.fork && !r.private);
const curated = new Set([...readFileSync(new URL("../data/projects.ts", import.meta.url), "utf8").matchAll(/repo:\s*"([^"]+)"/g)].map((m) => m[1].toLowerCase()));

console.log(`${repos.length} original public repos for @${USER}\n`);
for (const r of repos) {
  const flag = curated.has(r.name.toLowerCase()) ? "  curated" : "  NEW    ";
  console.log(`${flag}  ${r.pushed_at.slice(0, 10)}  ${(r.language ?? "-").padEnd(11)} ${r.name}${r.homepage ? `  → ${r.homepage}` : ""}`);
  if (!curated.has(r.name.toLowerCase())) console.log(`           ${r.description ?? "(no description)"}\n           topics: ${(r.topics ?? []).join(", ") || "-"}`);
}

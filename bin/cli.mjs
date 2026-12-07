#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const index = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'rules_index.json'), 'utf8'));

export function findRule(slug) {
  return index.find(r => r.slug === slug) || null;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [cmd = 'list', slug = '', target = 'AGENTS.md'] = process.argv.slice(2);
  if (cmd === 'list') {
    index.forEach(r => console.log(`${r.slug.padEnd(28)} | ${r.cat.padEnd(12)} | ${r.title}`));
  } else if (cmd === 'add' || cmd === 'init') {
    const r = findRule(slug);
    if (!r) { console.error(`Unknown stack '${slug}'. Run 'list' to view all 80 stacks.`); process.exit(1); }
    fs.writeFileSync(target, r.content, 'utf8');
    console.log(`✅ Wrote ${r.title} rules to ${target}`);
  } else {
    console.log("Usage:\n  npx github:ElNeMeR70/elnemer-ai-rules list\n  npx github:ElNeMeR70/elnemer-ai-rules add <slug> [AGENTS.md|.cursorrules|CLAUDE.md]");
  }
}

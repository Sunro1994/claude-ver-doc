#!/usr/bin/env node
// GitHub Pages 용 정적 사이트(_site) 빌드
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listEntries } from './catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, '_site');
const MD_OUT = path.join(OUT, 'md');
const STATIC_DIR = path.join(__dirname, 'static');
const STYLE_SRC = path.join(__dirname, 'style.css');

async function main() {
  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(MD_OUT, { recursive: true });

  const versions = await listEntries(ROOT);
  for (const v of versions) {
    await fs.copyFile(path.join(ROOT, v.file), path.join(MD_OUT, v.file));
  }
  await fs.writeFile(path.join(OUT, 'versions.json'), JSON.stringify(versions, null, 2), 'utf8');

  for (const asset of ['index.html', 'app.js']) {
    await fs.copyFile(path.join(STATIC_DIR, asset), path.join(OUT, asset));
  }
  await fs.copyFile(STYLE_SRC, path.join(OUT, 'style.css'));

  console.log(`Built ${versions.length} versions → ${OUT}`);
}

main().catch(e => { console.error(e); process.exit(1); });

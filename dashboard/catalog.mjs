// 업데이트 글(.md) 목록 만들기 — build.mjs(GitHub Pages)와 server.mjs(로컬)가 같이 쓴다.
import fs from 'node:fs/promises';
import path from 'node:path';

// 파일 이름 → 제품(product) · 분류(channel). ver = 버전 번호, slug = 모델 이름
const RULES = [
  { re: /^claude-code-v(?<ver>\d+\.\d+\.\d+)\.md$/, product: 'claude', channel: 'cli' },
  { re: /^claude-app-(?<key>[\w.-]+)\.md$/, product: 'claude', channel: 'app' },
  { re: /^codex-v(?<ver>\d+\.\d+\.\d+)\.md$/, product: 'codex', channel: 'cli' },
  { re: /^codex-desktop-(?<key>[\w.-]+)\.md$/, product: 'codex', channel: 'desktop' },
  { re: /^codex-mobile-(?<key>[\w.-]+)\.md$/, product: 'codex', channel: 'mobile' },
  { re: /^agy-cli-v(?<ver>\d+\.\d+\.\d+)\.md$/, product: 'agy', channel: 'cli' },
  { re: /^agy-model-(?<slug>[a-z0-9.-]+)\.md$/, product: 'agy', channel: 'cli', kind: 'model' },
  { re: /^agy-app-v(?<ver>\d+\.\d+\.\d+)\.md$/, product: 'agy', channel: 'app' },
  { re: /^tripo-api-(?<key>[\w.-]+)\.md$/, product: 'tripo', channel: 'api' },
];

export function classify(f) {
  for (const r of RULES) {
    const m = f.match(r.re);
    if (m) return { rule: r, g: m.groups || {} };
  }
  return null;
}

function pick(md, re) {
  const m = md.match(re);
  return m ? m[1].trim() : null;
}

export async function listEntries(dir) {
  const files = await fs.readdir(dir);
  const out = [];
  for (const f of files) {
    const c = classify(f);
    if (!c) continue;
    const md = await fs.readFile(path.join(dir, f), 'utf8');
    const { rule, g } = c;
    out.push({
      file: f,
      product: rule.product,
      channel: rule.channel,
      kind: rule.kind || null,
      version: g.ver || null,
      name: rule.kind === 'model' ? (pick(md, /^#\s+Antigravity 모델 출시:\s*(.+)$/m) || g.slug) : null,
      title: pick(md, /^#\s+(.+)$/m),
      // Tripo 처럼 원문 날짜가 월 단위뿐이면 배포일을 "2026-12" 로 둔다
      date: pick(md, />\s*배포일[:\s]*([0-9]{4}-[0-9]{2}-[0-9]{2})/) || pick(md, />\s*배포일[:\s]*([0-9]{4}-[0-9]{2})\b/) || pick(md, />\s*작성일[:\s]*([0-9]{4}-[0-9]{2}-[0-9]{2})/),
      keyword: pick(md, /##.*핵심 키워드[\s\S]*?\n\*\*"([^"]+)"\*\*/),
    });
  }
  out.sort((a, b) => {
    const d = (b.date || '').localeCompare(a.date || '');
    if (d !== 0) return d;
    return (b.version || '').localeCompare(a.version || '', undefined, { numeric: true });
  });
  return out;
}

#!/usr/bin/env node
// 로컬 미리보기 서버 — GitHub Pages 와 같은 화면(static/)을 빌드 없이 띄운다.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classify, listEntries } from './catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOC_DIR = path.resolve(__dirname, '..');
const STATIC_DIR = path.join(__dirname, 'static');
const HOST = '127.0.0.1';
const PORT = 5174;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function send(res, code, body, type) {
  res.writeHead(code, { 'content-type': type || 'text/plain; charset=utf-8' });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET') return send(res, 405, 'method not allowed');
  const { pathname } = new URL(req.url, `http://${HOST}:${PORT}`);
  try {
    if (pathname === '/versions.json') {
      return send(res, 200, JSON.stringify(await listEntries(DOC_DIR)), MIME['.json']);
    }
    if (pathname.startsWith('/md/')) {
      const file = decodeURIComponent(pathname.slice(4));
      if (!classify(file)) return send(res, 404, 'not found');
      return send(res, 200, await fs.readFile(path.join(DOC_DIR, file)), MIME['.md']);
    }
    if (pathname === '/style.css') {
      return send(res, 200, await fs.readFile(path.join(__dirname, 'style.css')), MIME['.css']);
    }
    const name = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!['index.html', 'app.js'].includes(name)) return send(res, 404, 'not found');
    return send(res, 200, await fs.readFile(path.join(STATIC_DIR, name)), MIME[path.extname(name)]);
  } catch (e) {
    return send(res, 500, e.message);
  }
});

server.listen(PORT, HOST, () => {
  const u = `http://${HOST}:${PORT}`;
  console.log(`claude-ver-doc dashboard: ${u}`);
  console.log(`docs: ${DOC_DIR}`);
  if (process.argv.includes('--no-open')) return;
  spawn('open', [u], { stdio: 'ignore', detached: true }).unref();
});

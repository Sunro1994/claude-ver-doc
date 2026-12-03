const $ = sel => document.querySelector(sel);

let versions = [];
let current = null;
let product = 'claude';
let channel = 'cli';

const OPENAI_CHANGELOG = 'https://developers.openai.com/codex/changelog';
const AGY_CHANGELOG = 'https://antigravity.google/docs/changelog/';

// 제품 → 분류(channel). link = 공식 출처
const PRODUCTS = {
  claude: {
    label: 'Claude',
    channels: {
      cli: { label: 'Claude Code', link: 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md' },
      app: { label: 'Claude 앱', link: 'https://docs.claude.com/en/release-notes/claude-apps' },
    },
  },
  codex: {
    label: 'Codex',
    channels: {
      cli: { label: 'CLI', link: 'https://github.com/openai/codex/releases' },
      desktop: { label: '데스크톱', link: OPENAI_CHANGELOG },
      mobile: { label: '모바일', link: OPENAI_CHANGELOG },
    },
  },
  agy: {
    label: 'Antigravity',
    channels: {
      cli: { label: 'CLI', link: `${AGY_CHANGELOG}?tab=cli` },
      app: { label: '앱', link: `${AGY_CHANGELOG}?tab=hub` },
    },
  },
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function inView(v) {
  return v.product === product && v.channel === channel;
}

function entryLabel(v) {
  if (v.kind === 'model') return '<span class="ver-num model-tag">모델</span>';
  if (v.version) return `<span class="ver-num">v${esc(v.version)}</span>`;
  return '<span class="ver-num">업데이트</span>';
}

function entryTitle(v) {
  return v.title || (v.version ? `v${v.version}` : v.file);
}

function renderTabs() {
  document.querySelectorAll('.product-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.product === product);
  });
  const chans = PRODUCTS[product].channels;
  const box = $('#channelTabs');
  box.innerHTML = Object.entries(chans).map(([key, c]) => {
    const n = versions.filter(v => v.product === product && v.channel === key).length;
    return `<button class="channel-tab ${key === channel ? 'active' : ''}" data-channel="${key}" type="button">${esc(c.label)} <span class="count">${n}</span></button>`;
  }).join('');
  box.querySelectorAll('.channel-tab').forEach(b => {
    b.addEventListener('click', () => switchView(product, b.dataset.channel));
  });
  const link = $('#changelogLink');
  if (link) {
    link.href = chans[channel].link;
    link.textContent = `공식 출처: ${PRODUCTS[product].label} ${chans[channel].label} ↗`;
  }
}

function switchView(nextProduct, nextChannel) {
  product = nextProduct;
  channel = nextChannel || Object.keys(PRODUCTS[product].channels)[0];
  renderTabs();
  renderSidebar();
  const first = versions.find(inView);
  if (first) selectVersion(first.file);
  else {
    current = null;
    $('#content').hidden = true;
    $('#empty').hidden = false;
    $('#empty').textContent = '아직 가져온 업데이트가 없습니다.';
  }
}

async function fetchJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function fetchText(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

function saveBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadFile(file) {
  const md = await fetchText(`./md/${file}`);
  saveBlob(new Blob([md], { type: 'text/markdown;charset=utf-8' }), file);
}

async function downloadDateZip(date, btn) {
  const items = versions.filter(v => inView(v) && (v.date || '날짜 미상') === date);
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = '묶는 중';
  try {
    const zip = new JSZip();
    for (const v of items) zip.file(v.file, await fetchText(`./md/${v.file}`));
    const blob = await zip.generateAsync({ type: 'blob' });
    saveBlob(blob, `${product}-${channel}-${date}.zip`);
  } catch (e) {
    btn.title = '실패: ' + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

// 여러 글을 zip 하나로. 폴더 = 제품/분류 (예: codex/desktop/)
async function zipEntries(items, name, btn) {
  const label = btn.textContent;
  btn.disabled = true;
  try {
    const zip = new JSZip();
    let n = 0;
    for (const v of items) {
      btn.textContent = `묶는 중 ${++n}/${items.length}`;
      zip.file(`${v.product}/${v.channel}/${v.file}`, await fetchText(`./md/${v.file}`));
    }
    saveBlob(await zip.generateAsync({ type: 'blob' }), name);
  } catch (e) {
    btn.title = '실패: ' + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

function renderBulk() {
  const dates = [...new Set(versions.map(v => v.date).filter(Boolean))].sort().reverse();
  const sel = $('#bulkDate');
  sel.innerHTML = dates.map(d => {
    const n = versions.filter(v => v.date === d).length;
    return `<option value="${esc(d)}">${esc(d)} (${n}개)</option>`;
  }).join('');
  $('#bulkDateBtn').addEventListener('click', e => {
    const d = sel.value;
    if (d) zipEntries(versions.filter(v => v.date === d), `all-${d}.zip`, e.currentTarget);
  });
  $('#bulkAllBtn').addEventListener('click', e => {
    zipEntries(versions, `all-${dates[0] || 'updates'}.zip`, e.currentTarget);
  });
}

function groupByDate(list) {
  const map = new Map();
  for (const v of list) {
    const key = v.date || '날짜 미상';
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(v);
  }
  return [...map.entries()];
}

function renderSidebar() {
  const nav = $('#versionList');
  const groups = groupByDate(versions.filter(inView));
  if (!groups.length) { nav.innerHTML = '<p class="none">아직 없음</p>'; return; }
  nav.innerHTML = groups.map(([date, items]) => `
    <div class="date-group">
      <div class="date-label">
        <span>${esc(date)}</span>
        <button class="zip-btn" type="button" data-date="${esc(date)}" title="${esc(date)} 글 묶음(zip) 받기">zip</button>
      </div>
      <ul>
        ${items.map(v => `
          <li>
            <button class="ver-btn ${current?.file === v.file ? 'active' : ''}" data-file="${esc(v.file)}">
              ${entryLabel(v)}
              ${(v.keyword || v.name) ? `<span class="ver-kw">${esc(v.kind === 'model' ? v.name : v.keyword)}</span>` : ''}
            </button>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  nav.querySelectorAll('.ver-btn').forEach(b => {
    b.addEventListener('click', () => selectVersion(b.dataset.file));
  });
  nav.querySelectorAll('.zip-btn').forEach(b => {
    b.addEventListener('click', () => downloadDateZip(b.dataset.date, b));
  });
}

async function selectVersion(file) {
  try {
    const md = await fetchText(`./md/${file}`);
    current = versions.find(v => v.file === file);
    $('#empty').hidden = true;
    $('#content').hidden = false;
    $('#docTitle').textContent = entryTitle(current);
    $('#docMeta').innerHTML = `
      <span>${esc(current.date || '날짜 미상')}</span>
      ${current.keyword ? `<span class="kw-badge">${esc(current.keyword)}</span>` : ''}
      <span class="file-name">${esc(current.file)}</span>
      <button id="dlBtn" class="dl-btn" type="button">다운로드 (.md)</button>
    `;
    $('#dlBtn').addEventListener('click', () => downloadFile(current.file));
    $('#docBody').innerHTML = marked.parse(md);
    renderSidebar();
  } catch (e) {
    $('#docBody').textContent = '읽기 실패: ' + e.message;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    versions = await fetchJSON('./versions.json');
    document.querySelectorAll('.product-tab').forEach(b => {
      b.addEventListener('click', () => switchView(b.dataset.product));
    });
    renderBulk();
    switchView('claude', 'cli');
  } catch (e) {
    $('#versionList').textContent = '오류: ' + e.message;
  }
});

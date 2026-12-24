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
      app: { label: 'Claude 앱', link: 'https://claude.com/changelog?product=claude' },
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
  tripo: {
    label: 'Tripo',
    channels: {
      api: { label: 'API', link: 'https://developers.tripo3d.com/en/docs/changelog' },
    },
  },
};

const MOBILE = window.matchMedia('(max-width: 768px)');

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
    const p = PRODUCTS[product].label, c = chans[channel].label;
    link.textContent = `공식 출처: ${c.startsWith(p) ? c : `${p} ${c}`} ↗`;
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
    b.addEventListener('click', async () => {
      await selectVersion(b.dataset.file);
      // 휴대폰에서는 목록 아래에 본문이 있으니 본문 위치로 내려 준다
      if (MOBILE.matches) $('#main').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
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

// 접속 안내 — 칸 하나씩 밝게 감싸고 설명. '다시 보지 않기' 를 누른 브라우저에서만 다시 띄우지 않는다
const GUIDE_KEY = 'guideSeen-v1';
const GUIDE_STEPS = [
  { targets: ['#productTabs', '#channelTabs'], place: 'right',
    text: 'Claude, Codex, Antigravity, Tripo 패치 내역을 확인할 수 있어요. 제품을 고른 뒤 아래에서 분류(CLI · 앱 등)를 고르세요.' },
  { targets: ['#bulk'], place: 'below',
    text: '날짜를 고른 뒤 "이 날짜 전체"로 그날 자료를 한 번에 받거나, "전체 받기"로 모든 자료를 받을 수 있어요.' },
  { targets: ['#sidebar footer'], place: 'right',
    text: '출처를 눌러서 어디서 가져왔는지 확인할 수 있어요.' },
];

function startGuide() {
  try { if (localStorage.getItem(GUIDE_KEY)) return; } catch { /* 저장 불가면 매번 보여 줌 */ }
  const box = document.createElement('div');
  box.id = 'guide';
  box.innerHTML = '<div id="guideSpot"></div><div id="guideTip" role="dialog" aria-live="polite"></div>';
  document.body.appendChild(box);
  let i = 0;

  const close = () => {
    box.remove();
    window.removeEventListener('resize', draw);
    document.removeEventListener('keydown', onKey);
  };
  const neverAgain = () => {
    try { localStorage.setItem(GUIDE_KEY, '1'); } catch { /* 무시 */ }
    close();
  };
  const onKey = e => { if (e.key === 'Escape') close(); };

  function draw() {
    const step = GUIDE_STEPS[i];
    $(step.targets[0])?.scrollIntoView({ block: 'nearest' });
    const rects = step.targets.map(s => $(s)?.getBoundingClientRect()).filter(Boolean);
    const pad = 6;
    const r = {
      left: Math.min(...rects.map(x => x.left)) - pad,
      top: Math.min(...rects.map(x => x.top)) - pad,
      right: Math.max(...rects.map(x => x.right)) + pad,
      bottom: Math.max(...rects.map(x => x.bottom)) + pad,
    };
    Object.assign($('#guideSpot').style, {
      left: `${r.left}px`, top: `${r.top}px`,
      width: `${r.right - r.left}px`, height: `${r.bottom - r.top}px`,
    });
    const tip = $('#guideTip');
    const last = i === GUIDE_STEPS.length - 1;
    tip.innerHTML = `
      <div class="guide-step">${i + 1} / ${GUIDE_STEPS.length}</div>
      <div>${esc(step.text)}</div>
      <div class="guide-actions">
        <button type="button" class="link" data-act="never">다시 보지 않기</button>
        <span>
          <button type="button" data-act="skip">건너뛰기</button>
          <button type="button" class="primary" data-act="next">${last ? '시작하기' : '다음'}</button>
        </span>
      </div>`;
    tip.querySelector('[data-act=never]').onclick = neverAgain;
    tip.querySelector('[data-act=skip]').onclick = close;
    tip.querySelector('[data-act=next]').onclick = () => { if (last) close(); else { i++; draw(); } };
    const w = tip.offsetWidth, h = tip.offsetHeight, gap = 14;
    let left, top;
    if (step.place === 'below') {
      left = Math.min(r.right - w, window.innerWidth - w - 10);
      top = r.bottom + gap;
    } else {
      left = r.right + gap;
      top = Math.min(r.top, window.innerHeight - h - 10);
    }
    // 오른쪽에 자리가 없으면 (휴대폰) 칸 아래에, 아래도 없으면 칸 위에 둔다
    if (left + w > window.innerWidth - 10) {
      left = 10;
      top = r.bottom + gap;
      if (top + h > window.innerHeight - 10) top = r.top - h - gap;
    }
    tip.style.left = `${Math.max(10, left)}px`;
    tip.style.top = `${Math.max(10, top)}px`;
    tip.querySelector('[data-act=next]').focus();
  }

  window.addEventListener('resize', draw);
  document.addEventListener('keydown', onKey);
  draw();
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    versions = await fetchJSON('./versions.json');
    document.querySelectorAll('.product-tab').forEach(b => {
      b.addEventListener('click', () => switchView(b.dataset.product));
    });
    renderBulk();
    switchView('claude', 'cli');
    startGuide();
  } catch (e) {
    $('#versionList').textContent = '오류: ' + e.message;
  }
});

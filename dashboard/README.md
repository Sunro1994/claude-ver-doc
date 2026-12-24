# AI 도구 업데이트 대시보드

`~/claude-ver-doc/` 의 업데이트 글(.md, 요약본 + 한글 번역본)을 제품 · 분류별로 보여준다.

| 제품 | 분류 | 파일 |
|---|---|---|
| Claude | Claude Code | `claude-code-v<버전>.md` |
| Claude | Claude 앱 | `claude-app-<날짜>.md` |
| Codex | CLI | `codex-v<버전>.md` |
| Codex | 데스크톱 | `codex-desktop-<날짜>.md` |
| Codex | 모바일 | `codex-mobile-<날짜>.md` |
| Antigravity | CLI | `agy-cli-v<버전>.md`, `agy-model-<이름>.md` |
| Antigravity | 앱 | `agy-app-v<버전>.md` |
| Tripo | API | `tripo-api-<월>-<제목>.md` (날짜는 월 단위) |

글은 `~/.claude/skills/claude-changelog-sync/daily-sync.sh` 가 매일 10:00 만들고 push 한다.

## 구성

| 파일 | 역할 |
|---|---|
| `catalog.mjs` | 파일 이름 → 제품 · 분류 규칙, 글 목록 만들기 (빌드 · 서버 공용) |
| `build.mjs` | GitHub Pages 용 `_site/` 빌드 (`.github/workflows/pages.yml` 이 실행) |
| `server.mjs` | 로컬 미리보기 `http://127.0.0.1:5174` (빌드 없이 같은 화면) |
| `static/index.html`, `static/app.js`, `style.css` | 화면. 글별 `.md` 다운로드, 날짜별 zip 다운로드(JSZip) |

## 실행

```sh
node dashboard/build.mjs              # _site/ 생성
node dashboard/server.mjs [--no-open] # 로컬 미리보기
```

새 분류를 더하면 `catalog.mjs` 의 `RULES` 와 `static/app.js` 의 `PRODUCTS` 를 같이 고친다.

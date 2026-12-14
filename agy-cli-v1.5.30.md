# Antigravity CLI v1.5.30

> 배포일: 2026-12-12
> 작성일: 2026-12-15

---

# 요약본

## 신기능 (2건)
- **MCP 플러그인용 번들 Python 대체 실행** — 공식 1st-party 플러그인과 조직 관리 플러그인에 든 로컬 MCP 서버가 CLI에 포함된(번들) Python 런타임으로 자동 전환해 실행된다.
  - 사용자 환경에 맞는 Python이 없어도 해당 플러그인의 MCP 서버를 띄울 수 있다.
- **`AGY_ADC_AUTH` 세션의 Google Cloud 기본 설정 실시간 조회** — `AGY_ADC_AUTH` 로 인증한 세션에서 Google Cloud 기본 설정(default config)을 실시간으로 가져온다.

## 개선/수정 (4건)
- **`Context window` 표시기를 퍼센트로 변경** — 직접 켜야 보이는(opt-in) `Context window` 표시기가 반올림한 퍼센트로 바뀌었다. 기준은 자동 압축(auto-compaction) 상한에 맞춘다.
- **기본 MCP `User-Agent` 변경** — MCP 요청의 기본 `User-Agent` 가 `antigravity-client/<version>` 으로 바뀌었다.
- **보안 강화** — 셸, 브라우저 MCP, `agy install` 의 보안을 강화했다.
- **훅·ACP·Remote Control 버그 수정** — hook, ACP, Remote Control 의 동작 오류를 고쳤다.

## 이번 버전의 핵심 키워드
**"MCP 실행 안정성과 보안 강화"** — MCP 플러그인을 Python 환경과 상관없이 실행할 수 있게 하고, 컨텍스트 표시·인증·보안을 정비한 버전이다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## v1.5.30 · 2026-12-12

### MCP 플러그인용 번들 Python 대체 실행, 퍼센트 컨텍스트 표시기, 보안 강화

Antigravity CLI 1.5.30은 공식 1st-party 플러그인과 조직 관리 플러그인의 로컬 MCP 서버가 번들 Python 런타임으로 자동 대체 실행되도록 추가한다. 직접 켜야 보이는(opt-in) `Context window` 표시기를 자동 압축(auto-compaction) 상한에 맞춘 반올림 퍼센트로 바꾼다. `AGY_ADC_AUTH` 세션에서 Google Cloud 기본 설정을 실시간으로 가져오도록 한다. 기본 MCP `User-Agent` 를 `antigravity-client/<version>` 으로 바꾼다. 셸, 브라우저 MCP, `agy install` 의 보안을 강화하고 hook, ACP, Remote Control 오류를 고친다.

#### 개선 사항 (0)

#### 수정 사항 (0)

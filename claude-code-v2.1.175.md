# Claude Code v2.1.175

> 배포일: 2026-06-12
> 작성일: 2026-06-12

---

# 요약본

## 신기능 (1건)
- **`enforceAvailableModels` managed setting 추가** — 활성화 시 `availableModels` allowlist가 Default 모델까지 제약함. 즉:
  - Default가 disallowed 모델로 resolve될 경우 첫 번째 allowed 모델로 fallback.
  - 사용자 또는 프로젝트 설정이 더 이상 managed `availableModels` 목록을 확장(widen)할 수 없음.

## 이번 버전의 핵심 키워드
**"엔터프라이즈 모델 통제 강화"** — 관리자가 설정한 `availableModels` allowlist가 Default 경로와 사용자/프로젝트 설정 override 시도를 모두 봉쇄하도록 강제할 수 있게 되었습니다. v2.1.163의 `requiredMinimumVersion`/`requiredMaximumVersion`과 비슷한 결의 엔터프라이즈 통제 강화 패치입니다.

---

# 원문 (한글 번역본)

> 원문 ChangeLog를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

- `enforceAvailableModels` managed setting을 추가했습니다 — 활성화하면 `availableModels` allowlist가 Default 모델도 제약하며(disallowed 모델로 resolve될 Default는 이제 첫 번째 allowed 모델로 fallback함), 사용자 또는 프로젝트 settings가 더 이상 managed `availableModels` 목록을 widen할 수 없습니다.

# Claude 앱 업데이트 2026-12-04

> 배포일: 2026-12-04
> 작성일: 2026-12-07

---

# 요약본

## 신기능 (1건)
- **Inference hooks 파일 검사 (베타)** — 조직의 엔드포인트가 claude.ai에 업로드된 파일을 Claude가 저장하기 전에 검사하고 허용하거나 거부한다.
  - 대상: 채팅과 클래식 프로젝트에 업로드한 파일.
  - 판단 근거: 파일 정보, Microsoft 민감도 레이블, 파일 내용.
  - Claude Enterprise 전용 베타다. 기본값은 꺼짐이다.
  - Owner가 `Organization settings > Data and privacy > Inference hooks`에서 `Check files`를 켠다.

## 이번 업데이트의 핵심 키워드
**"업로드 파일 사전 차단"** — 조직이 정한 기준으로 민감한 파일을 Claude가 저장하기 전에 막는다.

---

# 원문 (한글 번역본)

> 원문 릴리스 노트를 원래 순서 그대로 한 줄도 빠짐없이 번역한 문서입니다.

## Claude 앱 · 2026-12-04

### 이제 Inference hooks가 업로드된 파일을 검사할 수 있다

Inference hooks에서 베타로 제공되는 파일 검사 기능을 쓰면, 조직의 엔드포인트가 claude.ai의 대상 파일 업로드를 Claude가 저장하기 전에 거부할 수 있다.

이제 [Inference hooks](https://claude.com/changelog/inference-hooks-out-of-beta)가 claude.ai의 채팅과 클래식 프로젝트에 업로드된 파일을 검사할 수 있다. 조직의 엔드포인트는 Claude가 파일을 저장하기 전에 파일 정보, Microsoft 민감도 레이블, 파일 내용을 근거로 허용하거나 거부할 수 있다.

파일 검사는 Claude Enterprise에서 베타로 제공되며 기본값은 꺼짐이다. Owner가 [**Organization settings > Data and privacy > Inference hooks**](https://claude.ai/admin-settings/inference-hooks)에서 **Check files**를 켠다. 자세한 내용은 [문서](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks)를 참고한다.

관련 링크: [File checks 문서](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks) · [Inference hooks 문서](https://platform.claude.com/docs/en/manage-claude/inference-hooks)

출처: https://claude.com/changelog/inference-hooks-check-uploaded-files

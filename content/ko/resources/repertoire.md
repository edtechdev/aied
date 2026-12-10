---
title: "Repertoire"
created: "2026-11-19T10:52:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "교수자가 모델의 역할과 학생 사용에 대한 게이트를 설정하고, 학생 신원을 모델의 맥락 밖에 유지하는, 단계별 AI 과제를 구축하기 위한 웹 애플리케이션입니다."
url: https://repertoirebuilder.org/
author: "Joseph Slade"
author_url: https://repertoirebuilder.org/overview
resource_type: [custom app builder, application]
access: [free with account]
last_verified: "2026-11-19"
foundations: [learning-design]
technology: [llm]
ethics: [privacy, ai-use-disclosure]
audience: [instructors, instructional designers]
level: [higher ed]
connected_resources: []
translation_of: resources/repertoire
source_updated: "2026-11-19T10:52:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: qwen/qwen4-max:free
    role: translation
    date: "2026-11-19"
    agent: hermes-agent
connected_concepts: [learning-design, guardrails, ai-use-disclosure]

---


*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

Oregon State University의 Joseph Slade가 구축하고 AI Education Labs, Inc.가 운영하는 AI 통합 과제 빌더입니다. 전제는 무제한 [[conversational-ai|챗봇]]의 대안이 금지가 아니라 구조라는 것입니다. 교수자는 학생이 거쳐 가는 단계를 정의하고, 각 단계에서 모델이 어떤 역할을 하는지 결정하며, 학생이 얼마나 기대도 되는지를 설정합니다. 과제는 그런 다음 프롬프트 문서로 배포되는 대신 참여 링크로 게시됩니다.

## 이것으로 할 수 있는 것

- **과제별로 모델의 역할을 설정하십시오.** 빌더는 튜터, [[socratic-method|소크라테스식]] 질문자, 피드백 제공자, 연구 조수 프리셋과 맞춤 프롬프트를 제공하므로, 어시스턴트가 과업이 요구하는 방식으로 행동합니다.
- **단계 사이에 게이트를 두십시오.** 단계는 학생이 나아가기 전에 자신의 추론을 설명하도록 요구할 수 있고, AI 도움은 단계별 상한이 있을 수 있습니다. 인터페이스는 무제한 접근이 아니라 남은 횟수를 보여줍니다.
- **작업 표면을 선택하십시오.** 학생은 여백에 코멘트가 달리는 문서 페이지에서 작성하며, 페이지보다 과업에 더 잘 맞는 경우 채팅과 노트북 레이아웃을 사용할 수 있습니다.
- **산출물만이 아니라 추론을 게시하고 지켜보십시오.** 참여 링크로 학생이 등록되고, 진행 상황은 진행되는 대로 저장되며, 교수자는 각 학생의 트랜스크립트를 읽고 CSV나 Markdown으로 내보낼 수 있습니다.
- **AI로 초안을 잡고 다듬으십시오.** 설정은 몇 가지 질문, 업로드된 기존 과제, 또는 이전 과제에서 시작할 수 있으며, 교수자 측 어시스턴트가 첫 초안을 채워 줍니다.

게시된 예시들은 의도된 범위를 시사합니다. 물리 증거-증언 과업, AI 인턴의 설명에서 추론 오류를 진단하는 [[biology-education|생물학]] 연습, 뉴스 기사가 연구의 설계를 기술하는지 확인하는 심리학 과업입니다.

## 누구를 위한 것인가

[[learning-design|학습 설계]]가 [[educational-policy-ai|AI 정책]]을 담당하기를 원하는 [[higher-ed|고등 교육]] 교수자, 즉 모델이 사용되었는지를 단속하기보다 과업 안에서 모델이 어떻게 사용될 수 있는지를 제약하고 싶어 하는 사람들을 위한 것입니다. 게이트와 역할 설정은 [[guardrails|가드레일]]의 설계 시점 표현이며, 앱은 기관 차원의 챗봇 배포가 아니라 수업 과제를 겨냥합니다.

## 참고사항과 유의점

- **파일럿 단계.** 약관은 서비스가 현재 파일럿을 위해 무료로 제공되며 유료 플랜이 예고와 함께 도입될 수 있고, 기능이 변경되거나 철회될 수 있다고 명시합니다. 공개 가격 페이지는 없으며, 로그인 후에만 가격에 도달합니다.
- **프라이버시 주장은 아키텍처적인 것이며, 자세히 읽을 가치가 있습니다.** 각 학생은 과제마다 무작위 세션 식별자를 받고, 학생 계정에서 세션으로의 매핑은 Repertoire의 서버에 남으며, 모델은 익명 세션, 과제 맥락, 학생의 글을 받습니다. 유의점은 정책 자체에 있습니다. 학생이 입력한 텍스트 중 자신을 식별하는 것은 다른 텍스트와 마찬가지로 전송되며, 강좌 교수자는 트랜스크립트를 읽을 수 있습니다.
- **서드파티 추론.** 응답은 Anthropic의 Claude API를 통해 생성되고 OpenAI의 API가 백업이며, 정책이 2026년 9월 현재 API 입력과 출력에 대한 훈련을 제외한다고 말하는 상용 약관 아래 있습니다. 기관은 웹 페이지가 아니라 자체 계약을 통해 그것을 확인해야 합니다.
- **채점기가 아닙니다.** 정책과 약관 모두 "목표 달성" 같은 어시스턴트 판단을 교수자를 위한 보조로 기술합니다. 성적과 학사 결정은 교수자와 기관에 남으며, 학생에게 [[ai-use-disclosure|AI 사용 공개]]에 관한 결정은 교수자에게 맡겨집니다.
- **미국 호스팅.** 데이터는 Vercel 호스팅과 함께 Google Cloud Firestore에 있으며, 정책은 서비스가 교육 기록을 다루는 경우 FERPA 의무를 다룹니다. 미국 밖 사용자는 데이터가 미국에서 처리된다는 안내를 받습니다.

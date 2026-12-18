---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "교육 제품을 위한 개방형 AI 인프라입니다. 표준과 교육과정의 지식 그래프, LLM 출력을 채점하는 평가기, 교사 워크플로를 위한 모델 비종속적 에이전트 스킬, 그리고 교육과정을 학습 관리 시스템에 불러오는 Curriculum Sync를 제공합니다."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**Learning Commons**는 실제 교육과정 콘텐츠 위에 AI 기능을 올리는 세 가지 개방형 도구 — 학술 표준, 교육과정, 학습과학 연구의 **[[knowledge-graph|지식 그래프(Knowledge Graph)]]**, 생성된 텍스트를 평가하는 **Evaluators** 모음, 흔한 교사 워크플로를 위한 모델 비종속적 **[[agentic-ai|에이전트 스킬(Agent Skills)]]** — 를 공개하고, 교육과정을 [[edtech-platform|학습 관리 시스템]]에 불러오는 Curriculum Sync를 더한 플랫폼을 운영합니다.

## 이것으로 할 수 있는 것

**생성된 콘텐츠를 표준에 맞추십시오.** 지식 그래프는 표준, [[curriculum-design|교육과정]], 연구를 하나의 공유 스키마 아래 엔티티와 관계로 모델링합니다. 제품은 항목이 목표로 해야 할 표준을 조회하고, 선수 관계를 따라가고, 튜터의 콘텐츠를 그것이 가르쳐야 할 교육과정에 근거지을 수 있으며, 자체 데이터 파이프라인을 구축하고 유지할 필요가 없습니다.

**학생이 보기 전에 생성된 출력을 점수화하십시오.** **Evaluators**는 [[llm|LLM 출력]]의 속성 — 텍스트 복잡도, [[feedback|피드백]], 표준 정렬, 지속 가능한 역량 — 을 측정하며 npm과 PyPI에 Python 및 TypeScript SDK로 제공됩니다. 실제로는 프롬프트나 모델이 바뀔 때의 회귀 점검으로, 후보 모델 간 비교로, 또는 생성된 문항과 설명의 필터로 작동합니다.

**에이전트 스킬로 교사 워크플로를 묶으십시오.** Learning Commons는 [에이전트 스킬(Agent Skills)](https://github.com/learning-commons-org/agent-skills)을 공개합니다. 특정 교사 워크플로를 위한 지침, 참조 자료, [[guardrails]]을 묶어 AI 비서가 표준에 맞는 K-12 교수 자료를 만들도록 돕는 개방적이고 모델 비종속적인 스킬입니다. 현재 모음은 다섯 가지 작업을 다룹니다. 짧은 수학 이해도 점검 문항 생성, 기존 수업 계획안을 그 안에 인용된 표준에 비추어 감사하고 수정, 수업을 하위·표준·상위 숙달 수준으로 차별화, 표준에 맞는 수업 계획안 작성, 기존 수업에서 학생들이 겪을 어려움을 교사가 미리 예상하도록 준비. 스킬은 개방형 에이전트 스킬 형식을 사용합니다 — `npx skills add learning-commons-org/agent-skills`로 설치할 수 있고 Claude Code, Cursor, Codex에서 사용할 수 있습니다 — 또한 선택적인 MCP 서버를 통해 지식 그래프를 활용할 수 있습니다. 저장소에는 `evals/`의 평가 루브릭이 포함되어 있으며, [문서](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction)가 스킬과 활용 사례를 설명합니다. 초기 스킬과 루브릭은 Anthropic과 공동으로 개발했습니다.

**교육과정을 학습 관리 시스템으로 옮기십시오.** Curriculum Sync는 표준 지도를 강좌가 LMS에서 실제로 사용할 수 있는 것으로 바꾸는 플랫폼 단계입니다.

## 누구를 위한 것인가

교육과정 및 [[assessment|평가]] 제품에 AI 기능을 구축하는 개발자, 그리고 그 제품들이 정렬하는 데이터를 공급하는 교육과정 또는 표준 팀. [[teacher-role|교수자]]는 에이전트 스킬을 스스로 사용할 수 있지만, 저장소 자체의 표현에 따르면 이것은 도구를 출시하는 사람들을 위한 인프라입니다.

## 참고 사항과 주의점

[[open-source|오픈 소스]]라고 해서 데이터가 오픈 소스인 것은 아닙니다. 지식 그래프와 Evaluator 코드는 MIT이고 Agent Skills는 Apache-2.0이지만, 각 데이터셋은 고유한 접근 라벨 — Open, Open + Gated, Gated — 을 가지며, Gated 콘텐츠는 저장소가 인용하는 오픈 라이선스의 적용 대상이 아니므로 재사용 권리를 가정하기 전에 데이터셋 카탈로그를 확인하십시오. Evaluator 프롬프트 콘텐츠는 CC BY 4.0이지만, 그것이 사용하는 주석이 달린 CLEAR 및 PERSUADE 2.0 코퍼스는 CC BY-NC-SA 4.0입니다. 플랫폼과 그 배후의 데이터셋에는 계정이 필요합니다.

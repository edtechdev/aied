---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "ES-LLMs 튜터링 아키텍처의 MIT 라이선스 재현 툴킷으로, 교육적 규칙, 24개 시나리오 안전성 벤치마크, 합성 학생 시뮬레이터, 평가 루브릭, 다중 LLM 판정기를 담고 있습니다."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**ES-LLMs Research Toolkit**은 [[intelligent-tutoring|지능형 튜터링]] 아키텍처의 공식 재현 저장소로, [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir(2026)]]에 설명된 이 설계는 [[pedagogy|교육적]] 결정을 응답의 문구와 분리합니다. 코드는 MIT 라이선스이며 배포 가능한 튜터가 아니라 연구용 툴킷으로 구성되어 있습니다. 규칙 기반 오케스트레이터와 전문화된 에이전트, 24개 시나리오의 [[pedagogical-safety|교육적 안전성]] 벤치마크, 네 가지 합성 학생 원형을 사용하는 몬테카를로 [[simulation|시뮬레이터]], 7차원 루브릭을 갖춘 다중 LLM 판정기, 그리고 논문에서 사용한 인간 평가 자료가 포함됩니다.

## 이것으로 할 수 있는 것

`benchmark` 폴더에는 힌트 남용과 주제 이탈 방해 사례를 포함한 24개 시나리오 안전성 세트가 JSON으로 들어 있습니다. `simulator`는 BKT 매개변수로 합성 학생 세션을 대량 실행합니다. `evaluator`에는 판정 프롬프트와 여섯 개 프런티어 모델로 대화 로그를 채점하는 스크립트가 있고, `metrics`는 힌트 효율과 제약 준수를 계산합니다. `evaluation` 폴더에는 인간 평가 루브릭이, `examples` 폴더에는 익명화된 전문가 점수와 시뮬레이션 출력이 있습니다. Colab 노트북이 파이프라인을 시연하며, 공개 샌드박스는 저장소에서 링크되어 있습니다.

## 누구를 위한 것인가

논문의 비교를 재현하거나 반박하려는 연구자, 그리고 제약이 많은 [[llm|LLM]] 튜터를 만들면서 결정론적 오케스트레이터와 단일 렌더링 단계의 실제 예를 원하는 개발자입니다. 교수 설계자는 규칙과 [[rubrics|루브릭]]을 읽어 감사 가능한 [[agentic-ai|멀티 에이전트]] 튜터링 정책이 어떤 모습인지 알 수 있지만, 이 저장소는 수업에 바로 쓸 수 있는 애플리케이션이 아닙니다.

## 참고사항과 유의점

이 툴킷은 연구 프로토타입이며 LMS 통합이나 호스팅형 튜터링 서비스가 아닙니다. 실행에는 Python이 필요하고, LLM 판정기와 렌더러에는 제공자 API 키가 필요합니다. MIT 라이선스는 코드에 적용될 뿐 모델 사용에는 적용되지 않습니다. 샌드박스와 평가 데이터는 저자들이 직접 공개한 것이며, 저장소에는 태그된 릴리스가 없고 2026-11-27 확인 시 스타가 2개였으므로, 유지 관리되는 제품이 아니라 초기 재현 패키지로 다루어야 합니다. 벤치마크와 루브릭은 이 논문의 교육적 규칙을 부호화한 것이므로, 다른 튜터를 평가하는 데 사용하는 것은 그 규칙이 옳은 기준이라고 가정하는 것이며, 바로 그것이 별도의 평가가 검증해야 할 질문입니다.

## 연결된 개념

[[intelligent-tutoring|지능형 튜터링]], [[llm|대규모 언어 모델]], [[agentic-ai|에이전틱 AI]], [[knowledge-tracing|지식 추적]], [[assessment|평가]], [[explainable-ai|설명 가능한 AI]]

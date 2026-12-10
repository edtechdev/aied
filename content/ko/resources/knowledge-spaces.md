---
title: "Knowledge Spaces"
type: resource
summary: "과목 자료를 Knowledge Space Theory 지식 그래프, 적응형 평가, 개인화된 수업 계획으로 바꾸는 MIT 라이선스의 무료 Claude Code Agent Skills 10종입니다."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**Knowledge Spaces**는 밴더빌트 대학교 데이터사이언스 연구소의 Claude Code Agent Skills 10종으로, 과목 자체의 자료 위에서 Knowledge Space Theory 파이프라인 전체를 구현합니다. 강의계획서, 교재, 표준 문서 중 무엇이든 주면 스킬이 원자적 지식 항목을 추출하고, 선수 관계를 제안하고, 가능한 지식 상태를 구성한 뒤, 그 구조를 적응형 평가와 수업 계획에 사용합니다. 출력은 JSON [[knowledge-graph|지식 그래프]]입니다.

## 이것으로 할 수 있는 것

스킬은 네 단계로 정리됩니다. 영역 분석은 항목을 추출하고 학습 목표를 분해합니다. 구조 구축은 선수 관계를 만들고 가능한 상태, 프린지, 학습 경로를 열거합니다. 적용은 BLIM 또는 PoLIM을 사용한 적응형 평가, 개인화 자료 생성, 적시 강의 계획을 다룹니다. 유지보수는 [[curriculum-design|교육과정]]이 바뀔 때 구조를 갱신합니다. 검증 스킬은 구조가 사용되기 전에 수학적·교육적 속성을 확인합니다. 이 프로젝트는 파이프라인을 Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis, Evidence-Centered Design에 두고 있으며, 60개가 넘는 참고문헌 목록을 갖추고 있습니다.

## 누구를 위한 것인가

과목 뒤의 선수 구조를 보고 싶은 교수자, [[learning-design|교수 설계자]]로서 [[adaptive-learning|적응형]] 경로를 만드는 사람, 임시방편적 태깅이 아닌 원리에 기반한 모델이 필요한 개발자입니다. 연구자는 이 파이프라인으로 연구용 구조를 생성할 수 있지만, 나온 그래프는 검증된 영역 모델이 아니라 가설로 다루어야 합니다.

## 참고사항과 유의점

저장소는 MIT 라이선스이며 무료로 클론할 수 있지만 독립 실행 도구가 아닙니다. Claude Code CLI와 Python 3.9 이상이 필요하고, 스킬을 사용하면 Anthropic 모델 사용량이 소모되므로 소프트웨어는 무료지만 추론은 무료가 아닙니다. 선수 관계를 제안할 때 Claude가 영역 전문가 역할을 하고, 검증 스킬이 확인하는 것은 내부적인 수학적·교육적 속성이지 그 관계가 특정 교육과정에 맞는지 여부가 아닙니다. 따라서 교수자가 여전히 그래프를 검토해야 합니다. 이 프로젝트는 아직 어립니다. 커밋 3개, 릴리스 없음, 2026-11-27 확인 시 스타 35개와 포크 5개이며, 기여 안내에도 실제 학생 데이터에 대한 실증 검증과 LMS 통합이 남은 작업으로 적혀 있습니다.

## 연결된 개념

[[adaptive-learning|적응 학습]], [[knowledge-graph|지식 그래프]], [[assessment|평가]], [[personalized-learning|개인화 학습]], [[learning-analytics|학습 분석]], [[curriculum-design|교육과정 설계]], [[intelligent-tutoring|지능형 튜터링]]

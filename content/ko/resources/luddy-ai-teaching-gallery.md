---
title: "Luddy AI Teaching Gallery"
type: resource
summary: "인디애나 대학교 Luddy 스쿨의 교수자와 학생을 위해 만든 AI 교육 도구를 Akesha Horton이 정리한 목록으로, 코스 감사 컨설턴트, 구조화된 AI 응답 활동, 11개의 Canvas 플러그인, 6개월 교수자 프로그램, 교수자 안내서를 담고 있으며 모두 공개 페이지와 대부분 소스 코드를 갖추고 있습니다."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**Luddy AI Teaching Gallery**는 인디애나 대학교 Luddy 정보·컴퓨팅·공학부(Indiana University's Luddy School of Informatics, Computing, and Engineering)의 교수자와 학생을 위해 만든 AI 작업을 Akesha Horton이 선별해 정리한 목록입니다. 실제 운영 중인 프로그램, 작동하는 도구, 프로토타입, 개인 프로젝트가 섞여 있으며, 이 가운데 교육에 해당하는 부분이 독자가 실제로 활용할 수 있는 부분입니다. 각 항목은 운영 중인 페이지를 열지만, 대부분의 도구는 갤러리에서 바로 링크되지 않고 [github.com/akesha](https://github.com/akesha) 아래의 개별 저장소로 공개되어 있습니다.

## 이것으로 할 수 있는 것

[[learning-design|코스 설계]]에 가장 유용한 항목은 **Luddy Course Coach**([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/))로, 한 과목을 약 45분 만에 감사하는 AI 컨설턴트입니다. 평가 대상이 되는 모든 요소를 학생이 도움 없이 스스로 해야 하는 작업인 *Bedrock*과 AI가 협력자인 작업인 *Signature*로 나누고, 각각의 AI 대체 위험도를 평가합니다. 대규모 프로젝트는 게으른 AI와 요령 있는 학생을 상대로 스트레스 테스트하며, 마지막에는 각 과제에 그대로 붙여 넣을 수 있는 AI 사용 상태 문구가 담긴 Strategic Audit Report를 제시합니다. 이 페이지는 모든 성적을 사람이 최종 승인하고, AI 탐지기를 사용하지 않으며, IU의 데이터 규칙 안에서 작동한다고 밝힙니다.

**DAIL**([akesha.github.io/dail](https://akesha.github.io/dail/))은 이에 대응하는 학생용 도구로, 하나의 AI 응답을 구조적으로 감사합니다. 학습자는 먼저 자신의 답을 밝히고, 의도적으로 [[prompt-engineering|프롬프트]]를 구성하고, 출력에서 맞는 부분과 틀린 부분을 표시하고, 점수를 매기고, 수정합니다. 학습자가 무엇을 받아들이고 무엇을 거부했는지 기록한 “AI Use Note”를 내보내므로, 점수가 아니라 [[process-oriented-assessment|과정]] 기록이 되며 [[ai-literacy|AI 리터러시]]로 들어가는 구체적인 경로가 됩니다.

**Canvas 플러그인** 갤러리([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), 소스: [akesha/canvasplugins](https://github.com/akesha/canvasplugins))에는 11개의 단일 파일 HTML 도구가 있습니다. 주간 일정, 워크플로 그래프, 스프린트 보드, 추정치 보정, 회고 등입니다. 각 도구는 학생이 입력한 내용으로 무언가를 계산해 작업이 아직 바뀔 수 있는 시점에 돌려주며, 학생의 브라우저 밖에는 아무것도 저장하지 않습니다.

교수자 쪽에는 **100 Days of #AIinED**([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), 소스: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED))가 있습니다. 10월부터 3월까지 6개월간 이어지고 4월에 쇼케이스를 여는 [[educational-development|교수자 학습 프로그램]]으로, AI를 쓰지 않기로 한 방어 가능한 결정도 올바른 완료로 인정합니다. 이와 나란히 세 개의 안내서가 있습니다. 내장 Q&A 어시스턴트가 있는 현장 안내서, CS 교수자를 위한 증거 허브, 176개의 교육 블로그 글을 돌아보는 회고입니다.

학생용 도구로는 전문적 대화를 위한 AI 역할극 연습([akesha/scenario](https://github.com/akesha/scenario)), 정답을 거부하도록 만든 튜터, 터미널과 Git을 위한 브라우저 내 튜토리얼이 있습니다.

## 누구를 위한 것인가

한 과목에서 AI가 무엇을 건드려야 할지 결정하는 교수자와 교수 설계자, 그리고 한 시간짜리 워크숍이 아니라 코호트 프로그램을 운영하는 교수자 개발 담당자입니다. 학생용 도구는 모델에 능숙해지는 것이 아니라 AI 출력에 대한 [[evaluative-judgment|판단]]을 목표로 하는 과목에 적합합니다.

## 참고사항과 유의점

- **제품 라인이 아니라 쇼케이스입니다.** 갤러리 자체가 그렇게 말합니다. 어떤 항목은 운영 중인 프로그램이고, 어떤 것은 작동하는 도구이며, 어떤 것은 모의 데이터를 쓴 프로토타입입니다. 같은 페이지의 타로 앱, 비전 보드, 뮤직비디오는 개인 작업입니다.
- **라이선스가 없고 채택도 거의 없습니다.** 2026-11-28에 확인한 대로 교육 관련 저장소에는 라이선스 표시가 없고 스타도 없습니다. 계정에서 MIT를 표시하는 저장소는 하나뿐입니다. 공개 코드는 읽을 수 있지만 재사용이 허가된 것은 아닙니다.
- **한 설계자의 작업물 묶음입니다.** 지원 채널을 갖춘 유지 관리되는 생태계가 아니며, 항목은 출시된 도구와 프로토타입 사이를 오갑니다.
- **규정 준수 주장은 저자의 것입니다.** “WCAG 2.2 AA”, “IU 데이터 정책에 부합”, “AI 탐지기는 절대 사용하지 않음”이 각 페이지에 적혀 있지만 어느 것도 독립적으로 감사되지 않았습니다.
- **Course Coach는 증거가 아니라 조언을 줍니다.** 재설계가 학습을 개선한다는 것을 보여 줄 수 없고, 그 권고는 첨부된 [[assessment|평가]] 자료가 말하는 내용을 그대로 물려받습니다.
- **일부 항목은 접근이 제한됩니다.** Syllabus Studio는 IU 로그인이 필요하므로 대학 밖의 독자는 설명만 볼 수 있습니다.

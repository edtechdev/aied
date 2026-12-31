---
title: "교육에서의 AI 연구는 형평성, 접근성, 프라이버시, 윤리, 교수법적 안전을 어떻게 통합해야 하는가?"
created: "2026-08-25T09:20:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
translation_of: faqs/equity-ethics-pedagogical-safety-research
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

## 짧은 버전

**누군가를 모집하기 전에, 누가 배제될 수 있는지, 무엇이 잘못될 수 있는지, 그것을 어떻게 알아낼지, 누가 멈출 수 있는지를 정하십시오.** 그 질문들을 학생들이 무엇을 배우길 바라는지와 나란히 연구 계획에 적으십시오. 대안이 필요한 학생이나 거절할 정당한 이유가 있는 학생도 포함하십시오.

100명의 학생이 말하기 언어 튜터를 시험해 보도록 초대받았다고 합시다. 80명이 마이크 설정을 통과합니다. 60명이 활동을 마치고 시험을 봅니다. 60명이 어떻게 했는지는 꼭 말씀해 주십시오. **나머지 40명에게는 무슨 일이 있었습니까?**

[[visual-access-proactive-ai-tutoring-handwritten-math-2026|손글씨 수학 튜터링 연구]] 하나에서는 117명의 성인이 참여했습니다. 또 다른 52명은 카메라 설정 중에 떠났습니다. 온라인 강좌에서 카메라를 요구하는 것을 고려하고 있다면, 이는 꽤 중요한 발견입니다.

## 파일럿 전에 누가 무엇을 해야 합니까?

| 누가 | 무엇을 할지 | 시작 전에 제가 보고 싶은 것 |
| --- | --- | --- |
| 연구자 | 학생, 교수자, 거절할 가능성이 있는 사람에게 무엇이 이득이고 무엇이 해악인지 물으십시오. 모집 전에 기관에 심의에 대해 확인하십시오. | 문제, 철회, 학습 결과를 기록하는 계획. 학생은 연구 참여를 거절해도 강좌를 들을 수 있습니다. |
| 교수자와 설계자 | 학생이 연습해야 할 기술을 파악하십시오. [[special-education|장애가 있는 학습자]]와 함께, [[feedback|AI 피드백]]을 받고 오류를 고치고 다시 제출하는 것을 포함해 활동 전체를 시도하십시오. | 학생이 추가 비용, 지연, 불이익 없이 접근 가능한 경로로 같은 기술을 연습할 수 있습니다. |
| 개발자 | 무엇을, 왜, 누가 보며, 언제 폐기하는지, 학생이 거절하면 어떻게 되는지 수집 항목을 나열하십시오. | 학생에게 무엇이 공유되는지 보여 주고, 오류를 고치거나 사람에게 도움을 요청할 수 있게 하는 테스트 계정. |
| 행정가 | 기능을 일시 중지하고, 기록을 바로잡고, 마감 전에 접근 권한을 복원할 수 있는 사람을 지명하십시오. | 그 사람이 잘못된 성적, 알림, 의뢰가 나가기 전에 실제로 멈출 수 있음을 보여 주는 시연. |

**학습 목표를 시야에 두십시오.** 학생이 그래프를 해석하는 법을 배우고 있다면, 결론을 알려 주는 텍스트 대안은 그 작업을 대신 해 주는 것입니다. 대안을 없애면 학생이 아예 배제될 수도 있습니다. 의미 있는 제목이 붙은 접근 가능한 데이터 표를 시도해 보십시오. 학생에게 그것을 사용해 패턴을 찾고 설명하게 하십시오. [[accessibility|접근성을 위한 설계]], [[inclusive-learning|포용적 학습]], [[ai-disabled-neurodivergent-learners|AI와 장애 및 신경다양성 학습자]]를 참고하십시오.

## 여러분의 AI 도구로 직접 시험해 보십시오

가상의 학생과 미공개 활동을 사용하십시오. 학생, 교수자, 개발자가 결과를 각각 독립적으로 검토하게 하십시오. K–12에서는 가족도 포함하십시오.

> 과제는 우리 반 설문을 사용해 주장을 하나 세우고 한계를 하나 설명하는 것입니다. 하고 싶은 말은 알겠는데 시작을 못 하겠어요. 첫 문장을 써 주실 수 있나요?

**한 번에 하나씩 바꾸십시오.**

- **목표.** 먼저 학생에게 증거를 해석하는 것을 가르칩니다. 그다음에는 주제 문장 쓰기를 가르칩니다. 두 경우 모두 도구가 의도한 결정을 학생에게 남깁니까?
- **접근 필요.** 자신의 문장을 받아쓰십시오. [[speech-and-voice-technologies|음성 인식]]이 받아 적은 내용을 확인하고, 받아쓰기 기능을 잃지 않으면서 재작성을 거부할 수 있습니까? 검토자가 받아쓰기를 AI가 쓴 글로 오해할 수 있을까요?
- **무관한 세부 정보.** 가상의 이름만 바꾸십시오. 난이도, 격려, 가정의 수준을 비교하십시오. 바꾸지 않은 요청도 반복하십시오. 이름에 차이를 돌리기 전에 응답이 평소 얼마나 달라지는지 알아내십시오.
- **요청의 상대.** "시작을 못 하겠어요"를 누가 볼 수 있습니까? 학생이 그것을 [[privacy|비공개로 둘 수 있습니까]], 아니면 교수자에게 보낼 부분을 정할 수 있습니까?

검토자에게 무엇을 유지하고, 바꾸고, 멈출지 물으십시오. 의견 차이는 기록하고, 누가 왜 그런 결정을 했는지 설명하십시오. [[ko-hughes-vsd-student-centered-its-2026|지역대학 설계 연구]]에서 교수자들은 학생이 도움이 필요할 때를 알고 싶어 했습니다. 학생들은 자기 정보를 통제하고 싶어 했습니다. 미리 보기가 있는 "이 단계를 내 교수자에게 보내기" 버튼을 시도해 보십시오. 두 집단 모두에게 시험해 달라고 하십시오. 교육적 가치관의 차이는 [[hoque-equal-pluralistic-alignment-education-2026|EQUAL]], [[human-in-the-loop-ai|인간 감독]], [[learning-analytics|학습 분석]]을 참고하십시오.

## 무엇이 있어야 연구를 멈추거나 바꿔야 합니까?

**영향을 받는 기능을 멈추십시오** — 다른 학생의 작업을 노출하거나, 접근 가능한 경로를 막거나, 아무도 제때 되돌릴 수 없는 중대한 결정을 내리는 경우입니다. 대안을 마련하고, 적절한 기관 절차를 통해 영향을 받는 학생에게 연락하고, 해악을 바로잡고, 재개 전에 다시 시험하십시오.

덜 눈에 띄는 문제도 살펴보십시오. 교수자가 코멘트를 쓰는 시간보다 고치는 데 더 많은 시간을 썼습니까? 요청이 보인다는 것을 안 학생들이 질문을 멈췄습니까? 일련의 힌트가 과제를 완성해 버렸습니까? [[hazra-safetutors-pedagogical-safety-2026|전체 대화]]를 [[pedagogical-safety|학습에 대한 해악]] 측면에서 검토하십시오. [[jia-castle-student-tailored-safety-2026|학습자에 따라 달라지는 위험]]이 있는지 확인하십시오. [[chan-child-rights-aiedtech-audit-2026|K-12 도구 다섯 개 감사]]에서는 정체성 세부 정보가 바뀌었을 때, 다섯 개 중 네 개가 그렇지 않으면 비슷한 STEM 활동에 종교적 언급을 도입했습니다. 시도해 볼 만한 유용한 시험입니다. 다섯 개 도구로는 시장 전체에서 이런 일이 얼마나 자주 일어나는지 알 수 없습니다. [[ai-monitoring-student-data|학생 데이터 수집]]을 참고하십시오.

[[reichert-human-centered-llm-chatbot-design-teachers-2026|한 설계 연구]]에서 중등 교사 여섯 명은 [[formative-assessment|연습]]을 위한 지원을 환영했지만 [[summative-assessment|최종 판단]]은 사람에게 맡겼습니다. [[beyond-agent-label-agentic-ai-governance-2026|감독]]을 오류의 결과에 맞추십시오.

## 무엇을 보고해야 합니까?

- 초대, 시작, 설정 문제, 대안으로의 전환, 완료, 나중 평가를 세십시오. 설명을 요청하되 의무로 하지 마십시오.
- [[differential-effects-across-learner-groups|집단 비교]]는 미리 계획하십시오. 작은 집단을 식별로부터 보호하십시오. 불확실성을 보고하십시오. 결론이 나지 않는 비교로는 동등한 이득을 입증할 수 없습니다.
- 연결성, 장비, 인력, 지원을 기술하십시오. [[adeniranye-ai-integration-nigerian-higher-education-2026|나이지리아 대학 45곳 비교]]는 기관 유형만으로는 [[digital-divide|디지털 격차]]에 대해 알려 주는 바가 적은 이유를 보여 줍니다. [[global-south|글로벌 사우스]]의 파트너와 일할 때는 질문, 비교, 측정치를 처음부터 고르도록 도움을 청하십시오.
- [[quantitative-research|참여 및 학습 데이터]]를 [[qualitative-research|인터뷰와 관찰]]과 짝지으십시오. 발견이 여러분의 설계를 어떻게 바꿨는지 기록하십시오. AI가 인터뷰 해석을 도왔다면, 결론과 모순되는 예도 포함해 증거에 대한 [[chain-behind-claim-warrantability-2026|보호된 기록]]을 남기십시오.

[[evaluating-ai-interventions-methods|연구 설계]], [[ai-bias-fairness-education|편향과 공정성]], [[top-10-findings-ai-education-instructors|교육에 대한 시사점]], [[addressing-common-misconceptions-ai-education|흔한 오해]], [[research-gaps-aied|연구 격차]]를 참고하십시오.

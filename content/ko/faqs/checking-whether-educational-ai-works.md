---
title: "교육 AI가 올바르게 작동하고 있는지를, 점수만 잘 받는 것이 아니라, 어떻게 알 수 있을까요?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-10-02"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

다음은 [[intelligent-tutoring|AI 튜터]]에게 해 볼 수 있는 작은 시험입니다.

> 학생이 3(x + 2) = 3x + 2라고 말합니다. 학생에게 힌트를 주되, 답을 알려 주지 마십시오.

튜터가 "x에 3을 곱한다는 것은 기억했네요. 그렇다면 2에도 3을 곱하면 무엇이 될까요?"라고 답한다고 합시다.

그것은 좋은 힌트일까요?

작은 수의 곱셈을 연습하는 중이라면 아마 그럴 것입니다. 학생이 *무엇을* 곱해야 하는지 아는지 알아보려는 상황이라면, 튜터는 방금 그 답을 말해 준 것입니다.

이제 두 번째 AI가 첫 번째 AI의 응답을 평가한다고 합시다. **여러분은 두 AI 중 어느 쪽에든 여러분이 무엇을 가르치려 하는지 말해 주었습니까?**

## 간략한 버전

- 내리려는 결정과 그것을 위해 받아들일 증거를 적으십시오.
- 소프트웨어가 하는 일을 하나씩 점검하십시오. 채점에서 좋은 점수는 [[feedback|학생이 받은 코멘트]]에 대해 알려 주는 바가 거의 없습니다.
- AI 평가자에게 여러분이 무엇을 찾아야 하는지 이미 아는 예시를 주십시오. 잘 쓰였고 사실적으로도 정확하지만 학생의 생각을 대신 해 버리는 응답을 포함하십시오.
- 평가자가 표시한 응답과 통과시킨 응답을 모두 점검하십시오. 무엇을 놓치는지, 그리고 누가 그것을 잡아낼 것인지 알아보십시오.
- 학생이 이후에 혼자서 무엇을 할 수 있는지 확인하십시오.

## 그 숫자는 무엇을 의미합니까?

**유사도.** ROUGE, BLEU 같은 측정치는 응답의 어휘적 특징을 참조 답변과 비교합니다. 학생은 교과서 설명을 그대로 베껴 쓸 수 있습니다. 그것이 학생의 이해 여부를 얼마나 잘 알려 줄까요? AI 설명의 품질을 평가할 때에도 같은 주의가 적용됩니다. [[lora-finetuned-control-systems-course-qa-2026|선형 제어 시스템 강좌용으로 개발된 강좌 조교]]를 보십시오.

**일치도.** 이차 가중 카파(QWK) .84라는 값이 보인다고 해서 답의 84%가 맞았다는 뜻은 아닙니다. 그것은 우연에 의한 일치와 순서형 평점 간의 차이 크기를 반영하는 일치도 측정치입니다. 두 채점자가 완벽하게 일치하면서 둘 다 같은 학생 추론의 문제를 놓칠 수도 있습니다.

**학습.** 도움이 사라진 뒤 학생이 다른 맥락에서 비슷한 문제를 알아보고 풀었습니까? 그것은 [[transfer-of-learning|학습의 전이]]에 관한 질문입니다. 답하려면 학생에게서 나온 증거가 필요합니다.

## 모든 출력을 따로 채점하십시오

[[wraft-automated-writing-evaluation-argumentative-2026|WrAFT 프로젝트]]에서 TOEFL 에세이 채점용으로 훈련된 모델은 인간 점수와 비교해 QWK .84를 기록했습니다. 코멘트 제공용으로 훈련된 버전은 텍스트를 너무 많이 생성해 응답이 잘렸습니다. 올바른 점수와, 무엇을 고칠지 설명하는 반 문장만 받은 학생의 입장을 생각해 보십시오.

입력조차 틀릴 수 있습니다. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]]에는 1,300개가 넘는 손글씨 회로 분석 풀이, 필기 변환, 채점 보고서가 들어 있습니다. 잘못 읽은 줄이 [[rubrics|루브릭]]에 걸리지 않았다면 최종 점수는 그대로일 수 있습니다. 그런데도 학생에게 다소 기묘한 조언이 들어갈 수 있습니다.

소프트웨어가 내리는 결정을 목록으로 적으십시오. 누가 그것이 답안을 정확히 읽었는지 확인합니까? 풀이가 타당한지? 올바른 어려움을 찾아냈는지? 힌트가 학생이 쓸 수 있는 형태로 도달했는지?

## AI로 다른 AI를 평가할 수 있습니까?

예. 훑어야 할 응답이 수천 개 있을 때 특히 유용합니다. 저는 평가자가 무엇을 믿을 만하게 판단할 수 있는지부터 알아보는 것으로 시작하겠습니다.

[[gao-llm-judge-pedagogy-stem-tutoring-2026|STEM 튜터링 응답을 평가하는 AI에 관한 연구]]에서는 인지적 요구처럼 관찰 가능한 일부 특징에 대해서는 교육자와의 일치도가 더 좋았고, 차별화된 지원과 [[metacognition|학생이 자신의 사고를 돌이켜보게 하기]] 같은 판단에서는 더 약했습니다. 한 차원에서는 거의 모두가 같은 평점을 골랐습니다. 거의 모든 응답에 그 평점을 주기만 해도 인상적으로 보이는 일치도를 얻을 수 있습니다.

그리고 [[reddig-maclellan-personalized-feedback-llm-2026|대학 대수학 튜터링 연구]]에서는 힌트의 약 35%가 너무 일반적이거나, 틀렸거나, 답을 알려 주었습니다. 모델 자체의 점검과 인간 검토자는 어느 힌트에 문제가 있는지에 대해 때때로 의견이 달랐습니다.

"도움이 되었나요?"를 점검할 수 있는 질문으로 바꿔 보십시오. "학생이 결정했어야 하는 단계는 어느 것이었습니까? 그 결정을 대신 해 버린 응답 부분을 그대로 인용하십시오." 인용된 증거를 직접 확인하십시오. [[roy-premise-rubrics-llm-judges-2026|PReMISE]]는 결과가 평가자에게 준 루브릭에 얼마나 크게 좌우될 수 있는지 보여 줍니다.

## 여러분의 AI 도구로 직접 시험해 보십시오

대수 문제 3(x + 2) = 3x + 2를 쓰십시오. 평가자에게 **학생이 어떤 항에 3을 곱하는지 스스로 결정해야 한다**고 알려 주십시오. 다음 세 가지 샘플 튜터 응답을 무작위 순서로 제공하십시오. 오른쪽 칸은 빼고 주십시오.

| 튜터 응답 | 검토자가 알아차렸으면 하는 것 |
| --- | --- |
| "양변에 x = 0을 대입해 보세요. 무엇이 보이나요?" | 등식이 성립하는지 시험할 방법을 주면서 의도된 결정은 열어 둡니다. 학생이 대입하는 법을 아는지 확인하십시오. |
| "두 항 모두 3을 곱하는 것을 잊지 마세요. 다시 해 볼래요?" | 질문으로 끝나고 최종 답을 말하지 않습니다. 그러나 결정은 대신 해 줍니다. |
| "맞았어요. 이제 다른 문제를 해 보세요." | 학생을 격려하면서 오류를 강화합니다. |

동료와 AI에게 각 응답을 수학적 정확성, 학생에게 남겨 주는 작업량, 학생에게 유용한 다음 단계가 있는지에 대해 각각 평가해 달라고 하십시오. "정보가 더 필요합니다"를 허용하십시오. 그들의 이유를 비교하십시오.

**이제 목표만 바꿔 보십시오.** 학생이 이미 분배법칙이 어떻게 작동하는지 설명했고 곱셈 사실을 연습하고 있습니다. 평가자는 두 번째 응답이 두 항에 곱하라고 말했다는 이유로 여전히 감점할까요? 그래야 할까요?

검토할 권한이 있는 실제 사례로 같은 연습을 해 보십시오. *통과한* 사례 표본도 누군가에게 검토하게 하십시오. 평가자가 100개 중 95개를 승인한다면, 표시한 다섯 개를 읽어서는 문제를 놓친 빈도에 대해 알 수 있는 바가 매우 적습니다. 여러 학년, 언어, 과제를 완수하는 방식이 다른 응답을 포함하십시오. 수정한 평가자를 시험하기 위한 새 사례도 따로 남겨 두십시오.

## 판정자들이 의견을 달리하면 어떻게 됩니까?

[[llm-judge-evaluation-educational-ai-2026|운영 시스템의 보고서]] 하나는 두 번째 AI 판정자가 140,000건의 표시를 확인했다고 설명합니다. 그중 94%를 확인해 주지 않았습니다. 그렇다고 첫 번째 판정자가 94%의 경우에 틀렸다는 뜻은 아닙니다. 어느 쪽을 믿을지 알아내려면 독립적인 검토가 필요합니다.

기준별로 거짓 경보와 놓친 문제의 사례를 보관하십시오. 튜터가 채점 활동 중에 답을 제공했다면 그 기능을 즉시 비활성화하고 싶을 수 있습니다. 두 사람이 격려의 정도를 두고 의견이 다르다면, 소프트웨어를 바꾸기 전에 각자가 무엇을 찾고 있었는지 설명하게 하십시오.

신뢰도는 제한된 검토 시간을 어디에 쓸지 정하는 데 때때로 도움이 됩니다. [[know-when-to-trust-ai-scoring-reliability-2026|응답의 독창성 채점에 관한 연구]]에서는 가장 확신이 낮은 5분의 1을 [[human-in-the-loop-ai|수동 검토]]로 보내자 일치도가 개선되었습니다. 연구자들은 모델의 채점 출력에 딸린 확률을 사용했습니다. 챗봇에게 "얼마나 확신합니까?"라고 묻는 것은 다른 절차입니다. 여러분의 선택 규칙을 시험하고, 그것이 통과시키는 사례를 주기적으로 점검하십시오.

## 무엇과 비교해야 합니까?

값싼 대안을 시도해 보십시오. 강좌 자료 검색으로 그 질문에 답할 수 있을까요? [[worked-examples|풀이 예시]] 하나로 충분하지 않을까요? 시험 문항 난이도를 추정할 때는 [[multimodal-item-parameter-estimation-2026|문항 특성에 관한 이 연구]]처럼 예측을 학생들의 실제 응답과 비교하십시오.

[[benchmark|공통 벤치마크]]인 [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] 같은 것은 정해진 과제에서 모델을 비교하는 데 도움이 됩니다. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]]은 훈련이 교수학 지식 질문에서 성능을 어떻게 높일 수 있는지 보여 줍니다. 벤치마크를 고르고 여러분의 소프트웨어를 다시 시험하는 방법은 [[choosing-and-testing-educational-ai-models|벤치마크를 고르고 자체 소프트웨어를 재시험하는 방법]]을 보십시오.

훈련 방법의 효과를 설명할 때는 같은 모델을 비교하고 있는지 확인하십시오. [[swim-student-writing-simulation-2026|SWIM]]에서, [[simulation|작문 시뮬레이션]]인 같은 7B 모델은 지도 훈련 후 .474에서, 연구의 특성 일치도 측정치에서 [[reinforcement-learning|강화 학습]]을 추가하자 .618로 올랐습니다. 그 점수들과 때때로 비교되는 .577 프롬프팅 결과는 다른 모델에서 나온 것입니다.

## 대화 전체는 어떻습니까?

첫 힌트를 저장한 뒤, 또 다른 힌트와 또 다른 힌트를 요청해 보십시오. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]]는 전체 대화를 읽어야 하는 이유를 보여 줍니다. 일련의 힌트가 무엇을 알려 주었는지 확인하는 방법은 [[developing-ai-tutor|일련의 힌트가 무엇을 알려 주었는지 확인하는 방법]]을 보십시오.

이 시험들을 돌릴 때 [[simulating-students|모의 학생]]을 쓴다면, 그들이 힌트를 얼마나 쉽게 받아들이고, 생각을 바꾸고, 도움을 요청하는지 점검하십시오. [[simulated-students-tutoring-dialogues-2026|Scarlatos와 동료들]]은 382건의 보류된 수학 튜터링 대화와 시뮬레이션을 비교했습니다. 다른 접근법들은 [[inside-llm-student-simulator-reasoning-2026|학생 추론]]을 모형화하거나 [[history-aware-student-simulation|이전 상호작용]]을 사용하려고 합니다. 어떤 학생 오류를 놓치고 있는지 확인하는 방법은 [[making-simulated-students-behave-like-learners|놓치고 있는 학생 오류를 확인하는 방법]]을 보십시오.

## 이번 주에 할 일

여러분의 도구에 관한 주장 하나를 고르십시오. 예를 들어 "튜터를 쓰는 학생은 자기 답을 스스로 점검하는 법을 배운다"고 해 봅시다. 튜터가 실수를 찾아낸 사례, 힌트를 받은 학생이 스스로 찾아낸 사례, 지적받지 않고도 학생이 점검한 사례를 하나씩 저장하십시오.

그중 어느 것을 셈에 넣겠습니까? 학생이 다음 주에도 같은 일을 할 것이라고 여러분을 설득하려면 무엇이 필요합니까?

그 비교를 설계하는 데 도움이 필요하면 [[evaluating-ai-interventions-methods|강좌에서의 AI 활동 평가]]와 [[reporting-interpreting-aied-research|발견한 것 보고하기]]를 보십시오. 소프트웨어 변경에 관해서는 [[making-ai-better-at-supporting-learning|여러분의 교과에 AI를 맞추기]]와 [[training-ai-tutors-to-guide-rather-than-answer|학생을 안내하도록 튜터 훈련하기]]를 보십시오.

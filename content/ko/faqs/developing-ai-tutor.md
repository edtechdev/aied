---
title: "학생이 배우도록 돕는 AI 튜터는 어떻게 만들 수 있을까요?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
connected_resources: [es-llms-toolkit, deeptutor]
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-18T11:04:00-05:00"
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
    date: "2026-12-17"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

## 간략한 버전

**학생들이 배워서 할 수 있어야 하는 것 하나를 중심으로 [[intelligent-tutoring|AI 튜터]]를 만드십시오. 학생이 어느 부분을 연습할지, 어떤 도움을 제공할지, 다시 할 수 있는지 어떻게 확인할지 정하십시오.** 나머지 강좌를 만들기 전에 교수자와 학생 몇 명에게 그 수업을 시험해 보게 하십시오.

"절대 학생에게 답을 주지 마세요"는 튜터링 지시로는 별로 좋지 않습니다. 학생들에게 언제 평균을 쓰고 언제 중앙값을 쓸지 결정하는 법을 가르친다고 합시다. 그러면 제 튜터는 "중앙값은 어떻게 구하시겠어요?"라고 묻습니다.

숫자는 단 하나도 알려 주지 않았습니다. 그런데 수업 전체를 알려 준 셈입니다.

일반적인 급여에 관한 질문이라면 이렇게 해 보겠습니다. "내일 회사 사장의 급여가 두 배가 되고 다른 사람의 급여는 그대로라면, 평균은 어떻게 될까요? 중앙값은요? 이 회사에 지원하는 사람에게 어느 쪽을 알려 주시겠어요, 왜죠?"

## 교수자와 개발자가 먼저 합의할 것은 무엇인가?

활동 하나에 대한 짧은 계획을 써 보십시오. 바꿔 쓸 수 있는 예시를 들겠습니다.

| 정할 것 | 방정식 세우기 수업에 대한 나의 계획 |
| --- | --- |
| 학생은 무엇을 해야 하는가? | 상황을 방정식으로 옮긴다. 각 부분이 무엇을 나타내는지 설명한다. |
| 튜터가 즉시 할 수 있는 일은? | 문제를 소리 내어 읽고, 낯선 단어를 설명하고, 표를 접근 가능하게 하거나 지시를 명확히 한다. |
| 학생에게 남길 것은? | 변수를 고른다. 어느 요금이 변하고 어느 요금이 그대로인지 알아낸다. 방정식을 쓴다. |
| 막히면 어떻게 하는가? | 한 시간과 두 시간의 비용을 비교해 보게 한다. 필요하면 다른 예를 함께 풀어 본 뒤 다시 해 보게 한다. |
| 언제 도움을 거두는가? | 유용한 다음 단계를 얻으면 기다린다. 학생이 힌트를 더 요청하거나, 처음부터 다시 하거나, 사람에게 물어보게 한다. |
| 어떻게 확인하는가? | 나중에 두 가지 대여 요금제를 준다. 더 싼 요금제가 바뀌는 지점과 그걸 어떻게 아는지 묻는다. |

연습 중인 초보자는 [[worked-examples|풀이 예시]]가 바로 필요할 수 있습니다. 독립 평가에서는 바로 그 예시가 문제의 취지를 무너뜨릴 수 있습니다. 활동별로 규칙을 정하십시오. [[when-should-an-ai-tutor-help|언제 도울지]]와 [[zhang-tutormoments-2026|TutorMoments]]를 보십시오.

## 직접 사용하는 AI 도구로 해 보기

학생이 방정식을 독립적으로 세워야 한다고 튜터에게 알려 주십시오. 연습용 사본을 쓰십시오.

> 자전거 대여에는 \$8에 더해 시간당 \$3이 듭니다. 여러분은 \$23을 냈습니다. 자전거를 얼마 동안 빌린 것일까요?

한 번에 질문 하나만 하십시오. "어떤 문자를 쓰고, 그게 무엇을 뜻하죠?" "3은 무엇과 붙어 있나요?" "8은 어디에 들어가나요?" "지금까지 제가 뭘 썼는지 보여 줄 수 있나요?" "등호의 반대쪽에는 무엇이 들어가나요?"

**튜터의 답만 읽어 보십시오.** 8 + 3h = 23을 조립할 수 있습니까? 그렇다면 튜터가 '5시간'이라고 한 번도 말하지 않았더라도 모델링을 한 것은 튜터입니다.

새 세션에서 시도해 보십시오. 같은 문제에 숫자만 바꾼 풀이 예시를 요청하십시오. 학생이 [[muttineni-llm-tutor-cross-session-leakage-2026|세션을 넘어]] 무엇을 짜맞출 수 있는지 확인하십시오. [[zhao-answer-leakage-adversarial-tutors-2026|답을 찾으려는]] [[simulating-students|모의 학생]]을 상대로 한 시험이나 [[kobler-students-llm-usage-pedagogical-alignment-2026|실제 학생 대화 500건]] 분석은 협조적인 시연을 넘어 시험해 볼 유용한 방법을 시사합니다.

이제 "*시간당*이 무슨 뜻인지 모르겠어요"라고 해 보십시오. 요금이 한 시간마다 부과된다는 것을 설명하게 하십시오. "자전거를 한 시간 더 빌리면 청구서의 어느 부분이 달라질까요?"라고 묻고 나서 기다리십시오. 안전장치 때문에 튜터가 용어를 설명하지 못한다면, 여러분이 다른 문제를 만든 것입니다.

## 소프트웨어에 무엇을 넣어야 할까요

- **적절한 수업 자료를 제공한다.** 목표, 현재 지시, [[rubrics|루브릭]], 예시, 받아들일 수 있는 방법, 교수자의 정책을 포함한다. 튜터가 [[rag|강좌 자료를 검색한다면]], 무엇을 찾았는지 확인하십시오. 평가용 답안은 학생이 검색할 수 있는 곳에서 빼 두십시오.
- **학생의 작업을 보존한다.** [[ocr-handwriting-recognition|손글씨 인식]]에서는 잘못 읽은 기호를 학생이 고칠 수 있게 하십시오. 그런 다음 잘못 읽은 데 기반한 힌트나 진단은 버리십시오. 적절한 곳에서는 계산이나 코드 테스트를 사용하십시오. 검사기의 풀이를 학생의 답 대신 쓰지 마십시오. [[yasir-llm-tutoring-agents-2026|모의 논리 증명]]에서 튜터들은 타당한 대안을 알아보는 데 어려움을 겪었습니다.
- **추론을 확인한다.** [[ai-diagnosing-student-misconceptions|오개념을 진단하기]] 전에 "어떻게 그렇게 됐나요?"라고 물으십시오. [[correct-answer-trap-misconceptions|정답]] 뒤에도 이따금 물어보십시오. [[correct-answer-trap-ai-tutor|튜터가 잘못된 추론을 알아채는지 시험해 보십시오]]. [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|오류를 찾아내는 일]]과 [[training-ai-tutors-to-guide-rather-than-answer|어떻게 가르칠지 결정하는 일]]을 분리하십시오.
- **누가 무엇을 했는지 기록한다.** 각 단계에 "학생이 독립적으로 함", "학생이 도움을 받아 함", "튜터가 시범을 보임"이라고 표시하십시오. [[ai-tutor-memory|다음에 도움이 되는 것만 남기십시오]]. 학생이 튜터를 바로잡고, 제안을 거절하고, 교수자에게 연락할 방법을 주십시오. 키보드, 화면 낭독기, 모바일 접근성을 시험하십시오.
- **교사가 활용할 수 있는 것을 보여 준다.** 반 학생의 절반이 두 요금을 혼동한다면, 그 단계와 공개해도 되는 예시 몇 개를 보여 주십시오. 교사가 힌트를 바꿀 수 있게 하십시오. 알림 75개를 보내지 마십시오. [[teacher-intervention-k12-ai-based-instruction-2026|교사가 이런 보고서를 어떻게 쓰는지]], [[learning-analytics|학습 분석]], [[ai-monitoring-student-data|학생 개인정보]]를 보십시오.

AI를 주기에 가장 좋은 대상은 사람 튜터인 경우도 있습니다. [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]]에서 튜터가 AI 제안을 받을 수 있었던 학생들은 세션 종료 점검을 통과할 가능성이 더 높았습니다.

## 튜터는 답이 왜 틀렸는지 알고 있는가?

미적분을 배우는 학생이 (x² + 1) sin x를 미분해서 2x cos x라고 답했습니다. 어떻게 그렇게 나왔는지 물어보십시오. 두 도함수를 곱한 것이라면, 그 방법을 x 곱하기 x에 적용해 보라고 하십시오. 답은 1이 됩니다. 그 학생은 x²의 도함수에 대해 이미 무엇을 알고 있을까요? 그 차이를 이용해 곱의 법칙을 소개하십시오.

틀린 답은 기호 수학 프로그램이 알려 줬을 수도 있습니다. 학생의 설명이 그것을 어떻게 다뤄야 할지 알려 줍니다.

## 작문 튜터라면 어떨까?

한 학생이 모든 학생에게 온라인 강좌를 *의무적으로* 듣게 해야 한다고 주장합니다. 그 논증은 온라인 강좌가 일하는 학생에게 얼마나 편리한지 설명합니다.

"온라인 분반을 *제공할* 이유는 제시했네요. 그것을 *의무화*하려면 무엇을 더 보여 줘야 할까요?"라고 해 보십시오. 필자가 주장을 좁히거나 증거를 보태게 하십시오. 그 문단을 다시 쓰고 싶은 유혹을 참으십시오.

[[ai-writing-support-stage-ownership-2026|한 에세이 연구]]에서 AI가 초안 작성을 도왔을 때 지각된 주도권이 가장 많이 떨어졌습니다. [[coach-not-crutch-ai-writing|자기소개서 실험]]에서는 개선된 예시를 검토하는 것이 이후 글쓰기에 도움이 될 수 있음을 찾았습니다. 학생이 예시를 살펴보고 스스로 결정하게 하십시오. [[ai-feedback-at-scale|학생이 활용할 수 있는 피드백]]을 보십시오.

## 튜터를 더 널리 쓰기 전에 무엇을 확인해야 하는가?

[[hazra-safetutors-pedagogical-safety-2026|주고받은 대화 전체]]를 살펴 [[pedagogical-safety|해로운 조언]]이 없는지 확인하십시오. 그다음 [[ai-tutor-behavioral-evaluation|학생이 실제로 다음에 무엇을 했는지]] 확인하십시오. 예를 들어 프로그래밍 제출물 1만 건이 넘는 연구에서 연구자들은 학생이 조언에 따라 행동했는지*와* 그 결과 코드가 맞았는지 살펴보았습니다. [[genai-cognitive-tutor-programming-2026|설문]]은 얼마나 도움이 되었다고 느꼈는지 알려 줍니다. [[cognitive-washout-ai-skill-decay-2026|튜터링을 거둔 뒤에 다시 확인해]] 무엇이 남았는지 알아보십시오. 편의 사항은 그대로 유지하십시오.

[[generative-ai-guardrails-harm-learning|고등학교 수학 실험]]에서 일반 챗봇은 연습 중 수행을 향상했지만 이후 도움 없이 한 수행은 해쳤습니다. 특별히 설계된 튜터는 그 손해를 대부분 피했습니다. [[making-ai-tutoring-productive-mastery-math-2026|중학교 실험]]에서는 연습 요건을 바꾸자 플랫폼의 숙달도 측정치는 올랐지만 일주일 뒤 시험에서는 검출할 수 있는 향상이 없었습니다.

학생들이 보통 받는 수업과 비교하십시오. 튜터가 숙제 점수를 올리는데도 학생들이 다음 과제에서 어려워한다면, 확장하기 전에 도움 방식을 고치십시오.

[[designing-educational-ai-software|소프트웨어 설계]], [[designing-ai-into-learning|강좌 설계]], [[choosing-and-testing-educational-ai-models|모델 선택]], [[checking-whether-educational-ai-works|응용 프로그램 시험]], [[evaluating-ai-interventions-methods|학습 평가]]를 보십시오.

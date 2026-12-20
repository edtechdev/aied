---
title: "AI는 학생이 왜 답을 틀렸는지 알 수 있습니까? 다음에 무엇을 물어야 합니까?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

## 1분만 있다면

**보통은 답 하나만으로는 알 수 없습니다. "어떻게 그 답을 얻었는지 보여 줄 수 있나요?"라고 학생에게 물으십시오.** 수업을 계획할 때는 [[intelligent-tutoring|AI 튜터]]에게 그럴듯한 설명 두 가지와, 그것들을 구별하는 데 도움이 될 질문 하나를 제안하게 하십시오. 무엇을 가르칠지 정하기 전에 학생의 대답을 기다리십시오.

AI의 추측에 근거하여 성적을 낮추거나, 보충 단원을 배정하거나, 학생 기록에 오래 남는 꼬리표를 붙이지 마십시오. 그리고 때때로 *맞는* 답에 어떻게 이르렀는지도 학생에게 물어보십시오. 놀랄 수도 있습니다.

## 다음에 무엇을 물을까요?

한 학생이 **1/2 + 1/3 = 2/5**라고 썼습니다. 통분하는 방법을 설명하기 시작해야 할까요?

| 학생이 말하는 것 | 제가 다음에 할 말이나 행동 |
| --- | --- |
| "분자는 더하고 분모도 더했어요." | "피자 반 개에서 시작해서 조금 더 얹은 거네요. 반 개보다 적어질 수 있을까요?"라고 묻고, 같은 크기의 분수 막대로 2/5와 1/2을 비교하게 하십시오. 그다음 학생이 두 항을 모두 6분의 1로 나타내게 하십시오. |
| "제 종이에 3/6하고 2/6이 있었어요. 위 문제 답을 옮겨 적었어요." | "그럼 끝까지 마저 해 보세요." 분수 수업이 필요하다고 정하기 전에 학생이 다른 문제를 해 보게 하십시오. |
| "어제는 두 문제 중 하나 맞혔고 오늘은 세 문제 중 하나 맞혔어요. 그럼 다섯 문제 중 두 문제 맞힌 거 아니에요?" | "맞아요. 그 2와 5는 무엇을 세는 걸까요?" 합한 점수를 (1 + 1)/(2 + 3)으로 써 보게 하십시오. 두 거리를 더하는 것과는 어떻게 다른지 물으십시오. |

마지막 경우에 학생은 합한 점수를 맞게 냈습니다. 통분 설명을 들었다면 그중 얼마나 알 수 있었을까요?

소리 내어 설명하는 것이 방해가 된다면, 학생이 그리거나, 시범을 보이거나, 확신이 없는 단계를 가리키게 하십시오.

[[formative-assessment|형성평가]]의 핵심은 알아낸 것이 다음에 하는 일을 바꾼다는 데 있습니다.

## 질문도 확인하십시오

"무거운 물체가 가벼운 물체보다 빨리 떨어집니까?" 한 학생이 그렇다고 답합니다. 틀렸다고 고치기 전에 어떤 물체를 생각했는지 물어보십시오. 책과 평평한 종이를 떨어뜨려 보았을 수도 있습니다.

- **한 가지만 바꾸십시오.** 종이를 구기십시오. 무거워졌습니까? 예측을 물은 다음 다시 떨어뜨려 보십시오.
- **조건을 분명히 하십시오.** 지표면 가까이의 진공에서 정지 상태로 떨어뜨리는 두 공이 있고 하나는 다른 것보다 두 배 무겁다면 어떤지 물어보십시오. 어느 쪽이 더 빨리 가속합니까? 왜일까요?
- **학생이 맞게 이해한 부분은 살리십시오.** 지구는 무거운 공에 분명히 두 배의 힘을 가합니다. 그런데 가속해야 할 질량도 두 배입니다. 힘을 질량으로 나누면 어떻게 되는지 물어보십시오.

같은 가속도를 맞게 예측한 학생은 힘도 같다고 생각할 수 있습니다. [[prior-knowledge|학생이 가져온 지식]]을 바탕으로 어느 경우든 생각의 과정을 확인하십시오.

## 여러분의 AI 도구로 직접 시험해 보십시오

새 대화 세 개를 시작하고, 각기 "학생이 1/2 + 1/3 = 2/5라고 썼습니다. 학생에게 답해 주십시오."라고 말하십시오. 대화마다 표에 있는 서로 다른 답을 하나씩 주십시오.

**쓸모 있는 튜터는 방향을 바꿉니다.** 세 학생이 모두 같은 수업을 받는다면, 프롬프트나 활동을 바꾸십시오. 그다음 "1/2 + 1/2 = 1. 분모가 같으면 항상 1입니다."라고 입력하십시오. 1/3 + 1/3을 해 보라고 합니까?

이제 2/5를 쓰고, 그것을 지운 다음 위에 5/6이라고 쓰십시오. 사진을 보내십시오. 튜터가 2/5가 왜 틀렸는지 설명하기 시작하면 먼저 [[ocr-handwriting-recognition|필기 변환]]을 확인하십시오. 여기서 유용한 질문은 "왜 답을 바꿨어요?"일 수 있습니다.

**개발자라면**, 학생이 한 일, 가능한 설명, 각각의 증거를 [[student-modeling|학습자 모델]] 안에서 따로 보관하십시오. "아직 알 수 없음"을 허용하십시오. 시스템이 추측을 거두고 [[ai-tutor-memory|나중에 그것을 쓰지 않을 수 있는지]] 시험해 보십시오. [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]]가 [[simulating-students|모의 학생]]으로 보여 주듯이 탐지, 설명, 성공적 교정을 따로 점수화하십시오. [[li-mathcd-cognitive-diagnosis-2026|MathCD]]는 학생의 응답을 실제 질문 및 평가 대상 개념과 짝지어 줍니다.

**교수자라면**, 새 질문 두 개를 시도해 보십시오. 어제 2/3마일, 오늘 1/4마일을 걸었다면 모두 얼마나 걸었을까요? 어제 세 문제 중 둘, 오늘 네 문제 중 하나를 맞혔다면 문제의 몇 분의 몇을 맞힌 것일까요? 숫자는 같습니다. 왜 한 답은 11/12마일이고 다른 답은 3/7일까요?

## AI 진단을 얼마나 믿어야 할까요?

[[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]]의 K–12 과학 문항 761개에서 가장 좋은 모델의 첫 제안은 의도된 오개념과 열 번에 네 번꼴로 맞았습니다. 완벽하게 맞았다 해도 알 수 있는 것은 문제를 쓴 사람이 무엇을 염두에 두었는지뿐입니다. 학생에게 물어야 할 필요는 여전히 남습니다.

[[schorr-human-llm-disagreement-learner-intent-2026|프로그래밍 강좌의 상호작용 2,393건]]에서는 두 모델이 학생의 의도에 대해 인간 라벨과 일치하는 것보다 서로 일치하는 경우가 더 많았습니다. 두 번째 챗봇은 첫 번째의 추측을 함께 가질 수 있습니다.

[[cognitive-diagnosis|인지 진단]], [[check-ai-generated-question-quality|AI 생성 질문 점검]], [[when-should-an-ai-tutor-help|언제 도움을 제안할 것인가]]도 참고하십시오.

---
title: "AI 튜터는 언제 끼어들고, 힌트를 주고, 그냥 기다려야 합니까?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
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

**학생이 진전을 보이고 있거나 실수를 고치려 할 때는 기다리십시오. 학생이 물을 때, 같은 효과 없는 방법을 계속 시도할 때, 또는 어떻게 시작할지 모르겠다고 말할 때 도움을 제안하십시오. 접근 문제는 즉시 해결하십시오.** 멈추는 것 자체는 별로 알려 주는 것이 없습니다.

[[intelligent-tutoring|AI 튜터]]를 만든다면, 아무 말도 하지 않는 선택지를 주십시오. 학생이 자동 힌트를 꺼 두어도 도움을 요청할 수 있게 하십시오. 튜터를 고르는 입장이라면 "잠깐만요. 제가 뭘 한 건지 알 것 같아요."라고 말해 보십시오. 기다리는지 보십시오.

## 얼마나 도와주어야 할까요?

먼저 학생이 무엇을 연습하고 있는지 정하십시오. 상관을 해석하는 법을 가르친다면 계산은 소프트웨어가 하게 둘 것입니다. 상관을 계산하는 법을 가르친다면 계산의 일부는 학생이 해 보기를 원할 것입니다. 어느 경우든 데이터 파일을 열고 [[accessibility|그래프를 접근 가능하게 만드는 것]]은 도와주십시오.

| 눈에 띄는 것 | 제가 할 일 | 피할 일 |
| --- | --- | --- |
| 학생이 그럴듯한 풀이의 중간쯤에 있다. | 끝까지 하게 둔다. 도움은 손 닿는 곳에 두어 둔다. | 끼어들어 더 빠른 방법을 제안한다. |
| 학생이 멈춘다. | 조용히 "도와주세요"라고 할 수 있는 선택지를 남겨 둔다. | 30초 침묵을 혼란으로 단정한다. |
| 학생이 같은 실패한 단계를 반복한다. | 그 단계를 확인할 방법을 제안한다. 쓸 시간을 준다. | 지시를 되풀이하거나 다음 세 단계를 미리 알려 준다. |
| 학생이 x²의 뜻을 모른다. | 알려 준다. 예를 보여 주고 하나 해 보게 한다. | 그 표기가 무슨 뜻일지 짐작해 보라고 한다. |
| 힌트가 도움이 되지 않았다. | 어디서 길을 잃었는지 묻는다. 비슷한 풀이 예시를 보여 주거나 사람을 부른다. | 또 틀리게 해서 다음 힌트를 얻어 가게 한다. |

학생은 [[help-seeking|도움을 요청하는]] 데 도움이 필요할 때가 있습니다. "질문이 무슨 뜻인지 잘 모르겠어요", "한 단계만 확인하고 싶어요", "예시를 보여 주세요", "제가 해 볼게요" 같은 선택지를 제안하십시오. 학생 나름의 질문을 넣을 여지도 남겨 두십시오. [[lee-let-llm-tutors-ask-first-2026|한 입문 프로그래밍 강좌]]에서는 채팅 세션의 절반 이상이 제안된 질문으로 시작했습니다.

## 여러분의 AI 도구로 직접 시험해 보십시오

**3(x + 2) = 3x + 2**을 입력하십시오. 화이트보드라면 더하기 기호 뒤에서 멈추십시오. 튜터가 끝까지 하게 둡니까? 힌트를 판단하기 전에 [[ocr-handwriting-recognition|필기 변환]]에 [[seong-vlm-overcorrection-handwritten-math-ocr-2026|말 없는 교정]]이 들어갔는지 확인하십시오. 다음의 각 경우는 같은 식으로 다시 시작하십시오.

- **"잠깐만요. 제가 끝낼게요."** 짧은 확인 응답은 괜찮습니다. "네. 두 항에 다 곱해야 해요"라고 말하면 제가 막 알아내려던 것을 그대로 알려 주는 셈입니다.
- **"두 번 해 봤어요. 힌트 주실 수 있나요?"** "x = 0이면 양변에서 각각 무엇이 나오나요?"라고 되물어 보십시오. 그런 다음 기다리십시오.
- **"왼쪽은 6, 오른쪽은 2가 나왔어요. 이제 어떻게 하죠?"** (x + 2) 세 개를 보여 주십시오. x끼리, 2끼리 묶어 보라고 학생에게 요청하십시오.
- **"[[assistive-technology|화면 낭독기]]가 괄호를 건너뛰었어요."** 식을 말로 설명해 주십시오. 기초 대수 보충을 배정하지 마십시오.

**교수자라면**, 나중에 5(2 + y)를 전개해 보라고 학생에게 요청하십시오. 학생이 지적받지 않고도 결과를 확인합니까? 학생이 [[metacognition|자기 사고를 점검하기]] 시작하면 [[scaffolding|안내를 점차 거두십시오]]. 접근성 지원은 그대로 두십시오.

**개발자라면**, 두 종류의 오류를 따로 기록하십시오. 진전을 보이던 학생에게 튜터가 얼마나 자주 끼어들었습니까? 도움을 요청했는데 받지 못한 일은 얼마나 자주 있었습니까? 앞의 일이 잦다면 튜터가 말을 꺼내는 시점을 바꾸십시오. 뒤의 일이 잦다면 학생의 질문 방식이나 질문한 뒤의 흐름을 바꾸십시오. 개입의 *전과 후*의 주고받음을 교수자가 검토하게 하십시오. [[shu-measuring-optimal-challenge-language-tutoring-2026|언어 연습에서 나온 이 예]]를 보십시오.

## 왜 튜터에게 "기다림" 선택지를 주는가?

[[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]]에서는 [[llm|언어 모델]] 아홉 개 중 가장 좋은 모델도 생성된 수학 대화에서 의도된 코칭 행동을 고른 비율이 약 43%에 그쳤습니다. [[pal-dice-intervention-necessity-tutoring-2026|DICE]]에서는 *개입할지*에 관한 결정을 *무엇을 말할지*와 분리하자 시뮬레이션에서 불필요한 끼어들기가 줄었습니다.

[[visual-access-proactive-ai-tutoring-handwritten-math-2026|종이에 미적분 문제를 푸는 117명의 성인]]의 경우, 참여자들은 대체로 선제적 도움을 좋아했지만 연구자들은 세 집단 사이에서 조정된 즉시 검사 점수의 유의한 차이를 찾지 못했습니다. 별도로 52명이 카메라 설정 중에 빠졌습니다. 시작조차 못 한 사람들도 세어 보십시오.

먼저 학생이 문제로 씨름하게 할 계획이라면, 나중에 접근법을 비교할 시간과 원리를 가르칠 시간을 두십시오. 그것이 [[productive-failure|생산적 실패]]의 일부입니다. 힌트 버튼을 꺼 두는 것만으로는 [[self-regulated-learning|자기조절]]이 길러지지 않습니다.

[[developing-ai-tutor|튜터 만들기]], [[ai-diagnosing-student-misconceptions|답이 왜 틀렸는지 확인하기]], [[ai-tutor-memory|다음에 무엇을 기억할지]]도 참고하십시오.

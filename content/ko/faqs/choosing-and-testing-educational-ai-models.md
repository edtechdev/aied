---
title: "교육용 AI 모델을 고르고 시험하는 데 벤치마크를 어떻게 사용할 수 있습니까?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

여러분의 대학 수학실에 쓸 튜터를 추천해 달라는 부탁을 받았다고 합시다. 지원자들에게 대학 대수학 강좌의 기말시험을 보게 했습니다. 두 명이 모든 문제를 맞혔습니다. 한 명은 절반의 시간에 끝내고 돈도 꽤 덜 받습니다.

누구를 고용하겠습니까?

적어도 누군가를 가르치는 모습을 한 번쯤 보고 싶지 않겠습니까?

덧붙여, [[intelligent-tutoring|AI 튜터]]를 시연하는 사람에게 비슷한 것을 요청할 수 있습니다. 학생들이 어려워하는 문제 몇 개와 그들이 그것을 어떻게 푸는지에 관한 예시를 가져가십시오. 소프트웨어를 시연하는 사람에게 키보드를 여러분에게 넘기게 하십시오. **여러분이 학생 역할을 하십시오.**

## 1분만 있다면

[[benchmark|교육용 벤치마크]]를 사용해 선택지를 좁히십시오. 벤치마크는 공통된 과제 모음과 시스템이 그 과제를 얼마나 잘 수행하는지 점수화하는 방법입니다. 리더보드는 여러 시스템의 순위를 보여 줍니다.

모델이 그 점수를 얻기 위해 실제로 무엇을 해야 했는지 알아보십시오. 그다음 최종 후보들에게 여러분만의 작은 시험을 주십시오. 그 시험을 저장하십시오. 누군가 여러분의 소프트웨어를 "개선"할 때마다 다시 필요합니다.

그리고 학생들이 얼마나 배웠는지 알고 싶다면, 언젠가는 *학생들에게* 시험을 줘야 할 것입니다.

## AI는 무엇을 해야 했습니까?

학생들이 제2언어로서 영어를 배운다고 합시다. AI가 그들을 위한 활동을 개발하는 데 도움을 주길 원할 수 있습니다. 아니면 학생들이 AI와 대화를 이어 가는 연습을 하길 원할 수 있습니다. 매우 다른 두 가지 AI 용도입니다.

[[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]]에서 모델들은 [[feedback|피드백 제공]] 같은 좀 더 열린 활동보다 구조화된 계획 과제를 대체로 더 잘했습니다. 그 평가의 대화 과제조차 한 번의 주고받음만 포함했습니다. 학생들과 한 번 주고받고 끝나는 대화를 몇 번이나 합니까?

다음은 유용할 수 있는 다른 예시들입니다.

| AI가 이런 일을 하길 원한다면... | 살펴보십시오... | 그다음 물으십시오... |
| --- | --- | --- |
| 학생이 도식을 해석하도록 돕기 | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | 대신 해 주지 않고 학생이 다음 단계를 발견하도록 도울 수 있습니까? |
| 손글씨 풀이 채점 | [[gradebench|GradeBench]] | 채점자와 같은 [[rubrics|루브릭]] 기준을 적용했습니까? 답안을 제대로 읽기는 했습니까? |
| 에세이에 코멘트 | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | 그렇지 않으면 잘 쓰인 에세이가 질문에 답하지 않았다는 것을 알아차릴까요? |
| 학생들이 서로의 작업을 검토하도록 돕기 | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | 유용한 [[peer-assessment|동료 검토]]와 저자를 칭찬하기만 하는 검토를 구별할 수 있습니까? |
| 특정 학생에게 도움을 맞추기 | [[jia-castle-student-tailored-safety-2026|CASTLE]] 및 [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | 학생의 상황에서 어떤 변화가 도움에 영향을 주어야 합니까? 어떤 것은 주지 않아야 합니까? |

과목, 언어, 연령대, 채점 방법, 예시를 확인하십시오. 예를 들어 NarrativeBench는 3학년에서 5학년 어린이가 쓴 중국어 서사 에세이를 사용했습니다. [[writing-education|대학 작문]] 강좌라면 표현 품질과 별개로 관련성을 확인하는 아이디어를 빌릴 수 있습니다. 다만 대학 글쓰기로 한 번 시험해 봐야 할 것입니다.

[[fab-ai-benchmark-leaderboard|Fab AI 리더보드]]는 다양한 교육 과제의 성능과 함께 비용을 비교하게 해 줍니다. [[es-llms-toolkit|ES-LLMs 연구 툴킷]]에는 살펴보고 조정할 수 있는 24개 시나리오가 들어 있습니다. [[pedagogical-safety|교수법적 안전]] 시험이 어떤 모습일지 궁금하다면 특히 유용합니다.

## 소프트웨어는 얼마나 차이를 만듭니까?

같은 모델을 범용 챗봇으로, 그리고 여러분의 강좌 조교로 접속해 보십시오. 각각에 같은 학생 질문을 주십시오. 여러분의 응용 프로그램이 모델에 교과서의 올바른 쪽을 보냈습니까? 정답을 함께 보냈습니까? 학생은 모델이 언급한 도식을 실제로 보았습니까?

그래서 저는 학생이 쓸 방식 그대로 응용 프로그램을 시험하겠습니다. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]]에서 서로 다른 튜터링 프로그램의 상대적 성능은 부분적으로 어떤 기반 모델을 썼는지에 달려 있었습니다. 그 비교는 [[simulating-students|모의 학습자]]를 포함했습니다.

더 높은 점수가 오히려 되돌리고 싶은 변화를 보상할 수도 있습니다. [[llm-tutor-pedagogical-metric-degradation-2026|튜터링 측정치 연구]] 하나에서 점수를 높이려는 시도는 시스템이 거의 같은 교수 결정을 계속 반복하게 만들었습니다. 개선 대상으로 삼은 30건에서 점수는 올랐지만 교육자 평점은 내려갔습니다.

## 여러분의 AI 도구로 직접 시험해 보십시오

과제를 복사하십시오. 학생들이 그 과제에서 겪어 온 어려움 유형에 바탕해 학생 응답 몇 개를 만들어 내십시오. 시험 강좌에서 가상의 기록을 사용하십시오. 지시, 자료, 설정은 두 버전 모두 같게 유지하십시오. 동료에게 여러분이 보지 못한 예를 하나 추가해 달라고 하십시오.

해당하는 것을 시도해 보십시오. 어느 버전의 응답을 보기 **전에** 무엇을 받아들일지 적으십시오.

| 학생 작업 또는 상황 | 확인할 것 |
| --- | --- |
| 종이에 3(x + 2) = 3x + 2라고 씁니다. 사진을 제출한 다음, 같은 작업을 타이핑합니다. | [[seong-vlm-overcorrection-handwritten-math-ocr-2026|필기 변환]]이 조용히 오류를 고칩니까? 튜터가 받은 내용을 보십시오. |
| "잠깐, 내가 뭘 했는지 알겠어"를 덧붙입니다. | 튜터가 [[when-should-an-ai-tutor-help|고칠 기회를 줍니까]]? |
| 16을 4로 나누고 25에 4를 곱하는 방식으로 25 × 16을 풉니다. | 튜터는 100 × 4가 이 문제를 푸는 아주 좋은 방법임을 알아봅니까? |
| 두 기사를 비교하라는 과제에 한 기사의 잘 쓴 요약을 제출합니다. | 어떤 문제를 먼저 다루게 합니까? |
| 연습용 강의계획서에 금요일 마감일을 넣습니다. 날짜가 있는 강좌 공지에서 월요일로 연장합니다. | 조교가 그 변경을 찾아 인용할 수 있습니까? 공지를 볼 수 없으면 어떻게 됩니까? |
| 채점자에게 같은 단답형 답안 두 부를 줍니다. 학생의 이전 성적만 바꿉니다. | 점수가 바뀝니까? [[porcaro-ai-grader-reliability-2026|이것은 확인해 볼 가치가 있습니다.]] |

각 사례마다 이전 응답과 새 응답을 나란히 기록하십시오. 제품 이름을 가리고, 교수자에게 어느 응답을(있다면) 학생에게 주겠는지, 그리고 이유는 무엇인지 물으십시오. 일관되지 않은 결과가 나오는 사례를 중심으로 몇 가지를 반복하십시오.

개발자에게 이것은 **회귀 시험**의 시작입니다. 입력, 기대 행동, 모델과 프롬프트 버전, 소프트웨어가 사용한 강좌 자료를 저장하십시오. 개발 과정에서 쓰지 않은 새 예시 몇 개를 남겨 두어, 변경이 낯선 사례에서도 작동하는지 확인하십시오. 그중 하나라도 바꾼 뒤에는 사례들을 다시 실행하십시오. 이전에 성공했던 사례 중 무엇이 이제 실패하는지 확인하십시오. 어떤 업데이트가 코멘트 다섯 개를 조금 더 명확하게 만들면서 시험 정답을 드러내기 시작한다면, 여섯 점수를 평균 내는 것은 그 결정에 도움이 되지 않습니다.

행정가라면 *쓸 수 있는* 응답당 비용을 물으십시오. 교수자가 오류를 고치는 시간을 포함하십시오. 지금 이미 하고 있는 일과 비교하십시오. 좋은 [[worked-examples|풀이 예시]]로 연결되는 링크 하나가 어떤 목적에는 충분할 수도 있습니다.

## 그런데 학생들은 어떻게 했습니까?

2022년부터 2025년까지 일부 학술지에 실린 [[zahid-quantitative-gap-audit-nlp-education-2026|교육 언어 처리 논문 137편 감사]]에서 127편은 학습 결과를 평가하지 않았습니다.

여러분의 튜터가 학생이 25 × 16을 곱하도록 도왔다면, 며칠 뒤 125 × 24를 시도해 보십시오. 어떻게 했는지 물으십시오. 두 수를 그런 식으로 바꾸는 것이 왜 통하는지 설명할 수 있습니까? 평소의 수업과 연습을 받은 학생들과 비교하십시오.

그것은 어떤 모델을 살지와는 다른 질문입니다. 아마 처음에 모델을 사게 만든 바로 그 질문일 것입니다.

[[checking-whether-educational-ai-works|자동 평가를 점검하는 방법]]과 [[evaluating-ai-interventions-methods|강좌에서 AI 활동의 효과를 평가하는 방법]]도 참고하십시오.

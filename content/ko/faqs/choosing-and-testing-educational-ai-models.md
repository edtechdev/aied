---
title: "교육용 AI 모델을 고르고 시험하는 데 벤치마크를 어떻게 사용할 수 있습니까?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement, ocr-handwriting-recognition]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-18T11:04:00-05:00"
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

## 1분만 있다면

**[[benchmark|교육용 벤치마크]]를 사용해 선택지를 좁히십시오. 학생들이 실제로 하는 실수를 염두에 두고, 하려는 일을 도구가 해내는 모습을 보며 도구를 고르십시오.** 사기 전에 지금 하는 일과 비교하십시오.

대학 대수학 기말시험에서 튜터가 얼마나 잘했는지를 보고 수학실에 쓸 튜터를 고용하시겠습니까? 저는 적어도 누군가를 가르치는 모습을 한 번쯤 보고 싶습니다.

다음에 [[intelligent-tutoring|AI 튜터]] 시연이 있을 때, 시연하는 사람에게 키보드를 여러분에게 넘기게 하십시오. **여러분이 학생 역할을 하십시오.** 틀린 답, 특이하지만 맞는 답, "잠깐. 제가 어디서 틀렸는지 알 것 같아요"를 시도해 보십시오.

## 어떤 점수에 주의를 기울일 가치가 있습니까?

벤치마크는 서로 다른 시스템에 공통된 과제 모음과 그것을 채점하는 방법을 줍니다. 순위를 보기 전에 과제 몇 개를 보고 채점 지침을 읽어 보십시오. *여러분*이라면 같은 응답에 높은 점수를 주겠습니까?

| 도구에 필요한 일 | 어디를 볼지 | 제가 직접 확인할 것 |
| --- | --- | --- |
| 학생의 언어 연습 돕기 | [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] | [[feedback|AI 피드백]]이 대화를 개선합니까, 아니면 멈추게 합니까? |
| 도식으로 가르치기 | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | 학생의 그림을 사용하고 다음 결정을 학생에게 남길 수 있습니까? |
| 손글씨 작업 채점하기 | [[gradebench|GradeBench]] | 작업을 정확히 읽고 여러분의 [[rubrics|루브릭]]을 적용했습니까? |
| 글쓰기에 응답하기 | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | 잘 쓰였지만 질문에 전혀 답하지 않은 에세이를 알아차립니까? |
| [[peer-assessment|동료 검토]] 개선하기 | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | 유용한 조언과 칭찬을 구별할 수 있습니까? |
| 학생에게 도움 맞추기 | [[jia-castle-student-tailored-safety-2026|CASTLE]] 및 [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | 합당한 이유로 도움을 바꿉니까? |

L2-Bench의 대화 과제조차 한 번의 주고받음만 포함했습니다. NarrativeBench는 3학년에서 5학년 어린이가 쓴 중국어 서사 에세이를 사용했습니다. 여러분의 [[writing-education|대학 작문]] 강좌에 쓸 좋은 시험 아이디어를 빌리십시오. *여러분의* 강좌에서 나온 글로 다시 시도해 보십시오.

## 여러분의 AI 도구로 직접 시험해 보십시오

**두 도구의 응답을 보기 전에**, 무엇을 받아들이고 무엇이 그것을 배제할지 적으십시오. 교수자가 자기 수업에서 보는 어려움을 바탕으로 예시를 만들게 하십시오. 시험 강좌에는 가상의 작업을 사용하십시오. 두 도구에 같은 지시와 자료를 주십시오.

- **3(x + 2) = 3x + 2의 사진을 제출한 다음 입력하십시오.** 각 경우에 튜터가 무엇을 받았는지 보여 달라고 하십시오. [[ocr-handwriting-recognition|손글씨 인식]]이 [[seong-vlm-overcorrection-handwritten-math-ocr-2026|마지막 2를 조용히 6으로 바꾼다면]], 튜터는 그 실수를 보지 못합니다. 튜터가 응답하기 전에 학생이 그 변경을 표시할 수 있습니까?
- **자신의 실수를 잡아내십시오.** "잠깐, 뭔가 빠뜨렸어요"라고 말하십시오. 힌트를 주기 전에 튜터가 [[when-should-an-ai-tutor-help|끝까지 하게 두는지]] 보십시오.
- **다른 방법을 시도하십시오.** 25에 16을 곱할 때 100 곱하기 4로 바꿔 계산했다고 설명하십시오. 튜터는 한 인수에 4를 곱하고 다른 인수를 4로 나눈 것을 알아봅니까?
- **금요일 마감일을 월요일로 옮기십시오** — 날짜가 있는 공지에서. 과제가 언제까지인지 물으십시오. 도구가 그 변경을 가리킬 수 있습니까? 공지를 읽을 수 없다면 그렇게 말합니까?
- **같은 답을 두 번 채점하게 하십시오.** 학생의 이전 성적만 바꾸십시오. [[porcaro-ai-grader-reliability-2026|점수가 바뀌는지 확인하십시오.]] 아무것도 바꾸지 않고 반복해 점수가 원래 얼마나 달라지는지 보십시오.

**교수자와 평가 담당자에게** — 제품 이름을 가리십시오. 두 응답 중 어느 것을 그대로 학생에게 주겠습니까? 고쳐야 할 곳에 표시하십시오. 의심스러운 사례는 다시 시도하십시오.

**개발자에게** — 학생 설정으로 응용 프로그램 전체를 시험하십시오. 사례, 기대 행동, 실제 응답, 모델 버전, 프롬프트, 응용 프로그램이 가져온 자료를 저장하십시오. 변경할 때마다 다시 실행하십시오. 동료에게 새 사례 몇 개를 보태 달라고 하십시오. 평균 점수가 올랐더라도 시험 정답을 드러내는 업데이트는 고쳐야 합니다.

**행정가에게** — 쓸 수 있는 응답 한 건당 비용을 확인하고 고치는 데 드는 시간도 포함해 비교하십시오. 좋은 [[worked-examples|풀이 예시]] 링크 하나면 충분하지 않을까요? [[fab-ai-benchmark-leaderboard|Fab AI 리더보드]]에는 비용 비교가 있습니다. [[es-llms-toolkit|ES-LLMs 연구 툴킷]]에는 [[pedagogical-safety|교수법적 안전]]을 시험할 시나리오가 있습니다.

## 무엇이 있으면 학생들과 함께 쓰기로 하겠습니까?

[[llm-tutor-pedagogical-metric-degradation-2026|한 평가]]에서는 개선 대상으로 삼은 30건에서 튜터의 점수는 올랐지만 교육자 평점은 내려갔습니다. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]]에서는 [[simulating-students|모의 학습자]]와 함께한 튜터링 프로그램의 상대적 성능이 기반 모델에 따라 부분적으로 달라졌습니다.

두 도구 모두 가장 중요한 시험을 통과하지 못하면 지금 쓰는 것을 유지하십시오. 그렇지 않으면 더 나은 후보를 작은 집단과 함께 시험해 보십시오. 학생들이 25 × 16을 연습했다면 며칠 뒤 125 × 24를 시도해 보게 하십시오. 어떻게 했는지 물으십시오. 평소의 연습과 지원을 받은 학생들과 비교하십시오. [[zahid-quantitative-gap-audit-nlp-education-2026|선별된 학술지 논문 137편 감사]]에서는 127편이 학습 결과를 평가하지 않았습니다. 답하지 않은 채로 두기에는 꽤 중요한 질문입니다.

[[checking-whether-educational-ai-works|평가 자체를 점검하는 방법]]과 [[evaluating-ai-interventions-methods|학생들이 무엇을 배우는지 비교하는 방법]]을 보십시오.

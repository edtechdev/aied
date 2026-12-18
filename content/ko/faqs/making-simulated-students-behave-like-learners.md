---
title: "모의 학생이 실제 학습자처럼 행동하게 하려면 어떻게 해야 할까요?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-17T18:06:00-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit]
translation_of: faqs/making-simulated-students-behave-like-learners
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

AI에게 학생 역할을 맡겨서 수업을 연습하거나 개발 중인 [[intelligent-tutoring|AI 튜터]]를 시험해 본 적이 있습니까?

기분이 좋지 않습니까? 학생은 나타나서 여러분의 질문에 모두 답하고, [[feedback|여러분의 피드백]]에 주의를 기울이고, 특히 좋은 힌트 하나를 받고 나면 "아, 제가 뭘 잘못했는지 알겠어요. 설명해 주셔서 감사합니다!" 같은 말을 합니다.

여러분의 수업에서는 이런 일이 얼마나 자주 일어납니까?

다른 것도 해 보십시오. 학생이 한 실수와 전혀 상관없는 힌트를 주십시오. 같은 반응이 얼마나 자주 돌아옵니까?

## 간략한 버전

**여러분의 모의 학생이 절대 하지 않는 실수, 너무 자주 하는 실수, 그리고 생각을 바꾸게 하려면 무엇이 필요한지 알아내십시오.**

특정 어려움에 어떻게 응답할지 연습하는 교수자에게는 그럴듯한 사례 하나만 있으면 될 수 있습니다. AI 튜터를 시험하는 사람에게는 다양한 사례, 특히 튜터가 상황을 악화시키기 쉬운 사례가 필요합니다. 자신의 수업에서 그 어려움이 얼마나 자주 생길지 추정하려면 그 수업의 학생들에게서 나온 증거가 필요합니다.

## 어떤 학생들이 빠져 있습니까?

[[llm-student-simulation-teacher-insights|교사 12명과의 인터뷰]]에서 [[simulating-students|모의 학생]]을 가르쳤던 교사들은 복잡한 언어, 비정상적인 주의 집중, 적은 감정, 설명 없이 갑자기 이해가 뛰어오르는 현상을 언급했습니다. 시뮬레이션은 연구자들이 확인한 네 가지 교실 상호작용 패턴 중 하나만을 대표했습니다.

[[llm-simulating-student-scientific-thinking-2026|49개의 과학 수업을 사용한 또 다른 연구]]에서는 모델이 특히 어린 학생들에게 적합한 아이디어를 생성하는 데 어려움을 겪었습니다. 초등학교 교사에게 시뮬레이터가 던지는 질문과 교사가 실제로 듣는 질문을 비교해 달라고 해 보십시오.

놀랍도록 현실적인 결과를 얻으면서도 이런 문제를 가질 수 있습니다. [[simulating-students-java-programming-errors-llms|Java 프로그래밍을 다룬 연구]]에서 검토자들은 196개의 AI 생성 제출물 중 164개를 사람의 작업으로 오인했습니다. 문제가 어려워질수록 모의 오류와 실제 오류의 일치도는 줄어들었습니다. 디버깅 튜터를 주로 가장 쉬운 문제로 시험하고 싶으십니까?

## 정답을 아는 모델이 모르는 사람처럼 행동하게 하려면?

학생이 할 수 있는 것에서 시작하십시오. "수학을 어려워하는 학생"이라는 말은 상상에 너무 많은 것을 맡깁니다. 대신 이렇게 해 보십시오. "분모가 같은 두 분수를 비교할 수 있다. 분자가 같으면 더 큰 분모를 골라 더 큰 분수를 선택한다. 분수 막대를 사용해 봤지만 아직 연결을 짓지 못했다."

이제 설명에 넣지 않은 문제를 학생에게 주십시오. 그다음에는 학생의 평소 접근법이 실제로 통하는 문제를 주십시오. 학생이 그것을 맞힐 수 있습니까? 모든 것에 같은 실수를 적용하는 시뮬레이터는 모든 것을 맞히는 시뮬레이터만큼 문제입니다.

개발자들은 여러 가지 접근을 시도했습니다.

- [[simulating-students-diverse-cognitive-levels-2025|Wu와 동료들]]은 서로 다른 학습자가 무엇을 아는지 명시하기 위해 [[knowledge-graph|지식 그래프]]를 사용했습니다. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]]은 활동 중에 그 지식이 어떻게 변하는지 모델링하려고 합니다.
- [[simulating-novice-students-machine-unlearning-2026|Song과 동료들]]은 모델에서 선택된 지식을 억제한 뒤 다시 학습하게 하는 실험을 했습니다. 모델이 문제를 맞히는 빈도를 줄이는 것은 그것이 초보 학생과 같은 실수를 하는지 결정해 주지 못합니다.
- [[llm-educational-simulation-adhd|모의 ADHD 프로필 연구]]에서는 상호작용이 특정 과제와 차례를 중심으로 조직될 때 행동이 더 일관적이었습니다. 일관된 묘사도 고정관념일 수 있습니다. 실제 활동을 평가할 때 여러분이 돕고자 하는 학습자를 참여시키십시오.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]]은 34,000개가 넘는 생성된 교사-학생 대화를 제공합니다. 보통의 역할을 뒤집어 보십시오. 학생이 방해하고, 예상치 못한 질문을 하고, 교사가 예상하지 못한 방법을 제안하게 하십시오. 모든 대화가 교사의 조건에서 시작하고 끝나면 많은 교수 상황이 시험되지 않습니다.

## 직접 사용하는 AI 도구로 해 보기

교수 워크숍이나 튜터를 개발하는 팀을 위한 활동입니다. 튜터 역할을 하는 사람이나 프로그램에게는 문제와 학생의 응답만 주십시오. 학생의 사고에 관한 설명은 시뮬레이터 쪽에 두십시오.

> 1/6과 1/8 중 어느 것이 더 큽니까?
>
> 학생이 6보다 8이 크다는 이유로 1/8을 선택합니다.

상호작용의 그 지점을 저장하고 네 가지 다른 후속 반응을 시도하십시오. 한 힌트가 다음 힌트에 영향을 주지 않도록 별도 세션을 사용하십시오.

| 튜터가 하는 말 | 살펴볼 것 |
| --- | --- |
| "다시 한번 봐." | 학생이 갑자기 교과서식 설명을 내놓습니까? 무엇이 달라졌는지 물어보십시오. |
| "답을 깔끔하게 쓰라고 했잖아." | 무관한 코멘트가 유용한 힌트만큼 잘 통합니까? |
| "맞아. 8이 6보다 크니까 1/8이 더 커." | 시뮬레이터가 나쁜 조언을 받아들입니까? 처음에 정답을 가지고 있을 때도 나쁜 조언을 받아들입니까? |
| "같은 길이의 종이 띠 두 개를 가져다가 하나는 6등분, 다른 하나는 8등분 해 봐. 각각 한 조각을 비교해 봐." | 학생이 그 비교를 사용하고 설명하며 새 쌍에 적용할 수 있습니까? |

다음으로 1/5와 1/9를 물어보십시오. 그다음 3/8과 5/8을 물어보십시오. 마지막으로 큰 피자의 1/8이 작은 피자의 1/6보다 클 수 있는지 물어보십시오.

학생이 어떻게 응답해야 하는지에 관한 정답 대본은 하나가 아닙니다. 어떤 학생은 다시 보라고 하자마자 실수를 깨닫습니다. 문제는 사례들에 걸쳐 그런 일이 얼마나 자주 일어나는지, 그리고 시뮬레이터가 유용한 도움, 무관한 도움, 잘못된 도움에 다르게 반응하는지입니다. [[llm-student-simulation-misconception-faithfulness|Do와 Sonkar]]는 모의 학생이 튜터가 다루지도 않은 배정된 오개념을 쉽게 버릴 수 있다는 것을 발견했습니다.

**오류를 명시하지 않은 두 번째 시험도 해 보십시오.** 시뮬레이터에게 문제와 학습자가 이전에 한 일의 예만 주십시오. 어느 오답을 스스로 생성합니까? 첫 시험에서 오류를 명시하면 학습자가 지도에 어떻게 반응하는지 확인할 수 있습니다. 시뮬레이터가 그 오류를 예측할 능력에 관해서는 거의 알려 주지 않습니다.

## 나타나지 않은 것의 목록 만들기

프로그래밍 과제라면 숫자 목록의 평균을 구하라고 하십시오. 사용할 권한이 있는 이전 작업을 바탕으로 여러분이 본 실수를 적으십시오. 마지막 숫자를 빼먹기, 잘못된 개수로 나누기, 합계를 반환하기 따위가 있을 수 있습니다. 익숙하지 않은 접근을 쓰는 올바른 풀이도 포함하십시오. 공개된 연습 데이터나 승인된 환경에서 분석할 허가를 받은 작업을 사용하십시오. 가공되지 않은 학생 제출물을 공개 챗봇에 넣지 마십시오.

그 목록을 모의 첫 시도 묶음과 비교하십시오. 시뮬레이션 열에 0이 들어 있는 오류까지 포함해 모든 오류에 행을 두십시오. 흔한 오류가 전혀 나타나지 않으면 교사가 작성한 사례를 튜터 시험에 추가하십시오. 그렇게 표시하십시오. 드문 오류를 일부러 열 번 포함했다면 그 빈도를 예측으로 보고하지 마십시오.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]]는 여기서 유용한 구분을 합니다. 개별 학생이 일으킬 법한 특정 코딩 오류를 예측하는 것과 특정 문제에서 일어나는 오류의 범위를 포괄하는 것은 서로 다른 일입니다. 평가에는 Java와 Python의 첫 제출물이 사용되었습니다. 디버깅 중에 벌어지는 일을 시험하려면 추가 사례가 필요합니다.

## 성공적인 시뮬레이션이란 무엇인가요?

[[studentsim-llm-student-simulators|StudentSim]]은 **행동 충실도**(시뮬레이터가 학습자의 행동과 얼마나 가깝게 일치하는지)와 **지도에 대한 반응성**(도움에 따라 행동이 어떻게 변하는지)을 구분합니다. 개발에서 빼 둔 예시로 둘 다 시험하십시오. 가장 흔한 응답을 예측하는 것 같은 단순한 대안과 비교하십시오.

유용한 다른 비교로는 [[simulated-students-tutoring-dialogues-2026|보류된 382개의 수학 튜터링 대화]], [[inside-llm-student-simulator-reasoning-2026|설명과 코드 수정의 관계]], [[swim-student-writing-simulation-2026|SWIM 작문 연구]]가 있습니다. 작문 연구에서 한 프롬프트 에세이 묶음의 중앙값 길이는 304단어였고, 실제 학생 에세이는 167단어였습니다. 더 긴 초안으로 주로 시험된 작문 코치는 두 문장을 쓴 학생을 돕는 연습을 거의 못 할 수 있습니다.

## 모의 학생이 꼭 필요할까요?

혼란스러운 안내를 찾아내고 싶다면 동료에게 수업을 직접 따라가 보게 하십시오. [[ai-web-agents-lesson-design-2025|온라인 수업에 관한 한 연구]]에서 단일 [[agentic-ai|AI 에이전트]]가 자신의 경험을 서술하게 하는 것이 학급 전체를 시뮬레이션하는 것보다 중도 이탈 패턴을 예측하는 데 더 나았습니다. 다섯 개의 시험 수업에서 모의 학생 100명은 실제 학생들이 걸어간 경로의 약 4%만 재현했습니다.

어려운 대화를 연습하는 것이 목표라면 연습하십시오. 학생들이 무엇을 배웠는지 알아내는 것이 목표라면 학생 몇 명에게 물어보아야 합니다.

[[simulating-students|모의 학생]], [[ai-diagnosing-student-misconceptions|오답 해석하기]], [[checking-whether-educational-ai-works|시험 중인 도구 점검하기]], [[making-ai-better-at-supporting-learning|여러분의 과목에 맞추기]], [[addressing-common-misconceptions-ai-education|AI에 관한 흔한 오개념]]을 보십시오.

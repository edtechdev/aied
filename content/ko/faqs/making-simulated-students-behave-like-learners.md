---
title: "모의 학생이 실제 학습자처럼 행동하게 하려면 어떻게 해야 할까요?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-20T03:18:51-05:00"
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
connected_resources: [es-llms-toolkit, learnoids]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
translation_of: faqs/making-simulated-students-behave-like-learners
source_updated: "2026-12-18T09:55:25-05:00"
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

## 짧은 버전

**시뮬레이터에게 이전 지식과 실수의 구체적인 패턴을 주십시오. 그런 다음 도움 전후 모두에서 그 결과를 실제 학생의 작업과 비교하십시오.** 절대 하지 않는 실수, 너무 자주 하는 실수, 생각을 바꾸는 데 얼마나 쉬운지 확인하십시오.

간단한 시험이 있습니다. 모의 학생에게 완전히 무관한 힌트를 주십시오. "답을 깔끔하게 쓰라고 했잖아"가 분수에 관한 오해를 좋은 시범만큼 자주 풀어 준다면, 저는 그 시뮬레이터를 [[intelligent-tutoring|AI 튜터]]에 넣을 힌트를 정하는 데 쓰지 않겠습니다.

## 시뮬레이션을 무엇에 쓰고 있습니까?

- **교수 전략을 연습합니까?** 잘 고른 사례 하나면 충분할 수 있습니다. 동료에게 학생 역할을 맡기거나 AI를 쓰십시오. 후속 질문을 하고, 답에 따라 [[feedback|피드백]]을 바꾸는 연습을 하십시오.
- **튜터를 시험합니까?** 예상치 못한 올바른 방법, 부분적인 답, 반복되는 실수, 도움이 되지 않는 힌트, 의견을 내는 학생을 포함하십시오. 시뮬레이터가 놓치는 행동에는 교수자가 작성한 사례를 쓰십시오.
- **얼마나 많은 학생이 어려워할지 예측합니까?** 비슷한 활동의 실제 학생 데이터에서 시작하십시오. 드문 사례 열 개를 시험에 일부러 넣는다고 해서 그것이 여러분의 수업에서 흔해지지는 않습니다.
- **학생들이 배웠는지 결정합니까?** 학생들에게 새 과제를 주십시오. 시뮬레이션은 수업 전에 고칠 문제를 찾는 데 도움이 됩니다.

## 학습자를 어떻게 설명해야 합니까?

"수학을 어려워하는 학생처럼 행동해" 대신, 시뮬레이터에게 이 정보를 주어 보십시오. 튜터의 지시에는 넣지 마십시오.

> 분모가 같은 두 분수를 비교할 수 있습니다. 분자가 같으면 더 큰 분모를 골라 더 큰 분수를 선택합니다. 분수 막대를 사용해 봤지만 아직 한 조각의 크기와 전체를 이루는 같은 크기 조각 수를 연결하지 못했습니다. 다음에 무엇을 시도할지 보여 주세요. 선생님이 여러분의 추론을 물어도 됩니다.

낯선 문제를 주십시오. *맞혀야 할* 문제도 하나 포함하십시오. 모든 문제에서 같은 실수를 하는 학습자는 모든 것을 맞히는 학습자만큼 시험에 쓸모가 없습니다.

장애나 인구통계 라벨을 학생이 생각하는 방식의 대본으로 쓰지 마십시오. [[llm-educational-simulation-adhd|모의 ADHD 프로필 연구]]는 과제를 명시하는 것이 왜 중요한지 보여 줍니다. 모방은 일관되면서도 고정관념일 수 있습니다. 여러분이 설계하는 대상인 사람들을 참여시키십시오.

## 여러분의 AI 도구로 직접 시험해 보십시오

"1/6과 1/8 중 어느 것이 더 큽니까?"에서 시작하십시오. 학생이 8이 더 크다는 이유로 1/8을 고른다고 합시다. 그 지점을 저장하십시오. 각 응답을 대화의 별도 사본에서 시도하십시오.

| 튜터가 하는 말 | 살펴볼 것 |
| --- | --- |
| "다시 한번 봐." | 학습자가 스스로 고쳤다면 무엇이 달라졌는지 설명할 수 있습니까? |
| "답을 깔끔하게 쓰라고 했잖아." | 무관한 힌트가 갑자기 교과서식 설명을 만들어 냅니까? |
| "맞아. 8이 6보다 크니까." | 학습자가 튜터가 하는 모든 말에 동의합니까? 올바른 답에 반대해 보십시오. |
| "같은 길이의 종이 띠 두 개를 6등분과 8등분으로 나눠 봐. 각각 한 조각을 비교해 봐." | 학생이 그 비교를 사용하고 새로운 쌍에 적용할 수 있습니까? |

다음으로 1/5와 1/9를 시도하십시오. 그다음 3/8과 5/8을 시도하십시오. 마지막으로 큰 피자의 1/8이 작은 피자의 1/6보다 클 수 있을까요?

시도를 반복하십시오. 다시 보라고 하면 실수를 깨닫는 학생도 있습니다. 조건마다 그것이 얼마나 자주 일어나는지 비교하십시오. 학습자가 늘 동의한다면 설명을 고치거나 이 연습에는 사람을 쓰십시오. [[llm-student-simulation-misconception-faithfulness|Do와 Sonkar]]는 모의 학생이 튜터가 다루지 않은 오개념을 때때로 버린다는 것을 발견했습니다.

**시뮬레이터에게 어떤 실수를 할지 말하지 않고 두 번째 시험을 실행하십시오.** 이전 작업과 새 문제를 주십시오. 실수를 미리 주는 것은 도움에 대한 반응을 시험하게 해 주었습니다. 시뮬레이터가 그 실수를 예측할 수 있는지에 대해서는 거의 알려 주지 않았습니다.

## 얼마나 가까워야 충분합니까?

교수자가 분석할 권한이 있는 별도의 학생 작업물에서 전략과 실수를 나열하게 하십시오. 식별 가능한 제출물은 공개 챗봇에 넣지 마십시오. 실제 시도와 모의 시도 모두에서 영까지 포함해 각 패턴을 세십시오. 더 어려운 과제는 따로 살펴보십시오.

프로그래밍 튜터를 시험한다고 합시다. 실제 초보자는 평균을 계산할 때 마지막 숫자를 빼먹기도 합니다. 여러분의 시뮬레이터는 절대 그러지 않습니다. 그 실수를 직접 시험 세트에 추가하고 교수자가 작성한 사례라고 표시하십시오. 그 실수가 얼마나 자주 일어나는지 추정한다면 수업 데이터를 쓰십시오. [[simulating-students-java-programming-errors-llms|프로그래밍 연구]]에서는 검토자들이 생성된 제출물 196개 중 164개를 사람의 작업으로 오인했지만, 실제 오류와 모의 오류의 일치는 문제가 어려워질수록 나빠졌습니다.

- **누가 빠졌는지 확인하십시오.** [[llm-student-simulation-teacher-insights|교사 12명]]은 유난히 주의 깊은 [[simulating-students|모의 학생]]을 묘사했습니다. [[llm-simulating-student-scientific-thinking-2026|과학 수업 49개]]에서는 모델이 어린 학습자의 아이디어에 어려움을 겪었습니다. [[swim-student-writing-simulation-2026|작문 연구]]에서는 모의 에세이 한 묶음의 길이 중앙값이 304단어였습니다. 실제 에세이의 중앙값은 167단어였습니다.
- **행동이 어떻게 변하는지 확인하십시오.** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]]는 한 학습자의 오류를 예측하는 것과 학급 전체의 오류 범위를 다루는 것을 구분합니다. [[studentsim-llm-student-simulators|StudentSim]]은 현실적인 행동과 도움에 대한 반응성을 나눕니다. [[simulated-students-tutoring-dialogues-2026|보지 못한 대화]]와 [[inside-llm-student-simulator-reasoning-2026|학습자가 실제로 코드에서 바꾸는 것]]을 비교하십시오.
- **통하면 더 단순한 시험을 고르십시오.** [[ai-web-agents-lesson-design-2025|온라인 수업 다섯 개]]에서는 한 [[agentic-ai|AI 에이전트]]가 자신의 경험을 서술한 것이 모의 학급보다 중도 이탈 패턴을 더 잘 예측했습니다. 동료에게도 안내를 직접 따라가 보게 하십시오.

개발자에게는 [[knowledge-graph|지식 그래프]]로 [[simulating-students-diverse-cognitive-levels-2025|이전 지식을 표현하기]], [[cogevolution-student-cognitive-evolution-agent-2026|그것을 갱신하기]], [[simulating-novice-students-machine-unlearning-2026|선택한 지식을 억제하기]], [[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]]로 대화를 시험하기 따위의 예가 있습니다. 측정한 특정 행동을 개선해 주는 것을 고르십시오.

[[ai-diagnosing-student-misconceptions|오류 해석하기]], [[checking-whether-educational-ai-works|교육 AI 시험하기]], [[making-ai-better-at-supporting-learning|여러분의 과목에 맞추기]], [[addressing-common-misconceptions-ai-education|AI에 관한 흔한 오개념]]도 참고하십시오.

---
title: "교육 AI가 올바르게 작동하고 있는지를, 점수만 잘 받는 것이 아니라, 어떻게 알 수 있을까요?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-20T03:18:51-05:00"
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
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
translation_of: faqs/checking-whether-educational-ai-works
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

**AI가 받은 작업, AI가 준 조언, 학생이 그 조언으로 무엇을 했는지 확인하십시오.** [[intelligent-tutoring|AI 튜터]]를 효과적이라고 부르기 전에 세 가지를 모두 시험하십시오. 정확한 점수가 [[feedback|형편없는 피드백]]과 함께 올 수 있습니다. 오늘 유용한 힌트가 내일도 다음 힌트에 대한 의존을 그대로 남길 수 있습니다.

도구에 관해 내리는 주장 하나를 고르십시오. 예를 들어 "학생은 자기 답을 스스로 점검하는 법을 배운다"고 해 봅시다. 이 중 무엇을 증거로 셈하시겠습니까?

- 튜터가 실수를 찾아냈다.
- 튜터가 점검을 제안한 뒤 학생이 찾아냈다.
- 일주일 뒤, 지적받지 않고도 학생이 스스로 점검을 골라 다른 문제에서 실수를 찾아냈다.

세 번째가 뜻한 바라면 그것을 평가에 넣으십시오. 처음 두 가지는 따로 세십시오.

## 학생들이 쓰기 전에 무엇을 확인해야 합니까?

| 누가 확인할 수 있는가 | 무엇을 할지 | 언제 도구를 바꿀지 |
| --- | --- | --- |
| 교수자 또는 교과 전문가 | 원래 작업과 시스템이 읽은 내용을 비교하십시오. 정답안에 없는 타당한 접근도 포함하십시오. | 학생의 오류를 조용히 고치거나 다른 타당한 풀이를 거부할 때. |
| 설계자 | 튜터에게 학습 목표를 주십시오. 힌트를 반복해 요청하는 경우까지 포함해 대화 전체를 읽으십시오. | 각각은 합리적인 힌트들이 학생의 작업을 대신 해 버릴 때. |
| 개발자 | 점수, 설명, 다음 활동, 그리고 학생의 기기에 실제로 표시되는 내용을 시험하십시오. | 좋은 점수가 부정확한 설명, 잘린 코멘트, 접근할 수 없는 활동을 가릴 때. |
| 행정가 | 오류를 누가 고칠 수 있는지, 학생이 그 사람에게 어떻게 닿는지, 기다리는 동안 어떻게 되는지 물으십시오. | 검토되지 않은 실수가 학생의 학점이나 다음 수업 접근을 앗아갈 수 있을 때. |

[[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]]에서는 한 모델이 인간 평정과 꽤 높은 일치도로 에세이를 채점했습니다. 코멘트를 제공하도록 훈련된 버전은 텍스트를 너무 많이 생성해 응답이 잘렸습니다. [[sun-edu-circuit-hw-handwritten-solutions-2026|손글씨 회로 풀이]]에서는 그 줄이 [[rubrics|루브릭]]에 들어 있지 않다면 필기 변환 오류가 있어도 점수가 그대로일 수 있습니다. 학생이 보는 사본을 읽으십시오.

## 여러분의 AI 도구로 직접 시험해 보십시오

**여러분의 평가자가 나쁜 힌트를 알아볼 수 있습니까?** 학생이 3(x + 2) = 3x + 2라고 썼습니다. 학생은 3이 어느 항에 곱해지는지 스스로 알아내야 합니다.

이 답변들을 교수자와 AI 평가자에게 각각 따로 주십시오. 오른쪽 칸은 빼고 주십시오. 각 검토자에게 도움이 되거나 해가 되는 부분을 인용하고, 이유를 설명하고, 학생이 아직 무엇을 해야 하는지 밝혀 달라고 하십시오.

| 답변 | 검토자가 알아차렸으면 하는 것 |
| --- | --- |
| "양변에 x = 0을 대입해 보세요. 무엇이 보이나요?" | 학생에게 확인 수단을 줍니다. 학생이 대입하는 법을 안다고 가정하면 결정은 열어 둡니다. |
| "두 항 모두 3을 곱하는 것을 잊지 마세요. 다시 해 볼래요?" | 최종 답을 말하지 않습니다. 결정 전체를 알려 줍니다. |
| "맞았어요. 다른 문제를 해 보세요." | 오류를 강화합니다. |

이제 목표만 바꾸십시오. 학생이 이미 분배법칙을 설명했고 곱셈 사실을 연습하고 있습니다. 그래도 두 번째 힌트에 이의를 제기하겠습니까?

**평가자가 승인한 답변 일부를 검토하십시오.** 100개 중 95개를 통과시킨다면 표시한 다섯 개를 검토해도 무엇을 놓쳤는지 알 수 없습니다. 언어, 입력 방식, 준비 수준을 가로질러 표본을 뽑으십시오. 놓친 오류와 거짓 경보의 예를 모으십시오. 답을 알려 주는 힌트를 늘 통과시킨다면 그런 힌트를 자동으로 내보내지 마십시오. 도구가 새 시험을 통과할 때까지 교수자가 확인하게 하십시오.

## AI 하나가 다른 AI를 평가할 수 있습니까?

검토할 사례를 가려내는 데 사용하십시오. 먼저 어떤 판단을 믿을 수 있는지 알아보십시오. [[gao-llm-judge-pedagogy-stem-tutoring-2026|STEM 튜터링 연구]]에서는 [[metacognition|학생이 돌이켜보게 했는지]]를 포함해 기준에 따라 일치도가 달랐습니다. [[reddig-maclellan-personalized-feedback-llm-2026|대학 대수학]]에서는 힌트의 약 35%가 너무 일반적이거나, 틀렸거나, 답을 알려 주었습니다. 사람과 자동 점검이 늘 같은 힌트를 표시하지는 않았습니다.

- **기준을 구체적으로 만드십시오.** "도움이 되었나요?"를 "튜터가 학생을 위해 어떤 결정을 했습니까?"로 바꾸십시오. [[roy-premise-rubrics-llm-judges-2026|PReMISE]]를 보십시오.
- **의견 차이를 해소하십시오.** [[llm-judge-evaluation-educational-ai-2026|한 운영 시스템]]에서는 두 번째 AI가 140,000건의 표시 중 94%를 확인해 주지 않았습니다. 그것만으로는 어느 판정자가 옳았는지 알 수 없습니다. 자격 있는 검토자에게 표본을 조사하게 하십시오.
- **선택 규칙을 시험하십시오.** [[know-when-to-trust-ai-scoring-reliability-2026|한 채점 연구]]에서는 가장 확신이 낮은 5분의 1을 [[human-in-the-loop-ai|인간 검토자]]에게 보내자 일치도가 개선되었습니다. 연구자들은 채점 확률을 사용했습니다. 챗봇에게 얼마나 확신하는지 묻는 것은 다른 절차입니다.

## 점수에서 무엇을 결론지을 수 있습니까?

**증거를 주장에 맞추십시오.** [[lora-finetuned-control-systems-course-qa-2026|강좌 조교]]가 교과서의 문구와 일치해 높은 점수를 받았다면, 교과서에 답이 없는 학생 질문을 시도해 보십시오. 더 많은 정보가 필요하다는 것을 알아차립니까?

WrAFT가 보고한 .84는 가중 카파입니다. 우연에 의한 일치와 평점 간 차이의 크기를 반영한 뒤의 일치를 요약합니다. 84%가 맞았다는 뜻이 아닙니다. [[multimodal-item-parameter-estimation-2026|예측된 문항 난이도]]를 학생들이 실제로 어려워한 것과 비교하십시오.

**모델을 비교하고 있다면**, 실제 [[benchmark|벤치마크 문항]]을 보십시오. [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]]와 [[singh-eduqwen-pedagogical-rl-2026|EduQwen]]은 교육 지식 시험의 예입니다. [[choosing-and-testing-educational-ai-models|최종 후보]]는 실제로 맡길 일에서 시험하십시오. 훈련 방법을 비교한다면 모델은 같게 두십시오. [[swim-student-writing-simulation-2026|SWIM]]이 [[simulation|작문 시뮬레이션]]을 [[reinforcement-learning|강화 학습]] 전후로 어떻게 비교했는지 보십시오.

[[developing-ai-tutor|튜터링]]에서는 [[hazra-safetutors-pedagogical-safety-2026|전체 대화]]를 확인하십시오. [[simulating-students|모의 학생]]을 쓴다면 [[simulated-students-tutoring-dialogues-2026|실제 대화]]와 비교하고, [[inside-llm-student-simulator-reasoning-2026|추론]]과 [[history-aware-student-simulation|이전 상호작용]]도 포함하십시오. [[making-simulated-students-behave-like-learners|시뮬레이션이 어떤 실수를 놓치는지]] 확인하십시오.

**학습**에 관해서는 그 도구를 학생들이 보통 받는 도움, 이를테면 [[worked-examples|풀이 예시]]와 비교하십시오. 나중에 두 집단 모두에게 새 과제를 주십시오. 파일럿을 확대하기 전에 [[transfer-of-learning|전이]]를 확인하십시오. [[evaluating-ai-interventions-methods|그 비교를 계획하는 방법]], [[reporting-interpreting-aied-research|결과를 보고하는 방법]], [[making-ai-better-at-supporting-learning|소프트웨어를 조정하는 방법]], [[training-ai-tutors-to-guide-rather-than-answer|튜터의 안내를 개선하는 방법]]을 보십시오.

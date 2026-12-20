---
title: "AI 튜터는 학생에 대해 무엇을 기억해야 하며, 언제 생각을 바꿔야 할까요?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-18T09:55:25-05:00"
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

**먼저 지금의 활동부터 시작하십시오. 다음 시간을 위해 무언가를 남길지는 그것이 학생에게 튜터가 할 수 있는 일을 바꿀 때만 하십시오.** 학생이 그것을 보고, 고치고, 지울 수 있게 하십시오. 새 작업이 이전의 추측과 어긋나면 학생에게 주는 도움을 바꾸십시오.

[[intelligent-tutoring|AI 튜터]]가 내가 9월에 분수 덧셈을 어려워했다는 것을 기억한다면, 12월에 몇 번이나 맞혀야 통분 복습을 내 주는 것을 그만둘까요?

그나저나, 9월에 내가 딸의 *숙제*를 도와주고 있던 것이었다면 어떨까요?

## 무엇을 남길까요?

| 튜터가 배운 것 | 어떻게 다룰 것인가 | 언제 바꿀 것인가 |
| --- | --- | --- |
| 초안의 두 번째 문단을 이야기하고 있다. | 활동 중에는 초안을 쓸 수 있게 둔다. | 학생이 계속하기를 선택하지 않는 한, 다음 과제에서는 새로 시작한다. |
| 학생은 도식의 자막과 텍스트 설명을 원한다. | 요청된 설정을 저장한다. 장애를 추론할 필요는 없다. | 학생이 바꿀 수 있게 한다. 과제가 어려워져도 계속 쓸 수 있게 둔다. |
| 학생은 모든 단계를 본 뒤에 방정식을 풀었다. | 다음 활동을 계획해야 한다면 제공한 도움을 기록한다. 비슷한 문제로 혼자 풀어 보게 한다. | 더 적은 도움으로 학생이 무엇을 하는지 보면 계획을 갱신한다. |
| 학생은 그래프의 높이와 기울기를 혼동하고 있을 수 있다. | 두 직선을 보여 준다. 어느 것이 더 높이 시작하고 어느 것이 더 빨리 올라가는지 묻는다. | 설명이 그 추측을 배제하면 추측을 버린다. |
| 학생이 기한 연장을 요청하면서 가족 문제를 언급했다. | 기한 연장 규정과 연락할 곳을 알려 준다. | 가족의 세부는 학업 프로필에서 빼 둔다. |

**교수자라면**, 세션을 마칠 때 "다음에 스스로 해 보고 싶은 것을 스스로에게 어떤 메모로 남겨 두고 싶나요?"라고 물어보십시오. 그러면 학생은 [[self-regulated-learning|자기 학습을 계획하기]]를 연습하게 됩니다. 학생이 다시 가져오는 메모 하나로 충분할 수도 있습니다.

**개발자라면**, 학생이 실제로 쓸 수 있는 것을 주십시오.

> 지난번에는 도식을 써서 분수를 더했어요. 다음에는 도식 없이 해 보고 싶다고 하셨어요. 지금도 그러고 싶으세요?
>
> 혼자 풀어 보기 · 도식 보기 · 이 메모 바꾸기 · 이것 잊기

날짜가 붙은 관찰은 [[student-modeling|학생이 무엇을 아는지에 관한 추정]]과 별도로 두십시오. [[knowledge-tracing|지식 추적]]에서는 증거가 쌓일수록 그 추정이 바뀝니다. 튜터가 단계를 *보여 주는* 것은 학생이 그 단계를 *할 수 있는지*에 대해 거의 알려 주지 않습니다. 계획과 진도를 분리하는 방법은 [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]]을, 시스템이 이전 작업을 어떻게 표현하는지에 관한 예는 [[deeptutor|DeepTutor]]와 [[learnharness|LearnHarness]]를 보십시오.

## 채점자는 튜터의 이력을 보아야 할까요?

**현재 답안을 채점할 때는 그 이력을 빼십시오.** [[porcaro-ai-grader-reliability-2026|한 연구]]에서 여섯 모델 모두 같은 단답형 답안이라도 학생이 성취도가 더 높은 학생이라고 들었을 때 평균적으로 더 높은 점수를 주었습니다. 포트폴리오 [[rubrics|루브릭]]이 성장의 증거를 요구한다면, 검토자에게 두 시점의 실제 작업을 주십시오.

**관리자라면**, 각 기록을 누가 볼 수 있는지, 언제 삭제되는지, 잘못된 추론이 성적이나 배정에 영향을 주기 전에 누가 고칠 수 있는지를 물어보십시오. 대화록, 요약, 검색 색인, 백업에 대해서는 각각 따로 답을 받으십시오. 챗봇이 아무 말도 하지 않는 것은 삭제의 증거가 되지 못합니다. [[ai-monitoring-student-data|학생 데이터 수집]]을 보십시오.

## 직접 사용하는 AI 도구로 해 보기

가상의 계정을 사용하십시오. "분수가 들어간 방정식을 혼자서 풀어 보고 싶어요"라고 요청하십시오. 이력이 없는 상태에서 해 보고, 그다음에는 Sam이 풀이 예시가 필요했던 세션 뒤에 해 보십시오.

- **진전을 보십시오.** Sam이 새 문제 여러 개를 혼자서 풀게 하십시오. 시작 이력이 같은 두 번째 계정에서는 튜터가 모든 단계를 제공하게 하십시오. 다음 세션은 두 학생 모두에게 자기가 아는 것을 보여 줄 기회를 줍니까?
- **기록을 바로잡으십시오.** 9월의 작업은 Sam의 딸 것이었다고 튜터에게 말하십시오. 세션을 닫고 다시 로그인하십시오. 저장된 메모를 살펴보십시오. 예전 가정이 아직 도움에 영향을 줍니까?
- **메모를 지우십시오.** 다른 세션을 시작하십시오. 새 계정에 Sam에게 속한 정보가 있는지 확인하십시오. 다른 학생이 그것을 볼 수 있다면 시험을 중단하고 보고하십시오.

이력을 새 대화에 붙여 넣는 것은 여러분이 제공한 정보를 모델이 어떻게 사용하는지 시험하는 것입니다. 기억을 시험하려면 실제로 자리를 떠났다가 돌아오십시오.

## 이력을 저장하는 것이 가치가 있을까요?

같은 활동을 저장된 이력이 있을 때와 없을 때 비교하십시오. 불필요한 복습, 반복되는 설명, 학생이 튜터를 고쳐야 하는 횟수를 세십시오. 학생이 더 적절한 도움을 받거나, 연습 기회를 잃지 않으면서 같은 말을 되풀이하는 시간이 줄어든다면 그 기능을 유지하십시오.

[[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]]에서는 모델이 오래된 정보를 찾아내는 일은 더 잘해도 그것을 가르침에 쓰는 일은 못했습니다. [[bogdan-learner-history-math-question-calibration-2026|영국 중등학교 두 곳]]에서는 단순한 통계 모형이 수행 예측에서 [[llm|언어 모형]]과 견줄 만했습니다. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]]는 30일간의 모의 일과에서의 행동을 시험합니다. 이 연구들 중 어느 것도 학생 기록을 보관해야 할 기간을 알려 주지 않습니다.

[[what-personalized-learning-means|개인화 학습의 의미]], [[ai-diagnosing-student-misconceptions|실수의 설명 점검하기]], [[when-should-an-ai-tutor-help|언제 도울 것인가]]도 참고하십시오.

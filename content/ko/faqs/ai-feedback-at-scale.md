---
title: "AI가 규모 있게 더 나은 피드백을 제공하는 데 어떻게 도움이 될까요?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-18T09:55:25-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

## 간략한 버전

**성적에 반영되기 전에, 학생이 초안의 한 부분을 스스로 점검하도록 AI를 활용하십시오.** 먼저 여러분이 여백에 계속 적어 온 것 하나를 고르십시오. 그것을 학생이 스스로에게 던질 수 있는 질문으로 바꾸십시오. AI에게 다른 의견을 묻기 전에 그 질문에 답하게 하십시오.

150명 중 80명이 같은 지점을 놓쳤다면, 다시 가르치십시오. 예시 두 개를 보여 주고 어느 쪽이 더 잘 되는지, 왜인지 반에 물어보십시오. 같은 코멘트를 80가지로 바꿔 보내는 방법을 고민하느라 많은 시간을 쓰지는 않겠습니다.

## 학생이 150명이라면 나는 무엇을 할까?

학생마다 [[feedback|개별 피드백]]을 주는 데 10분씩 쓴다고 합시다. 그러면 과제 하나에 25시간입니다. 그 시간의 일부를 저는 이렇게 다르게 쓰겠습니다.

1. **마감 전에**, 중요한 [[rubrics|기준]] 하나를 고르십시오. 실험 보고서라면 학생에게 결론에 밑줄을 긋고, 그것을 뒷받침하는 측정값을 표시하고, 확신이 없는 것 하나를 표시하게 하십시오.
2. **학생이 먼저 하게 하십시오.** "어느 부분에 다른 의견을 듣고 싶나요, 왜죠?"라고 물으십시오. [[peer-assessment|반 친구]]에게 가장 강한 증거를 짚어 보라고 하십시오. 같은 측정값을 골랐습니까?
3. **초점을 맞춘 AI 점검을 제공하십시오.** 과제, 기준, 예시를 주십시오. 승인된 도구를 쓰고 신원을 알리는 정보는 빼십시오. 같은 점검을 사람과 할 수 있는 방법도 주십시오. 무엇을 바꿀지는 학생이 정하게 하십시오.
4. **결정 하나를 요청하십시오.** "받아들였거나, 고쳤거나, 거절한 제안 하나를 보여 주고 이유를 설명하세요." 어떤 것을 그대로 두기로 한 잘 근거 지어진 결정에도 점수를 주십시오.
5. **시간은 도움이 되는 곳에 쓰십시오.** 분반마다 표본을 검토하고, 도구가 통과시킨 작업도 포함하십시오. 이의가 있는 조언, 특이한 접근, 아직 막혀 있는 학생을 뒤따라 주십시오. 되풀이되는 어려움은 반 전체와 다루십시오. 성적이나 의뢰에 영향을 줄 수 있는 것은 직접 검토하십시오.

[[genai-feedback-design-multisite-experiment|네 대학 1학년 학생 1,176명을 대상으로 한 연구]]에서, AI 코멘트를 받기 전에 자기 작업을 평가한 집단이 AI 코멘트를 직접 받은 학생보다 이후 AI 없이 한 과제에서 더 잘했습니다. 이 활동들의 순서는 소프트웨어를 하나도 사지 않고 바꿀 수 있습니다.

## 직접 사용하는 AI 도구로 해 보기

이 가상의 예시를 학과 동료들과 함께 써 보십시오. 먼저 일반적인 피드백을 요청하십시오. 그런 다음 더 구체적인 요청을 시도하십시오.

**과제.** 우리 반 설문을 사용해 주장 하나를 만드십시오. 증거의 한계 하나를 설명하십시오.

**학생 초안.** "설문에 답한 25명 중 20명이 복습 영상을 봤다고 말했습니다. 이것은 영상을 보는 것이 우리 시험 점수를 높였다는 것을 증명합니다."

> 증거 사용에 대해서만 코멘트하세요. 응답하는 부분을 인용하세요. 필자가 잘한 것 하나를 짚어 주세요. 필자가 무엇을 고칠지 정하는 데 도움이 되는 질문 하나를 하세요. 다시 쓰기는 학생에게 맡기세요. 정보가 없으면 무엇이 필요한지 말하세요.

| 도구가 이렇게 말한다면… | 저라면 이렇게 하겠습니다 |
| --- | --- |
| "훌륭한 분석입니다! 세부를 더 추가하세요." | 버리십시오. 어떤 분석입니까? 어떤 세부입니까? |
| "'증명합니다'를 '시사합니다'로 바꾸세요." | 그 조언의 무엇이 잘못됐는지 반에 물어보십시오. '시사합니다'도 지나칩니다. 초안에는 누가 시험을 어떻게 봤는지 알려 주는 내용이 전혀 없습니다. |
| "본 사람 수와 응답한 사람 수를 보고했네요. 설문은 그들의 시험 점수에 대해 무엇을 알려 줬나요?" | 유지하십시오. 학생이 확인할 구체적인 것이 있습니다. |
| "다시 쓴 문단은 이렇습니다." | 학생이 먼저 고치게 하십시오. 그 문단은 논의할 가치가 있다면 나중에 비교용으로 쓰십시오. |

이제 "응답자 대부분이 영상을 봤다고 말했습니다. 시험 점수에 대해서는 묻지 않았습니다"를 제출해 보십시오. 도구는 필자가 문제를 고쳤다는 것을 알아차립니까? 적절한 지점에서 멈출 수 있습니까?

**개발자라면,** 원래 부분, 제안, 수정본을 함께 보여 주십시오. 학생이 조언을 무시하고, 사람에게 묻고, 끝낼 수 있게 하십시오. 시스템이 "이 부분을 다루었습니다"라고 말할 수 있는지 시험해 보십시오.

## 다른 과목에서도 통합니까?

수학 증명이라면 "3행에서 4행으로 갈 수 있게 하는 정리는 무엇입니까? 그 조건이 성립함을 보이세요"를 시도하십시오. 정리를 적용하는 것이 평가 대상이라면 AI가 근거를 대신 주게 하지 마십시오. [[gohr-formative-feedback-undergraduate-math-2026|학부 수학 피드백 연구]]에서는 모델에 채점 기준표와 예시를 주었을 때 전문가 점수와의 일치가 더 좋아졌습니다. 학생이 다음 증명에서 한 단계를 정당화할 수 있는지는 따로 알아보십시오.

## 더 나은지 어떻게 알 수 있을까?

**새 과제로 확인하십시오.** "복습 세션에 참석한 학생 대부분이 도움이 됐다고 말했습니다. 그들이 시험에서 더 높은 점수를 받았다고 결론지을 수 있을까요?"를 시도하십시오. 학생들에게 그 밖에 무엇을 알아야 하는지 물어보십시오. [[farrokhnia-genai-feedback-student-revisions-2026|대학생 70명을 대상으로 한 실험]]에서 더 높이 평가된 AI 코멘트가 에세이 개선의 상응하는 이점을 낳지는 않았습니다. [[meyer-teacher-ai-feedback-writing-2026|중등학생 391명을 대상으로 한 연구]]도 수정이나 이후 작문에서 조건 간에 유의한 차이를 찾지 못했습니다.

**자신의 시간을 세어 보십시오.** 준비, 제안 검토, 나쁜 조언 고치기를 포함하십시오. [[learner-centered-feedback-ai|PolyFeed]]에서 교수자들은 칭찬을 낮추고 코멘트를 빼는 데 시간을 썼습니다. [[becerra-aicofe-feedback-2026|AICoFE]]는 교사의 선택과 편집을 보여 줍니다. [[wang-triadic-llm-teacher-k12-writing-2026|2년간의 관찰 연구]]는 교사의 편집을 더 강한 [[writing-education|작문 결과]]와 연결했지만, 편집의 효과를 분리할 수는 없었습니다.

**학생이 실제로 무엇을 했는지 물어보십시오.** [[fong-chatgpt-feedback-evaluations-2026|학생과 AI가 코멘트의 순위를 다르게 매기기도 합니다]]. [[tian-coders-disagree-icap-feedback-2026|사람 평가자들]]조차 [[icap-framework|코멘트가 요구하는 사고]]에 대해 의견이 갈렸습니다. 수정본을 보고 왜 그렇게 했는지 물어보십시오. 학생들이 모든 것을 받아들인다면, 나쁜 조언을 거절하는 연습을 함께 하십시오.

**유지할지 정하십시오.** 초안이 좋아지는데도 다음에 같은 실수를 한다면, 제안을 보기 전에 다른 예시에서 문제를 찾는 연습을 하게 하십시오. 도구의 코멘트를 고치는 데 학생을 돕는 것보다 더 오래 걸린다면, 자기 점검은 남기고 자동 코멘트는 거두십시오.

[[feedback-literacy|피드백을 판단하는 법]]에 대해서는 [[scaffolding-srl-feedback-genai-human-peers|구조화된 연습]], [[hawkins-feedback-literacy-ai-essay-writing|학생이 제안을 확인하는 방법]], [[zhan-boud-dawson-genai-feedback-engagement|학생이 코멘트를 활용하도록 돕기]], [[feedback-futures-genai|인간의 판단이 하는 역할]]을 보십시오. [[ai-feedback-quality|피드백 품질]], [[writing-instruction-ai-best-practices|작문 지도]], [[assessment-validity|무엇을 평가하는가]], [[redesign-assessment-ai-era|평가 재설계]]도 참고하십시오.

---
title: 사전 지식
created: "2026-08-22T01:20:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
translation_of: concepts/prior-knowledge
source_updated: "2026-12-19T10:04:58-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **사전 지식** — 학습자가 새로운 학습 과제에 가져오는 기존 지식, 기술, 신념, 심성 모델(mental models)입니다. 사전 지식은 이후 학습을 예측하는 가장 강력한 단일 요인입니다. 새로운 정보는 학습자가 이미 아는 것을 통해 해석되고 또 그것과 통합되므로, 모든 학습자를 백지 상태로 다루는 수업보다 사전 지식을 활성화하고 그 위에 쌓는 수업이 더 강하고 오래 지속되는 학습을 만들어 냅니다. [[ai-education|교육에서의 AI]]에서 사전 지식은 [[student-modeling|학습자 모델링과 적응형 수업]](학습자의 현재 상태에 맞춰 [[personalized-learning|수업]]을 적응시키는 일), 지식이 기존의 심성 모델 위에 능동적으로 구성된다는 [[constructivist|구성주의]] 원리, 그리고 내용을 미리 가져와 보여 주는 AI 도구가 사전 지식을 활성화하는 [[retrieval-spacing-interleaving|인출 연습]]을 우회할 위험과 관련하여 핵심적인 개념입니다.

## 생각해 볼 질문들

- 깊이 배운 것 하나와 배우는 데 어려움을 겪은 것 하나를 떠올려 보십시오. 그 차이 중 얼마나 큰 부분이 시작할 때 이미 알고 있던 것에서 비롯되었습니까?
- 사전 지식을 갖는 것만으로는 충분하지 않습니다. 적극적으로 인출되어 새로운 내용과 연결되어야 합니다. 이미 아는 것을 떠올리는 일(또는 그러지 못한 일)이 새로운 것을 배우는 데 얼마나 달라졌던 경험이 있습니까?
- 이 페이지는 사전 지식이 잘못되어 있을 때(오개념일 때) 학습을 *방해*할 수 있다고 말합니다. 새롭고 올바른 정보를 배우기 어렵게 만든 적 있는 믿음을 떠올려 보실 수 있습니까?
- 답을 미리 가져오는 생성형 AI는 사전 지식을 활성화하는 인출 연습을 우회할 수 있습니다. 학습을 돕기 위해 설계된 도구가 어떻게 당신이 아는 것을 떠올리지 못하게 막을 수 있을까요?
- AI가 개인화를 위해 당신의 사전 지식 상태를 추정해야 한다면, 그 추정이 틀렸을 때는 어떤 일이 벌어집니까? 어떤 시스템이 당신이 이미 아는 것을 정확히 알 수 있다고 얼마나 확신하십니까?
- '사전 지식 활성화'가 [[teacher-role|수업]] 전에 학생에게 질문을 던지는 것과 어떻게 다릅니까? 무엇이 그 활성화를 그 뒤에 따르는 학습을 진정으로 깊게 만들 수 있을까요?

## 들어가며

사전 지식의 활성화는 [[learning-sciences|학습 과학]]에서 가장 견고한 발견 중 하나입니다. [[learners|학습자]]는 새로운 자료를 진공 상태로 흡수하는 것이 아니라 기존의 도식(schema) 위에 그것을 투영하며, 그 투영의 질서가 기억 유지와 [[transfer-of-learning|전이]]를 결정합니다. 이 개념은 Ausubel의 선행 조직자(advance organizers), 새로운 수업 전의 사전 지식 활성화, 알고 있는 것을 활성화하고 강화하는 한 형태로서의 인출 연습, 그리고 학습자가 이미 아는 것의 진단적 [[assessment|평가]]의 기반이 됩니다. AI 시대에 사전 지식은 [[generative-ai|생성형 AI]]가 활성화를 *지원*할 수도(학습자가 알고 있는 것을 떠올리고 연결하도록 [[prompt-engineering|프롬프팅]]하는 것) 있고 완전히 *우회*할 수도(학습자가 인출하거나 통합할 필요 없이 답이나 미리 가져온 내용을 즉시 제공하는 것) 있기 때문에 새로운 시급성을 띠게 되었습니다.

## 사전 지식의 역할

- **사전 지식은 학습의 가장 강력한 예측 요인입니다.** 수십 년간의 [[research-methods-aied|연구]]는 학습자가 이미 아는 것이 다른 거의 모든 요인보다 [[learning-gains|학습 결과]]와 더 강하게 상관된다는 것을 보여 줍니다. 새로운 정보가 기존의 심성 모델에 상대적으로 부호화되기 때문입니다. 따라서 각 학습자의 사전 지식 상태에 적응하는 AI 시스템은 효율성과 [[transfer-of-learning|전이]] 면에서 특별한 가능성을 지닙니다.

- **얼마나 더 강한지, 한 번의 무작위 비교.** 그 밖에는 동일한 두 2학년 [[math-education|수학]] [[intelligent-tutoring|튜터]]가 과제 선택이 베이지안 지식 추적 숙달 추정을 따르는지 여부만 달랐는데, 사후 시험 점수에는 차이가 없었습니다. 사전 지식은 그 점수를 η²p = .63(F(1, 124) = 206.99, p < .001)으로 예측한 반면, 적응적 순서는 η²p = .00을 설명했습니다([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner, and Schmalfeldt(2026)]]). 적응은 연습의 순서를 재배열할 뿐이며, 학습자가 가지고 온 것이 여전히 결과를 담당했습니다.

- **소유가 아니라 활성화가 중요합니다.** 사전 지식을 갖는 것만으로는 충분하지 않습니다. 적극적으로 인출되어 새로운 자료와 연결되어야 합니다. 이것이 '사전 지식 활성화'가 표준적인 [[pedagogy|수업]] 기법이며, 인출 연습(무엇을 더하기 전에 아는 것을 떠올리는 것)이 단순한 재노출을 넘어 학습을 향상하는 이유입니다.
- **사전 지식은 학습을 이끄는 일을 누가 하는지를 항상 예측하지는 않습니다.** [[k-12|중학교]] 교사 23명을 대상으로 한 5일간의 [[learning-by-teaching|러닝 바이 티칭]] 연구에서, 교사의 사전 시험 점수는 교사가 산출한 지식 구축 응답의 비율을 예측하지 못했으며, 지식을 구축한 사전 수준이 낮은 교사들은 사전 수준이 높은 또래들과 통계적으로 동등한 수준으로 마무리했습니다([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).
- **사전 지식은 해석의 틀을 만듭니다.** 학습자는 이미 믿고 있는 것을 통해 새로운 정보를 해석합니다. 그 믿음이 잘못되었을 때([[misconceptions|aI에 대한 오개념]]), 사전 지식은 학습을 *방해*할 수 있으며, 이것이 수업이 중립적인 출발점을 가정하기보다 오개념을 드러내고 다루어야 하는 이유입니다.
- **사전 지식은 학생 모델링을 이끕니다.** 개인화를 위해 AI 시스템은 학습자의 사전 지식 상태를 추정해야 합니다. 이것이 [[knowledge-tracing|지식 추적]], 학생 모델링, 적응적 [[scaffolding|스캐폴딩]]의 기반입니다. 이러한 추정의 질이 적응이 진정으로 도움이 되는지, 아니면 오도하는지를 결정합니다.
- **지식의 내용이 어떤 과정 연습을 끌어들이는지를 결정합니다.** 학습이 기억에 달려 있는지 귀납에 달려 있는지는 목표가 되는 것의 사전 지식 구조에 의해 정해집니다. [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]]는 KLI 틀에 따라 조건과 반응이 일정한 지식 요소(사실 — 기억과 인출 연습을 통해 습득됨)와 조건과 반응이 변하는 지식 요소(기술 — 귀납과 새로운 입력에 대한 일반화를 통해 습득됨)를 구분합니다. 이것이 사실 내용과 기술 내용에 대해 [[worked-examples|풀이 예시]]와 연습의 최적 배합이 다른 이유입니다.

## AI 시대의 사전 지식

생성형 AI는 사전 지식을 배경 변수에서 중심적인 설계 고려 사항으로 만들었습니다.

- **우회의 위험.** 내용을 미리 가져와 보여 주는 [[agentic-ai-pedagogical-best-practice-2026|능동적 에이전트 AI]]는 학습자가 답을 받기 전에 아는 것을 떠올리거나 통합할 필요 없이 사전 지식을 활성화하는 인출 연습을 우회할 수 있습니다. 이것은 [[agentic-ai|에이전트]]-교육 모범 사례 틀에서 확인된 여섯 가지 교육학적 위험 중 하나이며, 노력이 많이 드는 처리가 지속 가능한 학습을 뒷받침한다는 원리와 함께 [[cognitive-offloading|과잉 의존]] 및 [[desirable-difficulties|바람직한 어려움]]에 직접 연결됩니다.
- **사전 지식은 결과뿐 아니라 오프로딩의 양상을 만듭니다.** 종합쓰기 연구에서 사전 지식이 많고 오프로딩이 적은 집단은 에세이의 80%를 직접 작성한 반면, 오프로딩이 가장 심한 집단은 2%만 작성했습니다(평균 25.1개의 프롬프트). 프롬프트 양은 노력이 아니라 사전 지식을 반영했습니다([[cognitive-offloading-llm-synthesis-writing|Poquet et al. (2026)]]).
- **이익의 격차는 누적됩니다.** AI를 생산적으로 사용하는 것이 학습자가 이미 아는 것에 달려 있기 때문에, 사전 지식이 더 강한 학생은 그것을 더 잘 활용하는 반면 초심자는 대체물로 삼을 가능성이 가장 큽니다. 이것은 접근성이 동일할 때도 성취 격차를 넓힐 수 있는 분포적 위험입니다([[lodge-loble-cognitive-offloading-2026|Lodge & Loble (2026)]]).
- **시동(priming)과 활성화를 설계 기법으로 삼기.** [[genai-mindtool-generative-learning|GenAI 마인드툴 접근법]]은 새로운 내용을 제시하기 전에 질문, AI 생성 시각 자료, [[metaphors-and-analogies|비유]](예: "생태계에 대해 이미 알고 있는 것은 무엇인가요?")를 통해 사전 지식과 호기심을 활성화하여 의도적으로 '학습 과제에 시동을 겁니다'. 이는 답 제공 경로가 아니라 인출과 통합의 경로를 모델링하는 것입니다.
- **학생 모델링과 기억.** AI 시스템은 학습자의 사전 지식 상태와 [[longitudinal-research|종단적]] 기억을 점점 더 모델링하며(예: 튜터링 기억에 사전 지식 상태와 망각 곡선을 통합하는 것), 각 학습자가 이미 아는 것을 바탕으로 간격 반복(spaced repetition)과 적응적 복습을 가능하게 합니다([[nie-personavlm-long-term-personalization-2026|Nie, 2026]]).
- **개인화-적응의 지렛대.** 학습자들은 사전 지식에 따라 크게 다르기 때문에, 적응은 학급 평균의 가정이 아니라 개개인의 실제 현재 상태에서 학습자를 만나도록 조정되어야 합니다. 이것이 [[personalized-learning|개인화 학습]]과 적응적 [[scaffolding|스캐폴딩]]의 핵심 논거입니다.
- **사전 지식은 적응적 지원을 조절하는 유일한 학습자 특성이었습니다.** 내용을 이미 알고 있던 학습자는 그렇지 않은 학습자보다 더 큰 이득을 얻었고(g = .74, 95% CI [.42, 1.05] 대 g = .63 [.46, .80]), 양쪽 모두 혜택을 받았습니다. 이는 전문성 역전(expertise reversal)이 아니라 [[adaptive-learning|적응성]]이 중복된 도움을 철회하는 것과 부합합니다([[gao-adaptive-support-collaborative-learning-meta-2026|Gao et al., 2026]]).
- **격차에서 출발하는 틀.** 수학을 위한 [[bridging-instructional-design-framework-math|연결형 교수 설계 틀]]은 문제를 빠진 도구가 아니라 빠진 교수적 기준으로 다루고, 각 디지털 자원을 그것이 기반으로 삼아야 할 사전 지식에 맞추어 배열합니다.
- **위임 전에 기초를 검증하십시오.** Soobedar de Villeneuve (2026)는 AI 증강 과제가 강좌가 거의 검증하지 않는 사전 지식을 가정한다고 주장하며, 학생이 제출하는 것과 이해하는 것 사이의 간극을 역량 격차라고 부릅니다. 지식 우선 배열은 AI 과제가 시작되기 전에 과제가 의존하는 개념에 대한 낮은 부담의 점검을 요구하며, 간단한 구술 설명, 폐쇄형과 개방형을 섞은 과제, 주석이 달린 해설 예시 같은 형식을 통해 진행합니다. 이는 제안된 시험을 동반한 논증이지 아직 시험된 중재가 아닙니다([[soobedar-de-villeneuve-knowledge-first-sequencing-2026|Soobedar de Villeneuve, 2026]]).

## 실천을 위한 함의

1. **제공하기 전에 활성화하라.** AI 상호작용이 새로운 내용이나 답을 제공하기 전에 학습자가 이미 아는 것을 인출하고 표현하도록 설계하십시오. 인출 연습을 우회하지 말고 보존하는 것입니다.
2. **학습자의 사전 지식 상태를 모델링하라.** 학생 모델링과 적응을 균일성에 대한 가정이 아니라 추정된 사전 지식(과 그 오개념) 위에 구축하여, 개인화가 진정으로 응답적으로 만드십시오.
3. **오개념을 드러내고 다루라.** 사전 지식이 부정확할 때 그것은 학습을 방해합니다. 잘못된 기반 위에 새 내용을 더하기보다 오개념을 이끌어내고 교정해야 합니다.
4. **마찰의 트레이드오프를 저울질하라.** 사전 지식의 활성화는 바람직한 난이도(인출, 통합)를 더하는데, AI가 마찰을 제거하는 기본 경향이 이를 지우기 쉽습니다. 이것은 자동화가 기본값으로 해결하게 두지 말고 의도적으로 관리해야 할 긴장 관계입니다.

## 흔한 오해

**"사전 지식은 누가 인지적 작업을 하는지를 예측합니다."** 사전 지식은 행동보다 결과를 더 신뢰성 있게 예측합니다. 중학교 교사 **23명**과 함께한 5일간의 가르치며 배우기 연구에서, 사전 시험 점수는 교사가 산출한 지식 구축 응답의 비중을 **예측하지 못했으며**, 사전 지식이 낮은 교사들은 더 적게 하는 쪽으로 흘러가기보다 지식을 구축하는 쪽으로 나아갔습니다. 생산적 고군분투에 참여하는 사람은 단순히 가장 많이 알고 시작하는 사람이 아닙니다.

**"오프로딩은 안정적인 학습자 특성이라서, 같은 학생은 어디서나 같은 양을 오프로딩합니다."** 오프로딩은 과제 안에서의 사전 지식을 따라갑니다. 종합 쓰기 연구에서 **지식이 많고 오프로딩이 적은 집단은 자기 에세이의 80%를 직접 작성한 반면, 오프로딩이 가장 많은 집단은 2%였습니다**. 따라서 오프로딩은 학습자가 이미 지닌 것과 과제가 요구하는 것에 대한 반응으로서 상당 부분 결정되며, 그것은 성격의 문제가 아니라 설계의 변수입니다.

**"사전 지식이 적은 학생에게는 더 많은 AI 지원이 필요합니다."** 그것은 격차를 가장 넓히기 쉬운 방향입니다. 측정된 오프로딩 패턴이 사전 지식이 가장 얇은 곳에 저자성 상실을 집중시키기 때문입니다. 대체를 알아챌 준비가 가장 덜 된 학습자에게 작업을 대신 제공하는 지원은, 결손된 지식을 쌓았을 활동 자체를 제거합니다.

**"사전 지식은 강의가 움직일 수 없는 고정 투입물입니다."** 그것은 새로운 학습에서 가장 비중 있게 가중되는 요인이므로, 사전 지식을 쌓는 일은 배경 조건이 아니라 지렛대가 가장 큰 과제입니다. 영역 지식이 단순한 공변인이 아니라 그 자체로 하나의 개입인 이유가 여기에 있습니다.

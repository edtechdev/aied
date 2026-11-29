---
title: 학습 과학
created: "2026-09-17T14:12:00-04:00"
updated: "2026-11-29T13:43:28-05:00"
type: concept
foundations: [learning-design]
pedagogy: [cognitive-psychology, learning-theories, pedagogy]
technology: [intelligent-tutoring, learning-analytics]
discipline: [learning sciences]
audience: [researchers, instructional designers, instructors, policymakers]
level: [k 12, higher ed, adult learning]
page_kind: [framework, synthesis]
confidence: high
methods: [research-methods-aied]
translation_of: concepts/learning-sciences
source_updated: "2026-11-14T08:32:58-05:00"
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
connected_concepts: [learning-theories, cognitive-psychology, pedagogy, learning-design, research-methods-aied, theory-development-aied, design-based-research, teacher-education, educational-development, discipline-specific-aied, intelligent-tutoring, learning-analytics, assessment-validity, educational-measurement, cognitive-offloading, learning-gains, transfer-of-learning, teacher-role, equity-in-ai-education, educational-policy-ai]
connected_articles: [competent-generative-ai-use-measures-review-2026, deceptive-overgeneralization-adaptive-learning-2026, demographic-signals-llm-student-assessment-2026, learning-paths-patterns-learning-design-2026, pause-ai-cognitive-offloading-self-reflection-2026, perrotta-zero-shot-governance-2026, rachatasumrit-example-problem-ratio-2026, reichert-human-centered-llm-chatbot-design-teachers-2026, sutedjo-faculty-genai-tpack-21-2026, wang-tutor-copilot-human-ai-live-tutoring-rct-2024, genai-support-threaten-learning-k20-expert-consensus-2026, three-pathways-student-ai-interaction-2026, agent-type-feedback-style-self-directed-learning-2026, metacognitive-processes-genai-interaction-logs-2026, sun-student-genai-entanglement-literacy-demands-2026, genai-reliance-human-agency-collaborative-learning-2026, wang-genai-metacognitive-prompting-preconceptions-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **학습 과학** — 사람들이 어떻게 학습하는지, 그리고 학습이 일어나는 환경을 어떻게 설계할 것인지를 연구하는 학제간 연구 분야로, [[cognitive-psychology|인지 심리학]], [[learning-theories|학습 이론]], [[cs-education|컴퓨터 과학]], 언어학에 의존하며, 이론만이 아닌 실증적 증거로 자신의 설계를 판단합니다. 이 지식 베이스에서 이것은 학교 교과목 중 하나가 아니라 [[ai-education|교육에서의 AI]]를 둘러싼 연구 분야입니다: 이것은 AI 시스템이 운영화하는 메커니즘(지식 요소, [[mastery-learning|숙달 기준]], [[transfer-of-learning|전이]]), 그것들이 내장되는 설계 대상([[learning-design|계획된 강좌 순서]], [[intelligent-tutoring|튜터]], [[feedback|피드백]] 체제), 그리고 그것들이 판단되는 기준([[learning-gains|학습 성과]], [[assessment-validity|평가 타당도]], [[equity-in-ai-education|형평성]])을 제공합니다. 이것의 조직화 질문은 도구가 잘 수행되는지가 아니라 학습자가 변화했는지입니다.

## 생각해 볼 질문들

- 한 학습자가 모든 연습 문항을 통과하여 숙달 기준이 세트를 종료합니다 — 그러고 나서 행동을 억제해야 할 곳에서 규칙을 잘못 적용합니다. 그 오류는 누구의 것일까요? 학습자의, 모델의, 아니면 정지 규칙의 것일까요?
- 순서 채굴(sequence mining)은 교실을 관찰하지 않고도 554개 강좌를 패턴으로 기술할 수 있습니다. 이 분야는 실행된 활동 대신 설계된 의도를 연구함으로써 무엇을 얻고, 무엇을 잃을까요?
- LLM 피드백에서의 인구통계학적 민감성은 학습자가 진술한 교육 수준을 추적할 때는 적응처럼 보이고, 정서를 변화시킬 때는 편향처럼 보입니다. 둘을 구분할 수 없는 분야가 개방형 모델을 계속 사용하여 평가해야 할까요?
- 학습 과학이 인과 설계 — 무작위 배정, 반사실 감사, 학습자의 실행 가능한 모델 — 에 대한 욕구가 교육에서의 AI에서 무엇이 증거로 간주되는지를 좁히고 있을까요?

## 들어가며

학습 과학은 학습과 학습 환경의 설계를 연구하며, 주제만큼이나 방법으로 정의됩니다: 실험, 교실 시험, 학생 데이터에 대한 [[quantitative-research|정량적]] 모델링, 설계와 맥락에 대한 [[qualitative-research|질적]] 분석, 그리고 중재를 구축하고 사용 중에 수정하는 설계 기반 연구입니다. 이러한 폭은 이 분야를 틀, 실천, 도구를 제공하는 이웃 영역들과 구분합니다. 아래 절은 각 경계와 그 경계 너머에서 이 분야가 확립한 것을 설명합니다.

이 페이지는 그러한 방법들이 산출한 실질적 지식 — 학습자가 생성형 모델로 무엇을 하는지, 어떤 배치가 결과를 변화시키는지, 그리고 이 분야 자체의 도구가 어디서 실패하는지 — 을 다룹니다. [[discipline-specific-aied|학문 분야별 AI 교육]]는 반대로, 교과 내용이 지원이 해야 할 일을 변화시킨다고 보는 반대의 절단을 취합니다. 학습 과학은 횡단적 관점을 취하며, 그것들이 검증하는 메커니즘은 [[cognitive-psychology|인지 심리학]] 아래에 모입니다.

### 학습 과학에서 AI가 드러나는 방식

- **먼저 메커니즘, 그다음 모델.** [[deceptive-overgeneralization-adaptive-learning-2026|An, McLaren and Stamper (2026)]]는 Riichi Mahjong을 위한 [[intelligent-tutoring|지능형 튜터링]] 시스템으로 11개 실험(N = 192)을 실행하여, 과잉일반화된 산출물(적용 제약이 없는 행동)을 컴파일한 학습자들이 첫 번째 "행동하지 말라" 문항에서 12%의 예상 오차율([[knowledge-tracing|베이즈 지식 추적]] 하)에 비해 61.5%–100%로 잘못 적용함을 보였습니다. 95% 숙달 기준으로 시스템은 학습자들이 행동을 억제해야 하는 경우를 만나기 전에 연습을 중단했으므로, 그 결함은 발견되지 않았습니다. 누락된 제약을 명명하는 [[feedback|피드백]]와 함께 짧은 "행동하지 말라" 연습은 잘못 적용을 0.0%–23.1%로 줄였으며(Cohen's h 1.70–2.44), 13개의 [[k-12|K-12]] *Decimal Point* 데이터셋에 대한 이차 분석은 정수 편향에서 동일한 구조(비교 오차의 84%–88%)를 발견했습니다.
- **합의가 GenAI가 학습을 돕는 곳과 해치는 곳을 지도화합니다.** 30명의 학습 과학자로 구성된 사전등록 델파이 연구는 65개 학습 과정을 평정하고 42개에 합의했습니다. GenAI는 초기 습득과 [[critical-thinking|고차 사고]]를 위협하지만 정교화는 강화합니다([[genai-support-threaten-learning-k20-expert-consensus-2026|Kendeou 등, 2026]]).
- **에이전트 유형이 아니라 피드백 양식이 자기조절적 참여를 움직였습니다.** 51명의 대학원생을 대상으로 한 2 × 2 실험에서 [[socratic-method|소크라테스식]] 피드백은 더 강한 이해 점검과 연관되었고 지시적 피드백은 더 높은 인지 부하를 동반했습니다. 두 양식은 비교차적인 고정 순서로 진행되었으므로 그 대비는 인과적이라기보다 조건에 따른 것입니다([[agent-type-feedback-style-self-directed-learning-2026|Han 등(2026)]]).

- **과정 증거는 채널에 따라 다릅니다.** 79명의 학부생과 함께 하나의 GenAI 지원 교수설계 과제를 상호작용 로그와 동시적 사고 발화로 모두 코딩한 결과, [[metacognitive-processes-genai-interaction-logs-2026|Li and Liu (2026)]]는 더 깊은 점검 증거가 사고 발화 기록에서 더 흔하고 더 깊은 [[regulation|교육에서의 AI 규제]] 증거는 로그에서 더 흔하다는 것을 발견했습니다. 따라서 어느 한 흔적만으로 [[metacognition|메타인지]] 주장의 준거가 될 수 없습니다.

- **방법이 발견만큼 중요합니다: 집단 [[student-ai-interaction|AI 상호작용]]의 순차 분석.** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang 등(2026)]]은 39개의 챗봇 프롬프트를 둘러싼 595개와 785개의 발화를 코딩하고, 조정 잔차와 Yule's Q로 지연-1 전이를 검정한 뒤, 각 에피소드를 사례로 하는 과정 마이닝을 실행했습니다. 그 결합은 AI를 한 집단 구성의 상호작용 네트워크 중심에, 다른 구성에서는 단일 경로 위에 놓았는데, 이는 프롬프트 집계로는 보여 줄 수 없는 차이입니다. 이것은 AI가 얼마나 자주 등장하는지가 아니라 집단의 상호작용 네트워크 어디에 앉는지를 묻는 템플릿입니다.

## 학습 과학이 이웃과 관계하는 방식

[[design-based-research|설계 기반 연구]]는 이 분야가 빌리지 않고 개발한 방법입니다: 중재가 작동하는 교실 안에서 구축되고 이론적 근거와 함께 수정되므로, 한 연구가 산출물과 설계 원칙을 모두 산출합니다. 이것이 맥락을 고정하여 원인을 분리하는 실험실 실험과 구분되며, 이 분야의 발견이 효과 크기가 아닌 설계 지식으로 도달하는 이유입니다. [[research-methods-aied|AIED 연구 방법]]는 반대의 절단을 취합니다: 그 페이지는 실험, 조사, 질적 작업, [[benchmark|벤치마크]], 검토, 합의 방법의 전체 레퍼토리를 도구들 사이의 선택으로서, 각각이 뒷받침할 수 있는 주장의 타당도에 비추어 조망합니다. 이 페이지는 동일한 코퍼스를 실질적 측면에서 읽으며, 레퍼토리가 학습에 대해 무엇을 확립했는지 묻고, 방법을 그 설계 주장이 학습자와의 접촉에서 살아남는지로 판단합니다.

[[learning-theories|학습 이론]]는 [[behaviorism|행동주의]], 인지주의, [[constructivist|구성주의]], [[sociocultural-learning|사회문화적]] 설명, 동기와 [[self-regulated-learning|자기 조절]]을 AI를 읽는 렌즈로서 후보 틀들을 모읍니다. 학습 과학은 그 어휘는 공유하지만 그 입장은 아닙니다: 여기서 이론은 설계가 구현하거나 반박해야 하는 메커니즘에 대한 주장이며, 이 분야의 위상은 틀의 일관성이 아닌 실증적·설계 작업 위에 놓입니다. 이론은 틀이 주장하는 바를 제공하고, 학습 과학은 틀이 축적한 증거를 제공합니다.

이 분야는 또한 빌린 틀을 검증만 하지 않고 이론을 구축하기도 합니다: [[theory-development-aied|교육에서의 인공지능의 이론 개발]]는 학습자, 교사, AI 시스템이 상호작용하는 방식을 설명하는 개념 작업을 다루며, 그것이 측정되기 전에 이 분야 고유의 구성개념이 논쟁되는 곳입니다. 그 설계가 대개 산출하도록 요구되는 것은 [[transfer-of-learning|전이]] — 즉 튜터, 교과, 배운 과업 너머로 살아남는 지식과 기술 — 이며, 이것이 도구 안에서 측정된 향상이 도구 없이 측정된 것보다 약한 주장으로 간주되는 이유입니다. 그리고 설계된 환경은 복합 중재이기 때문에, 결과를 하나의 구성 요소에 귀속시키는 것은 이 분야의 오랜 측정 문제입니다: [[educational-measurement|교육 측정]]는 그 귀속을 애초에 논증 가능하게 만드는 심리측정 기구를 제공하며, 이것이 측정 질문이 사후가 아닌 여기서 일찍 도래하는 이유입니다.

[[cognitive-psychology|인지 심리학]]는 이 분야가 가장 많이 의존하는 메커니즘 수준의 학문으로, 제한된 작업 기억, 부호화와 인출, 분해 가능한 지식 요소, 그리고 [[student-modeling|학습자 모델링]]의 진단 언어를 제공합니다. 학습 과학은 이 메커니즘들을 그것들로 환원하지 않고 사용합니다: 그 분석 단위는 실험실의 기억 설명이 갖지 않는 사회적, [[motivation|동기적]], 맥락적 변수를 담고 있는 설계된 환경이며, 그 검증은 고립된 인지 효과가 아닌 전체 중재에 대해 실행됩니다.

[[pedagogy|교수법과 교수 전략]]와 [[learning-design|학습 설계]]는 실천을 다룹니다 — 어떤 교수 전략을 쓸 것인지, 목표·활동·평가를 강좌로 어떻게 배열할 것인지. 둘 다 학습 과학이 외부에서 기술과 평가의 대상으로 연구하는 것입니다. 이 분야는 교사에게 다음에 어떤 전술을 손에 쥘지 말하지 않고, 그 전술들이 무엇을 하는 것으로 나타났는지를 보고합니다. 학습 설계가 더 가까운 친척인데, 둘 다 구현되고 검증될 수 있는 무언가를 산출하기 때문이지만, 설계자의 산출물은 가르칠 수 있는 강좌이고 이 분야의 산출물은 일반적으로 설계에 관한 지식입니다.

발견들은 교수에 도달해야만 의미가 있으며, 그 여정은 세 페이지를 통해 이루어집니다. [[educational-development|교육 개발]]는 그것들을 운반하는 제도적 실천입니다. 교수 개발, 표준, 정책, [[learner-identity|정체성 작업]]이 검증된 설계가 교실에 도달하는지를 결정하며, 이것이 이 분야의 증거가 제도가 실행한 것을 일상적으로 앞서는 이유입니다. [[teacher-education|교사 교육]]는 교사가 교실에 들어서기 전에 지식이 착륙해야 할 곳이며, [[teacher-role|교수]]는 그 이후에 착륙하는 곳입니다. 즉 언제 개입할지, 어떤 도구를 쓸지, 학습자를 언제 놓아둘지에 대한 순간순간의 판단 말입니다. 세 곳 중 어디도 학습 과학 발견을 산출하지 않습니다. 세 곳 모두 그 발견들이 실천을 변화시키는지를 결정합니다.

## 이것이 실천에 의미하는 바

- **"높은 숙달 임계값은 학습자가 구별할 수 있음을 보장한다."** [[deceptive-overgeneralization-adaptive-learning-2026|An, McLaren and Stamper (2026)]]는 [[intelligent-tutoring|지능형 튜터링]] 시스템으로 **11개 실험(N = 192)**을 수행하고, **95% 숙달 임계값에서 시스템이 학습자가 행동을 보류해야 하는 사례를 만나기 전에 연습을 멈췄으므로** 그 결함이 발견되지 않았다는 것을 밝혔습니다. 행동에 대한 숙달은 언제 적용하지 말아야 하는지를 포함하지 않았고, 임계값은 잘못된 구인을 인증했습니다.
- **"예제가 많을수록 더 안전하다."** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger and Carvalho (2025)]]는 예제-문제 비율을 **내용-처치 상호작용**으로 다루며, 2×2 실험에서 최적점은 **내용에 따라 달라졌습니다**. 보편적으로 옳은 비율은 없으므로 고정된 교수 템플릿은 상호작용에 맞서는 내기입니다.
- **"[[misconceptions|오개념]]을 고치는 것은 옳은 답을 알려 주는 문제다."** 빠진 제약을 명명하는 [[feedback|피드백]]을 동반한 짧은 보류 연습은 오적용을 **0.0%에서 23.1%로(Cohen's h 1.70~2.44)** 줄였고, **[[k-12|K-12]] *Decimal Point* 데이터셋 13개**의 2차 분석에서도 같은 구조적 양상이 나타났습니다. 효과가 측정된 개입은 단언에 의한 교정이 아니라 표적 피드백을 동반한 구별 연습이었으며, 이는 [[refutation-text|반박 텍스트]] 연구가 일반적으로 확립하는 바와 같습니다.
- **"Bloom 수준이 높다는 것이 더 [[active-learning|능동적인 학습]]을 뜻한다."** 습득(Acquisition)이 낮은 수준을 지배했습니다 — **Bloom 수준 1에서 활동의 약 50%** — 그리고 수준 6에서는 **약 20%로 줄었습니다**. 인지적 요구와 활동 유형은 함께 움직이지만 같은 축이 아니므로, 과제에 Bloom 수준 라벨을 붙인다고 학습자가 그것으로 무엇을 할지 알 수는 없습니다.

- 부정 사례를 명시적으로 가르치십시오. 95% 임계값 실패가 그 이유입니다. 올바른 행동이 그 행동을 보류하는 것인 조건을 설계에 넣으십시오. 그렇지 않으면 학습자는 그것을 어디에나 적용합니다.
- 강좌 전체에 걸쳐 예제-문제 비율을 고정하지 마십시오. 내용-처치 상호작용은 절차에 맞는 비율이 개념에 맞는 비율과 같지 않다고 말합니다.
- 규칙을 다시 말하기보다 빠진 제약을 명명하는 피드백과 함께 구별 연습을 사용하십시오. 여기서 효과 크기가 측정된 개입입니다.
- 숙달 준거를 신뢰하기 전에 그것이 실제로 무엇을 인증하는지 확인하십시오.

**개발자를 위하여**

- 정확성만으로 연습을 중단하지 마십시오. 보류 조건을 그 자체의 기술로 모형화하지 않으면 시스템은 과잉 일반화를 인증합니다.
- 비율을 상수가 아니라 매개변수로 두십시오. 증거는 최적점이 내용 의존적이라고 말합니다.
- 준거가 측정하는 구인을 검증이 측정하는 구인과 분리하여 보고하십시오.

## 흔한 오해

- **"높은 숙달 임계값은 학습자가 구별할 수 있음을 보장한다."** [[deceptive-overgeneralization-adaptive-learning-2026|An, McLaren and Stamper (2026)]]는 [[intelligent-tutoring|지능형 튜터링]] 시스템으로 **11개 실험(N = 192)**을 수행하고, **95% 숙달 임계값에서 시스템이 학습자가 행동을 보류해야 하는 사례를 만나기 전에 연습을 멈췄으므로** 그 결함이 발견되지 않았다는 것을 밝혔습니다. 행동에 대한 숙달은 언제 적용하지 말아야 하는지를 포함하지 않았고, 임계값은 잘못된 구인을 인증했습니다.
- **"예제가 많을수록 더 안전하다."** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger and Carvalho (2025)]]는 예제-문제 비율을 **내용-처치 상호작용**으로 다루며, 2×2 실험에서 최적점은 **내용에 따라 달라졌습니다**. 보편적으로 옳은 비율은 없으므로 고정된 교수 템플릿은 상호작용에 맞서는 내기입니다.
- **"[[misconceptions|오개념]]을 고치는 것은 옳은 답을 알려 주는 문제다."** 빠진 제약을 명명하는 [[feedback|피드백]]을 동반한 짧은 보류 연습은 오적용을 **0.0%에서 23.1%로(Cohen's h 1.70~2.44)** 줄였고, **[[k-12|K-12]] *Decimal Point* 데이터셋 13개**의 2차 분석에서도 같은 구조적 양상이 나타났습니다. 효과가 측정된 개입은 단언에 의한 교정이 아니라 표적 피드백을 동반한 구별 연습이었으며, 이는 [[refutation-text|반박 텍스트]] 연구가 일반적으로 확립하는 바와 같습니다.
- **"Bloom 수준이 높다는 것이 더 [[active-learning|능동적인 학습]]을 뜻한다."** 학습 유형은 의도된 성과 수준을 따랐는데, **Bloom 수준 1에서 활동의 약 50%였던 습득이 수준 6에서는 약 20%로 떨어졌습니다**. 인지적 요구와 활동 유형은 함께 움직이지만 같은 축이 아니므로, 과제에 Bloom 수준 라벨을 붙인다고 학습자가 그것으로 무엇을 할지 알 수는 없습니다.

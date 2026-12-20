---
title: 인지 진단
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
technology: [intelligent-tutoring, knowledge-tracing, learning-analytics, student-modeling]
assessment: [assessment, educational-measurement, psychometrically-aware-ai]
confidence: high
translation_of: concepts/cognitive-diagnosis
source_updated: "2026-12-18T11:04:00-05:00"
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
connected_concepts: [knowledge-tracing, knowledge-graph, student-modeling, educational-measurement, item-response-theory, assessment, intelligent-tutoring, adaptive-learning, personalized-learning, automated-assessment, learning-analytics, ocr-handwriting-recognition]
connected_faqs: [ai-diagnosing-student-misconceptions]
connected_articles: [llm-cognitive-diagnosis-handwritten-math, correct-answer-trap-misconceptions, llm-misconception-difficulty-easy-trap, llm-student-misconception-identification, student-math-competence-clustering, moon-cognitive-agent-compilation-problem-solver-modeling-2026, educlaw-bench-pedagogical-llm-agents-2026, huang-interpretable-knowledge-tracing-2026, xie-hillm-cd-2026, yasir-llm-tutoring-agents-2026, zhang-ct-ai-training-test-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, personalized-neural-cognitive-architecture-search-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026, llm-common-modeling-mistakes-formalisms-2026, mechanics-cognitive-diagnostic-physics-2026, exrec-exercise-recommendation-knowledge-tracing-2025, llm-distractor-generation-student-reasoning-2026, misconception-acquisition-dynamics-llms-2026, pivot-generative-video-tutors-stem-2026, colearn-agentic-tutor-co-learning-loop-2026, omniedu-open-educational-foundation-models-2026, culturally-embedded-ai-diagnostic-assessment-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **인지 진단** — 학습자의 잠재적 지식 상태 — 그들이 가지고 있거나 결여한 구체적 개념, 기능, 오개념 — 를 그들의 응답이나 행동으로부터 추론하는 것. 이것은 [[knowledge-tracing|지식 추적]]의 평가 측 대응물이며, 다음 수행을 예측하는 것만이 아니라 학생이 *무엇을* 아는지 특성화하는 데 초점을 맞춥니다.

## 생각해 볼 질문들

- 인지 진단은 학습자의 잠재적 지식 상태 — 그들이 가지고 있거나 결여한 구체적 개념, 기능, 오개념 — 를 그들의 응답으로부터, 다음 점수를 예측하는 것이 아니라, 추론합니다. 읽기에 앞서 '학생의 성적을 예측하는 것'과 '그들이 실제로 이해하지 못하는 것을 진단하는 것' 사이에 어떤 차이를 예상하십니까?
- 핵심 개념 하나는 '정답의 덫' — 옳은 답이 결함 있는 추론을 숨기는 경우 — 입니다. 학생이 맞혔으므로 이해했다고 확신했다가 밑에 오개념을 발견한 적이 있습니까? 진단이 점수가 할 수 없는 방식으로 그것을 어떻게 표면화할 수 있겠습니까?
- 이 페이지는 인지 진단(학습자가 현재 지니고 있는 것의 정적이고 세밀한 스냅샷)을 지식 추적(시간에 따른 숙달의 시간적 역동성)과 구분합니다. 지능형 튜터가 둘 다를 왜 필요로 하겠습니까 — 무엇이 잘못되었는지 알기 위해, 그리고 다음에 무엇을 가르칠지 알기 위해?
- 여기서의 설계 원칙 하나는 진단을 되먹임과 분리하는 것입니다: LLM 튜터는 정확한 단계를 확인하지만 유효한 추론을 과도하게 거부하고 오류를 과도하게 승인하며, 정확한 진단이 실행 가능한 되먹임을 믿을 만하게 산출하지는 않습니다. 무엇이 잘못되었는지 아는 것이 왜 여전히 도움이 되는 다음 단계를 만들어 내지 못할 수 있습니까?
- LLM 시대의 진단은 선다형에서 서술형, 손글씨, 대화형 작업으로 확장됩니다. AI가 완전히 이해할 수 없는 작업으로부터 오개념을 진단한다면 무엇이 잘못될 수 있으며, 그 진단 자체가 믿을 만한지 어떻게 검증하겠습니까?

## 들어가며

지식 추적은 전형적으로 시간에 따른 단일 숙달을 추정하는 반면, 인지 진단은 더 세분화된 프로파일을 만들어 냅니다: 어떤 지식 요소가 숙달되었고, 어떤 것이 불안정하며, 어떤 오개념이 존재하는지. 이 프로파일은 [[personalized-learning|개인화 학습]], [[intelligent-tutoring|지능형 튜터링]], [[adaptive-learning|적응 학습]]의 기반입니다.

### 인지 진단이 작동하는 방식

- **진단 모형:** 심리측정 모형(흔히 [[item-response-theory|문항반응이론]]와 [[educational-measurement|교육 측정]] 아래에서)은 잠재적 기능 상태를 정답과 오답 응답의 패턴으로부터 추론하며, 때로는 문항을 여러 지식 요소에 매핑하는 인지 진단 모형을 통해 추론합니다.
- **자동화된 모형 탐색:** 단 하나의 진단 모형이 모든 학습자에게 맞는 것이 아니므로, [[machine-learning|AutoML]] 기반 접근(예: 개인화된 신경 인지 구조 탐색)은 이질적 학습자 프로파일을 위한 진단 모형을 생성합니다 — [[multimodal|다중 양상]] 교육 데이터를 통합하여 정적 [[summative-assessment|시험]] 결과와 단순한 통계 지표에 의존하는 대신 학습 과정의 동적 분석과 학습자별 인지 진단을 가능하게 합니다([[personalized-neural-cognitive-architecture-search-2026|Jia 외, 2026]]).
- **응답 데이터:** 진단은 평가, 힌트, [[help-seeking|도움 요청]], 과제 시간에 대한 응답을 끌어 씁니다 — 날것 점수보다 풍부한 신호들.
- **LLM 기반 진단:** 새로운 접근은 [[llm|대규모 언어 모형]]을 사용해 서술형이나 손글씨 작업을 진단하고, 오류 뒤에 있는 구체적 [[misconceptions|오개념]]을 식별합니다(예: 옳은 답이 결함 있는 추론을 숨기는 "정답의 덫"). 2026년 두 결과가 그 진단이 어디까지 미치는지를 한정합니다. [[omniedu-open-educational-foundation-models-2026|OmniEdu(Liang 외, 2026)]]는 진단적 추론을 개방형 4B, 9B, 27B 변종 모델 계열의 네 가지 기술 중 하나로 훈련했고, 지식 상태 진단은 그중 가장 마지막이었습니다 — 27B에서 54.04%, 9B에서 53.55%로, 세 배의 매개변수로도 그 격차를 메우지 못할 정도로 가까웠습니다. [[colearn-agentic-tutor-co-learning-loop-2026|CoLearn(He 외, 2026)]]의 LLM 채점기는 통합 답변에 대해 참된 숙달과 r = 0.68로 상관했으나 가장 약한 능력 계층 내에서는 r ≈ 0.15(혼합 r ≈ 0.48, 강함 0.41)에 그쳤습니다. 진단 신뢰성은 모형의 크기만큼이나 학습자의 능력 수준을 따릅니다.
- **누구의 오류인가?** [[ocr-handwriting-recognition|필기 인식]] 소프트웨어가 취소선이 그어진 답을 최종 답으로 읽으면, 튜터는 학생이 방금 고친 [[misconceptions|오개념]]을 진단할 수 있습니다. [[student-modeling|학습자 프로필]]을 갱신하기 전에 학생이 어떤 답을 남겼고 왜 그런지 물어보십시오.
- **생성된 숙달 프로파일이 자동으로 안정적인 것은 아닙니다.** 세 LLM이 학생 69명의 12개 [[cs-education|프로그래밍]] 기술 숙달을 추정했고, 그 프로파일은 DINA 준거와 약하게만 일치했으며 평균 절대 오차는 13.18~14.58퍼센트포인트로, 모든 학생에게 DINA 중앙값을 예측하는 상수 기준선(9.01퍼센트포인트)보다 나빴습니다([[mrittika-llm-programming-skill-profiles-stability-2026|Mrittika 등(2026)]]). 같은 프롬프트를 반복하자 50퍼센트 임계값을 넘나드는 숙달 판정이 10~34퍼센트 발생했으므로, 단일 생성 프로파일은 학습자 상태가 아니라 하나의 잡음 많은 관측으로 다루어야 합니다.
- **개별 응답이 아니라 집단 규모의 흔한 실수 진단.** [[llm-common-modeling-mistakes-formalisms-2026|Killich 외(2026)]]는 평소의 방향을 뒤집습니다: 한 학습자의 오류를 진단하는 대신, [[llm|대규모 언어 모델]]이 전체 교육 데이터셋에 걸쳐 틀린 정식화를 옳은 것에 매핑하는 후보 버그 수정 변환을 제안하고, 모든 후보는 유지되기 전에 알고리즘적으로 검증됩니다. 6,106쌍의 정답과 오답 명제 논리 정식화에서 이 작업 흐름은 5,156쌍(84.44%)을 설명하는 248개의 변환 군집을 발견하여, 이전 최고 기술의 손으로 고른 실수들의 4,370개(71.57%)에 대비되었고, 문헌에서 전문가가 손으로 식별한 실수들을 회복했습니다. 군집화는 후보를 단일 변환, 동등 변환, 계층적 집단으로 정렬하고, 결과 상관 그래프는 교수자를 위해 시각화될 수 있으며, 동일한 파이프라인은 양상 논리와 정규 표현식으로 전이되어, 하나의 논리합-대-논리곱 변환만으로 그 334쌍 군집의 98.80%를 덮었습니다. 이것은 진단 모형이 적합되기 전에 필요한 오개념 목록으로 가는 한 경로입니다.
- **오류 시뮬레이션이 아니라 정답 풀이 회복이 병목이다.** 모형은 오답 추적의 95.2%에서 풀이를 구성하고 특정 Eedi 오개념을 0.92 정확도로 시뮬레이션했으나, 정답을 제공하는 것은 여전히 인간 오답 추적과의 일치를 높였습니다(0.52 → 0.56) — 실패는 상류에, 풀이를 회복하는 데 놓여 있습니다([[llm-distractor-generation-student-reasoning-2026|Zengaffinen 외(2026)]]).
- **OBE 커리큘럼에서의 성과 수준 진단:** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 외(2026)]]는 성과를 지식 개념으로 다루어 성과 기반 교육에서 학습자가 어떤 강의 성과를 달성했는지 진단하고, 강의 성과와 프로그램 성과 사이의 전문가 검증된 OBE 친화 매핑을 통해(암묵적으로 학습된 어텐션이나 그래프 관계에 대한 명시적 대안으로) 개념 관계를 공급합니다. 그들은 한 성과의 달성이 다른 것에 미치는 영향을 추정하는 메모리 증강 모듈을 사용하여, 실제 공학 프로그램 데이터에서 DKT, DKVMN, EKT, SimpleKT 기준선을 능가합니다(89.81% AUC).
- **다른 목적으로 만들어진 도구로부터의 진단.** [[mechanics-cognitive-diagnostic-physics-2026|Le 외(2026)]]는 CD 모형이 진단을 위해 쓰이지 않은 문항에서도 목표 수준 정보를 추출할 수 있음을 보여 줍니다. FCI, FMCE, EMCS 문항을 역학 입문의 14개 세밀한 학습 목표에 매핑하고 807개 강의의 24,394개 사후 검사 응답에 DINA를 적합하여, 세 도구 중 두 개에서 좋은 적합(FCI RMSEA² = 0.033; EMCS = 0.022)을 발견했습니다. 분류 정확도는 22개 목표–평가 조합 중 19개에서 저위험 [[formative-assessment|형성]] 기준선에 이르거나 그것을 넘었습니다. 구속적 제약은 문항 품질이 아니라 속성 구조였습니다: 전문가 부호화는 모형 심사를 거의 온전히 살아남았습니다 — DINA는 754개 문항–목표 부호화 중 14%만의 수정을 제안했고 부호화자들은 그중 20개(2.7%)를 채택했습니다 — 그러나 모형은 세 *개념적으로 포개어진* 에너지 목표(퍼텐셜 에너지 0.675, 에너지 보존 0.705, 운동 에너지 0.745)를 분리할 수 없었는데, 이는 임의의 두 개가 문항의 약 70%를 공유했기 때문입니다(자카드 중첩 0.67–0.73), DINA의 결합적 독립 가정을 위반하는 반면, 같은 도구의 운동량 목표는 0.820–0.917에 도달했습니다. 더 세밀한 속성이 더 나쁘지 않고 더 나은 적합을 주었습니다: 14개 목표 구조는 같은 팀의 초기 네 개 넓은 기능 구조보다 세 도구 모두에서 모형 적합을 개선했습니다. 숙달이 얼마나 세밀하게 분리될 수 있는지를 제한하는 것은 부호화 오류가 아니라 문항 중첩입니다.
- **개인화된 학습 경로를 위한 베이지안 DINA:** [[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng와 Huang(2026)]]은 베이지안 DINA 모형(EdNet 데이터셋에 훈련, N=5,000)을 지식 공간 이론과 최단 보완 경로 알고리즘과 통합하여 개인화된 학습 경로를 생성하고, Hidden Markov Model 상태 전이를 통해 [[cognitive-load-theory|인지 부하]]의 매개 역할을 실증적으로 시험합니다(120명 학생에 검증) — 전통적 DINA 모형의 희소성 기반 수렴 문제와 개인화 경로 효과성 뒤의 시험되지 않은 심리학적 메커니즘을 함께 다룹니다.
- **ID 임베딩을 대신하는 언어 근거 진단.** [[process-grounded-language-cognitive-diagnosis-2026|Liu 외(2026)]]는 이산적 학생, 연습, 개념 식별자를 LLM 구축 개념 도식과 과정 근거 증거로 대체하여, 응답 기록으로부터 각 학생의 사후 상태를 보정합니다. 세 개의 [[math-education|수학]] [[online-teaching-and-learning|플랫폼]] 데이터셋에 걸쳐 이 프레임워크는 XES3G5M에서 83.51% ACC / 85.37% AUC, MOOC에서 87.16% ACC에 도달하며, 향상은 고전적 인지 진단 모형이 저하되는 바로 그 지점에 집중됩니다: 새 개념(KCD 대비 +4.60 ACC)과 결여된 Q-행렬 항목(+4.52). 구조화된 증거를 제거하면 MOOC 정확도가 87.16%에서 78.95%로 붕괴하여, 향상이 모형 규모가 아니라 언어 유래 구조에서 옴을 보여 줍니다.([[process-grounded-language-cognitive-diagnosis-2026|Liu et al., 2026]])
- **문화적으로 내장된 과제가 AI 분석에 앞설 수 있다.** [[culturally-embedded-ai-diagnostic-assessment-2026|Anggara et al. (2026)]]는 인도네시아의 중학교 1학년 178명이 AI 응답 분석에 앞서 문화적으로 맥락화된 개방형 과제를 수행하게 했습니다. AI 진단은 전문가 평가와 일치했으며(ICC = 0.81), 문화적 내장은 기호적 수학 수행(β = 0.42)과 참여(β = 0.37)와 관련이 있었습니다.
- **지식 상태만이 아니라 전략 구성도 진단할 수 있습니다.** 문법 게임 행동 36,234건에서 추정한 다섯 차원은 현재 오류 수를 제외하고도 다음 성공을 AUC 0.826으로 예측했으며, 학생들 사이가 아니라 학생 안에서 변했습니다(ICC = 0.14)([[configuration-aware-diagnostic-adaptive-scaffolding-2026|Geoffre 외(2026)]]).
- **진단은 적합될 뿐 아니라 유지됩니다.** 그래프 진단 모형은 학생, 문항, 개념 사이에 메시지를 전달하므로, 학생 한 명을 추가하면 여러 홉 떨어진 이웃의 임베딩이 흔들리고 오래 확립된 숙달 프로파일이 그 학생들에 관한 새 증거 없이 표류합니다. 각 노드의 임베딩을 단계 고유 절반과 단계 일반 절반으로 나누고 전체 이력이 아니라 최신 단계에서 갱신하는 [[machine-learning|지속 학습]] 래퍼는 순진한 미세조정을 AUC에서 앞서며(ASSIST-17에서 0.7046 대비 0.7108), 전체 재훈련은 여전히 순위 품질에서 앞섭니다(0.6702 대비 0.6950)([[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu 외, 2026]]).

## 왜 중요한가

정확한 진단은 전체적인 "능력" 점수가 아니라 실제 결핍을 표적으로 삼게 하여, 학생이 *왜* 잘못했는지 설명하는 [[automated-assessment|자동화 평가]]와 구체적 [[student-modeling|지식 상태]]를 보완하는 [[feedback|되먹임 루프]] 시스템을 가능하게 합니다. 부정확한 진단은 반대를 만들어 냅니다: 잘못된 개념을 겨냥한 수업. 이것이 [[psychometrically-aware-ai|측정심리를 고려한 AI]]가 예측 정확도와 나란히 [[assessment-validity|진단 타당성]]을 강조하는 이유입니다.

### 지식 추적 및 지능형 교습과의 관계

인지 진단은 [[intelligent-tutoring|지능형 튜터링]] 구조의 심장에 놓이며 [[knowledge-tracing|지식 추적]]의 평가 측 대응물입니다:

- **진단 대 추적 — 상보적인 시간적 관점.** [[knowledge-tracing|지식 추적]]은 숙달의 *시간적 역동성*을 추적합니다 — 단일 지식 상태가 연습에 걸쳐 어떻게 진화하는지 추정하고 다음 응답을 예측합니다. 인지 진단은 학습자가 현재 지니고 있는 지식 요소, 기능, 혹은 오개념의 *정적이고 세밀한 스냅샷*을 만들어 냅니다. 튜터는 둘 다를 필요로 합니다: 다음에 가르칠 것을 순서화하려면 지식 추적을, *무엇이* 실제로 잘못되었는지 알려면 인지 진단을. [[item-response-theory|IRT]] 기반 및 [[educational-measurement|측정]] 기반 진단 모형과 문항을 여러 요소에 매핑하는 인지 진단 모형이 진단 쪽을 구현합니다.

- **LLM 시대의 진단.** [[llm|LLM]]은 진단을 선다형 응답에서 서술형, 손글씨, 대화형 작업으로 확장하여, 오류 뒤에 있는 구체적 [[misconceptions|오개념]]을 식별합니다(예: 옳은 답이 결함 있는 추론을 숨기는 "정답의 덫"). [[xie-hillm-cd-2026|HiLLM-CD]]는 자동 개념 트리 구성과 계층적 숙련도 추론에 LLM을 사용하여 진단과 추적을 잇습니다. [[privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026|Boyapati 외(2026)]]는 이를 더 밀어 여러 상용 LLM API에 걸쳐 ε-로컬 차등 프라이버시로 진단을 연합하여, 어떤 모형도 원시 학생 데이터를 보지 않고도 정확하고 프라이버시를 보존하는 진단이 실행 가능함을 보여 줍니다.
- **진단을 되먹임과 분리하는 것은 설계 원칙이다.** LLM 튜터는 정확한 단계를 믿을 만하게 확인하지만 유효한 추론을 과도하게 거부하고 오류를 과도하게 승인합니다 — 그리고 정확한 진단이 실행 가능한 [[feedback|피드백]]을 믿을 만하게 산출하지는 않습니다. 따라서 ITS 설계는 진단 구성요소를 되먹임/[[scaffolding|스캐폴딩]] 구성요소와 분리해야 합니다([[yasir-llm-tutoring-agents-2026|Yasir 외, 2026]]).

## 연결

인지 진단은 [[knowledge-tracing|지식 추적]], [[student-modeling|학습자 모델링과 적응형 수업]], [[educational-measurement|교육 측정]], [[assessment|평가]]에 연결됩니다. 그 통찰은 [[intelligent-tutoring|지능형 튜터링]]과 [[adaptive-learning|적응 학습]]에 공급되고, LLM 시대의 작업은 그것을 [[intelligent-tutoring|AI 교습]]의 오개념 식별과 연결합니다.

## 실천을 위한 함의

**교수자를 위하여**

- 시스템의 진단을 판결이 아니라 점검할 가설로 다루십시오. 지식 상태 진단은 그것을 위해 훈련된 계열에서도 가장 약한 능력이었습니다.
- 진단이 실행할 수 있는 구인의 이름을 붙이는지 물으십시오. 여러분의 프로그램에 매핑되는 성과 수준 진단은 세밀한 오개념 라벨보다 유용한 경우가 많습니다.
- 여러분의 교과에 규칙이 있다면, 변환 기반 발견이 예상하지 못한 오류 패턴을 찾아낼 것으로 기대하십시오. 발견된 248개 군집은 손으로 만든 목록이 불완전하다는 증거입니다.

**개발자를 위하여**

- 양방향을 모두 계측하십시오. 틀린 답을 알아보는 것과 옳은 답을 만들어 내는 것입니다. 95.2%의 풀이 회복 수치는 생성이 쉬운 절반이고 실패 양식은 인식에 있다는 것을 시사합니다.
- 영역 구조가 허락한다면 정적 목록보다 발견을 선호하고, 참조 집합에 대비한 커버리지를 보고하여 비교가 읽히게 하십시오.
- 진단 점수가 어떤 구인을 측정하는지, 그리고 그것을 만들어 낸 신호와 독립적으로 어떻게 검증되었는지를 밝히지 않은 채 점수를 내보내지 마십시오.

## 흔한 오해

- **"진단은 모형에게 이미 해결된 능력입니다."** [[omniedu-open-educational-foundation-models-2026|OmniEdu(Liang et al., 2026)]]는 진단적 추론을 개방형 4B/9B/27B 계열의 네 가지 능력 중 하나로 감독했고, **지식 상태 진단은 그중 가장 약한** 것으로 남았습니다. 진단은 다른 능력들을 만들어 낸 훈련에 저항한 능력입니다.
- **"모형이 학생 오류를 시뮬레이션할 수 있으므로 진단도 할 수 있습니다."** 병목은 그 반대입니다. 모형은 **오답 추적의 95.2%에서 풀이를 구성**했고 특정 Eedi 오개념을 **0.92 정확도**로 시뮬레이션했지만, 모형을 제한한 것은 오류 시뮬레이션이 아니라 **정답 풀이의 제공**이었습니다. 그럴듯한 오답을 생성하는 것이 그것을 알아보는 것보다 쉽습니다.
- **"진단에는 손으로 만든 오개념 목록이 필요합니다."** 정답과 오답 명제 논리 정식화 **6,106쌍**에서 한 작업 흐름은 **5,156쌍(84.44%)을 설명하는 248개의 변환 군집**을 발견했고, 참조 집합의 손으로 고른 실수는 **4,370개(71.57%)**에 그쳤습니다. 발견은 전문가 큐레이션과 같거나 능가했고 양상 논리로도 전이되었으므로, 목록은 출발점이지 상한이 아닙니다.
- **"진단은 오개념의 이름을 붙일 때만 유용합니다."** 학습자가 어떤 강의 성과를 달성했는지 진단하는 일은 성과를 지식 개념으로 다루고, 전문가 검증된 친화 매핑을 통해 개념 관계를 공급합니다. 성과 기반 프로그램에는 그것이 더 실행 가능한 단위입니다. 더 거칠더라도 그렇습니다.

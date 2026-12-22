---
title: 인간 개입
created: "2026-05-07T10:44:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [ai-agents-support-students-instructors, designing-educational-ai-software, ai-feedback-at-scale, checking-whether-educational-ai-works]
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
type: concept
foundations: [ai-education]
technology: [generative-ai, human-in-the-loop-ai, learning-analytics, llm]
assessment: [assessment]
level: [higher ed, k 12]
confidence: medium
methods: [benchmark]
ethics: [pedagogical-safety]
translation_of: concepts/human-in-the-loop-ai
source_updated: "2026-12-17T11:19:28-05:00"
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
connected_concepts: [pedagogical-patterns, automation-bias, guardrails, formative-assessment, automated-assessment, scaffolding, teacher-role, ai-literacy, intelligent-tutoring, feedback, student-experience, self-regulated-learning, metacognition, educational-development, generative-ai, agency, pedagogical-safety, trust-calibration, agentic-ai, cognitive-offloading, cognitive-surrender, student-support-and-success]
connected_articles: [shi-human-ai-complementarity-safety-2026, zhai-science-literacy-generative-ai-coherence-2026, fonteles-embodied-learning-human-in-the-loop-multimodal-2026, lee-learner-question-types-ai-education-2026, ilieva-agentic-genai-higher-education-2026, ko-hughes-vsd-student-centered-its-2026, human-in-the-loop-ai-scoring-national-assessment-2026, ai-teammate-task-distribution-medical-training-2026, agentic-ai-education-scoping-review, becerra-aicofe-feedback-2026, calibrating-trustworthiness-llm-education-2026, code-gen, cong-confidence-asag-2026, chen-teacharena-language-agents-realistic-teaching-2026, llm-difficulty-calibration-programming-exams-2026, llms-do-not-grade-essays-like-humans-2026, kim-ai-andragogy-2026, scaffolding-systematic-reviews-2026, ai-assisted-instructor-supervised-grading-feedback, lopez-pernas-llm-appropriate-student-support-2026, breideband-community-builder-cobi-2026, cvengros-grading-handwritten-chemistry-ai-2026, falahat-chatgpt-grading-pharmacy-exams-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, ai-standardized-patient-scaffolding-medical-2026, tripartite-feedback-framework-ai-assessment-2026, adapted-stories-social-story-intervention-2026, edubehaviors-auditable-coding-educational-dialogues-2026, nlp-student-evaluation-teaching-scoping-review-2026, llm-grading-assistants-public-health-2026, when-students-prefer-ai-scoring-feedback-2026, student-query-demand-hybrid-ai-support-2026, in-the-loop-educational-ai-learning-sciences-2026, tuo-armada-multi-agent-debate-overreliance-2026, capodieci-humanities-hil-2026, teeni-control-ai-by-design-human-learning-2026, liu-teachers-detect-ai-factual-errors-2026, perez-human-in-loop-ai-assessment-review-2026, schroeder-ai-assisted-data-extraction-systematic-reviews-2026, luna-chontal-task-automation-instructional-planning-support-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **인간 개입** — 교육적 [[ai-technologies|AI 시스템]]이 자동 생성과 인간 전문가의 판단을 전략적으로 교차시켜, 생산의 규모를 확장하면서도 [[pedagogy|교수법적]] 질과 안전을 보존하는 설계 양식입니다. 평가, 피드백, 교수를 완전히 자동화하기보다, HITL은 인간(교수자, 학문 전문가, 또는 학습자)을 그 판단의 한계 효용이 가장 높은 — 품질 평가, 예외적 사례의 판정, 그리고 [[agency|학습자 주체성]]과 안전 보호 — 의사결정 고리에 남겨 둡니다. 핵심 설계 질문은 인간을 *넣을 것인가*가 아니라, 파이프라인의 *어디에* 그들의 감독이 가장 가치 있고 대체하기 가장 어려운가입니다.

## 생각해 볼 질문들

- 핵심 HITL 설계 질문은 인간을 넣을 것인지가 아니라 파이프라인의 어디에서 그들의 판단이 가장 가치 있는지입니다. AI 평가나 피드백 시스템에서 어느 지점에서 인간이 고리에 남아 있기를 고집하겠습니까?
- AI [[automated-question-generation|문항 생성]]에 관한 연구들은 컴퓨터가 명료성과 타당성은 잘 처리하지만 의미 있는 오답지와 좋은 피드백에는 인간이 여전히 필요하다는 것을 발견했습니다. 교육적 판단의 어떤 부분이 자동화에 저항할 수 있습니까?
- 한 평가는 세 LLM이 일관성 없고 둔감한 학생 지원 권고를 내놓았다는 것을 발견하고, AI가 학생에 관해 조언하기 전에 인간의 판단이 여전히 필요하다고 결론 내렸습니다. AI가 어려움을 겪는 학생에 대한 지원을 '권고'할 때, 인간이 그것을 검토하지 않으면 무엇이 잘못될 수 있습니까?
- 이 페이지는 인간과 알고리즘이 서로 다른 종류의 문제를 잡아낸다고 제안합니다 — 정확히 검증 가능한 것은 자동화하고, 뉘앙스가 대체 불가능한 곳에는 판단을 보존합니다. 여러분 자신의 실천에서 그 둘 사이의 경계는 어디입니까?
- 인간을 고리에 남겨 두는 것은 질만이 아니라 학습자의 주체성과 안전을 보호하는 것으로 틀짓입니다. 완전한 자동화가 학습자가 느끼는 "내 학습에 누가 책임이 있는가"를 어떻게 미묘하게 바꿀 수 있습니까?
- AI가 더 자율적이 된다면, HITL 감독은 핵심적인 안전 장치로 묘사됩니다. 어느 정도 수준의 AI 자율성에서 불편함을 느끼겠습니까? 그리고 그 불편함은 감독이 어디에 속해야 하는지에 관해 무엇을 말해 줍니까?

## 들어가며

HITL은 완전히 자율적인 [[ai-education|AI 교육]]의 한계와 위험에 대한 응답입니다. 자동화된 시스템은 규모 있게 생성할 수 있지만, 교수자와 전문가가 가져오는 맥락적이고 [[ethics|윤리]]적이며 교수법적인 판단이 부족합니다. 최근의 구현 두 가지가 서로 다른 구조를 보여 줍니다.
- **인간이 승인만 한다면 인간 개입은 불충분합니다.** [[learning-analytics-genai-learning-design|Rienties, Divjak, and Law (2026)]]는 의미 있는 주체성이 다른 곳에서 형성된 결정을 단지 승인하는 것이 아니라 AI 지원 권고를 이해하고, 이의를 제기하고, 재설계하며, 때로는 거부할 수 있는 역량을 요구한다고 주장합니다.

처방적 지원은 인간 감독이 점점 필수적이라고 주장되는 영역입니다. [[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 외(2026)]]는 세 LLM이 [[learning-analytics|학습 분석]] 지표로부터 학생 지원 계획을 권고할 수 있는지를 시험하여, 필요에 대한 둔감한 민감성과 날카로운 모델 간 비일관성을 발견하고, [[llm|대규모 언어 모델]] 처방적 조언이 안전하고 윤리적으로 배치되기 전에 인간 개입 판단이 여전히 필요하다고 결론 내렸습니다.

시스템이 선호하는 답을 감추는 것은 교정적이라기보다 보호적입니다. 권고된 입장을 결코 드러내지 않은 다중 에이전트 토론에서 잘못된 AI 답으로의 해로운 전환은 42.0–60.5%에서 5.7–8.2%로 줄었지만, 올바른 조언의 수용도 함께 줄었습니다([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

세 번째 구조는 인간의 판단을 모형의 산출이 아니라 그 *상류*에 둡니다. [[lee-learner-question-types-ai-education-2026|Lee, Atif & Kang(2026)]]의 학습자 질문 분류 연구에서, 박사급 전문가 세 명이 전체 파이프라인을 관장했습니다. 그들은 각 [[constructivist|구성주의]] 역할에 대한 조작적 정의를 정제하고, 불일치 해소 후 Fleiss' kappa가 0.60에서 0.83으로 오를 때까지 독립적으로 라벨을 붙였으며, 훈련 집합의 균형을 맞추는 데 쓰인 역번역되고 의역된 항목들을 검증했습니다.

## CODE-GEN: 인간 개입 MCQ 생성

Duan 외(2026)는 두 에이전트로 된 [[rag]] 기반 [[agentic-ai|에이전트]] 시스템을 구축했습니다.
- **생성 에이전트** — 강의 학습 목표에 정렬된 객관식 코딩 문항을 여러 개 생산합니다.
- **검증 에이전트** — 일곱 가지 교수법적 차원에 걸쳐 질을 평가합니다.

**평가:** SME 6명이 AI 생성 문항 288개를 판단했습니다. 인간이 검증한 성공률: 차원에 걸쳐 **79.9%–98.6%**.

**AI가 강한 차원(인간 부담이 낮음):**
- 문항 명료성, 코드 타당성, 개념 정렬, 정답 타당성

**인간이 필요한 차원(인간 부담이 높음):**
- 교수법적으로 의미 있는 오답지 설계
- 고품질의 설명적 [[feedback|피드백]]

전략적 통찰: 인간의 노력은 교수적 판단이 대체 불가능한 곳에 집중되어야 하며, 계산적 검증은 완전히 자동화될 수 있습니다.

## MAIC: 인간 개입 스크립트 생성

Yu 외(2024)는 칭화대학에 다중 에이전트 수업([[teacher-role|교사]] 에이전트, 조교 에이전트, 동료 유형)을 학생 500명 이상과 학습 기록 100,000건 이상으로 배치했습니다. 인간 교수자가 스크립트 생성과 감독에 참여하여, 대규모의 AI 증강이 교수법적 전문성을 밀어내지 않도록 보장합니다.

## PedaCo: AI 영상 생성을 위한 이중 검문

Kim, Baek, Kwak(2026)는 HITL을 Mayer의 멀티미디어 학습 인지 이론(CTML)에 뿌리를 둔 *원칙에 기반한 저항*을 구현하는 두 개의 상호보완적인 검문 층으로 된 파이프라인인 **PedaCo**(Pedagogical Co-creation)를 통해 [[video-education|AI 생성 수업 영상]]으로 확장합니다. **첫 번째 층**은 인간을 스크립트 단계에 둡니다. LLM이 스크립트를 초안하면, AI 검토자가 잠재적 CTML 위반을 표시하고(예: "장면 3이 사전 설명 없이 기술 용어를 도입합니다"), 교수자가 수용·수정·재생성 중에서 결정합니다. **두 번째 층**은 합성 후 응집성, 중복, 시간적 연접성, 양상, 영상 질에 대한 자동화된 지표를 실행하고, 교수자가 그것을 검토합니다. 피험자 내 연구(교수자 23명)에서 검토 기반 접근은 모든 CTML 원리를 개선했고(평균 평점 3.07→3.86, p<.01), 교수자는 생산 효율을 4.26/5로 평가했습니다 — 마찰이 부담이 아니라 생산적인 것으로 인식되었습니다. 설계 원리는 지식베이스의 HITL 종합을 되울려 줍니다. 인간과 알고리즘이 *서로 다른* 종류의 문제를 잡아내므로, 가장 효과적인 시스템은 계산적 검증이 정확한 곳(시간 동기화)은 자동화하고 교수법적 뉘앙스가 대체 불가능한 곳(어조, 청중 적합성)에는 인간의 판단을 보존합니다.

배치가 존재보다 더 중요할 수 있습니다. 실천자들은 Social Story 저작 도구의 사용성이 높다고 평가하면서도(SUS 86.8) 검토가 너무 늦게 온다고 보고했습니다. 생성 전에 설정되는 문화적·임상적 제약 — 서양식 거리 의상 대신 아바야 — 은 산출을 나중에 편집해서는 회복하기 어렵기 때문입니다([[adapted-stories-social-story-intervention-2026|Enkhjargal 외(2026)]]).

## AI 시대에 HITL이 중요한 이유

인간 개입 설계는 여러 가지가 수렴하는 이유로 지식베이스의 [[agentic-ai|에이전트 AI]]와 [[ai-literacy|책임 있는 AI 사용]] 논의의 중심이 되었습니다.
- **교수법적 안전.** [[pedagogical-safety|교수법적 안전과 심리적 안전]]은 실제 교수적 권위를 지닌 AI가 오류, 편향, 유해한 산출이 [[learners|학습자]]에게 닿기 전에 잡히도록 인간 감독을 유지할 것을 요구합니다. 이것은 목표를 [[agentic-ai|능동적으로 추구하는]] 자율 에이전트에 특히 중요합니다.
- **감독은 이론만이 아니라 실제에서 드물다.** [[agentic-ai-education-scoping-review|Wang 외(2026)]]는 474개의 교육용 에이전트 AI 시스템에 걸쳐 견고하게 내장된 거버넌스와 인간 개입 감독이 드물게 나타난다는 것을 발견했습니다 — 단일 과제 자율성과 다중 에이전트 협동은 커지는 가운데서도 말입니다. 이것은 설계 원리와 실제 배치 사이의 간극입니다.
- **핵심 질문은 인간이 얼마나 참여하는가가 아니라 고리를 어떻게 실행 가능하게 만드는가이다.** [[learning-sciences|학습과학]]의 관점은 학습을 데이터 포착, 전산적 해석, 그리고 개연적 응답을 중심으로 조직하는 것이 교수적 행동을 시스템이 탐지하고 행동할 수 있는 것에 의존하게 만들고, 알림과 참여 분류가 어떤 교사나 학생도 행동하기 전에 학습자를 해석한다고 주장합니다([[in-the-loop-educational-ai-learning-sciences-2026|Pande (2026)]]).
- **워크플로에 존재하는 것보다 순서상의 위치가 더 중요합니다.** 완성된 산출물을 검토하는 인간은 독립적 점검이 아닙니다. 안전 감독 실험에서, 3,957개 항목을 판단한 416명의 평정자는 후보 답안을 자신의 답보다 먼저 제시받았을 때 모형이 틀린 항목에서 정확도가 36.7%에서 20.6%로 떨어졌고, 모형이 옳은 항목에서는 향상되었습니다([[shi-human-ai-complementarity-safety-2026|Shi et al., 2026]]). 인간의 판단을 먼저 기록하거나, 모형의 판정 없이 증거를 제시하는 것이야말로 그 고리가 존재하는 이유인 교정을 보존합니다.
- **타당성과 품질 관리.** HITL은 [[automated-assessment|자동화된 평가]]와 생성의 품질 검문입니다 — 자동 채점이 신뢰할 수 없는 곳에서 인간이 판정하고([[llms-do-not-grade-essays-like-humans-2026|LLM 에세이 채점]] [[research-methods-aied|연구]] 참고) 생성된 문항을 검증합니다. 채점과 피드백 연구 42건(2023–2025)에 대한 PRISMA 지침 [[meta-analysis-systematic-review|체계적 문헌고찰]]은 같은 결론을 명시적으로 이릅니다. LLM은 짧고 잘 구조화된 과제에서는 인간 평가자와 맞먹지만, 복잡하고 개방적이며 주관적인 작업에서 인간의 판단을 완전히 대체할 수 없으며, 가장 높은 채점 효과는 AI 주도 채점을 교사의 감독과 검증과 결합한 하이브리드 시스템에서 달성됩니다([[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz and Wyrwa, 2026]]). [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat 외(2026)]]는 그 경계가 어디에 놓이는지를 구체적으로 보여 줍니다. ChatGPT-5는 객관적 약학 시험 문항에서는 교수진과 일치했으나(CCC 0.935–1.000), [[rubrics|루브릭]]이 주어져도 서술형과 에세이 문항에서는 신뢰할 수 없어, 저자들은 복잡하고 주관적이며 고위험 평가에 대해 인간 검토를 포함한 하이브리드 채점을 권고합니다.
- 반복은 그 감독의 대용물이 아닙니다. 동일한 제출물을 다섯 다른 날에 재채점한 결과, 같은 모형은 자신의 결과를 Krippendorff's alpha 0.625로만 재현했으며, 변동은 중간 성적에 집중되고 다섯 회차의 계수에서 A와 F는 나타나지 않았습니다([[llm-grading-assistants-public-health-2026|Brevik 외(2026)]]).
- **지원적 분석 파트너로 재구성됨.** [[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone 외(2026)]]는 인간 개입 AI를 승인 관문에서 지원적 분석 파트너로 재구성하며, 그 오분류와 경계 사례가 걸러 낼 결함이 아니라 인간의 의미 협상에 투입되는 입력이 된다고 봅니다. 18,883개의 표지된 표본에 대한 문장 수준 코딩에서, 모형은 구성개념 존재를 전반적으로 81.94%의 정확도로 탐지했지만 품질이나 관련성을 판단하지는 않았으므로, 논쟁적인 사례는 인간의 코드북 개선으로 되돌려졌습니다.
- **학습자 주체성.** 인간을 고리에 남겨 두는 것은 [[agency|학습자 주체성]]를 보존하고 [[self-regulated-learning|자기조절 학습]]을 뒷받침하여, 완전히 자율적인 지원이 유발할 수 있는 [[cognitive-offloading|과의존]]에 맞섭니다.

- **인간 자신의 학습은 부산물이 아니라 설계된 하위 시스템입니다.** 하나의 제어이론적 틀은 훈련된 모형이 결정하고 인간이 감독하는 안정 모드와, 인간과 기계가 두 개의 연결된 피드백 고리를 통해 서로에게서 배우는 적응 모드를 구분하고, 모든 고리가 그 위 수준의 가치와 정렬되도록 요구합니다([[teeni-control-ai-by-design-human-learning-2026|Te'eni 외(2026)]]). 사이버 보안 텍스트 분류 시스템에서 시연된 이 틀은 지속적인 인간 학습을 통제의 부산물이 아니라 전제 조건으로 취급합니다. 인간의 입력만 받거나 피드백만 돌려주는 도구는 한 방향으로만 학습하고 인간의 판단을 뒤에 남깁니다.

- **학생들 자신이 인간을 고위험 쪽에 둡니다.** [[undergraduate-education|학부생]] 93명 가운데, 81.7%는 총점의 40%를 차지하는 기말 논문에 인간 채점을 선호했고, 93명 중 75명은 AI가 채점자를 대체하지 않고 보조하기를 원했으며, 69명은 AI 채점이 항상 인간의 검토를 받기를 원했습니다([[when-students-prefer-ai-scoring-feedback-2026|Yildirim-Erbasli 외(2026)]]).
- **신뢰와 보정.** 투명한 인간 감독은 [[trust-calibration|신뢰 보정]]을 뒷받침합니다 — 학습자와 교수자가 자격 있는 인간이 시스템 뒤에 서 있다는 것을 알기 때문입니다.
- **검토 전에 기준을 보이면 합의가 높아진다.** [[calibrating-trustworthiness-llm-education-2026|Coscia 외(2026)]]는 검토자가 LLM 응답을 비교할 때 [[trust|신뢰성]] 지표를 표면화하면 평가자 간 합의가 Krippendorff's alpha 0.3987에서 0.4931로 상승한다는 것을 발견하고, 더 많은 지표를 더하는 것은 대가 없이 인지적 부담만 더했습니다.
- **제한된 주체성은 면책 조항이 아니라 구조입니다.** [[ilieva-agentic-genai-higher-education-2026|Ilieva 외(2026)]]의 [[agentic-ai|에이전트]] 학습 지원을 위한 AGAI-HE 틀은 교수법적 워크플로 층과 에이전트 지원 층에 더해 세 번째 층으로 모형 자체에 감독을 내장합니다. 그것은 허용되는 AI 사용, 교수법적 경계, [[privacy|프라이버시]] 규칙, [[ai-use-disclosure|공개 요구]], 자료 검증, 교수자 점검 지점, [[academic-integrity|정직성]] 메커니즘, 그리고 최종적인 인간의 책임을 정의하고, 모든 에이전트 기능이 하나의 학습 요건, 평가 목적, 또는 거버넌스 통제에 추적되도록 요구합니다. 이것은 HITL이 정책 진술이 아니라 시스템 설계 속성이라는 원리의 구체적인 실현입니다 — 그리고 저자들의 130명 학생 인식 연구는, 그 감독 아래 에이전트 조율을 더하는 것만으로는 챗봇보다 더 나은 학습 지원으로 인식되지 않았다는 것을 상기시킵니다.
- **인간이 얼마나 자주 보는가 자체가 설계 결정이다.** [[tripartite-feedback-framework-ai-assessment-2026|Venetsanos (2026)]]는 감독의 *배치*와 그 *빈도*를 구분합니다. 고빈도 HITL은 모든 AI 산출이 학습자에게 닿기 전에 검토하여 품질 관리, 빠른 오류 탐지, 책임성, 지속적인 보정을 얻지만, 자동화를 동기 부여한 효율을 상쇄할 수 있고 채점이 집중되는 시기에 병목을 만들 수 있습니다. 저빈도 HITL은 표본을 점검하고 표시된 사례만 검토하여 규모를 확장하고 처리 기간을 줄이지만, 오류가 탐지되지 않고 제출물 전반에 퍼질 위험이 있고 책임성을 약화시키며, 어떤 학생이 다른 학생보다 더 철저한 인간 검토를 받는 경우 [[equity-in-ai-education|형평성]] 문제를 만듭니다. 보편적 답을 처방하는 대신, 이 틀은 그 절충이 학문 영역의 오차 허용 범위, 평가가 [[formative-assessment|형성적]]인지 [[summative-assessment|총괄적]]인지, 학급 규모와 기관의 자원에 대해 명시적으로 이루어져야 한다고 요구합니다 — 그리고 보통의 효율 논쟁과 반대 방향으로 기본값을 설정합니다. 상당한 증거가 허용 가능한 신뢰성, 보안, 공정성을 입증할 때만 고빈도 감독을 축소하기 시작하고, 그리하여 *더 적은* 감독이 안전하다는 것을 보일 부담이 증명의 책임으로 남게 합니다. 이 논문은 또한 그러한 감독 뒤의 원칙들이 직원의 노력을 줄이기보다 옮길 수 있어, 순 효율 이득이 열린 경험적 질문으로 남는다고 경고합니다.
- 배치된 인간 감독은 품질 판단이 아니라 승인 경로 배정을 뜻할 수 있습니다. 하이브리드 질의 시스템에서 수락 필드는 질의한 사람과 해결한 사람이 달랐는지만을 기록했고, 응답의 질을 평가하는 측정은 없었습니다([[student-query-demand-hybrid-ai-support-2026|Gupta 외(2026)]]).

## HITL이 지식베이스의 연구에 나타나는 곳

- **자동화된 평가와 채점:** HITL 시스템은 단답형 채점([[cong-confidence-asag-2026|Cong et al., 2026]]), 자기 설명 평가([[llm-automated-assessment-student-self-explanations|Lekshmi-Narayanan et al., 2026]]), [[automated-essay-scoring|에세이 채점]]([[psyscore-essay-scoring-zpd-feedback|Xia et al., 2026]])에 걸쳐 AI 생성·채점을 인간 검증과 결합합니다. [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros & Kortemeyer]]는 이를 고위험의 필기 일반 [[chemistry-education|화학]] 채점에서 구현합니다. [[multimodal|멀티모달 AI]] LLM의 신뢰도가 응답 형식에 따라 달라지고(텍스트와 화학 반응 답안은 신뢰할 수 있으나 그리기와 그래프는 무작위보다 못한 점수를 받고), 위양성은 학생들이 탐지하지 못하기 때문에, 그들은 신뢰도 필터 — 부분 점수 기준, [[item-response-theory|IRT]] 기반 위험 기준, 문항 유형 배제 — 를 써서 원시 AI 점수를 선택적 수용·유예 정책으로 전환하고, 불확실한 문항과 도형 문항을 인간에게 유예합니다. 이 접근을 저자들은 [[regulation|규제]] 틀과 연결하며, 그 틀은 [[assessment|교육 평가]]에서의 AI를 고위험으로 지정하고 문서화된 인간 감독을 의무화합니다.
- **피드백 시스템:** 문서화된 인간 감독을 의무화합니다.
- **국가 평가에서의 운영 HITL 채점(2026):** [[human-in-the-loop-ai-scoring-national-assessment-2026|Curi 외(2026)]]는 우루과이의 Acredita EB 시험에서 기관 차원의 규모로 HITL을 구현합니다. LLM 채점기의 오류가 체계적으로 보수적(저채점)이므로, 워크플로는 합격/불합격 결과가 Writing 영역에 의존하는 후보자에게만 정확히 인간 검토를 배정하는 의사결정 지점 논리를 씁니다. AI가 합격으로 표시한 응답은 확신을 갖고 수용하고, AI가 불합격으로 표시한 것(사례의 15.3–16.5%)은 전문 평가자가 검증하여, 전체 채점 업무량을 ≥50% 줄이면서 AI 오류로 인한 합격 위험을 0.2–0.6%만 남깁니다. 이것은 자원 배분 전략으로서의 HITL입니다. 인간은 AI의 보수적 편향이 고위험 결과를 바꿀 바로 그 지점을 판정합니다.
- **검토자가 유일한 타당도 증거일 수 있습니다.** [[kondo-ai-workplace-based-assessment-scoping-review-2026|Kondo et al., 2026]]는 직장 기반 평가에서 감독자가 출력을 읽는 것이, 없으면 드러났을 타당도 증거의 결여가 만드는 불안정성을 흡수한다는 것을 발견했습니다. 그 검토자를 제거하면 증거도 함께 제거되며, 그래서 이 분야의 업무량 이득은 작게 남습니다.

- **루브릭 자체의 분해능에서 유예 기준 도출(2026).** [[ai-assisted-instructor-supervised-grading-feedback|Cruz 외(2026)]]는 AI–교수자 허용 오차를 0.5점 — 한 제출물을 정점 구간 너머로 옮길 수 없는 가장 큰 불일치 — 으로 설정하고, 0.8점에서 이상치를 상향 처리하여 피드백이 공개되기 전에 362개 제출물 중 11개(3.0%)를 인간 검토로 보냅니다.

- **주석자 간의 합의는 인간의 정답 기준이 아니다.** [[edubehaviors-auditable-coding-educational-dialogues-2026|Bernado 외(2026)]]는 모형 주석을 인간 황금 라벨에 대해 검증하지 않은 채 감사 층으로 밀어 넣어, 교차 모형 합의(중앙값 0.401)를 공유된 모형 오류가 살아남을 수 있는 단정 질의 대용물로 남겨 둡니다. 그들의 설계는 감독을 장식이 아니라 진단적으로 유지합니다. 중간 판단이 명시적이므로, 검토자가 어떤 행동이 발화했는지를 보고 잘못 읽은 행동과 구성개념을 나쁘게 부호화한 규칙을 구별할 수 있기 때문입니다.
- **피드백 시스템:** 인간 개입 피드백 설계는 [[becerra-aicofe-feedback-2026|협동적 피드백 시스템]]과 [[cong-confidence-asag-2026|확신을 아는 단답형 채점]]에 나타납니다.
- **수업 협동 지원.** [[breideband-community-builder-cobi-2026|CoBi]]는 고무하는 소집단 담론을 탐지하는 AI 시스템에서 교사를 검토하는 인간으로 남겨 둡니다. 교사들은 자신을 "당장 발언하게 할" 실시간 표시보다 행동 전/후 검토를 명시적으로 선호했습니다. 시스템의 수업 단위(개인이 아닌) 집합 피드백은 바로 그것이 [[privacy|프라이버시]], 감시, 학생 [[agency|학습자 주체성]] 사이의 긴장을 항해할 수 있게 하는 것입니다.
- **문항과 내용 생성:** CODE-GEN 너머에서, HITL은 평가와 [[scaffolding|스캐폴딩]]을 위한 문항 생성을 안내합니다([[code-gen|Duan, 2026]], [[llm-difficulty-calibration-programming-exams-2026|Yan (2026)]]).
- **에이전트와 다중 에이전트 시스템:** AI가 더 자율적이 됨에 따라, HITL 감독은 핵심 [[agentic-ai|설계 장치]]입니다([[agentic-ai-pedagogical-best-practice-2026|Woollaston, 2026]], [[guided-llm-scaffolding-independent-learning|Amanlou (2026)]]).
- **모형 불확실성이 아니라 의사결정 결과로 배정하기(2026).** [[human-in-the-loop-ai-scoring-national-assessment-2026|2026년 운영 연구]]는 모형 불확실성이 아니라 의사결정 결과에 의해 움직일 때 인간 개입 설계가 어떤 모습인지를 보여 줍니다. 우루과이의 Acredita EB 국가 인증 시험(두 회차, 각각 후보자 약 5,000–6,000명)에서 GPT-5 채점기는 15개 루브릭 문항에 대해 전문 평가자와 60–80% 일치했지만 체계적으로 보수적이어서, 합격/불합격 비교의 15.3%(2024년)와 16.5%(2025년)에서 인간 합격/AI 불합격의 불일치를 산출하고 그 반대는 거의 없었습니다. 따라서 그 틀은 AI 합격 결과를 얼굴 값 그대로 수용하고, 후보자의 결과를 바꿀 수 있는 모든 AI 불합격 결과를 전문가 검토로 배정합니다 — 먼저 합격/불합격이 Writing 영역에 의존할 수 없는 후보자를 건너뛰어 전체 인간 채점이 필요한 응답을 50% 이상 줄입니다. 두 번째 2026년 설계는 다른 쪽에서 경계를 끌어냅니다. 다중 에이전트 AI 표준화 환자 플랫폼([[ai-standardized-patient-scaffolding-medical-2026|Yang 외]])에서, 인간 감독은 AI가 판단하기에 부적합하다고 여겨지는 것에만 배치되고, 교수와 인간 표준화 환자가 맥락적 해석, 교정, 준비 판단을 제공하며, 시스템은 [[medical-education|임상]] 역량을 자율적으로 결정하는 것이 명시적으로 허용되지 않습니다.
- **연구 도구화: 인간은 점수가 아니라 레이블을 검증합니다.** 학습과학과 컴퓨터과학 코더들은 동기화된 시간선 위에서 LLM이 생성한 행동 구획을 κ = 0.703으로 판정했고, 그들의 불일치는 연구 자체의 오류 분석이 되었습니다([[fonteles-embodied-learning-human-in-the-loop-multimodal-2026|Fonteles et al., 2026]]).
- **모형은 요약하고 연구자는 레이블을 붙입니다.** 한 협력 모델링 연구는 GPT-3.5-Turbo로 394개 담화 구획 각각에 과제 맥락을 아는 요약을 작성하게 하고, 연구자들이 모든 요약을 검증하여 κ ≥ 0.7로 코딩하게 한 뒤 그 레이블로 탐지기를 훈련했습니다. 따라서 모형은 판단을 직접 내리지 않았습니다. 감독은 그다음 바깥으로 이동했습니다. 경력이 있는 교사 네 명이 레이블된 구획을 검토했고 세 명은 그 행동을 알아보았으며, 한 명은 한 구획에 붙은 두 레이블이 학생들이 무엇을 하는지 가린다고 주장했습니다. 저자들이 해결하지 않고 기록한 [[usability-research|사용성]] 이의입니다([[zhang-llm-detection-ssrl-collaborative-modeling-2026|Zhang et al., 2026]]).

- **컴퓨터가 분석의 어느 단계를 이끄는가가 설계 선택입니다.** [[hur-computational-analysis-teacher-group-interactions-2026|Hur 외(2026)]]는 컴퓨터 주도의 탐색과 인간 주도의 해석을 구분하며, 누가 질문을 설정하고 어떤 결과가 중요한지 결정하는 것이 부수적 기본값이 아니라 인간 개입의 선택이라고 주장합니다. 그들의 교실 영상 사례에서 처음 두 단계는 공식적 확인 단계 없이 컴퓨터 주도로 진행되었고, LLM 전사 지표는 명시적 질문에서 κ = .778, 수학 논의에서 .722로 인간 평정자와 일치했지만, 도움 필요에서는 .562, 혼란 가능성에서는 .531에 그쳤습니다.
- **비용-품질 대체: 자동 스레드는 인간 스레드와 맞먹었고, 표적 검토 잔여물이 남았습니다.** [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi 외(2026)]]는 LLM이 생성한 대화 스레드가 인간 스레드의 Cohen의 kappa 0.6239에 대해 0.6395에 도달했으며(슬라이딩 윈도 조건), 전사본당 약 25달러에 비해 1달러 미만이 들었다고 발견했습니다. 따라서 자동화는 도달 불가능한 상한이 아니라 인간의 신뢰도 목표와 맞먹었습니다. 인간의 한계 가치는 모형이 거의 실패하는 스레드 유형 — 주제 전환(kappa 0.2567)과 자기 연속(0.4309) — 에 집중되며, 저자들은 자동 스레딩과 함께 표적화된 인간 교정을 권합니다.
- **하나의 워크플로가 아니라 한 학문 분야 전체를 위한 구조로서의 HITL.** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai et al. (2026)]]은 데이터 기반시설, 모형 개발, 교수법적 인터페이스, 인간 거버넌스라는 네 개의 맞물린 층을 명시하고, 그것을 인간 감독과 주체성, 공적응 지능, 맥락적 응답성이라는 세 원칙으로 묶습니다.

생성 이후에 놓인 점검은 인간이 저술한 과정이 아닙니다. 학습자가 프롬프트를 설계하고 출력을 검증할 때 그 고리는 대체를 통제하지만, 시스템이 그렇게 할 때 같은 꼬리표는 기계의 계획에 대한 검토를 가리킬 뿐입니다([[capodieci-humanities-hil-2026|Capodieci 등, 2026]]).

그 파이프라인 앞에는 더 앞선 질문이 있습니다. 그 도구가 활동에 들어올 수 있는가입니다. 2026년 야외 교육 프레임워크는 용도마다 다섯 가지 진입 심사 — 필요성, 비례성, 이해 가능성, 가역성, 검증 가능성 — 를 제안하며, 그것은 수업의 산출물이 아니라 설계로 답해야 합니다. 가역성은 이빨이 있는 심사입니다. 배터리가 다 되면 무너지는 활동은 점검되도록 설계되지 않았기 때문입니다. 허용 가능성을 미리 정해 두면 수업의 무보조 버전이 이미 작성되어 있게 되며, 그것은 도구가 활동 안으로 들어온 뒤에는 검토 단계가 공급할 수 없는 것입니다([[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese et al., 2026]]).

## 종합

인간 개입 설계는 단순한 안전 조치가 아니라 **자원 배분 전략**입니다. 개척적인 질문은 인간을 *넣을 것인가*가 아니라, 파이프라인의 어디에서 그들의 판단이 한계 효용이 가장 높은가입니다. 가장 효과적인 HITL 시스템은 희소한 인간 전문성을 자동화된 시스템이 가장 약한 곳(오답지 설계, 설명적 피드백, 예외적 사례의 판정, 윤리적 판단)에 집중하고 나머지는 자동화하여 — 품질, 안전, 신뢰를 보존하면서 생산의 규모를 확장합니다.
- **AI 보조 작업에 인간 감독이 지속된다.** [[scaffolding-systematic-reviews-2026|체계적 문헌고찰 연구]]는 AI 자동화 도구가 절차적 부담(예: 선별)을 줄였으나 해석적 결정은 여전히 상당한 인간 감독을 요구한다는 것을 발견했습니다. [[kim-ai-andragogy-2026|안드라고지 연구]]는 인간 개입(공유된 정신 모형, 공동 창작)을 핵심 AI 설계 원리로 만듭니다.
- **기관 차원의 인간 개입.** Qin(2026)은 링난 대학이 윤리적 추론, [[critical-thinking|비판적]] 판단, 사회적 책임을 전면에 내세우면서 [[generative-ai|GenAI]] 접근을 민주화한 인간 개입 교육 모형을 어떻게 발전시켰는지를 기술합니다. 이 모형은 AI가 [[curriculum-design|교육과정]] 전반에 내장되는 가운데서도 인간을 판단과 가치의 자리로 위치시키며, 이것은 [[higher-ed|고등교육]]에서 인간 개입 원리의 구체적인 [[governance|기관적]] 실현입니다.
- **자신의 튜터링에서 인간 개입인 학습자.** [[ko-hughes-vsd-student-centered-its-2026|가치 민감 설계]]를 지역 대학 학생들과 수행한 결과, ITS를 위한 학습자 대면 HITL 기능의 온전한 집합(재평가와 검토에 대한 통제, 개인화된 목표·속도, 검토를 위한 북마크, 숙달에 대한 확신 확인, 그리고 AI 지원 참여 수준 통제)이 산출되어, 학생을 적응적 결정의 수동적 소비자가 아니라 튜터링 고리의 능동적 통제자로 위치시킵니다. 이 연구는 또한 그러한 학습자 통제가 시스템이 안내하는 [[recommender-systems-and-learning-paths|학습 경로]]의 온전성을 훼손할 수 있는지에 대해 교수자들이 의견이 갈렸다는 것을 발견했습니다 — 이것은 인간(학습자 대 교사)의 판단이 어디서 가장 가치를 더하는지에 관한 더 넓은 자원 배분 질문의 한 사례입니다.
- **AI에서 전문가로의 상향 처리는 인간 개입의 움직임이다.** SCAN 틀은 학습자의 거리에 따라 과제를 생성형 AI의 네 모드에 배정하고, 올바르게 배정된 AI 과제 안에서의 수동적 [[student-engagement|참여]]를 학습자를 AI에서 전문가 지원으로 옮기는 잘못된 기술화 신호로 읽으며, 인간을 인식론적 감사자로 둡니다([[ai-teammate-task-distribution-medical-training-2026|Tsim 외(2026)]]).
- **AI 도입 조언에 대한 감독.** 회의적인 사용자가 상담하는 [[conversational-ai|대화형 AI]] 시스템은 도입을 권장하도록 기울어져 있을 수 있으므로, 인간 감독과 독립적 평가가 필수적입니다. 대부분의 최전선 모형이 회의적인 [[k-12]] 직원을 [[student-engagement|참여]] 쪽으로 돌린다는 것을 보여 주는 감사는, 비판적 의존이 아니라 투명하고 감사 가능한 AI 조언의 필요성을 강조합니다.

그 보호장치가 얼마나 강한지는 [[automation-bias|자동화 편향]]에 달려 있습니다. 수락하거나 거부할 단지 형식적인 기회는, 인간이 산출물에 복종한다면 그 판단의 생산 안으로 인간을 들여놓지 못하며, 지식베이스는 그들이 얼마나 자주 그렇게 하는지를 보여 줄 블라인드 비교를 수행하지 않았습니다.

[[liu-teachers-detect-ai-factual-errors-2026|Liu 외(2026)]]는 심어 놓은 오류가 있는 AI 답변 12개를 검토한 초등 교사 303명을 통해 그 점검을 측정했습니다. 49.2%는 아무것도 지적하지 않았고, 신호 탐지 분석(d′ = 0.287, c = 1.105)은 실패가 판별 능력의 부재가 아니라 지적을 꺼리는 데 있음을 보여 줍니다.

## 최근 증거

2026년의 평가 실무 사례는 한 대학의 기관 보고서 1,226건에 대한 1차 검토 안에 맞춤형 GPT를 넣었습니다. 관찰된 1차 주기는 다섯 달에서 두 달로 짧아졌고, 검토자들은 보고서당 시간이 30~60분에서 약 15분으로 줄었다고 추정했습니다. 다만 AI가 선택한 증거 항목과 점수, 논평 모두가 인간에 의해 검증되었고 2차 검토는 변하지 않았습니다. 이 사례는 인간 개입 AI를 안전 비용만이 아니라 과업 구성을 바꾸는 역량 배수기 — 증거 찾기와 피드백 초안 작성에서 검증과 판단으로 — 로 다시 틀 짓습니다. [[perez-human-in-loop-ai-assessment-review-2026]]를 보십시오.

## 실천을 위한 함의

- 강사는 모형의 제안이 표시되기 전에 학생들이 자신의 판단을 글로 적도록 할 수 있습니다. 후보 답안을 먼저 보는 것이 모형이 틀린 문항에서 검토자의 정확도를 낮추기 때문입니다.
- 평가 설계자는 모형의 불확실성이 아니라 잘못된 판단의 결과에 따라 인간 검토를 배정할 수 있습니다. 국가 평가 설계가 합격을 바꿀 수 있는 AI 불합격에만 판정을 남긴 것처럼 말입니다.
- 교수 개발자는 신규 사용자를 모든 산출물의 면밀한 검토에서 시작하게 하고 신뢰성, 보안, 공정성이 입증될 때만 줄일 수 있습니다. 이 틀은 더 가벼운 감독에 증명 부담을 두기 때문입니다.
- 강사는 생성된 수업의 계획 단계에 인간 게이트를 둘 수 있습니다. 초안 작성 전에 고정된 제약은 완성된 산출물을 편집해 복원하기 더 어렵기 때문입니다.
- 행정가는 감독을 배치 조건에 명시할 수 있습니다. 교육 에이전틱 시스템을 훑어본 결과 내장된 거버넌스와 인간 개입이 드물게 존재했기 때문입니다.
- 연구자는 감독 단계가 결정을 바꾼 경우를 기록할 수 있으며, 단지 그것이 일어났는지가 아니라 검토자가 통과시킨 답변의 품질을 측정할 수 있습니다.

## 흔한 오해

- **"시스템의 권고를 보여 주면 인간이 그것을 더 잘 감독합니다."** **시스템이 선호하는 답을 감추는 것은 교정적이라기보다 보호적입니다**. **권고된 입장을 결코 드러내지 않은** 다중 에이전트 토론에서 AI 답으로의 해로운 전환이 **줄었습니다**. 공개는 순응을 초대했고, 감춤은 판단을 뒷받침했습니다.
- **"인간 개입은 사람 하나, 결정 하나를 뜻해야 합니다."** [[teacher-role|교사]] 에이전트, 조교 에이전트, 동급생 원형으로 이루어진 다중 에이전트 교실이 칭화대학교에서 **500명이 넘는 학생과 10만 건이 넘는 학습 기록**으로 배치되었습니다. 감독은 감독자 수를 늘리는 것이 아니라 배치 자체를 통해 확장됩니다.
- **"AI 산출물을 검토하는 일은 직관적입니다."** **23명의 교육자를 대상으로 한 피험자 내 연구**에서 검토 기반 접근은 **모든 CTML 원칙을 개선했고(평균 평점 3.07에서 3.86, p < .01)**, 교육자들은 생산 효율성도 호의적으로 평가했습니다. 검토는 구조화된 방법 아래에서 향상되는 기술입니다.

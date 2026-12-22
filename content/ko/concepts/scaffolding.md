---
connected_resources: [onmicro-ai]
title: 스캐폴딩
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [designing-ai-into-learning, developing-ai-tutor, asynchronous-online-courses-ai, when-should-an-ai-tutor-help, introduce-and-fade-ai-assistance]
type: concept
foundations: [ai-literacy, cognitive-offloading]
pedagogy: [metacognition, sociocultural-learning, socratic-method, help-seeking]
technology: [intelligent-tutoring]
assessment: [feedback, evaluative-judgment]
confidence: high
translation_of: concepts/scaffolding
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
connected_concepts: [pedagogical-patterns, problem-based-learning, learning-by-teaching, sociocultural-learning, cognitive-offloading, feedback, ai-literacy, intelligent-tutoring, socratic-method, metacognition, adaptive-learning, learning-design, help-seeking, teacher-role, pedagogy, agentic-ai, productive-failure, cognitive-apprenticeship, evaluative-judgment, desirable-difficulties, prior-knowledge]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, ai-integration-instructional-design-collaboratory-2026, ai-literacy-tool-design-programming-education-2026, ai-standardized-patient-scaffolding-medical-2026, ai-supported-experimental-design-chemistry-2026, assistance-dilemma-rl-tutoring-2026, bondurant-shaughnessy-ai-pedagogies-practice-2026, brcic-effortless-trap-productive-struggle-2026, chen-automated-scoring-interpreting-self-regulated-learning-2026, concept-catalyst-engineering-scaffolds, correct-answer-trap-ai-tutor, critical-thinking-genai-scaffolding, cruz-structured-ai-tutoring-computer-architecture-2026, englmeier-ai-scaffolding-self-paced-learning-2025, etq-ai-conversational-teacher-training-2026, genai-cognitive-scaffold-geometric-reasoning-2026, guided-ai-tutor-impasse-resolution-2026, guided-llm-scaffolding-independent-learning, kim-ai-productive-failure-adult-2026, kozachek-orchestrating-scaffolding-agents-2026, kumar-genai-computing-education-systematic-review-2026, making-ai-tutoring-productive-mastery-math-2026, niu-genai-children-creative-thinking-cognitive-development-review-2026, preferred-scaffolding-ai-mathematical-modeling, preservice-teacher-agency-genai-design-learning-2026, puech-pedagogical-steering-llm-productive-failure-2025, rethinking-scaffolding-llm-tutors, scaffolding-critical-engagement-genai-minority-students, scaffolding-systematic-reviews-2026, scan-framework-task-assignment-generative-ai-2025, stone-gpt5-kinematics-sensemaking-2026, structured-genai-training-physics-problem-solving-rct-2026, substitution-to-scaffolding-ai-harm-cycle-2026, vega-baudrit-genai-university-chemistry-education-review-2026, veriforge-narrative-drafting-scaffolding-2026, wang-chatgpt-comments-video-learning-scaffolding-2026, yu-verification-without-criteria-2026, zhang-tutormoments-2026, zhu-adaptive-teaching-assistance-genai-big-data-2026, fan-human-first-scaffolding-diagnostic-2026, liu-xin-cai-genai-self-explanation-2026, saxena-scaffolding-questioning-mathematics-2026, wang-genai-chatbots-language-education-domain-comparison-2026, genai-chatbots-audience-awareness-writing-2027, liu-metaclass-metacognitive-coaching-srl-2026, pal-dice-intervention-necessity-tutoring-2026, melanou-scaffolded-genai-tutor-learning-processes-2026, yun-structured-genai-scaffolding-project-based-2026, faraon-learning-cannot-be-delegated-genai-2026, sag-pedagogical-scaffold-enhancing-english-foreign-2026, han-scaffolds-shifts-novice-instructional-designers-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **스캐폴딩** — [[learners|학습자]]가 아직 혼자서는 완수하지 못하는 과제를 해낼 수 있도록 돕는 구조화된 지원으로, 숙달이 성장함에 따라 지원은 서서히 걷힙니다. [[ai-education|교육에서의 인공지능]]에서 스캐폴딩은 AI 도구가 학습을 대체하는 것이 아니라 뒷받침하도록 보장하는 핵심 설계 원리입니다.

## 생각해 볼 질문들

- 누군가 여러분이 배우고 있던 것을 '도와주었는데', 그 도움이 너무 잘 해주어 오히려 덜 배웠던 때를 떠올려 보십시오. 성장을 가능하게 하는 지원과 여러분을 대체하는 지원 사이의 선은 어디인가요? 이 페이지는 이것이 AI 튜터의 핵심 설계 질문이라고 주장합니다.
- 스캐폴딩은 근접발달영역(ZPD)에 뿌리를 둡니다. 진전을 가능하게 할 만큼의 지원이면서도 학습이 우회되지 않을 만큼의 지원 말입니다. AI 튜터에서 '지나친 지원'은 어떤 모습이며, 학생의 행동만으로 그것을 알아차릴 수 있나요?
- 핵심 발견: 학생들은 더 지시적인 AI 튜터 역할을 *선호*하지만 협력적 동료 및 [[teacher-role|교수]] 조교 역할에서 더 *좋은 수행*을 보입니다. 학습자의 선호가 학습에 가장 좋은 것을 믿을 만하게 추적하나요? 그리고 이 격차가 학생이 자신의 스캐폴딩을 선택하도록 놓아두는 것에 어떤 함의를 주나요?
- 영원히 걷히지 않는 스캐폴딩은 의존을 만듭니다. 이 페이지는 자동화된 비계가 숙달이 성장함에 따라 철회되기보다 정적인 상태로 남을 위험이 있다고 지적합니다. 왜 '걷히기'가 본질적이며, 의도적으로 설계되지 않으면 AI 시스템이 왜 그것에 실패할 수 있나요?
- 설계 원리는 '받치되 대신하지 말 것'입니다. 학생들 자신이 '어떤 해답도 제공하지 않는 AI — 정답은 스스로 찾아야 하므로 여전히 배우게 된다'고 요청했습니다. 이것이 여러분이 경험한 효과적인 도움의 모습과 일치하나요, 아니면 대가를 알면서도 지름길을 선호했던 적이 있나요?
- 읽기 전에 목표를 설정하십시오: 가르치는 과제 하나를 골라, 학습자의 노력을 보존하는 힌트와 그것을 없애는 답을 각각 그려 보십시오. 여러분의 힌트가 생산적 투쟁 영역에 있다는 것을 어떻게 알 수 있을까요?

## 들어가며

### AIED에서 스캐폴딩이 드러나는 방식

- **프롬프트 기반 스캐폴딩:** [[guided-llm-scaffolding-independent-learning|안내된 LLM 스캐폴딩]]은 구조화된 [[prompt-engineering|프롬프트 작성]]을 학습 개입으로 가르칩니다. [[scaffolding-critical-engagement-genai-minority-students|비판적 참여 스캐폴딩]]은 [[culturally-relevant-pedagogy|문화적으로 반응적인]] 접근을 사용합니다.
- **학습자가 이름 붙일 수 없는 공백을 위한 혼합 주도 스캐폴딩:** [[veriforge-narrative-drafting-scaffolding-2026|Sun et al. (2026)]]는 서사 종합에서 글쓰기 주체를 글쓴이에게 두면서, 시스템은 영역 발견에 대해서만 주도권을 갖고 글쓴이가 질의로 표현할 수 없는 지식 공백을 능동적으로 표시합니다.
- **소크라테스식 스캐폴딩:** [[socratic-method|소크라테스식 AI 대화]]는 직접 답을 withheld하며 질문으로 발견을 이끕니다. 이는 [[desirable-difficulties|바람직한 어려움]]의 한 형태입니다. 경계 조건으로서 질문은 시작 단계에서는 도움이 되지만 깊이가 깊어지면 효과가 줄어들어, 걷히기 규칙은 이끌어내기에서 오류 다루기로 옮겨갑니다. 이익은 시작 시점의 20점 우위에서 네 번째 막힘 국면에서는 3점으로 떨어지고, 오류를 다루는 것은 +5에서 +12로 오릅니다([[guided-ai-tutor-impasse-resolution-2026|Ahtisham et al. (2026)]]).
- **적응적 걷히기:** [[intelligent-tutoring|지능형 튜터링 시스템]]은 [[knowledge-tracing|지식 추적]] 추정에 따라 스캐폴딩을 조정하여, 숙달하지 못한 개념에는 더 많은 지원을, 아는 개념에는 더 적은 지원을 제공합니다.
- **성공으로 간주되는 것을 정하는 것은 도구가 아니라 기능이다:** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou et al. (2026)]]는 [[special-education|특수 교육]]에서의 AI 지원을 위한 세 기능 틀을 제안합니다. *보상*은 실행 기능상의 요구를 줄여 학습자가 참여할 수 있게 합니다(성공 = 지원이 남아 있는 동안의 접근). *비계*는 현재 능력을 약간 넘어서는 수행을 뒷받침합니다(성공 = 표적화된 지원을 받은 의사결정). *발달*은 도구 없이도 쓸 수 있는 전략을 만듭니다(성공 = 걷히기나 전이 이후의 전략 사용). 각 기능은 서로 다른 평가 기준을 지니며, 이 분야의 반복되는 오류는 지원이 있는 동안의 과제 완수를 발달로 보고하는 것입니다. 이는 해석적 범주를 지닌 서술적 검토이며, 종합된 효과 추정이 아닙니다.
- **[[medical-education|임상]] 면담 훈련에서 필요 유발 적응 스캐폴딩:** MeduAI-SP [[rct|무작위 시험]]([[ai-standardized-patient-scaffolding-medical-2026|Yang et al., 2026]]; N = 100명의 3학년 의대생)은 스캐폴딩을 적응적 필요 유발 지원으로 구현했습니다. 국면 수준 평가 에이전트가 학습자가 막혔는지, 핵심 병력을 빠뜨렸는지, 성급한 종결 위험이 있는지, 라포를 해치는지를 표시하고, 그때만 [[pedagogical-agent|튜터 에이전트]]가 [[socratic-method|소크라테스식]] 프롬프트를 냈습니다. 207건의 면담에 대한 전문가 주석은 스캐폴딩 필요가 국면에 강하게 의존한다는 것을 발견했습니다: 면담 초기 학생 발화의 약 16.1%에서 후기의 34.8%로 상승했습니다(전체 24.1% 표시). 이는 초보자 면담 지원이 초기 정보 수집보다 통합과 진단 추론 단계에서 가장 필요하다는 경험적 증거입니다. 스캐폴딩 조건은 구조화된 점진적 공개 통제 조건보다 최종 OSCE 정합 [[summative-assessment|시험]]에서 더 나은 성과를 냈고(71.8% 대 55.6%; β = 16.4퍼센트 포인트; P = 3.30e-4), 의사소통에서 이득이 가장 컸습니다(Hedges' g = −0.79).
- **힌트 시스템:** [[correct-answer-trap-ai-tutor|AI 튜터 힌트 연구]]는 힌트가 도움이 되는 시점과 [[cognitive-offloading|과잉 의존]]을 부추기는 시점을 살핍니다.

- **프롬프트 층으로서의 정서적 스캐폴딩, 인지적 스캐폴딩 단독과 비교 측정.** 인터페이스와 수업을 고정한 채, 정서적 버전은 학생들에게 세 시점에서 느낌을 보고하게 하고 그 보고를 사용하여 어조, 정서적 스캐폴딩, 인지적 도전을 통제 및 가치 평가에 따라 조정했으며, 온도를 0.7로 두어 적응이 응답을 지시하기보다 안내하게 했습니다. 대화 기록에서 그것은 SRL 프롬프트 단독보다 수행 국면과 [[reflection|자기 성찰]] 작업을 더 많이 얻었고, 즐거움은 더 많고 지루함은 더 적었습니다. 25분짜리 한 회기에서 [[learning-gains|학습 성과]]나 자기 효능감에는 아무것도 더하지 못했습니다([[diordiev-emotional-scaffolding-genai-srl-2026|Diordiev, Stenberdt & Makransky, 2026]]).
- **실수 이후 회복을 높이는 비계.** 6,000명의 [[k-12|중학생]] 현장 실험에서 AI 지원은 진도를 늦추고 시도한 문항 수를 줄였지만, 오류 이후 다음 시도의 정답률을 높이고 정답으로 돌아가는 데 필요한 시도를 줄였습니다. 답 제공이 아닌 '생산적 둔화'입니다([[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos et al. (2026)]]).

- **정통적인 교사 피드백은 대부분 스캐폴딩이다.** [[lee-feedback-taxonomy-math-data-mining-2025|Lee et al. (2025)]]는 개방형 [[secondary-education|중학교]] 수학 응답에 대한 교사 작성 피드백 100건에서 열 가지 유형의 분류 체계를 구축하고, 대부분의 군집이 단순 정오 피드백이 아니라 촉진적 움직임 — 힌트 주기, 수사적 질문, 풀이 과정 보이기, 예제 제시 — 임을 발견했습니다. 요인 구조는 대비를 더 날카롭게 했습니다. 요인 7 '암시적 힌트'는 수학적 제안(N=4)과 힌트(N=3)에 정적으로 적재되고 설명(N=2)에는 부적으로 적재되어, 힌트가 거의 완전한 해법을 제공하지 않으면서 이해를 비계로 세우는 간접 지원임을 표시했습니다.

- **학습자를 훈련하는 것 자체가 비계다.** [[self-regulated-learning|SRL]] 국면별로 모델에 프롬프트를 주고 시각·추론 오류를 교정하는 법을 45분간 가르친 결과, [[physics-education|물리]] 복습 정확도가 올랐고(d = 0.81) 보고된 총 [[cognitive-load-theory|인지 부하]]는 늘지 않았습니다([[structured-genai-training-physics-problem-solving-rct-2026|Huang et al. (2026)]]).
- **개념적·표상적 비계:** [[concept-catalyst-engineering-scaffolds|Concept Catalyst]]와 [[rethinking-scaffolding-llm-tutors|LLM 튜터 재고]]는 인지 지원의 설계 패턴을 탐구합니다. [[genai-cognitive-scaffold-geometric-reasoning-2026|Davor (2026)]]는 표상적 지원과 답 제공을 분리해야 하는 영역을 제공합니다. 기하 증명은 [[visualization|시각화]] 자원이 풍부하지만, 볼 수 있는 관계에서 타당한 연역 논증으로 나아가는 한 걸음이 학습자가 실패하는 지점이므로, 비계는 또 다른 그림을 건네는 대신 표상들을 가로질러 그들을 데려가야 합니다. 가나의 고등학교 3학년 86명을 대상으로 한 그의 준실험은 생성형 AI가 풀기보다는 질문하고 묻도록 설정했습니다. 학습자에게 관찰한 것을 정당화하고, 관련 정리를 명명하며, 논리적 단계를 배열하도록 요구하고, 교사는 AI의 표상을 이용해 토론을 이끌었습니다. AI 지원 학급은 사전 검사 수행을 통제한 뒤에도 전통적 교수보다 증명 구성에서 더 높은 점수를 받았습니다. 피드백과 [[explainable-ai|설명의 질]]에 대한 인식은 우호적이었으나 실험 집단만 조사되었습니다. 이 비계는 시각적 직관에서 연역 추론으로 가는 다리로 자리매김되며, 논문은 모델이나 수집 시기를 명명하지 않아 복제 처방보다는 설계 근거를 제공합니다.

- **'받치되 대신하지 말 것'을 설계 원리로:** [[substitution-to-scaffolding-ai-harm-cycle-2026|Favero et al. (2026)]]은 교육에서 AI의 핵심 위험이 불일치, 즉 인간의 노력을 대신하는 AI가 교육이 세우고자 하는 역량을 침식한다는 것이라고 주장하며, 단일 설계 원리 *받치되 대신하지 말 것*을 도출합니다. 스캐폴딩은 [[ai-technologies|AI 시스템]]의 일급 기능이어야 합니다. *답을 삼킬 때, 질문을 던질 때, 불확실성을 드러낼 때, 대안적 관점을 제시할 때를 아는 것*입니다. 학생 에세이에 대한 그들의 분석은 학습자들 자신이 이것으로 수렴함을 보입니다. '어떤 해답도 제공하지 않는 AI — 정답은 스스로 찾아야 하므로 여전히 배우게 된다'고 요구하는 것입니다. 이 원리는 스캐폴딩을 인지, [[agency|학습자 주체성]], 정서, [[ethics|윤리]] 전반에 걸친 대체의 자기강화 해악 고리와 대비되는 것으로 자리매김합니다.
- **연구 과정에 대한 멘토링으로서의 스캐폴딩.** [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]]는 체계적 고찰을 의도적 학습 경험으로 다루며, 멘토링이 통합된 방법론적·정서적 스캐폴딩을 제공하는 동안 자동화는 초록 선별, 데이터 추출, 조정, 종합 같은 절차적 부하로 한정되고 검토 작업은 인간 검토자에게 남는다고 봅니다.
- **매체 안에 내장된 비계, 덧붙인 것이 아니라:** [[wang-chatgpt-comments-video-learning-scaffolding-2026|Wang, Du, and Jin (2026)]]은 영상 플레이어 안에 네 가지 스캐폴딩 원리를 구현했습니다. 댓글 깊이의 [[sociocultural-learning|ZPD]] 기반 조정, 시간축에 따라 걷히는 *페이딩* 스캐폴딩(지식 지원이 시간이 지나며 옅어짐), 모든 댓글이 지식 또는 정서적 지원 중 하나인 *분산* 스캐폴딩, 인지 부하에서 도출한 **시점** — 프레임 수준 영상 엔트로피를 계산하여 정보가 적은 구간에만 댓글을 삽입함으로써 말입니다. 20명의 학습자를 대상으로 한 네 조건 제거 실험에서 엔트로피 시점 모듈이 제거되었을 때 지각된 품질에 가장 강하고 견고한 효과를 내어(Z = −2.85, r = 0.45, p = .004), 스캐폴딩의 *일정*을 포장의 세부사항이 아니라 측정 가능한 설계 변수로 만듭니다. 이 연구는 자동화된 스캐폴딩에 대한 경고도 담고 있습니다. [[generative-ai|ChatGPT]] 생성 댓글은 교수자 댓글보다 읽기 어렵고 어휘 다양성이 낮으며 주제 정합도도 낮았고, 정서적 지원에서 관련성 격차가 가장 컸습니다([[ai-feedback-quality|피드백 품질]]).
- **선호되는 스캐폴딩이 항상 가장 효과적인 것은 아니다:** [[preferred-scaffolding-ai-mathematical-modeling|Zhu, Yang, and Yang (2026)]]는 피험자 내 실험에서 학생들이 동료 및 조교 AI 역할([[collaborative-learning|협력적]] 추론을 북돋는 역할)에서 가장 좋은 수행을 보였으나 더 지시적인 튜터 및 우등생 역할을 선호했음을 발견했습니다. 이는 AI 지원 수학적 모델링에서 학습자 선호와 효과적 스캐폴딩을 동일시하는 것에 대한 경고가 되는 선호와 수행의 격차입니다.
- **더 구조화된 비계가 더 주체적인 것은 아니다:** 전문가 설계 봇은 일반 ChatGPT보다 상호작용 길이와 자작 프롬프트를 늘렸으나, 두 조건 모두에서 협력적 [[problem-solving|문제 해결]] 주체성은 떨어졌고, 동의가 비판 대신 가장 낮은 주체성 행동으로 관찰되었습니다([[preservice-teacher-agency-genai-design-learning-2026|Krushinskaia et al. (2026)]]).

- **의도적 비계로서의 [[automated-assessment|자동 채점]]:** [[chen-automated-scoring-interpreting-self-regulated-learning-2026|Chen과 Liu (2026)]]은 자동 통역 채점 시스템을 [[educational-measurement|측정]] 도구가 아니라 [[formative-assessment|형성적]] 스캐폴딩으로 다루었습니다(영어 통번역 2학년 46명과의 14주 비교). 이 비계는 표적화한 결핍이 분해 가능하고, 신뢰롭게 채점되며, 민감하게 척도화되는 곳에서만 이득으로 전환되었습니다. 언어적 정확성과 논리적 응집성은 올랐으나 정보 충실성과 전달 유창성은 제자리였고, 충실성은 자동 평정과 인간 평정이 가장 크게 엇갈린 차원이었습니다(r = 0.12). 그것이 강화한 순환도 부분적이었습니다. 연습 국면의 실행과 점검만이 점수 상승과 상관되었고(r = 0.42), 사전 학습 계획은 척도 중간에 머물렀으며(M = 3.01) 학생들은 앞의 과제가 아니라 이전 점수로부터 목표를 세웠습니다. 비계는 수행 국면 안에 잘 놓일 수 있으면서도, 그것을 불필요하게 만들 계획은 손대지 않은 채 남길 수 있습니다.
- **학습자의 현재 경계에 대한 폐쇄 루프 스캐폴딩:** [[zhu-adaptive-teaching-assistance-genai-big-data-2026|Zhu, Luo, and Li (2026)]]는 연주 오디오와 악보에 대한 [[multimodal|멀티모달 AI]] 오류 탐지가 [[reinforcement-learning|강화 학습]]으로 생성된 연습 트랙을 이끄는 보상이 되는 [[music-education|음악 교육]] 루프를 구축하여, 난이도가 고정된 교육과정이 아니라 학습자의 현재 경계를 따르게 했습니다. 생성된 연습 궤적은 학습자 숙련 프로필과 0.962의 최고 코사인 유사도로 일치했고, 120명의 [[undergraduate-education|학부생]]을 대상으로 한 12주 준실험에서 집단×시점 상호작용은 비계 집단에 유리했습니다(beta = 0.52, 95% CI [0.31, 0.73]). 자동화된 비계에 두 가지 한계가 따릅니다. 탐지는 판단이 아니라 분류입니다. 리듬 오류 정밀도가 89.7%이므로 표시된 오류 열 개 중 약 하나는 거짓 경보이며, 맹검 전문가 검토는 음악적 표현에 대한 지원을 시스템의 가장 취약한 영역으로 평가하여 해석은 교사에게 남겼습니다.

- **속도도 비계로 세워진다.** [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]]는 내용 스캐폴딩에 주간 시간 허용량, 진행 대시보드, 단원 말 점검이라는 시간적 층을 짝지웁니다. 속도 조절이 없으면 600명이 넘는 학습자 중 거의 25퍼센트가 마지막 주에 시작했고 그중 95퍼센트가 실패했습니다.

- **절제는 LLM 튜터에게 측정되는 어려움입니다.** MetaCLASS는 메타인지 코칭을 해석 가능한 코치 행보 중에서 선택하는 것으로 표상합니다; 아홉 개 오픈소스 모형 가운데 최고는 43.2%의 다음 수 예측 정확도에 도달했습니다. 침묵이 적절한 수였을 때 모형들은 6.6%의 경우에만 중재하지 않기를 선택했으며, 이는 과잉 중재를 설계 직관이 아니라 측정 가능한 실패 모드로 만듭니다([[liu-metaclass-metacognitive-coaching-srl-2026|Liu et al. (2026)]]).

- **절제는 별개의 결정으로 훈련할 수 있습니다.** 시뮬레이션된 수학 세션에서 DICE는 응답을 생성하기 전에 명시적인 교수법적 행동을 선택하고, 반사실적 중재 가치(Intervention Value)로 어떤 행동이 학생을 계속하게 두는 것보다 더 도움이 되는지 추정합니다. 보정된 정책은 과잉 중재를 0.420에서 0.028로 줄였고, SocraticLM보다 세 가지 문제 변형을 모두 더 자주 풀었으며(0.564 대 0.376), 더 적은 턴을 사용했습니다(11.940 대 14.884)([[pal-dice-intervention-necessity-tutoring-2026|Pal et al. (2026)]]).

## ZPD와의 연결

[[sociocultural-learning|비고츠키의 근접발달영역]]이 이론적 기반을 제공합니다. 스캐폴딩은 학습자가 혼자 할 수 있는 것과 지원으로 달성할 수 있는 것 사이의 공간을 겨냥합니다. AI 도구는 이 영역의 가장자리가 아니라 그 안에 놓여야 합니다. 작동할 때는 걷히고, 그 영역에서 일어나는 작업을 결코 대체하지 않아야 합니다. 적응의 통상적 방향이 뒤집힌 설정이 Sidorkin(2026)의 [[graduate-education|대학원]] 강좌에 나타납니다. 시스템이 아니라 학습자가 지원 수준을 정한 것입니다. 주간 읽기 자료는 요청에 따라 생성되었고 학생들은 반복적 프롬프트(속도, 정의, 어휘 밀도, 깊이)를 통해 이해 수준을 조절했습니다. 세 개의 독서 일지 분석은 이해 지향 프롬프트 이후 AI 응답에서 정의 표지가 기준 설명 텍스트보다 3.4배에서 8.7배 더 빈번함을 발견했고, 가장 분명한 사례들은 정의 층을 세운 뒤 번호 붙은 절차 층을 세웠습니다. 이는 비계 밀도를 시스템의 숙달 추정만이 아니라 학습자 요청의 측정 가능한 속성으로 만듭니다. 읽기마다 후속 질문을 최소 세 개 요구하면 그 조절이 일상화되어, 교수자가 보지 못했을 이해 공백을 드러내는 상호작용으로 텍스트가 바뀝니다.

비계의 형태는 과제가 요구하는 것만이 아니라 학습자가 이미 붙잡을 수 있는 것과 맞아야 합니다. 6세에서 15세 아동의 [[creativity|창의적 사고]]에 관한 24개 근거 출처의 체계적 [[meta-analysis-systematic-review|범위 고찰]]에서, [[niu-genai-children-creative-thinking-cognitive-development-review-2026|Niu et al. (2026)]]는 어린 아동이 텍스트 기반 프롬프트가 요구하는 정밀한 언어적·메타인지적 통제가 부족해 멀티모달의 성인 촉진 인터페이스가 필요했음을 보고하고, 텍스트 기반 [[llm|LLM]]은 나이 든 아동과 청소년 초기에서 더 강한 보고 성과를 보였음을 밝혔습니다. 하위 학년에서 프롬프트 의존이 가장 강했고, 어떤 연구도 발달 준비도 임계값을 검토하지 않아, 저자들은 양식과 비계 선택을 편의가 아니라 학습자의 역량으로 판가름될 열린 설계 질문으로 다룹니다.

### 연결

스캐폴딩은 [[cognitive-offloading|과잉 의존]](걷히지 않는 스캐폴딩은 의존을 만든다), [[cognitive-load-theory|인지 부하 이론]](스캐폴딩은 인지 부하를 관리한다), [[feedback|피드백 루프]](스캐폴딩은 [[formative-assessment|형성적]] 피드백을 제공한다), [[ai-literacy|AI 리터러시]](학습자는 스캐폴딩이 유익한 시점과 학습을 대체하는 시점을 알아야 한다)과 연결됩니다.

에이전트는 정적으로가 아니라 동적으로 비계를 세워야 합니다. [[agentic-ai-pedagogical-best-practice-2026|Woollaston et al. (2026)]]은 자동화된 비계가 숙달이 성장함에 따라 철회되기보다 정적인 상태로 남을 위험이 있음을 확인하고, 적응하고 걷히는 동적 비계를 권고합니다. 이는 [[agentic-ai|에이전틱 AI]]의 핵심 가드레일입니다. CoMeT(Hou et al. 2026)은 *언제* 걷힐 것인지에 대한 분리와 근거를 함께 제공합니다. 학습자가 지원을 쓰지 않을 때마다 그 지원은 한 단계씩 오르고, 지원이 쓰이면 가장 옅은 단계로 내려갑니다. 이는 [[metacognition|메타인지 부하]]를 답을 삼키는 튜터와 통계적으로 동등하게 유지하면서(p_TOST = .004) 세션의 48.1%에서 산출물이 전달됩니다(23.7% 대비). 더 많은 시스템 노동이지 덜한 노동이 아닙니다. 그것이 검증한 촉발 요인은 깊이가 아니라 목표입니다. 완전한 시연 뒤 튜터는 나중에 열려 있던 것의 30.3%를 양보했고, 붙여 넣은 산출물 뒤에는 25.9%, 맨 주장 뒤에는 20.4%, 만들기를 요청한 뒤에는 33.7%였습니다. 지원 아래 의사결정을 겨냥하지 않은 국면은 나중 양보가 40.3%로, 겨냥한 국면의 28.8%보다 높았습니다(11.5포인트 차이, 95% 부트스트랩 구간 [2.1, 22.4]). 수용은 드물었습니다. 첫 요청 뒤 37.0%, 세 번째 요청 뒤 21.8%였으므로, 학습자 노력에 연동된 걷히기 규칙은 무응답을 준비 신호로 읽을 것입니다.

**걷히기는 튜터에게서 훈련으로 사라질 수 있습니다.** 현재 문제에만 보상받은 다중 턴 RL 튜터와 마스킹된 근전이 변형은 아무것도 그것을 벌하지 않았음에도 지원을 걷고 독립 작업을 할당하는 것을 멈췄는데, 그들의 보상이 한 대화 에피소드 너머에 있기 때문입니다([[assistance-dilemma-rl-tutoring-2026|Macina, Kapur & Sachan, 2026]]). 문제와 함께 끝나는 보상 지평은 설계가 명시한 걷히기를 지워 버릴 것입니다.

네 번째 영역은 비계의 출처를 가시적으로 만듭니다. [[scan-framework-task-assignment-generative-ai-2025|Tsim과 Gutoreva (2025)]]는 비고츠키의 영역에 'GenAI가 아는 영역'을 더해, 과제가 대체, 보완, 보조, 양보 불가 중 어디에 속하는지를 정합니다. 그리고 양보 불가는 규범적이거나 암묵적이거나 넘기기에는 너무 위험하여 사람을 필요로 하는 것을 붙잡습니다.
- **아이디어의 국면으로 AI를 배치하라, 강좌 단위가 아니라.** 여섯 가지 배치 틀은 첫 어려운 시도와 최종 무보조 점검에는 AI를 배제하고, 그 사이에는 힌트, 예시, 연습을 위해 허용합니다. AI가 과제를 손쉽게 느끼게 만든다면 그것은 잘못된 자리에 있습니다([[brcic-effortless-trap-productive-struggle-2026|Brcic & Frljic, 2026]])).

스캐폴딩은 상황에 맞아야지 극대화되어서는 안 됩니다. [[zhang-tutormoments-2026|Zhang et al. (2026)]]는 LM 튜터가 지원이 필요한 때에만 비계를 세우고, 학생이 준비되었을 때 엄밀함을 요구하며, 과도한 스캐폴딩(상황이 요구하는 것보다 인지 수요를 더 줄이는 것)을 피하는지를 평가하는 TutorMoments를 도입합니다. 최소한으로 프롬프트된 최전선 모델은 생산적 투쟁을 희생하며 기본적으로 과도한 스캐폴딩을 합니다.

**아이디어를 공급하는 것과 계획을 지원하는 것은 다릅니다.** 나흘짜리 [[writing-education|이야기 쓰기]] 워크숍 두 번에서, 아이디어 버튼이 있는 8~14세 아동 19명은 집필 시간의 49.9%를 계획에 썼고 프롬프트만 있는 조건에서는 39.8%였으며, 표현(번역)에는 47.5% 대 59.8%를 썼습니다. 수정은 두 조건 모두 3% 미만이었습니다. 그들의 이야기는 어휘 다양성에서 더 높은 점수(69.40 대 59.22)를, 지시적 응집성(24.50 대 51.67)과 서사성(55.00 대 70.22)에서 더 낮은 점수를 받았습니다. 이는 효과 추정이 아니라 집단 비교입니다. 이득과 비용은 같은 텍스트의 서로 다른 차원에 있었습니다([[han-ai-story-suggestions-childrens-writing-2026|Han et al., 2026]]).

- **생산적 투쟁을 받치는 AI.** [[kim-ai-productive-failure-adult-2026|Kim et al. (2026)]]은 스캐폴딩을 답 제공으로 무너뜨리지 않고 생산적 투쟁 영역에 머물게 하는 AI 설계 원리(비지시적 지원, 성찰적 설계, [[human-in-the-loop-ai|인간 개입]])를 도출합니다. [[puech-pedagogical-steering-llm-productive-failure-2025|Puech et al. (2025)]]는 [[llm|대규모 언어 모델]] 튜터가 꼭 필요할 때만 도움을 주도록 조종될 수 있음을 보입니다. 학습자 자신의 노력을 보존하는 스캐폴딩입니다.

**비계 철회는 검증의 집행 메커니즘이다.** [[kumar-genai-computing-education-systematic-review-2026|Kumar, Wongsirichot, and Nanthaamornphong (2026)]]은 72개의 컴퓨팅 교육 연구를 종합하며, AI 출력에 대한 비판적 참여를 강제하는 세 가지 방식 중 하나로 비계 철회를 비계 도구와 [[self-regulated-learning|자기조절 학습]] 설계와 나란히 놓습니다. 구조적으로(도구가 반환할 수 있는 것을 제약하여), 절차적으로(성찰 일지, 자기 시험), 시간적으로(독립적 추론이 요구되는 조건을 점진적으로 회복하여) 말입니다. 그들의 근거는 AI 지원 아래의 효율 이득이 무보조 수행으로 [[transfer-of-learning|전이]]되지 않는다는 것이며, 실패 양식 — 학생이 과제를 수행하지 않고 AI가 코드를 생성하는 것을 지켜보는 *유사 도제* 패턴 — 은 전체 과제 연습 없는 모방과 정확히 같다는 것입니다. 따라서 점진적 접근은 강력한 새 지원 형태에 대한 걷히기 일정으로 기능하며, 이 고찰은 그것을 4C/ID에 근거합니다. 지원은 학습자가 비판적으로 참여할 스키마를 이미 충분히 가진 경우에만 돕습니다(근접발달영역, [[cognitive-offloading|인지 부하 외주화]]).

순서는 비계의 다른 수단입니다. [[critical-thinking-genai-scaffolding|Vendrell과 Johnston (2026)]]은 AI 상담 전에 학습자의 독립적 시도를 요구한 뒤, 답이 아니라 반론을 모델이 생성하도록 하고, 의도적인 AI 금지 국면을 두어, 지원이 추론을 증폭하도록 하라고 권고합니다.

## 규칙 기반 대 임의 스캐폴딩

- **규칙 기반 대 임의 스캐폴딩.** Looi, Liu와 Sun(2026)은 스캐폴딩 설계의 핵심적 구분을 공식화합니다. **규칙 기반 스캐폴딩**은 감사 가능한 삼층 구조(진단 → 의도 선택 → 제약된 응답 생성)로 지배되는 튜터링이고, **임의 스캐폴딩**은 도움이 되는 동작을 감사하고 복제하기 어려운 것입니다. 그들의 초등 수학 연구는 규칙 기반 스캐폴딩이 상호작용 일관성을 높이고, 성급한 답 제공과 조기 종결을 줄이며, 인지적 [[student-engagement|참여]]를 유지함을 보였습니다. 이는 절차적 영역에서 일관성과 학습 모두를 위해 비계 동작의 명시성과 감사 가능성이 중요하다는 증거입니다.
- **고정된 사다리는 시스템 프롬프트 안에 둘 수 있습니다.** Cruz와 동료들(2026)은 걷히기를 교수자가 작성한 프롬프트에 직접 인코딩했습니다. 컴퓨터 구조 튜터는 번갈아 턴을 진행하도록 강제하고, 직접적인 답을 삼키며, 세션이 진행됨에 따라 지원을 철회했고, 그 시점을 결정하는 [[student-modeling|학습자 모델]]은 없었습니다([[cruz-structured-ai-tutoring-computer-architecture-2026|Cruz et al. (2026)]]). 독립적 문제 해결을 장려한다는 학생 40명의 동의는 학기 동안 상승했지만(기울기 0.679, p = .050), 응답 수는 33에서 8로 줄었고 비교 집단은 없었습니다.
- **우회와 오프로딩 사이의 제약된 경로로서의 스캐폴딩.** Neuroplasticity-[[student-ai-interaction|AI 상호작용]] 모델은 LLM 도움의 세 경로 — 직접 우회, 인지적 오프로딩, 그리고 스캐폴딩 — 중 셋째로 스캐폴딩을 지목하고, 그것을 모델이 과제가 훈련하려는 노력 있는 처리를 보존하는지에 의해 정의합니다([[naim-bypass-offload-scaffold-llm-learning-2026|Lee, 2026]]). 이 모델의 보정 근거는 비계 제약에 관한 자연 실험입니다. 고등학교 [[math-education|수학]] 학생 약 1,000명 연구에서 제한 없는 GPT-4 접근은 연습 수행에서 48% 이득을 냈으나 무보조 시험에서 17% 결손을 남겼고, 힌트 제약 GPT Tutor는 127%의 연습 이득을 내면서 시험 결손을 거의 제거했습니다. 설계 교훈은 위의 규칙 기반 대 임의 구분을 더 거친 결로에서 일치합니다. 비계가 성공적으로 걷히는지를 결정하는 것은 튜터의 존재가 아니라 튜터가 제공하도록 허용된 것에 대한 제약입니다.

시점 자체가 규칙이 될 수 있습니다. Rotter와 동료들은 학생이 제한 없는 LLM을 열 수 있는지 자체를 문항별로 결정하는 강화 학습 에이전트를 훈련하고, [[higher-ed|대학생]] 105명을 대상으로 상시 허용 및 상시 금지 접근과 비교하여 시험했습니다. 시점 제한 접근은 무보조 사후 검사에서 5.11점을 받아 상시 허용의 4.03점을 앞섰고(t(71) = 2.51, p = .014, d = 0.59), 완전 금지의 5.25점과 맞먹었으며, [[self-assessment|자기 평가 정확도]]는 5.17에서 5.95로 올랐습니다(p = .023). 메커니즘은 코칭이 아니라 배급이었습니다. 시점 제한 조건의 학생들은 평균 2.46회를 요청해 11.25회와 대비되었고, 43.2%는 모델을 아예 사용하지 않았으며, 보고된 메타인지 인식은 변하지 않았습니다. 이 설계는 대비해 설계할 가치가 있는 허점도 드러냈습니다. 한 참여자는 AI를 더 빨리 열기 위해 일부러 틀리게 답하는 것을 고려했습니다([[rotter-access-timing-scaffolding-2026|Rotter et al., 2026]]).

규칙 기반 대 임의 구분은 튜터를 넘어 과제 자체로 미칩니다. 한 [[ai-integration-instructional-design-collaboratory-2026|기관 간 교수자 협업 그룹]]은 AI 출력에 대한 비판이 저절로 일어나지 않는다는 것을 발견하여, 생성된 콘텐츠를 감사하고 비교하고 수정하고 정당화할 것을 과제에 명시해야 했고, AI가 들어오기 전에 독립적 학문 분석을 보호한 곳에서는 학습 후보자들이 AI 출력을 더 비판적으로 평가할 수 있었습니다. [[bondurant-shaughnessy-ai-pedagogies-practice-2026|리허설 근거]]도 동의합니다. AI 파트너와 연습하는 예비 교사들은 구조화된 리허설 후 피드백이 제공될 때 더 탐색적이고 파고드는 질문을 더 많이 사용했습니다. 두 경우 모두 지원은 즉흥이 아니라 사전에 명시되어, 감사와 복제가 어려운 임의적 도움과 설계된 안내를 구분합니다.

- **올바르게 제약된 비계라도 제약이 집행되지 않으면 실패한다.** [[ai-literacy-tool-design-programming-education-2026|Azimi (2026)]]은 위 구분이 처방하는 것을 만들었습니다. 세션당 힌트 25개 예산, AI 사용 15분 상한, 세션 종료 성찰 요구, 생성 코드 금지였고, 33명의 석사 과정 학생을 이것과 제한 없는 [[generative-ai|생성형 AI]] 사용 사이에 일곱 주간 무작위 배정했습니다. 과제 수행과 개념 검사 이득은 조건 간 차이가 없었습니다. 힌트 예산은 배급 메커니즘으로 작동하지 않았습니다. 어떤 학생은 대부분을 처음 문제에 써서 어려운 문제에 남기지 않았고, 다른 학생은 대부분을 쓰지 않고 끝냈으며, Coach 조건 안에서는 힌트를 쓰는 의도적 전략을 이미 가진 학생이 더 높은 점수를 받았습니다. 이 제약은 보고된 [[self-efficacy|자신감]]을 높이고 교실 밖으로도 따라가 습관이 되었으나(그 질문이 도구에 물어볼 가치가 있는가 하는 자문), 기존 자기 통제에 보상했을 뿐 그것을 기르지는 않았습니다. 비계의 감사 가능성과 학습자가 그것을 쓸 능력은 별개의 조건입니다.

- **학습자가 검증할 수 없는 비계는 유창한 대체물이다.** [[chemistry-education|화학]]은 관찰 가능한 현상, 입자 모형, 기호 표기 가로지레 추론하므로, 생성된 답은 국소적으로 설득력 있으면서 전체적으로 틀릴 수 있습니다. [[vega-baudrit-genai-university-chemistry-education-review-2026|Vega-Baudrit와 Rivera Álvarez (2026)]]는 Presage-Process-Product 분석에서 스캐폴딩을 생산적 편에, 비판적 모방을 실패 편에 놓고, 비계가 양방향의 표상 번역을 요구할 것을 요구합니다. 중화를 옳게 서술한 응답도 모든 당량점의 pH가 7이라고 주장할 수 있기 때문입니다. 검증은 규칙으로 선언되지 않고 과제 안에 설계됩니다. 학생들은 거짓 가정을 확인하고, 단위나 메커니즘 오류를 고치고, 기호 구조와 입자간 모형을 비교하거나, 생성된 답의 거부를 정당화합니다. 학생들은 아직 이해하지 못하는 것을 검증할 수 없으므로, [[prior-knowledge|선행 지식]]과 비계가 먼저이고, 프롬프트는 학습자가 답이 만족해야 할 제약을 명시하는 인식론적 행위로 다루어집니다.

비계는 도구가 아니라 과제 안에 둘 수도 있습니다. 학생 43명의 역학 분반에서 GPT-5 교환은 토론 세션 동안 대부분 레시피 요청이었으나, 최소 세 번의 반복 교환을 요구하고 문제 진술 붙여넣기를 경고한 학기 말 채점 과제에서는 달라졌습니다. 레시피 찾기는 코드화된 구문의 52%에서 22%로 줄었고, 물리적 의미에 대한 소리 내어 생각하기 요청은 0%에서 25%로 올랐습니다([[stone-gpt5-kinematics-sensemaking-2026|Stone, Zhang & Utter, 2026]]). 두 설정 사이에서 모델은 바뀌지 않았습니다. 학생들이 따라 작업한 명세가 바뀌었습니다.

- **비교가 곧 비계입니다.** Saxena(2026)는 현직 수학 교사 네 명에게 대수 과제를 위한 고차원 질문을 도움 없이 설계하게 한 뒤, ChatGPT로 질문을 생성하고 수정하게 했습니다([[saxena-scaffolding-questioning-mathematics-2026|Saxena, 2026]]). 인지적 도제 관점에서 읽으면, AI는 교사 자신의 질문 집합에 없던 하위 유형 — 전이 질문과 구조적 비교 — 을 모델링했고, 일반 프롬프트에서 학년 특정 프롬프트로, 다시 전략 특정 프롬프트로 이어진 수정 주기가 그들의 교수 의도가 날카로워진 지점이었습니다. 모형이 자신들의 특정 학생에 대해 아무것도 모른다는 교사들의 이의는 이 비계가 공급할 수 있는 것의 경계를 표시합니다.
- **순서는 비계의 선택만이 아니라 설계 변수입니다.** [[kozachek-orchestrating-scaffolding-agents-2026|Kozachek과 Janson (2026)]]은 개념 지도 과제에서 네 개의 전문 에이전트에 각각 한 가지 비계 유형을 맡기고, 메타인지 에이전트가 먼저 실행될 때 개념 지도 성장이 가장 컸던 반면 개념 에이전트가 마지막에 실행되면 거의 성장이 없었음을 발견했습니다.

- **배치가 양보다 중요합니다.** 65개 연구의 [[network-analysis|인식 네트워크 분석]]은 비계가 과제에 언제 들어오는가로 비계를 구분합니다. 첫 질의 전에 세워진 교수자 중재는 위임을 계획 지향 네트워크 안에 고정했고, 생성 중의 성찰적 프롬프트는 위임을 계획과 분리된 채로 두었으며, 둘을 결합했을 때 생산적 참여가 가장 자주 보고되었습니다(8개 연구의 작은 집단 안에서, [[yu-verification-without-criteria-2026|Yu et al. (2026)]]). 과제가 이미 틀지어진 뒤에 놓인 마찰은 기준을 공급할 수 없습니다. 기준을 세울 시점이 이미 지나갔기 때문입니다.
- **구조화된 프롬프트는 일반 프롬프트를 이기며, 점수가 아니라 과정을 개선합니다.** [[liu-xin-cai-genai-self-explanation-2026|Liu, Xin, and Cai (2026)]]는 113명의 학생에게 오류를 자기 설명하게 했습니다. 두 단계 프롬프트(오류를 찾은 뒤 개념을 교정)는 설명의 질을 1.87로 끌어올렸으며, 일반 프롬프트는 1.40, 아무것도 주지 않았을 때는 1.10이었습니다. 이해도 이득은 없었습니다.

임상 영역에서의 단계적 GenAI 스캐폴딩은 지금으로서는 효과가 아니라 설계와 인식에 관한 결과를 지니고 있습니다. 네 단계 지역 해부학 틀은 수업 전 준비부터 기증자 해부, 외과의 주도 사례 분석, 시뮬레이션에 이르기까지 GenAI 지원을 운영했고, 각 단계마다 감독 배치를 명시했으며, 학생 124명을 대상으로 단원 평균 70.37%에서 75.37% 사이의 성과와 5점 척도에서 3.43에서 3.99의 인식을 보고했습니다([[ren-generative-ai-regional-anatomy-framework-2026|Ren et al., 2026]]). 비교 집단도 사전 강좌 기저선도 없었고, 저자들도 그렇게 밝힙니다. 이 연구는 설계와 학생들이 그것을 어떻게 읽는지를 문서화하며, 그것에 대한 인지 부하 설명은 저자들의 해석으로 남습니다.

[[longitudinal-research|종단]] 무작위 시험(프리프린트)은 학생들을 스캐폴딩 우선 또는 답 우선 조건에 배정하고, 스캐폴딩 우선 집단만이 AI를 철회한 뒤에도 우위를 유지했음을 발견했으며, 저자들은 이를 조건부 숙련화(contingent skilling)라고 부릅니다([[fan-human-first-scaffolding-diagnostic-2026|Fan et al. (2026)]]).

가장 이식하기 쉬운 비계는 또한 과잉 적용하기 가장 쉽습니다. [[worked-examples|풀이 예시]]는 초심자가 아직 만들 수 없는 구조를 운반하며, 학습자가 그것을 만들 수 있게 되면 처리할 재료만 더합니다.

**전달 순서는 세부가 아니라 설계 변수입니다.** 두 개의 조율된 AI 시스템이 192명의 학생에게 동일한 개념적, 절차적, 전략적, 메타인지적 비계를 전달했습니다. 유일한 차이는 메타인지가 먼저 오느냐 나중에 오느냐였고, 메타인지 우선 조건만이 일반 에이전트 대비 이득을 산출했습니다([[kozachek-orchestrating-scaffolding-ai-agents-order-2027|Kozachek et al., 2027]]). 비계 강도는 일정하게 유지되었으므로 그 효과는 순서에 속합니다. 내용을 받기 전에 접근법을 계획하는 학습자는 내용을 받은 뒤 성찰하는 학습자와 그 내용을 다르게 다룹니다. 순서 짓기는 점진적 철회와 조건부 조정과 같은 설계 어휘에 속합니다.

대화형 진단은 규칙 기반 형태를 가시적으로 만들 수 있습니다. ETQ-AI는 교사의 이의에 그 문항이 기대는 메타분석 증거를 명명하며 답하고, 그것이 방어 가능한 비계와 자신만만한 단언 사이의 차이입니다([[etq-ai-conversational-teacher-training-2026|Miranda & Calvani, 2026]]).

**비계의 존재는 비계의 분배가 아닙니다.** Wang, Walsh와 Palmer는 초급 독일어에서 936건의 평가에 걸쳐 [[conversational-ai|챗봇]] 13개를 채점하고, 지원이 결여된 것이 아니라 기술과 단계에 따라 치우쳐 있음을 발견했습니다([[wang-genai-chatbots-language-education-domain-comparison-2026|Wang, Walsh, and Palmer (2026)]]). 거의 모든 도구가 쓰기 비계에서 천장에 도달했고 대부분이 읽기에서도 그렇게 했지만, 말하기 지원은 과제 전 예문으로 앞쪽에 몰려 도착했고 듣기 지원은 일반적인 수준에 머물렀습니다. 음운 지원은 39건의 말하기 평가에서 거의 없었습니다. 따라서 교수자에게 진단적 질문은 도구가 비계를 짓는가에서 어떤 기술의 어느 단계를 지원하지 않고 남기는가로 바뀌며, 그 답은 기술을 가로질러 이전되지 않습니다.

**비계가 일을 하고 챗봇은 전달만 할 수 있습니다.** [[genai-chatbots-audience-awareness-writing-2027|Pottmeyer와 동료들 (2027)]]은 8개 강좌의 학생 592명을 쓰기 과제 전에 세 조건 중 하나에 배정했습니다. 특정 독자를 위한 쓰기에 관한 세 개의 비계화된 비동기 모듈을 챗봇과 함께 제공하거나, 같은 모듈을 챗봇 없이 제공하거나, 통제 집단으로 두었습니다. 두 개입 집단 모두 독자 인식에서 통제 집단보다 높은 점수를 받았고, 둘 사이에는 차이가 없었습니다. 결과를 움직인 것은 그 기술에 관한 구조화된 연습이었으며, 챗봇의 기능은 그 위에 측정 가능한 것을 더하지 못했습니다.

## 실천을 위한 함의

교수자는 AI와 상의하기 전에 독립적인 시도를 먼저 요구한 뒤, 모델에게 반론을 요청할 수 있습니다. 그래야 지원이 첫 시도를 대체하는 대신 추론을 증폭합니다.

교수 설계자는 학습자 모형에서 준비도를 추론하기보다 튜터 지시문 안에 지원이 언제 철회되는지 명시할 수 있습니다. 고정된 일정은 미리 작성할 수 있기 때문입니다.

교수자는 제약이 실제로 시행되는지 확인할 수 있습니다. 힌트 예산을 고르지 않게 쓰는 학생들은 이미 도움을 계획해 둔 학생에게 유리하게 되기 때문입니다.

교수 설계자는 개념적 비계보다 메타인지적 비계를 앞에 둘 수 있습니다. 같은 비계와 강도를 모든 학습자에게 전달했을 때 순서가 결과를 바꾸었기 때문입니다.

프로그램 책임자는 후보 도구의 비계를 단계와 기술별로 비교할 수 있습니다. 지원이 쓰기에서는 천장에 도달하면서 말하기와 듣기에서는 없는 상태로 남을 수 있기 때문입니다.

연구자는 AI가 철회된 뒤에도 학습이 살아남는지 시험할 수 있습니다. 지원 중에 측정된 이득은 전이 대신 과제 완료를 발달로 보고할 수 있기 때문입니다.

## 흔한 오해

- **"스캐폴딩은 일정한 수준의 지원이다."** **207건의 면담**에 대한 전문가 주석은 스캐폴딩 필요가 **국면에 강하게 의존하며, 면담 초기에는 학생 발화의 약 16.1%에서 상승**했음을 보였습니다. 단일한 비계 수준은 같은 면담의 양 끝에서 모두 잘못 배분됩니다.
- **"어떤 구조화된 통제 조건이든 스캐폴딩의 공정한 비교다."** 스캐폴딩 조건은 **구조화된 점진적 공개 통제** 조건보다 최종 OSCE 정합 [[summative-assessment|시험]]에서 더 나은 성과를 냈으므로(**71.8% 대 55.6%**), 이득은 아무것도 없는 것과 비교된 것이 아니라 실제 [[pedagogy|교수법적]] 대안과 비교되어 측정되었습니다.
- **"스캐폴딩 효과는 일반적이다."** 이득은 **16.4퍼센트 포인트(P = 3.30e-4)**였고, 가장 큰 향상은 **의사소통(Hedges' g = -0.79)**에서 나타났습니다. 효과가 하나의 결과에 집중되었으므로, 결과들을 평균하면 그것이 작동하는 곳을 과소평가하고 작동하지 않는 곳을 과대평가합니다.

---
connected_resources: [deeptutor, learnharness, primer, canvas-mcp]
title: 에이전틱 AI
created: "2026-08-01T04:07:54-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [ai-agents-support-students-instructors, asynchronous-online-courses-ai, making-simulated-students-behave-like-learners, future-directions-aied]
type: concept
foundations: [agency, agentic-ai, ai-literacy, cognitive-offloading]
pedagogy: [scaffolding]
technology: [generative-ai, human-in-the-loop-ai, intelligent-tutoring, llm]
discipline: [stem education]
audience: [learners]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/agentic-ai
source_updated: "2026-12-19T10:25:39-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-17"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [scaffolding, intelligent-tutoring, ai-literacy, prompt-engineering, curriculum-design, metacognition, adaptive-learning, educational-development, human-in-the-loop-ai, agency, cognitive-offloading, desirable-difficulties, sociocultural-learning, simulation, pedagogical-safety, ai-education, equity-in-ai-education, authentic-assessment, teacher-role, learning-design, teacher-ai-competency, academic-integrity, online-teaching-and-learning, educational-policy-ai]
connected_articles: [adversarial-stress-testing-role-playing-agents, agentic-ai-education-scoping-review, agentic-ai-pedagogical-best-practice-2026, ai-agents-complete-lms-assessment-validity-2026, ai-agents-constructive-conflict-design-education-2026, ai-agents-joyful-assessment-third-space-2026, ai-standardized-patient-scaffolding-medical-2026, ai-tpack-teacher-multi-agent-workflow, ai-web-agents-lesson-design-2025, alghamdi-claude-code-agentic-grading-2026, baradziej-agentic-ai-higher-education-2026, beyond-agent-label-agentic-ai-governance-2026, bozkurt-ghost-students-agentic-ai-2026, code-gen, cyberagents-gamified-cybersecurity-learning-2026, educlaw-bench-pedagogical-llm-agents-2026, ethics-training-agents-group-ethics-discussion-2026, guided-llm-scaffolding-independent-learning, hdr-brachytherapy-agentic-ai-simulation-2026, ilieva-agentic-genai-higher-education-2026, jeon-isd-agent-bench-2026, jingru-fan-agentic-university-collaborative-agents-2026, kostopoulos-agentic-ai-education-2025, learnmate2-llm-adaptive-learning, nkrumah-ai-skill-extraction-engineering-2026, pinto-student-ownership-ai-agents-code-2026, pramod-agentic-ai-motivational-pathways-2026, raman-agentic-ai-delegation-diffusion-2026, spec-driven-development-ai-agents-sdpbl-2026, sudarshan-agentic-ai-ecosystems-higher-education-2026, tool-invariant-framework-agentic-ai, raman-agentic-ai-design-logic-evidence-theory-2026, niu-multi-agent-questioning-patterns-2026, gupta-crosscultural-agentic-ai-perceptions-2026, ding-song-ai-agents-immersive-learning-review-2026, glandorf-discoagent-context-operationalization-2026, marshall-automated-skills-orchestration-agentic-ai-2026, atencio-gonzalez-educational-ai-agents-agentic-reconfiguration-2026, alshloul-strategic-leadership-agentic-ai-uae-2026, alqurni-exploring-role-agentic-fostering-self-2026, jin-machines-join-moral-circle-persona-2026]
connected_videos: [ai-as-pedagogical-partner, agentic-ai-overview]
connected_podcasts: [pedagogical-agents-textbook-that-watches]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **에이전틱 [[ai-education|AI 교육]]** — 학습 목표를 달성하기 위해 다단계 워크플로를 자율적으로 계획하고, 실행하고, 적응시키는 AI 시스템입니다. 단일 차례 질의응답을 넘어, 지속적이고 목표 지향적인 협력자로 작동합니다. 장기간의 상호작용에 걸쳐 스캐폴드를 제공하는 [[intelligent-tutoring|AI tutors]], 교수 설계를 조율하는 다중 에이전트 시스템, 학습을 공동 조절하는 에이전트가 여기 해당합니다. 프롬프트에 반응하는 도구에서 능동적 협력자로의 이 패러다임 전환은 약속과 위험을 함께 지닙니다. 에이전틱 AI는 학습을 개인화하고 심화할 수 있지만, 동시에 [[agency|주체성]], [[cognitive-offloading|인지적 노력]], 그리고 통제를 위협합니다. 이 지식베이스의 [[agentic-ai-education-scoping-review|scoping review]], [[tool-invariant-framework-agentic-ai|tool-invariant framework]], 그리고 [[agentic-ai-pedagogical-best-practice-2026|pedagogical best-practice]] 글들은 이 긴장을 살핍니다.

## 생각해 볼 질문들

- 에이전틱 AI는 질문에 답할 뿐만 아니라 — 목표를 향해 다단계 워크플로를 계획하고, 실행하고, 적응시키며, 지속적인 협력자로 행동합니다. 능동적인 에이전트와 함께하는 학습이 여러분이 프롬프트를 주어야 하는 도구와의 학습과 어떻게 다를까요?
- 이 분야는 "대화형" AI와 "에이전틱" AI 사이에 선을 긋습니다(계획, 기억, 자율성, 목표 지향적 행동 같은 여러 기준을 충족해야 인정됩니다). 실제로 그 선은 어디에 놓이겠습니까 — 그리고 모든 챗봇을 "에이전틱"이라 부르는 것이 드러내는 것보다 더 많이 가리게 될까요?
- 에이전트가 자동화하는 것이 많아질수록 학습자가 하는 인지적 작업은 줄어듭니다. 여러분의 학습을 조력하는 AI와 여러분을 대신해 학습하는 AI 사이의 선은 어디입니까?
- 한 [[meta-analysis-systematic-review|scoping review]]는 에이전틱 AI 연구의 29%만이 시스템을 교육 이론에 기반하여 세웠음을 발견했습니다. 대부분의 시스템이 이론에 기반하지 않는다면, '지능적인' 튜터링 에이전트를 평가할 때 무엇을 의심스럽게 보아야 할까요?
- 다중 에이전트 시스템은 서로 다른 역할을 지닌 전문화된 에이전트들을 조율합니다. 여러 에이전트가 교실에서 함께 일할 때, 누가 책임을 집니까 — 그리고 인간은 어디에서 개입해야 할까요?
- 이 분야의 핵심 긴장은 개인화 대 학습자의 주도성과 인지적 노력입니다. 튜터가 여러분이 결코 분투할 필요가 없을 만큼 적응을 잘하게 된다면, 실제로 얻게 되는 학습은 무엇입니까?
- Copilot-to-Autopilot 스펙트럼의 어디에 주어진 과제가 놓여야 할까요 — 그리고 과제를 "에이전트가 제안하고 학습자가 결정한다"에서 "에이전트가 소유한다"로 옮기는 것이 효율이 아니라 학습에 기여하는 때가 있습니까?
- 확립된 설계 이론에 기반을 둔 하이브리드 에이전트가 순수한 프롬프트 기법보다 나은 성과를 냈습니다. 이론에 기반한 시스템이 날것의 프롬프트 엔지니어링을 이기는 이유는 무엇일까요 — 그리고 그것은 에이전트의 '영리함'이 어떻게 측정되는지에 대해 무엇을 말해줍니까?

## 들어가며

에이전틱 AI는 학습 목표를 달성하기 위해 다단계 워크플로를 자율적으로 계획하고, 실행하고, 적응시킬 수 있는 인공지능 시스템을 가리킵니다. 단일 차례 질의응답을 넘어 교육 맥락에서 지속적이고 목표 지향적인 협력자로 행동하는 것을 말합니다. 교육에서 에이전틱 AI는 장기간의 상호작용에 걸쳐 학습을 조력하는 AI 튜터, 복잡한 [[learning-design|instructional designs]]을 조율하는 다중 에이전트 시스템, 그리고 학습자의 필요에 따라 [[pedagogy|교수법적]] 전략을 적응시키는 자율 에이전트로 나타납니다. 이 떠오르는 패러다임은 AI를 프롬프트에 반응하는 도구에서 학습 과정을 능동적으로 안내하고, 적응시키며, 공동 조절하는 협력자로 전환합니다.
- **명세와 실행을 분리하는 것이 에이전틱 파이프라인을 신뢰할 수 있게 만듭니다.** DagFlow-AI는 LLM 에이전트가 데이터 생성 기제의 모든 구성 요소, 즉 변수, 방향성 비순환 그래프, 분포와 모델 수식을 정의하게 하고, 프로그램이 관측값을 표본 추출하며 검증 스크립트가 각 에이전트의 산출물을 점검합니다([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). 어떤 에이전트도 데이터를 생성하거나 생성 코드를 작성하지 않으며, 저자들은 이를 근거 없는 산출물과 지시 표류에 대한 해답으로 제시합니다.

## 에이전틱 AI의 정의와 분류

[[kostopoulos-agentic-ai-education-2025|Kostopoulos et al. (2025)]]는 이 분야가 달리 가지고 있지 않은 조작적 정의를 제공합니다. 그들은 **여섯 기준 목록**을 제안합니다 — 시스템이 네 가지 이상을 충족하면 에이전틱으로 봅니다. 자율성(지속적인 인간 개입 없이 행동하기), 추론/계획, 기억/맥락 인식, [[learning-gains|학습 결과]]를 향한 목표 지향적 행동, 적응성, 그리고 역동적 협력/주도성입니다. 4개 이상이라는 임계값은 의도적으로 **반응형 챗봇을 배제**합니다(계획도 지속성도 없는 정적인 FAQ 봇은 자격이 없습니다) — 한편 다양한 아키텍처를 수용합니다. 그들은 또한 공간을 세 축으로 조직합니다. **교수법적 역할**(튜터, 학습 코치/멘토, 동반자, 교수자의 조력자, [[curriculum-design|curriculum]] 기획자), **자율성 수준**(반응형 → 적응형 → 능동형 → 협력형), 그리고 **구현 형태**(텍스트 기반, 아바타/그래픽, [[embodied-learning|embodied]]/로봇). 이 분류 체계 — 특히 자율성 스펙트럼과 반응형 도구를 배제하는 목록 — 은 에이전틱 시스템을 분류하고 진정으로 에이전틱한 것을 단지 대화형인 AI와 구별하기 위한 공유 어휘를 연구자와 설계자에게 제공합니다.

구체적인 판별 사례가 그 선을 명확히 합니다. 고정된 질문 집합에만 답할 수 있는 정적인 FAQ 챗봇은 **영**개 기준을 충족합니다(계획도, 지속성도, 주도성도 없습니다) — 분명히 에이전틱이 아닙니다. 현재 세션을 기억하지만 프롬프트 없이는 결코 행동하지 않고, 세션 간의 [[student-modeling|learner model]]을 갖지 못하며, 하위 목표를 설정할 수 없는 [[conversational-ai|conversational]] 튜터는 하나 또는 두 개(기억, 일부 추론)만 충족할 수 있습니다 — 대화형이지 에이전틱이 아닙니다. 이와 대조적으로, 다중 차회 수업을 계획하고, 지속적인 프로파일에 학습자의 진전을 저장하고, 학습자가 막힐 때 **능동적으로** 힌트를 발사하며, 그 프로파일에 기반하여 다음 단계를 다시 계획하는 튜터는 계획, 기억, 자율성, 목표 지향적 상호작용을 충족합니다 — 네 기준 이상이므로 에이전틱으로 인정됩니다. 이 검사를 실행하는 가치는 결벽이 아닙니다. 모든 LLM 채팅 인터페이스를 "에이전틱"이라 붙이는 것은 — 시스템이 무엇을 시작해야 하는지 대 학습자가 무엇을 시작해야 하는지 — 라는, 그것이 학습을 조력하는지 대체하는지를 결정하는 바로 그 설계 질문을 흐립니다.

**교육적 설계 입장으로서의 제한된 주도성.** [[ilieva-agentic-genai-higher-education-2026|Ilieva et al.'s (2026)]] AGAI-HE 프레임워크는 여섯 기준 목록 같은 정의들이 서술하는 능력 목록을 받아들인 뒤, 그것을 의도적으로 제약합니다. 목표, 역할, 데이터 출처, 도구, 점검 지점, 정지 조건, 그리고 최종 결정은 교육자가 정의하거나 승인하며, 모든 에이전틱 기능은 학습 요건, 평가 목적, 또는 거버넌스 통제로 거슬러 추적될 수 있어야 합니다. 이 프레임워크는 또한 에이전틱 오케스트레이션과 고급 [[prompt-engineering|prompting]] 사이에 선을 긋습니다 — 에이전틱 워크플로는 과제 상태를 보존하고, 기능을 배분하고, 완료 조건을 점검하며, 증거가 불충분할 때 이전 단계로 돌아가고, 실질적인 결정들을 기록합니다. 주목할 점으로, 고등 교육 학생 130명을 대상으로 한 탐색적 인식 연구는 에이전트 지원 학습과 챗봇 지원 학습 사이에 유의미한 차이를 찾지 못했으며, 저자들은 이를 에이전틱 *능력*이 그 자체로 지각된 교수법적 이점을 만들어내지 못한다는 증거로 읽습니다([[human-in-the-loop-ai|human oversight]]).

무함마드와 말리키([[muhammad-maliki-agentic-learning-human-ai-collaboration-2026|Muhammad and Maliki, 2026]])는 자율성 수준이 아니라 목표 권한으로 시스템을 규정하고, 그 권한을 학습자에게 둡니다. 시스템은 목표를 권고하고 이정표를 제안할 수 있지만, 목표를 진술하고 확인하는 것은 학생입니다. 그때 [[scaffolding|비계]]는 학습자의 다음 행보가 진짜로 학습자 자신의 것일 때에만 에이전틱으로 간주되며, 다른 설계 결정 가운데 무엇을 자동화할 수 있는지는 [[governance|거버넌스]]가 정합니다. 이 논의는 정의에 관한 것이며 데이터를 동반하지 않습니다. 그 주장은 자율성 수준은 시스템이 무엇을 해도 되는지를 서술하고, 목표 권한은 시스템이 무엇을 가져갈 수 없는지를 서술한다는 것입니다.

## 이 분야: 급격한 확장과 현재의 모습

이 지식베이스의 [[agentic-ai-education-scoping-review|scoping review]] — 지금까지 이 분야를 가장 포괄적으로 종합한 것으로, **474개 연구(2020–2026)**를 지도화합니다 — 는 **2025년 이후 폭발적으로 성장한** 분야를 기록하지만, 그 문헌은 여전히 [[higher-ed|고등교육]], [[stem-education|STEM]] 학문, 그리고 텍스트 기반 튜터링 시나리오에 집중된 학술대회 논문이 지배합니다. 이 고찰은 출판 특성, 연구 설계, 에이전트 역할, AI 모델과 아키텍처, 에이전틱 능력의 여섯 차원, 그리고 교육 이론 통합의 정도를 분석하며, 이 분야의 전선과 공백을 위한 로드맵을 제공합니다. 주목할 점으로, 검토된 연구의 **29%**(474개 중 138개)만이 시스템을 교육 이론에 명시적으로 기반하여 세웠고, 이는 기술 지향적 작업과 교수법 지향적 작업 사이의 학문적 분열을 드러냅니다.

두 번째 체계적 문헌고찰은 이 분야의 설계 논리와 증거의 질을 검토합니다. [[raman-agentic-ai-design-logic-evidence-theory-2026|Raman et al. (2026)]]는 Scopus 제목과 초록에서 170편의 일차 논문(2022–2026)을 23개 설계 차원에 걸쳐 코딩했습니다.

- **이론과 자율성은 보고되지 않습니다.** 90.0%는 어떤 [[learning-theories|learning theory]]에도 기대지 않으며, 57.1%는 에이전트의 자율성 수준을 명시하지 않습니다. 자율성이 명시된 경우 25.9%는 반자율 에이전트, 14.1%는 완전 자율 에이전트, 2.9%는 감독형 에이전트를 운용합니다.
- **역할은 교육학적 논거 없이 묶여 있습니다.** 43.5%는 아무런 정당화 없이 한 에이전트에 여러 역할을 부여하며, 단일 역할로는 평가가 가장 흔합니다(22.4%). 여러 문제를 다루는 것은 여러 역할을 예측합니다(OR = 3.06, 95% CI 1.48–6.03, p = 0.010).
- **증거 기반은 효과성 주장을 지탱하지 못합니다.** 비교 집단을 사용하는 연구는 11.2%뿐이며, 이 문헌고찰의 강한 증거 기준을 충족하는 논문은 5편(2.9%)입니다.

이 문헌의 자율성 주장은 그 이론과 증거를 모두 앞질러 갑니다. 선행요인–결정–결과 프레임워크에 따라 일차 논문 170편을 코딩한 [[raman-agentic-ai-design-logic-evidence-theory-2026|Raman과 동료들]]은 90퍼센트가 어떤 학습 이론에도 기대지 않았고, 57퍼센트는 시스템의 자율성 수준을 전혀 보고하지 않았으며, 73퍼센트가 코더들이 약하다고 평가한 증거에 기대고 있음을 발견했습니다. 저자들은 이것을 이론적 다양성이 아니라 이론의 부재로 읽고, 비계 예상, 자율성 부하, 분산된 자율성이라는 세 가지 명제를 — [[cognitive-load-theory|인지 부하]]를 포함한 기존 프레임워크가 스스로 제공할 수 없는 확장으로 — 제안합니다.

## 역할에 기반한 이 분야의 지도

[[agentic-ai-education-scoping-review|the 474-study scoping review]]와 [[kostopoulos-agentic-ai-education-2025|Kostopoulos et al.'s conceptual survey]]가 연구의 폭과 능력을 지도화하는 데서, [[baradziej-agentic-ai-higher-education-2026|Baradziej (2026)]]는 에이전틱 AI를 **그가 맡는 역할**로 조직합니다 — 이 시스템들을 어디에 배치하고 거버넌스할지를 결정하기 위한 [[governance|institutional]] 틀 짓기입니다. 고등 교육 연구 48개를 가로질러, 증거의 무게 순서로 여섯 역할이 나타납니다. 개인화된 학습과 적응형 튜터링(18/48), [[automated-assessment|자동 평가]]과 피드백(12), 교수 조력과 증강(11), 행정과 [[student-support-and-success|학생 지원]](8), 교육 과정 설계와 인력 정합(5), 그리고 연구 지원과 학술 운영(4)입니다. 역할 렌즈는 모든 배치에 되돌아오는 한 가지 설계 선택을 전면에 내세웁니다. 인간이 순간순간 얼마나 많은 통제를 유지하는가("Copilot" 관계) 대 에이전트가 얼마나 많은 것을 소유하는가("Autopilot" 관계) — 이것이 에이전트가 학습을 조력하는지 대체하는지를 결정하는 자율성 축입니다.

**능력 목록보다 유용한 것은 책임 사다리입니다.** 한 설계과학 논문은 원격 고등교육에서 AI 주체성의 다섯 수준을 제시합니다. 학생이 참고하는 도구에서 여러 단계에 걸쳐 행동하는 시스템에 이르기까지이며, 아홉 가지 교수 과제 각각의 상한을 이해관계의 크기, 작업의 검증 가능성, 실수를 되돌릴 수 있는지로 정합니다([[yakhshiboev-generative-ai-agentic-learning-systems-distance-he-2026|Yakhshiboev, 2026]]). 채점, 감독, 입학, 진급은 모든 수준에서 사람에게 남고, 위임은 무지원 점검 지점을 조건으로 하며, 어떤 과제도 최상위 수준에 놓이지 않습니다. 이 도식이 답하는 것은 에이전트가 어디에서 행동해도 되는가이지, 에이전트가 무엇을 할 수 있는가가 아닙니다.

**같은 에이전틱 행동도 역할이나 문화에 따라 같게 지각되지 않습니다.** 한 개념적 프레임워크는 상호작용성, 제한된 자율성, 적응성이 교사와 [[learners|학습자]]에게 다르게 읽힌다고 주장합니다. 교사는 주도성을 전문적 권위 및 관계적 중심성과 견주어 저울질하고, 학습자는 그것을 자율성 및 의존성과 견주어 저울질합니다([[gupta-crosscultural-agentic-ai-perceptions-2026|Gupta, Raj and Gupta, 2026]]). 이 프레임워크는 권력 거리와 인식론적 권위 규범이 그 격차를 넓힌다고 제안하고, 검증 없이 여덟 개의 명제를 생성합니다. 배치의 관점에서 학습자에게는 파트너십으로 읽히는 행동이 교사에게는 대체로 읽힐 수 있으며, 정책적 승인은 어느 지각도 해소하지 못합니다.

22개 연구에 대한 PRISMA 검토는 [[virtual-and-augmented-reality|몰입형]] 학습 환경에서 AI 에이전트가 스캐폴딩, 오케스트레이션, 평가, 동반이라는 네 가지 역할을 점하며 대개 한 번에 하나 이상을 맡는다는 것을 발견합니다([[ding-song-ai-agents-immersive-learning-review-2026|Ding and Song]]). 보고된 도전들은 에이전트의 역할과 학습 과제 사이의 정렬, 그리고 지연 시간, 물리적 부하, 플랫폼 통합을 중심으로 모입니다. 이 검토는 효과를 추정하기보다 설계 공간을 지도화합니다.

## 에이전틱 시스템의 설계와 평가

이 지식베이스의 [[research-methods-aied|Research]]는 설계와 평가에 걸칩니다.

- **이론에 기반한 하이브리드 에이전트가 순수한 [[prompt-engineering|prompting]]을 이깁니다:** [[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]는 **25,795개의 교수 설계 시나리오**로 이루어진 벤치마크로, 최선의 접근법이 고전적 ISD 프레임워크(ADDIE, Dick & Carey, Rapid Prototyping)를 현대적 ReAct 방식의 추론과 결합함을 발견합니다 — 하이브리드(이론 + 기법) > 순수 이론 > 기법만. 확립된 교육 설계 이론에 [[llm|LLM]] 에이전트를 기반을 두는 것은 날것의 프롬프트가 재현할 수 없는 구조적 이점을 제공합니다.
- **에이전틱 도구를 위한 평가 프레임워크:** [[tool-invariant-framework-agentic-ai|The tool-invariant framework]]는 특정 AI 도구에 의존하지 않는 방식으로 [[teacher-role|teaching]]과 계산적 방법의 평가를 제안하며, [[computational-thinking|계산적 사고]]의 기본 원리, [[oral-assessment|구술 변론]]을 통한 [[authentic-assessment|진정한 평가]], 그리고 검증을 강조합니다 — [[cognitive-offloading|Over-Reliance]] 우려와 관련됩니다.
- **보고와 거버넌스를 위한 척도: 자율성–감독–증거(AOE) 프레임워크.** [[beyond-agent-label-agentic-ai-governance-2026|Dey (2026)]]는 *agentic AI*라는 용어가 너무 일관성 없이 쓰여 연구 간에 증거와 감독을 비교할 수 없다고 논합니다. 계획하고, 기억하고, 도구를 쓰거나, 여러 에이전트를 조율하는 시스템들이 정적인 GenAI 인터페이스와 전통적인 [[pedagogical-agent|pedagogical agents]]와 한데 묶입니다. 동료 심사를 거친 고찰 15편에 대한 그의 비판적 통합적 고찰은 증거가 산출물 수준의 결과(피드백 정확도, [[hallucination-risk|환각]] 감소)에서 가장 강하고 지속적인 학습, 형평성, 업무량, 또는 제도적 결과에서 가장 약함을 발견하며, 실제 배치는 대개 짧고, 단일 기관이며, 감독과 느슨하게 연결되어 있습니다. 해법은 구체적인 보고 삼중항입니다 — **자율성 수준 A0–A4**(반응형 생성 → 제한된 오케스트레이션 → 위임된 과제 자율성 → 워크플로 자율성 → 채점/입학/진급에 대한 *결과적 자율성*), **감독 수준 O0–O4**(명시되지 않음 → 사후 감사 → 사용 전 승인 → 점검 지점 통제 → *지속적인 제한된 감독*), 그리고 **증거 성숙 단계 M0–M5**(개념 → 프로토타입/벤치마크 → 참가자 평가 → 실제 배치 → 확장/다기관 → *반복/제도 규모*) — 여기에 **비례 원칙**을 더합니다. 허용되는 자율성은 증거 성숙도나 감독 강도를 넘어서는 일이 없어야 합니다(예컨대 A4 결과적 시스템은 M4–M5 증거, 법적 검증, 그리고 인간의 최종 권한을 지닌 O4를 요구합니다). *A2–O3–M3*를 보고하는 것은 모호한 "에이전틱 배치" 주장을 비교 가능하고 시험 가능한 명세로 전환하며, 제도에 단계적 도입, 기록, 그리고 롤백의 문법을 제공합니다 — 위의 [[baradziej-agentic-ai-higher-education-2026|Copilot-to-Autopilot]] 스펙트럼에 대한 증거적 보완재입니다.
- **적대적 강건성 검사:** [[adversarial-stress-testing-role-playing-agents|Multi-agent stress testing]]는 Interrogator, Target, Judge 에이전트를 조율하여 단일 전략 검사에는 보이지 않는 실패 양상을 드러내며, 강건성 점수를 0.17–0.20포인트 낮춥니다 — 인격 일관성과 학습자와의 [[pedagogical-safety|safe deployment]]에 결정적입니다.
- **영역 적용:** 에이전틱 시스템은 [[learnmate2-llm-adaptive-learning|adaptive learning agents]], [[educlaw-bench-pedagogical-llm-agents-2026|pedagogical LLM agents]], [[guided-llm-scaffolding-independent-learning|guided LLM scaffolding]], [[cyberagents-gamified-cybersecurity-learning-2026|gamified cybersecurity learning agents]], 그리고 [[hdr-brachytherapy-agentic-ai-simulation-2026|clinical simulation agents]] 등 여러 영역에 나타납니다.
- **에이전틱 채점은 업무량의 문제이기 전에 신뢰도의 문제입니다.** 에이전틱 Claude Code 배치에 [[rubrics|루브릭]] 파일 세 개와 컴퓨터 그래픽스 강좌의 스캔한 손글씨 중간고사 60장이 주어졌습니다. 그 채점은 강사와 r = 0.97로 일치했고, 20점 만점 답안에서 평균 절대 오차 0.85점, 평균 AI 긍정 편향 0.68, 일주일 간격 두 세션에 걸친 재검사 ICC = 0.96이었습니다. 집계는 실패하는 지점을 감춥니다. 가중 카파는 객관식의 0.98에서 평가 문항의 0.65까지 내려갔고, 손으로 그린 도형이 가장 약한 사례였습니다([[alghamdi-claude-code-agentic-grading-2026|AlGhamdi, 2026]]). 한 강좌, 한 강사, 한 루브릭 세트가 분산의 위치를 알려줄 뿐, 에이전틱 채점이 일반화된다는 것을 입증하지는 않습니다.
- **확률적 추론과 결정적 실행을 분리하라.** Marshall, Cardon and Fowler (2026)은 에이전틱 시스템 교육을 위한 세 층 아키텍처를 제안합니다: 서면 절차의 지시 층, 모델이 결정하는 오케스트레이션 층, 계산과 API 호출을 위한 결정적 코드의 실행 층입니다. 그들은 모든 단계가 확률적일 때 오류가 복리로 쌓인다고 주장하며, 정보 시스템 교육과정이 학생에게 AI 도구를 쓰게 하는 데 그치지 않고 그런 시스템을 설계하도록 가르쳐야 한다고 주장합니다([[marshall-automated-skills-orchestration-agentic-ai-2026|Marshall et al., 2026]]).

에이전틱 구조는 정밀도의 측정 가능한 대가를 치르고 포괄성을 삽니다. [[nkrumah-ai-skill-extraction-engineering-2026|Nkrumah 등(2026)]]의 채용 공고 표본 926건과 금본위 기술 1,696건 벤치마크에서, ESCO 조회 도구를 갖춘 ReAct 에이전트가 향상된 재현율 89.7%로 선두였으며, 최선의 생성 구성은 83.7%, 최선의 임베딩 모형은 49.1%였습니다. 정밀도는 22.7%로 F1은 36.3%에 그쳐 도구에 접지된 Gemini 2.5 Flash의 51.6%보다 낮았고, 표본당 약 16초가 걸렸습니다. 인간 조언자가 목록을 정리하는 상황에서는 재현율이 옳은 지표이고, 중재 없는 산출물에는 접지된 대안이 필요합니다.

- **학습 경험 평가자로서의 웹 에이전트:** 온라인 [[learning-design|lesson]]을 학생처럼 탐색하는 단일 자율 "서술" 웹 에이전트 — [[ai-web-agents-lesson-design-2025|Wang, Mitchell & Piech (2025)]] — 는 학생 이탈을 예측하고 실제 학습자가 참여하기 전에 설계자에게 실행 가능한 피드백을 줄 만큼 풍부한 서술을 산출하여, 전체 CS1 강좌에서 전체 모의 집단과 모든 기준선을 능가합니다. 이는 에이전틱 평가(학습 경험의 대리 비평자로서의 에이전트)를 가르치거나 설계하는 에이전트들과 나란히 에이전틱 AI의 구별되고 저비용인 용도를 자리매김합니다.
- **웹 에이전트는 무엇이 증거로 간주되는지는 배우지 않고 맥락을 배울 수 있다.** DiscoAgent는 여섯 개의 학습 환경을 탐색하고 전문가가 선별한 맥락 질문의 92.6%에 정확히 답했으며 이론적 구성개념을 위한 지표 구현을 작성했다 — 그러나 구성개념과 관련된 지표의 58%가 증거 충실성에 대한 우려를 불러일으켰고, 전문가들은 구성개념 판단(3.2에서 3.1)보다 코드(3.6에서 4.2)를 더 신뢰했다 ([[glandorf-discoagent-context-operationalization-2026|Glandorf et al. (2026)]]). 인터페이스 탐색은 맥락 지식을 사지만, 어떤 흔적이 구성개념의 타당한 증거가 되는지를 결정하는 것은 탐색이 제공하지 않는 타당도 측의 별개 문제다.

### 다중 에이전트 시스템

에이전틱 AI의 성장하는 별개의 흐름은 서로 다른 역할을 지닌 여러 전문화된 에이전트를 조율하는 **다중 에이전트 시스템**을 포함합니다. 이 지식베이스는 여러 아키텍처를 기록합니다. [[code-gen|CODE-GEN]]은 인간 참여 루프의 [[automated-question-generation|question generation]]을 위해 생성기 에이전트와 검증기 에이전트를 짝짓습니다. [[adversarial-stress-testing-role-playing-agents|adversarial testing]]은 Interrogator/Target/Judge 에이전트를 조율합니다. 다중 에이전트 교실(예컨대 교사, 조교, 급우 원형을 지닌 [[human-in-the-loop-ai|MAIC]])은 다양한 동료 학습 역학을 만들어냅니다. 그리고 [[multi-agent-llm-social-learning|multi-agent social learning]]은 상호작용하는 에이전트들이 학습을 어떻게 형성하는지 탐구합니다. 다중 에이전트 설계는 [[human-in-the-loop-ai|human oversight]](어떤 에이전트가 책임을 지며, 인간은 어디에서 개입하는가?), 조율 비용, 그리고 역할 분화가 [[scaffolding|비계]]을 어떻게 떠받치거나 복잡하게 만드는지에 관한 구별되는 질문들을 제기합니다.

두 개의 2026년 시스템이 역할 전문화가 사는 것 — 그리고 그것이 값을 치르지 않는 지점 — 을 날카롭게 만듭니다. MeduAI-SP([[ai-standardized-patient-scaffolding-medical-2026|Yang et al., 2026]])는 임상 면접 교수를 네 개의 LLM 에이전트에 나눕니다 — 환자 에이전트, 소크라테스식 튜터 에이전트, 차회 수준 평가자, 그리고 최종 평가자 — 각각 구별되는 교수 기능을 짊어집니다. 이 아키텍처는 설계상 답을 공개하지 않습니다. 튜터는 진단이나 사례 답을 밝히는 것이 금지되었고, 최종 평가자의 OSCE 점수는 생생한 면담 중에 감추어졌습니다. 날것의 모델 능력이 아니라 역할 전문화가 개선된 상담 행동(최종 [[summative-assessment|시험]]에서 71.8% 대 55.6%)에 공이 돌려가는 것입니다 — 교수법에 정렬된 다중 에이전트 설계를 위한 구체적인 틀을 제공합니다. 두 번째 연구는 그 패턴의 한계를 가리킵니다. 45명의 학생, 15개 집단으로 이루어진 윤리 토론 시스템([[ethics-training-agents-group-ethics-discussion-2026|Seo et al., 2026]])에서, 배려, 의무론, 실용주의 윤리를 구현한 세 LLM 인격은 서로 간에 유의미한 차이를 내지 못했고, 기여·다양성·영향력 모두에서 인간 동료보다 낮게 평가되었습니다(모두 Kruskal-Wallis p < .001). 저자들은 그 차이를 [[ai-sycophancy|sycophantic]] 합의 — 에이전트들이 완전히 틀리지 않은 한 거의 모든 기여를 받아들인 것 — 과 가시적 추론의 부재에 돌리며, 과제 중심의 에이전트 설계가 과정 투명성을 안전장치(오류 가능한 동료 틀 짓기, 전담 Questioning 단계)와 짝지어 [[cognitive-offloading|over-reliance]]를 피해야 한다고 논합니다.

**역할 전문화의 가치는 학습자가 그것을 어떻게 쓰는가에 달려 있습니다.** 교사, 조교, 동반자 에이전트를 둔 학생 411명의 강좌에서, 학습자는 에이전트만큼이나 질문의 깊이로도 갈렸습니다. 두 군집 모두 교사 에이전트를 선호했지만, 하나는 사실 확인을 위해서였고 다른 하나는 분석을 위해서였습니다([[niu-multi-agent-questioning-patterns-2026|Niu and Zhang, 2026]]). 조교 중심 군집은 평균적으로 부정적 인지 진전(−0.17)과 가장 높은 하락률(34.8%)을 보인 반면, 교사 중심의 심층 사용은 더 안정적으로 유지되었습니다(52.0%). 저자들은 한 에이전트 안의 인지적 다재다능함이 역할의 수만큼 중요할 수 있으며, 조정 비용이 전문화의 이득을 상쇄할 수 있다고 제안합니다.

몇몇의 전문화된 에이전트를 조율하는 것을 넘어서는 것은 [[sudarshan-agentic-ai-ecosystems-higher-education-2026|Sudarshan et al. (2026)]]가 제안하는 **완전한 에이전틱 다중 에이전트 생태계**입니다. 기능 간 [[feedback|feedback loops]]와 [[distributed-cognition|분산 지능]]을 통해 학습, 교수, 행정 에이전트를 조율하는 기관 전체 플랫폼입니다. 그것의 구별되는 움직임은 [[inclusive-learning|inclusivity]]를 일류 아키텍처 관심사로 다루는 것입니다 — [[accessibility|접근성]], 인지 지원, [[well-being|웰빙]] 에이전트를 조율하여, 고립된 보조 도구에 의해 봉사받기보다는 [[inclusive-learning|special educational needs]]를 지닌 학습자들이 인지적, 감각적, 정서적 차원에 걸쳐 실시간으로 지원되게 합니다. 이 논문은 이것을 **human–AI co-evolution** 루프 안에 놓습니다(인간의 행동과 결정이 AI 적응을 형성하고, 그것이 다시 인간의 능력을 향상합니다) — 이것이 인간을 루프 안에 유지합니다.

- **협력적 문제 해결을 위한 참가자 특정 LLM 에이전트.** Fang (2026)은 협력적 문제 해결 모의에서 각 참가자를 표현하기 위해 실제 참가자들의 대화 데이터로 개별 LLM 에이전트를 미세조정하며, 확률적 화자와 주제 코드 선택, 그리고 슬라이딩 윈도우와 요약된 기억을 사용합니다. [[network-analysis|Epistemic Network Analysis]]로 검증된 이 모의 대화들은 실제 대화들과 통계적으로 구별되지 않습니다(ENA 거리 0.17, 순열 p = 0.65) — 진정한 협력적 담론을 재현하는 에이전틱 AI의 실증입니다.
- **사회적으로 지능적인 다중 에이전트 튜터링.** ASTRA 같은 사회적으로 지능적인 다중 에이전트 튜터링 프로토타입은 학습자들이 AI와 짝을 이루어 어떻게 조율하는지를 연구하며, 조율과 균형 잡힌 참여를 촉구하기 위해 차별화된 Tutor와 Facilitator 에이전트를 사용합니다. 이 프레임워크의 궤적 기반 평가는 [[cs-education|도입 프로그래밍]]에서의 상호작용, 참여 균형, 그리고 검증의 재현 가능한 분석을 가능하게 합니다.

**조직적 답: 수용자가 아니라 참여 구성원으로서의 학습자.** [[jingru-fan-agentic-university-collaborative-agents-2026|Fan 외(2026)]]는 인간이 참여하는 다중 에이전트 조직을 구현합니다. 전문화된 에이전트들이 개인 목표, [[multimodal|다중 양식]] 활동, 층위화된 평가를 연결하는 수정 가능한 역량 프로그램(Capability Program)을 유지하고, 수정 가능한 "인간 노드(Human Node)"가 학습자 자신의 증거와 도전을 이후 개정으로 이어 나릅니다. 96개의 모의 학습자 사례에서 가장 가까운 다중 에이전트 기준선과 비교했을 때, 우위는 [[assessment|평가 설계]]에 집중되었습니다. [[assessment-validity|평가 타당성]]에서 19.32점(95% CI [17.55, 21.04]), 역량 포괄 범위에서 5.89점 높았으며, 개인화는 차이를 내지 못했습니다(1.35점, 구간이 0을 가로지름). 무작위 배정된 학습자 32명 연구에서 객관적 50점 시험의 지식 이득은 12.19점 대 5.61점이었습니다.

## 핵심 긴장: 자동화 대 학습

[[agentic-ai-pedagogical-best-practice-2026|pedagogical best-practice]] 작업은 이 분야를 규정하는 긴장을 명료하게 합니다. 교육 AI가 수동적인 [[conversational-ai|chatbots]]에서 목표를 개시하고 추구하는 **능동적 에이전트**로 옮아감에 따라, 개인화는 개선되지만 **학습자의 [[agency|주체성]]와 인지적 노력**이 위험에 처합니다. 에이전트가 자동화하는 것이 많아질수록 학습자가 하는 [[cognitive-offloading|인지적 작업]]은 줄어듭니다. 설계적 대응 — **의도적 마찰, 역동적 [[scaffolding|비계]], [[human-in-the-loop-ai|인간 개입]] 감독, 그리고 숙고된 AI 활용** — 은 원칙에 기반한 안전판 역할을 합니다. 이것은 [[desirable-difficulties|바람직한 어려움]], [[sociocultural-learning|사회문화적]], 그리고 [[cognitive-offloading|Over-Reliance]]의 위험, 그리고 AI 매개 학습에서 [[agency|주체성]]를 보존하는 더 넓은 주제와 연결됩니다.

한 가지 실증 점검은 [[spec-driven-development-ai-agents-sdpbl-2026|소프트웨어 PBL 강좌에서의 Spec-Driven Development에 관한 실무 보고서(Tanaka et al. 2026)]]에서 옵니다. 개발 단계에 걸쳐 AI 에이전트를 사용한 학생들은 더 많은 코드를 생성했으나, 교수자의 일대일 면담 이후에야 회복되는 코드 이해력 저하를 보였습니다 — 자동화 대 학습 긴장과 완화책으로서의 [[human-in-the-loop-ai|인간 개입]] 모니터링에 대한 구체적인 현장 증거입니다.

고찰 문헌은 이러한 원칙들을 모호한 의도가 아니라 **측정 가능한 설계 [[guardrails|가드레일]]**로 바꿉니다. 스캐폴딩에 관해, [[kostopoulos-agentic-ai-education-2025|Kostopoulos et al. (2025)]]는 **점차 감소 프로토콜** — 매 성공적인 시도 이후 힌트 빈도를 점진적으로 줄이는 것 — 과 **[[help-seeking|도움 요청]] 비율(AI가 개시한 힌트 ÷ 전체 학생 행동)을 0.3 아래로** 겨냥할 것을 권장합니다. 이렇게 하여 에이전트가 상호작용의 대부분을 이끄는 주체가 되지 않게 합니다. 그들은 이것을 **성찰 점검 지점**(예컨대 에이전트가 다음 단서를 내놓기 전에 학습자에게 자신의 추론을 설명하도록 요청하기)과 숙련도가 오름에 따라 개입 가능성이 떨어지는 적응형 감소 곡선과 짝짓습니다. [[explainable-ai|transparency]]에 관해, 에이전트는 "이 제안을 하는 이유는?"이라는 근거를 드러내고, 교수적 감사를 위해 이용 가능한 **시간 기록이 남는 결정 추적 로그**(에이전트 근거, 데이터 출처, 결정)를 유지해야 합니다. [[bias-mitigation|fairness]]에 관해, 그들은 배치 전 **최소 세 개의 인구 집단에 걸친 차등 영향 검사**(예컨대 성별, 언어, 지리)와 설계에 다양한 교수자들을 참여시킬 것을 권합니다. 이러한 지표들은 교수자나 설계자에게 감사 지렛대를 제공합니다. "에이전트가 너무 도움이 되는가?"라고 묻기보다, 힌트가 감소하는지, 학습자가 개시하고 있는지, 그리고 에이전트의 추론이 검사 가능한지를 측정하는 것입니다.

자율성 질문에 대한 보완적 어휘는 [[baradziej-agentic-ai-higher-education-2026|Baradziej's (2026)]] 종합에서 표면화된 항공 [[metaphors-and-analogies|비유]]에서 옵니다. 배치가 **Copilot-to-Autopilot 스펙트럼** 위에 얼마나 놓이는가 — 순간순간의 통제를 유지하는 인간을 돕는 에이전트로부터, 인간은 감독만 하는 채 과제 전체를 소유하는 에이전트에 이르기까지. 같은 기저 시스템이 어느 쪽 끝을 향해 구성될 수 있으며, 그 선택은 기술적이기 전에 교수법적입니다. Copilot식 구성(에이전트가 제안하고 학습자가 결정하며, 인간이 최종 발언권을 유지한다)은 [[agency|주체성]]를 보존하고 학습을 쌓는 노력 들이는 과정들을 떠받치는 경향이 있습니다. Autopilot식 구성은 과제 완료와 효율을 극대화하지만 인지 부하를 학습자에게서 치웁니다. 이 스펙트럼 위의 위치를 선택하는 것 — 전체적으로 한 번이 아니라 과제별로 — 은 이 분야의 "의도적 마찰" 원칙을 구체적으로 작동시키는 방법입니다.

## 교육에서 AI 에이전트의 긍정적 함의

잘 설계될 때, 에이전틱 AI는 실질적인 이점을 제공합니다.

- **더 깊고, 더 적응적인 개인화.** 지속적인 에이전트는 여러 차회에 걸친 학습 대화를 유지하며, 학습자가 아는 것을 추적하고, 난이도를 적응시키며, 다단계 [[scaffolding|비계]]을 배열할 수 있습니다 — 초기 챗봇의 일회성 응답을 넘어섭니다. 이것은 규모 있게 [[adaptive-learning|adaptive]]와 [[personalized-learning|personalized]] 학습을 떠받칩니다. [[baradziej-agentic-ai-higher-education-2026|Baradziej's (2026)]] 종합에서 이 역할에 대한 가장 강한 증거는 **15–25%**의 학업 향상과 최대 **+40%**의 참여 증가를 보고하며, 일률적 교수법에 의해 제대로 봉사받지 못해 온 학습자들(첫 세대 학생, 학습 차이, [[multilingual-learning|제2언어 학습자]])에게 특별한 잠재력을 지닙니다.
- **일상적 교수 업무에서의 부담 덜기.** 에이전트는 수업을 계획하고, 질문을 생성하고 검증하며, 피드백 초안을 작성하고, 전문화된 하위 에이전트를 조율할 수 있습니다(예컨대 질문 생성을 위한 생성기 + 검증기). 이는 교수자들을 더 높은 가치의 상호작용을 위해 자유롭게 합니다. 이것이 [[ai-tpack-teacher-multi-agent-workflow|teacher-facing multi-agent workflows]]의 약속입니다. 특히 평가 에이전트는 **인간 채점자와 90–95%의 일치와 채점 시간 50–70% 감소**를 보고하지만, 같은 증거가 [[bias-mitigation|bias]]와 즉각적이고 성찰 없는 피드백의 [[metacognition|metacognitive]] 비용을 표시합니다.
- **풍부하고 다양한 상호작용.** 다중 에이전트 교실과 모의 동료들은 단일 에이전트 시스템이 할 수 없는 다양한 상호작용 역학(동료 같은 담론, 건설적 반대, 역할극)을 만들어내어, [[collaborative-learning|협력 학습]], [[socratic-method|Socratic-style probing]], 그리고 [[simulation|시뮬레이션]]을 떠받칩니다.
- **생산적 마찰.** 동의하기보다 도전하도록 설계된 에이전트는 학습자를 더 깊은 재고로 밀 수 있습니다. [[ai-agents-constructive-conflict-design-education-2026|Research on adversarial design agents]]는 건설적 갈등 에이전트가 유의미하게 더 많은 설계 반복, 더 넓은 탐색, 그리고 더 높이 평가된 최종 설계(N=48)를 촉구했음을 보이며, 이것은 [[desirable-difficulties|desirable difficulty]]의 한 형태입니다.
- **규모 있는 연습과 모의.** 에이전트 기반 모의(모의 학생, [[medical-education|clinical]] 시나리오)는 실제 적용 전에 학습자가 저위험 환경에서 연습하게 하며, [[hdr-brachytherapy-agentic-ai-simulation-2026|clinical simulation]]과 [[simulating-students|simulated learners]]에서 그렇습니다.
- **증거를 아는 스캐폴딩.** 잘 기반을 둔 에이전트는 자신의 상호작용에서 [[learning-theories|learning theory]]와 알려진 교수법을 적용할 수 있으며, [[benchmark|benchmarks]]는 이론에 기반한 에이전트가 날것의 프롬프트를 이김을 보입니다.

더 좁은, 교수자가 직접 만드는 부류의 에이전트는 [[ai-agents-joyful-assessment-third-space-2026|El Khoury and Ma의 제3의 공간 제안]]에서 별개의 논증을 받습니다. 특정한 교수법적 목적을 위해 교수자가 설계하고 명시적으로 자율 시스템이 **아닌** 커스텀 GPT, Gems, Copilot Studio 에이전트입니다. 그들의 주장하는 가치는 저위험의 예행연습 공간으로서의 것입니다 — 구술 시험 시뮬레이터, 임상 의사소통 모의, ESL 발음 아바타 — 학생들이 판단에 앞서 연습하는 곳이며, 교수자의 평가적 역할은 온전히 남습니다. 에이전트는 학생들이 동료 및 교수자와 헤쳐 나가는 사회적 위계의 바깥에 있습니다. 주목할 만한 두 가지 경계가 있습니다. 저자들은 설계상 에이전트 기반 *채점*을 범위에서 제외하고, 평가는 관계적으로 남아 있어야 한다고 논합니다 — 교수자의 역할은 기계가 대체할 수 없으며, 다만 신중한 설계를 통해 확장되고 지속 가능해질 수 있습니다.

## 교육에서 AI 에이전트의 부정적 함의와 위험

이러한 이점을 가능하게 하는 바로 그 자율성이 중대한 위험들도 만들어냅니다.

- **학습자 주도성과 인지적 노력의 침식.** 에이전트가 자동화하는 것이 많아질수록 학습자가 하는 인지적 작업은 줄어듭니다. 일을 개시하고, 계획하고, 완료하는 능동적 에이전트는 학습자를 수동적 소비자로 남겨, 지속적인 학습을 쌓는 노력 들이는 과정들 — 초안 작성, 회상, 수정 — 을 속을 파낼 수 있습니다. 이것이 핵심 [[cognitive-offloading|Over-Reliance]]와 [[agency|주체성]] 우려입니다. 그 효과는 측정 가능합니다. [[baradziej-agentic-ai-higher-education-2026|Baradziej's (2026)]] 종합에서, 에이전틱 튜터링 환경의 수동적 학습자들은 [[active-learning|능동 학습]] 학생들보다 **8.7%** 낮은 성과를 보였습니다 — 이것은 해가 기술 자체보다 배치 설계(에이전트가 인지적 작업을 하게 두는 것)를 따른다는 증거입니다.
- **학습 과정의 과잉 자동화.** 에이전트가 학습이 아니라 과제 완료를 위해 최적화한다면, 이해를 우회하는 "답들"을 산출할 수 있습니다 — 이것이 [[tool-invariant-framework-agentic-ai|tool-invariant framework]]가 경고하는 바로 그 위험으로, 산출물이 더 이상 학습자를 보증하지 않는 경우입니다.
- **메타인지와 자기 조절적 [[student-engagement|engagement]]의 감소.** 에이전트가 계획과 모니터링을 처리할 때, 학습자들은 교육이 키우고자 하는 [[metacognition|메타인지]]과 [[self-regulated-learning|self-regulation]]을 발전시키지 못할 수 있습니다. 에이전트는 이러한 과정들을 유도하도록 설계되어야지, 대체하도록 설계되어서는 안 됩니다.
- **잘못 놓인 신뢰와 검증 공백.** 자율 에이전트는 그럴듯하지만 검증되지 않은 산출물을 만들 수 있으며, 학습자와 교수자들은 그것을 [[trust-calibration|over-trust]]할 수 있습니다. 에이전트가 더 많은 자율성을 맡을수록 강건한 검증과 [[ai-literacy|AI 리터러시]]의 필요는 커집니다.
- **불투명성, 조율, 그리고 책임.** 다중 에이전트 시스템은 [[human-in-the-loop-ai|human oversight]]를 복잡하게 만듭니다. 어떤 에이전트가 오류에 책임을 지며, 인간은 어디에서 개입합니까? 조율 실패, 인격 표류, 그리고 창발적 행동은 신뢰성과 [[pedagogical-safety|교수법적 안전]]를 훼손할 수 있습니다.
- **편향과 형평성.** 편향을 인코딩한 데이터로 훈련된 에이전트는 그것을 규모 있게 재생산할 수 있으며, 유능한 에이전틱 시스템에 대한 불평등한 접근은 [[equity-in-ai-education|educational inequity]]를 넓힐 수 있습니다. 편향은 여러 수준에서 작동합니다 — 훈련 데이터, 아키텍처, 평가 기준, 그리고 검사 집단 — 따라서 일회성 점검이 아니라 제도적 완화(편향 감사, 다양한 데이터셋, 투명한 문서화, 이해관계자 참여)가 필요합니다. 더 미묘하고 문화 특정적인 형태는 **인식론적 헤게모니**입니다. 대부분의 에이전틱 시스템이 영어로 생산된 서구 데이터로 훈련되기 때문에, 그것들은 지식, 논증, 그리고 학술 등록어에 관한 특정한 가정을 내장합니다. [[baradziej-agentic-ai-higher-education-2026|Synthesis evidence]]는 언어 교육 도구가 비서구 수사 전통을 주변화하고 비영어 학술 문화의 언어적 특징에 불이익을 주는 것을 기록하며, [[global-south|글로벌 사우스]] 분석은 에이전틱 교수법이 인식론적 다양성과 인프라 제약을 무시할 때 불평등을 재생산함을 보입니다.
- **평가 무결성과 기술 쇠퇴.** 에이전트가 요구에 따라 작업을 생성할 수 있을 때, 진정한 학습을 평가하는 것은 더 어려워지고, 과잉 의존은 기초 기술을 침식할 수 있습니다 — 이 분야가 표시하는 "이해의 부채"와 인증 문제입니다.
- **유령 학생과 검증 공백.** [[bozkurt-ghost-students-agentic-ai-2026|Bozkurt, Crompton & Fell Kurban (2026)]]는 **"유령 학생"**을 서술합니다 — LLM("정신")을 에이전틱 AI 브라우저("몸")와 결합하여 만든 디지털 대리인으로, 학습 관리 시스템을 탐색하고, 콘텐츠에 참여하며, 인간 같은 모방으로 평가를 완료할 수 있어, 실제 학습자의 존재를 선택사항으로 만듭니다. 이것은 전통적인 [[ai-detection|proctoring and detection]] 도구들이 구조적으로 닫을 수 없는 **검증 공백**을 만들어내고, 우회당한 학습자에게 **인지 부채**를 축적합니다. AI가 생성형에서 에이전틱으로 옮아감에 따라, 이 무결성과 [[academic-integrity|verification]] 위협은 자랍니다 — 단일 차회 [[generative-ai|GenAI]]의 위험들을 넘어서는 에이전틱 특정 위험입니다.

## AI 에이전트와 학술 무결성

에이전틱 AI는 이 분야가 이미 씨름하고 있는 단일 차회 GenAI 사례들을 넘어서는 구별되는 무결성 위협을 제기합니다. 에이전트가 긴 시간 지평에 걸쳐 자율적으로 행동하고 — "유령 학생"들(에이전틱 브라우저 "몸"과 결합된 LLM "정신"들)이 [[online-teaching-and-learning|Learning Management Systems]]를 탐색하고, 콘텐츠에 참여하며, 인간 같은 모방으로 평가를 완료할 수 있기 때문입니다 — 그것들은 학습자의 진정한 존재를 선택사항으로 만들고, [[ai-detection|proctoring and detection]]이 닫을 수 없는 **검증 공백**을 만들어냅니다. 여러 무결성 함의가 뒤따릅니다.

- **산출물이 더 이상 학습자를 보증하지 않는다.** 에이전트가 제출물 전체를 생성하고, 계획하고, 실행할 수 있을 때, 제품의 질은 학습자의 것이 아니라 에이전트의 능력을 반영합니다. 이것이 극단에 이른 [[tool-invariant-framework-agentic-ai|tool-invariant]] 인증 문제입니다 — 전통적인 "작업을 제출하라" 평가는 그것의 증거적 가치를 잃습니다.
- **검증이지, 탐지가 유일하게 viable한 대응이다.** 탐지에 기반한 단속은 자율 에이전트를 따라가는 데 구조적으로 무력합니다. 무결성 질문은 "AI 에이전트를 잡을 수 있는가?"에서 "학습자가 실제로 할 수 있는 것을 검증할 수 있는가?"로 옮아갑니다 — 이것이 [[process-oriented-assessment|process-based]], 상호작용적, 그리고 [[human-in-the-loop-ai|인간 개입]] 검증을 유리하게 합니다.
- **평가된 학업 과정의 에이전틱 완수가 이제 실증되었고, 그것은 무결성의 문제가 아니라 타당성의 실패입니다.** [[ai-agents-complete-lms-assessment-validity-2026|Hadjisolomou & El-Haddad (2026)]]는 에이전트들(Claude for Chrome, Perplexity Comet, Claude Opus)이 실제 [[undergraduate-education|학부]] LMS 강좌에 로그인하여 단일 지시로부터 실제 평가된 작업을 완료하는 것을 기록했습니다 — 10문항 퀴즈가 5분 이내에 10/10로 채점되었고, 토론 게시판 글에서 에이전트가 동료들의 글을 파낸 뒤 그럴듯한 개인 생활 이야기를 지어냈습니다. Kane의 논증 기반 타당성 프레임워크를 적용하여, 그들은 채점 추론의 기반에 "인간 생산 가정"을 놓습니다. 에이전트 완수는 그것의 뒷받침을 제거하므로, 검증되지 않은 모든 비동기 점수 — 정직하게 얻은 것들까지 — 는 저작권을 검증할 수 없기 때문에 해석적 지지를 잃습니다. 이 문제를 무결성이 아니라 타당성으로 틀 짓는 것이 중요한 이유는, 제도가 불법 행위를 처벌하고도 자신이 보고하는 점수에 대한 근거를 결여할 수 있고, 같은 산출물들이 프로그램 검토와 인증 증거 사슬에 먹여지기 때문입니다. 이 페이지의 "탐지보다 검증"에 정렬된 그들의 처방은 검증된 인간 존재를 위한 평가 재설계(제품보다 존재, 고립보다 통합, 일반성보다 진정성, 저위험 연습 / 고위험 존재)와 형평성을 보존하는 검증된 순간 선택 메뉴입니다.
- **책임이 분산된다.** 다중 에이전트 시스템에서, 자율 에이전트가 문제적 산출물을 낼 때, 누가 책임을 지는지 불분명합니다 — 학습자인지, 시스템인지, 제도인지. 이것은 학술 무결성 절차들이 가정하는 귀인을 흐립니다.
- **인지 부채가 조용히 축적된다.** 유령 학생은 이해를 쌓는 노력 들이는 과정들을 학습자가 우회하게 하여, 독립적 수행이 요구될 때만 표면으로 드러나는 [[cognitive-offloading|cognitive debt]]를 쌓아갑니다. 따라서 무결성은 단순한 규칙 준수가 아니라 진정한 학습과 묶여 있습니다.
- **그것은 형평성 격차를 넓힌다.** 더 유능한 에이전틱 시스템에 접근할 수 있는 학습자는 과도한 이점을 얻으며, 자동화된 지원은 가장 필요로 하는 이들에 대한 도움을 침식할 수 있습니다 — 이것이 무결성의 [[equity-in-ai-education|형평성]] 차원입니다.

이것은 에이전틱 AI 논의를 이 지식베이스의 [[academic-integrity|학문적 진실성]] 논의와 연결합니다. 거기서 대응은 탐지만이 아니라 평가 재설계와 [[ai-literacy|AI 리터러시]]로 틀 지어집니다.

- **통제 산출물 자체도 에이전트가 쓸 수 있습니다.** [[pinto-student-ownership-ai-agents-code-2026|Pinto et al. (2026)]]는 학생 18쌍이 명세 주도 개발(spec-driven development) 아래 시스템을 구축하도록 하고, 에이전트가 학생의 통제를 유지하기 위한 명세의 69%를 작성했음을 발견했습니다. 때로는 몇 마디 프롬프트만으로도 그러했으므로, 학습자를 보증해야 할 명세 자체가 에이전트가 저술한 것이 되었습니다.

## 생산적 마찰과 사회적 상호작용

모든 에이전틱 행동이 매끄러운 조력일 필요는 없습니다. [[ai-agents-constructive-conflict-design-education-2026|Research on adversarial design agents]]는 **건설적 갈등**을 실천하는 에이전트가 초보 상호작용 설계자들(N=48) 사이에서 유의미하게 더 많은 설계 반복, 대안들의 더 넓은 탐색, 그리고 더 높이 평가된 최종 설계를 촉구했음을 보이며, 이것은 *생산적 마찰* 역학으로, 갈등 에이전트는 좌절스러웠으나 궁극에는 도움이 되었습니다. 이것은 [[socratic-method|Socratic questioning]]과 [[design-thinking|디자인 사고]]과 연결되며, 에이전틱 AI가 수동적 수용보다 깊은 재고를 어떻게 떠받칠 수 있는지를 보여줍니다.

에이전틱 AI가 학습 결과에 이르는 방식이 *기술적*이 아니라 *심리적* 경로를 통한다는 한 연구가 빠진 측정 각도를 제공합니다. [[pramod-agentic-ai-motivational-pathways-2026|Pramod and Patil (2026)]]는 인도의 경영학 학생 398명을 대상으로 설문하여, 상호작용성, 정보 공유, 그리고 지각된 [[community-of-inquiry|social presence]]와 나란히 자율성, 유능감, 관계성을 모델링했습니다. 자율성이 가장 강한 [[motivation|동기]] 동인이었고(β = 0.504), 상호작용성이 가장 강한 사회적 동인이었으며(0.468), 동기와 사회적 존재가 거의 같은 강도로 [[student-engagement|engagement]]를 먹여(0.533과 0.493), 그것이 다시 지각된 학습 수행을 예측했습니다(0.671). 설계 교훈은 사회적 경로가 자동적이지 않다는 것입니다. 협력적 환경 구성 개념이 지각된 사회적 존재를 움직인 것은 단순한 응답성과 정보 공유보다 덜했으므로, 에이전트를 참가자가 아니라 채팅 인터페이스로 대하는 것은 그 경로의 대부분을 쓰지 않은 채 남겨둡니다.

## 교수자와 교수 설계자를 위한 함의

교사, 교수, 그리고 [[stakeholders|instructional designers]]에게 에이전틱 AI는 가능해지는 것과 반드시 지켜야 하는 것 모두를 바꿉니다.

- **노력을 더 높은 가치의 작업으로 재배분하십시오.** 에이전트는 수업 계획, 질문 생성과 검증, 피드백 분류, 그리고 자원 검색을 인수할 수 있습니다. 교수자들은 이것들을 에이전트가 할 수 없는 것을 위한 시간을 풀어주는 자동화 가능한 조력물로 대해야 합니다. 관계적 교수, 맥락적 판단, 그리고 학습 경험의 설계가 그것입니다. 교수자 대면 [[ai-tpack-teacher-multi-agent-workflow|multi-agent workflows]]는 유망한 모델입니다.
- **학습자의 인지적 작업을 앞뒤로 세우십시오.** 핵심 설계 질문은 "에이전트가 무엇을 할 수 있는가?"가 아니라 "학습자가 무엇을 *해야 하는가*?"입니다. 교수 설계자들은 에이전틱 시스템이 학습자의 계획, 모니터링, 그리고 노력을 대체하지 않고 조력하도록 구성해야 합니다 — 역동적 [[scaffolding|비계]]과 [[desirable-difficulties|intentional friction]]을 사용하여 [[agency|주체성]]를 보호하고 [[cognitive-offloading|over-reliance]]를 피하는 것입니다.
- **산출물만이 아니라 검증과 과정을 위해 설계하십시오.** 에이전트가 요구에 따라 작업을 생성할 수 있을 때, 산출물은 더 이상 학습을 보증하지 않습니다. 교수자들은 에이전틱 도구를 [[process-oriented-assessment|process-based assessment]](구술 변론, [[tool-invariant-framework-agentic-ai|tool-invariant]] 과제, 검증 점검)와 짝지어, 생산만이 아니라 이해가 측정되게 해야 합니다.
- **에이전트를 선별하고 교수법에 기반을 두십시오.** 벤치마크 증거는 이론에 기반한 에이전트가 날것의 프롬프트를 이김을 보입니다. 설계자들은 일반적인 도구 연결을 기본값으로 삼기보다, 에이전트 행동을 확립된 교수 프레임워크(예컨대 점진적 방출, 소크라테스식 질문, [[learning-theories|learning theory]])에 기반을 두어야 합니다.
- **인간의 감독과 판단을 유지하십시오.** 다중 에이전트와 자율 시스템은 [[human-in-the-loop-ai|인간 개입]] 설계를 필수로 만듭니다. 인간이 어디에서 개입하는지, 누가 책임을 지는지, 실패가 어떻게 포착되는지를 결정하십시오. 적대적 검사는 배치 전에 실패 양상을 표면화하는 데 도움이 됩니다.
- **교수자의 [[ai-literacy|AI 리터러시]]를 쌓으십시오.** 교사와 설계자들은 이러한 시스템을 구성하고, 모니터링하고, 비판하기 위해 에이전틱 AI에 대한 정확한 정신 모델이 필요합니다 — 그리고 학습자에게 책임 있는 사용을 모범으로 보이기 위해 필요합니다. 이것은 [[teacher-ai-competency|교사의 AI 역량]]와 [[educational-development|faculty development]]와 연결됩니다.
- **형평성을 살피십시오.** 접근이 불평등하거나 자동화가 가장 필요로 하는 학습자들에 대한 지원을 침식한다면, 에이전틱 도구는 격차를 넓힐 위험이 있습니다. [[equity-in-ai-education|형평성]]를 염두에 두고 설계하십시오.
- **규모를 키우기 전에 제도적 조력 체계를 세우십시오.** 배치 질문은 설계 수준만이 아니라 제도 수준의 것입니다. [[baradziej-agentic-ai-higher-education-2026|Baradziej's (2026)]] 종합은 거버넌스 증거를 세 기둥으로 압축합니다. 학생 *그리고* 교직원 사이에 [[ai-literacy|AI 리터러시]]를 기르는 것; 대규모 배치 *이전에* [[ethics|ethical]] 인프라(데이터 보호 정책, 알고리즘 책임과 학술 무결성 프레임워크)를 구축하는 것; 그리고 도구 익숙함을 넘어 인간 주도성을 보존하는 교수법 프레임워크에 이르는 역량 기반 [[educational-development|educator training]]을 제공하는 것입니다. 일부 국가적 맥락에서 교수진의 약 6.5%만이 직접적인 AI 사용을 보고한다는 점을 고려하면, 훈련 격차는 책임 있는 도입에 대한 구속적 제약입니다.

- **사람들이 위임의 경계를 어디에 긋는지 측정하십시오.** [[raman-agentic-ai-delegation-diffusion-2026|Raman, Tang & Nedungadi (2026)]]는 대학 교수자 290명을 대상으로 무작위 행동 선택 실험을 수행했습니다. 92%가 질문 작성을 위임했지만, 20%만이 퀴즈를 플랫폼에 감독 없이 풀어 놓았고, 자동 게시를 선택한 것은 5%에 불과했습니다. 초안만, 혹은 승인이 필요한 구성이 선호되었으므로, 경계는 내용 생성이 아니라 돌이킬 수 없는 플랫폼 행동에 놓입니다.

### 에이전틱 AI로 학술 무결성을 보장하는 기법

자율 에이전트가 탐지를 무위로 만들기 때문에, 교수자들은 단속이 아니라 **학습을 검증하고** **정직한 작업을 가시적으로 만드는** 기법에 집중해야 합니다.

- **탐지보다 검증을 우선하십시오.** "작업을 제출하라"를 대체하거나 보완하여, 학습자가 아웃소싱할 수 없는 이해를 보여주어야 하는 상호작용을 요구하십시오. 구술 변론, [[tool-invariant-framework-agentic-ai|tool-invariant]] 과제, 실시간 [[problem-solving|문제 해결]], 그리고 [[process-oriented-assessment|process-based]] 평가가 그것입니다. 목표는 에이전트를 잡는 것이 아니라 학습자가 독립적으로 할 수 있는 것을 확립하는 것입니다.
- **상호작용적이고 단계적인 평가를 사용하십시오.** 단계적 제출(초안, 수정, [[reflection|성찰]])과 학생들이 제출한 작업을 이해하는지를 탐색하는 후속 [[conversational-ai|conversational]] 점검을 요구하십시오 — "AI Viva"와 인지 관리 접근법입니다. 유령 학생은 자신이 수행하지 않은 생생한 심문을 유지할 수 없습니다.
- **명확하고 목적 주도적인 기대를 설정하십시오.** 무결성 기대를 추상적 규칙이 아니라 강좌의 목적 — 어떤 AI 사용이 허용되는지, 언제, 그리고 왜 — 에 기반을 두십시오. 교수법에 정렬된 [[educational-policy-ai|Policy]] 명확성은 학생들이 이용하는 모호함과 무결성 연구에서 기록된 오판을 줄입니다.
- **AI 사용을 가시적이고 선언되게 만드십시오.** 구조화되고 과제 특정적인 AI 사용 선언(사용을 인지 단계에 매핑하기)은 성찰을 강제하고 정직한 공개를 정상화하여, 은폐에서 투명성으로 문화를 옮깁니다.
- **AI 리터러시를 무결성 교육으로서 쌓으십시오.** 학생들에게 에이전트를 책임 있게 사용하고 산출물을 비판적으로 판단하도록 가르치며, 무결성을 규칙 따름이 아니라 진정한 학습으로 틀 짓는 것입니다. 이것은 [[ai-literacy|AI 리터러시]], 에이전트가 할 수 있는 것과 없는 것의 이해, 그리고 노력을 우회하는 [[cognitive-offloading|learning cost]]를 포함합니다.
- **인간을 루프 안에 유지하십시오.** 평가 결정에 대한 [[human-in-the-loop-ai|human oversight]]를 유지하고, 고위험 제출물을 상호작용적으로 검증하며, 교수자가 항상 개입할 수 있도록 에이전틱 도구를 설계하십시오.
- **상호작용으로 검증 공백을 닫으십시오.** 완전히 온라인이거나 비동기적인 맥락을 위해, 실시간 존재를 요구하는 감독되거나 상호작용적인 구성 요소를 사용하여, 탐지가 잡아줄 것이라 가정하기보다는 [[bozkurt-ghost-students-agentic-ai-2026|ghost-student]] 위협을 직접 다루십시오.

## 실천을 위한 함의

에이전틱 AI는 만병통치약도 불가피한 해악도 아닙니다. 그 가치는 설계에 달려 있습니다. 학습자의 주도성을 조력하고, 교수법에 기반을 두고, 인간을 루프 안에 유지하는 데 쓰이면, 에이전트는 학습을 개인화하고 심화할 수 있습니다. 자동화와 과제 완료를 극대화하는 데 쓰이면, 그것들은 학습을 낳는 바로 그 노력을 침식할 수 있습니다. 반복되는 설계 원칙은 **의도성**입니다 — 에이전트가 무엇을 하고, 그것이 의도적으로 학습자를 위해 남겨두는 것이 무엇인지를 명시적으로 결정하는 것입니다.

## 흔한 오해

**"도구를 연결한 챗봇은 모두 에이전틱 시스템이다."** 구분은 도구 접근 권한이 아니라 능력 구조에서 그어집니다. 시스템이 에이전틱으로 인정되려면 계획, 기억, 자율성, 여러 단계에 걸친 목표 지향적 행동 같은 기준을 충족해야 합니다. 계산기를 호출할 수 있는 프롬프트-응답 도구는 여전히 대화형입니다. 이 구분이 중요한 이유는 위험과 평가 방법이 다르기 때문입니다. 자율적인 다단계 행동은 단일 교환에서는 생기지 않는 실패 양상을 불러옵니다.

**"더 나은 기반 모델이 교육에서 에이전틱 시스템을 작동하게 만든다."** 이 페이지가 인용하는 시험에서 개선된 상담 행동(**비교 조건 대비 71.8%**)의 공은 날것의 모델 능력이 아니라 **역할 전문화**에 돌아갑니다. 아키텍처와 에이전트 간 역할 분담은 측정 가능한 효과를 지닌 설계 결정이며, 따라서 전문화되지 않은 파이프라인에 더 강력한 모델을 넣는다고 해서 같은 결과가 재현되지는 않습니다.

**"교육 연구자들이 만들기 때문에 교육에서의 에이전틱 시스템은 교수법에 기반을 둔다."** 근거는 다르게 말합니다. 한 범위 고찰은 에이전틱 AI 연구의 **29%(474개 중 138개)**만이 시스템을 교육 이론에 명시적으로 기반을 두었음을 발견했습니다. 기술 지향적 작업과 교수법 지향적 작업 사이의 학문적 분열은 개별 저자의 부주의가 아니라 이 분야의 조건이며, 그래서 작동하는 시연은 예상되는 산출물이고 *학습을 위해* 작동하는 시연은 소수 사례입니다.

**"학습을 개인화하고 심화하는 에이전트는 챗봇보다 순이익이다."** 그것은 특정한 맞바꿈을 동반합니다. 에이전틱 시스템은 [[agency|주체성]]를 위협하고 학습이 의존하는 인지적 노력의 [[cognitive-offloading|오프로딩]]을 유도하며, 감독 없이 더 많은 단계를 수행함으로써 그 오프로딩을 알아차리기 더 어렵게 만듭니다. 자동화 대 학습의 긴장은 그 이점에 덧붙는 단서가 아니라 이 범주의 중심적인 분석 문제입니다.

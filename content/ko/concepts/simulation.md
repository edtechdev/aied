---
connected_resources: [openmaic, primer]
title: 모의
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
pedagogy: [active-learning, experiential-learning]
technology: [adaptive-learning, pedagogical-agent, reinforcement-learning]
confidence: high
translation_of: concepts/simulation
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
connected_concepts: [active-learning, adaptive-learning, pedagogical-agent, reinforcement-learning, student-modeling, constructivist, trust-calibration, professional-training, chemistry-education, biology-education, ai-technologies, virtual-and-augmented-reality, virtual-labs, ai-avatars-and-synthetic-instructors]
connected_faqs: [making-simulated-students-behave-like-learners]
connected_articles: [ismail-affective-domain-ai-healthcare-review-2026, hernandez-ai-clinical-simulation-scoping-2026, van-patten-freeman-rath-ai-counselor-education-scoping-2026, learner-agency-ai-simulation-2026, benzion-ai-physics-simulations-virtual-lab, adaptive-virtual-patient-psychotherapy-training, ai-enabled-serious-games, anvil-ai-educational-animations, astra-atco-training-simulator, supplynet-visual-exploratory-learning, medeasy-ai-standardized-patients, remind-robot-mediated-roleplay-antibullying-2026, residencyrl-clinical-rl-training-2026, genai-scenario-based-healthcare-education-2026, conversational-agents-business-simulation-gaming-2026, llm-agents-collaborative-problem-solving-simulation-2026, astra-multi-agent-tutoring-benchmark-2026, simulation-assisted-drone-learning-stem-2026, an-goel-self-directed-modeling-2026, zhuang-zhang-chatgpt-math-teacher-education-2026, jiang-ai-powered-simulation-nursing-education-2026, sophie-clinical-communication-ai-assessment-2026, caee-digital-twins-stem-education-systematic-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, theelen-classroom-simulations-four-layer-framework-2026, herrera-alcaino-simulation-curricular-coherence-2026, alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026, tischkau-ai-simulated-patient-formats-2026, ai-multifactorial-virology-lab-teaching-2026, john-currie-pharmacy-simulation-ai-2027, falling-carrington-ai-mirror-physiotherapy-2026, zheng-ai-training-assisted-reproductive-technology-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **모의** — 안전하고, 반복 가능하며, 종종 달리 접근 불가능한 맥락에서 연습과 피드백을 통해 학습을 떠받치기 위해 모델링된 환경, 에이전트, 또는 시나리오를 사용하는 것입니다. 모의는 [[learners|학습자]]가 실제 비용 없이 행동하고, 오류를 범하며, 결과를 보게 하며, 점점 AI와 에이전트 기반 모델링에 의해 추동됩니다.

## 생각해 볼 질문들

- 실험실, 모의 훈련, 비행이나 게임 시뮬레이터 같은 안전하고 저위험의 환경에서 무언가를 함으로써 배운 적을 떠올려 보십시오. 무엇이 그 연습을 효과적으로 만들었으며, 모의가 너무 현실적이거나 충분히 현실적이지 않았다면 무엇이 잃혔을까요?
- 이 페이지는 모의가 학습자가 실제 비용 없이 오류를 범하고 결과를 보게 한다고 논합니다. 실수의 비용이 거의 영으로 떨어질 때, 얻어지는 것은 무엇이며, 잃히는 것은 무엇이라 생각합니까?
- AI가 연습을 위해 환자, 학생, 또는 대화 동반자를 모의할 수 있다면, 가치 있는 예행연습과 실제 인간 상호작용으로 전이되지 못하는 연습 사이의 선을 어디에 긋겠습니까?
- 왜 모의의 한계에 대한 학습자의 인식 — 그것의 [[trust|trustworthiness]] — 이 현실을 얼마나 충실하게 모델링하는지만큼이나 중요할 수 있을까요?
- 누군가가 배우는 데 도움이 되는 바로 그 모의 기술이 어떻게 그 사람을 오도할 수 있으며, 그 두 결과를 구별하기 위해 무엇을 알아야 할까요?

## 들어가며

모의는 [[experiential-learning|experiential]]과 [[active-learning|능동적 학습]] [[pedagogy|pedagogies]]의 핵심에 자리합니다. 그것은 기술과 판단을 쌓는 의도적인 연습, [[productive-failure|productive failure]], 그리고 [[feedback|feedback loops]]를 제공합니다. AI는 모의를 두 가지 방식으로 변화시켰습니다. 더 현실적이고 적응적인 모의 환경을 추동하고, 연습을 규모 있게 만드는 [[simulating-students|simulated learners]], 환자, 또는 대화 상대를 생성합니다. 행동 증거에 따르면 학습자가 모의에 참여하는 *방식*은 균일하지 않고 체계적으로 달라집니다. VERA에서 생태 모델을 만드는 온라인 학습자를 추적한 [[an-goel-self-directed-modeling-2026|An, Hammock & Goel (2025)]]는 [[student-engagement|engagement]]를 관찰(모델 구축은 거의 없이 잦은 실행과 매개변수 조정), 구성(모의는 거의 없이 직접적인 구축), 그리고 탐구(완전한 구성–매개변수화–모의 순환)으로 분류했으며, 탐구자가 가장 복잡하고 다양한 모델을 만들어내고 관찰이 무거운 학습자들은 대체로 기존의 것들을 복사했습니다 — 이것은 학습자들을 완전한 순환 활동으로 밀어내는 모의 환경을 설계해야 한다는 논증입니다.
- **명시적인 기제는 학습된 생성기와 달리 검사할 수 있습니다.** DagFlow-AI는 방향성 비순환 그래프와 변수별 분포 및 수식으로 합성 데이터를 만들기 때문에 데이터 생성 과정이 교수자가 읽고 고칠 수 있는 문서가 됩니다([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). 이는 시드 데이터셋이 필요하고 불투명한 과정을 낳는 GAN 및 VAE 합성과 의도적으로 대조됩니다. 트레이드오프는 안정적인 모의에 도달하기까지 여러 차례의 반복이 필요했다는 점입니다.

### AI와 모의

- **AI 추동 환경:** 적응형 모의는 학습자의 상태에 난이도와 시나리오를 조정하며, [[adaptive-learning|적응 학습]]과 [[reinforcement-learning|강화 학습]] 기반 코칭과 연결됩니다.
- **자격 준비로서의 가상 환자:** 600시간 간호 독일어 과정에 AI 가상 환자 플랫폼을 추가하자 첫 응시 B2 시험 실패율이 66.7%에서 25.0%로 줄었으며(n = 25), 그 이득은 능동적 말하기에 집중되었습니다([[ullrich-ai-virtual-patient-nurses-language-2026|Ullrich 외, 2026]]).
- **[[virtual-and-augmented-reality|가상 환경]]과 AI 계층의 이득은 분리될 수 있습니다.** 3주간의 9학년 옴의 법칙 단원에서 조정된 성취도는 AI 지원 가상 실험실이 30점 만점에 23.45, AI 없는 같은 실험실이 20.51, 물리 실험실이 16.57이었습니다([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li and Ahmad (2026)]]). 학급 단위로 각기 다른 교사가 배정되었으므로, 이는 세 가지 교실 배치를 서술하는 것이지 에이전트 단독의 효과가 아닙니다. 바이러스학 실험실 모듈은 반대 방향의 귀속 문제를 보여 줍니다. 그 학급은 가상 연습을 훨씬 더 자주 통과했지만, 모의가 강좌 그래프, 기반을 둔 조수, 적응적 라우팅과 함께 도착했으므로 그 자체의 기여는 분리될 수 없습니다([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]).
- **프롬프트 생성 모의가 손안에 맞춤형 실험실을 넣습니다.** 교수자는 재사용 가능한 프롬프트 틀에서 강좌가 필요로 하는 주제의 브라우저 실행 모델(슬라이더, 애니메이션, 시간 의존적 그래프)을 생성할 수 있으며, 가장 가까운 출판된 모의를 받아들이는 대신 각각을 두 번 검증합니다 — 기술적으로, 그런 다음 알려진 해석해적 해법에 대해([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion et al., 2025]]).
- **인간 상대방의 자동화.** [[astra-atco-training-simulator|Chew et al. (2026)]]는 항공 교통 관제 모의에 배치되는 전문가 인간 역할극 배우들을 자율적인 [[llm|LLM]] sim-pilot으로 대체하여, 훈련 역량의 병목을 제거합니다. 그들의 미세조정된 음성 파이프라인은 싱가포르 억양의 항공 음성에 대한 단어 오류율을 107.80%에서 23.45%로 낮췄으나, 모든 평가는 구성 요소 수준이었고 훈련생 집단 실행은 없었습니다.
- **훈련 동반자로서의 적대적 모의 장치.** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin et al., 2026)]]는 57K 사례 시나리오 파이프라인에 걸쳐 적대적으로 행동하도록 만들어진 LLM 환자 모의 장치와 정책 에이전트를 짝짓습니다. 그것들을 상대로 훈련하는 것이 놓친 위험 신호 비율을 약 3분의 1 줄였고, 맹검한 임상의들은 나란히 비교의 87.6%에서 훈련된 에이전트를 선호했습니다.
- **빠진 사례 상태를 명시적으로 인코딩하십시오.** 다중 에이전트 표준화 환자 시스템은 의도 인식, 사례 기반 응답 생성, 그리고 세션 후 평가를 분리하여, 네 종류의 빠진 정보를 구별합니다 — 임상적으로 음성인 것, 환자에게 알려지지 않은 것, 아직 평가되지 않은 것, 그리고 사례에 없는 것 — 왜냐하면 그것들을 "정상"으로 붕괴시키면 뒷받침되지 않는 임상적 사실을 주입하기 때문입니다([[medeasy-ai-standardized-patients|Gao et al. (2026)]]).
- **모의 에이전트:** AI는 환자(의학 훈련을 위해), 학생([[teacher-role|teacher]] 연습을 위해), 또는 대화 동반자를 모의할 수 있어, 고위험의 대인 관계 연습을 접근 가능하고 반복 가능하게 만듭니다. [[teacher-education|teacher education]]에서, [[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang and Zhang (2025)]]는 흔한 비례 추론 [[misconceptions|aI에 대한 오개념]]를 지닌 [[secondary-education|middle school]] 학생의 역할을 맡은 맞춤형 ChatGPT [[conversational-ai|chatbot]]인 *Student GPT*를 만들어, 예비 [[math-education|mathematics]] 교사들에게 학생 사고를 진단하는 데 있어 값싸고 내용 특정적인 연습을 제공했습니다 — 그리고 모의 학생의 역할극 강점(명료성, 관련성, 오류 일관성)과 진정성 약점(교사 같은 어조, 역할 혼동)을 체계적으로 평가하는 데 [[affective-computing|Affective]], Communicative, Technical (ACT) 코딩 프레임워크를 사용했습니다.
- **반사실적 역사를 일류 기능으로 만드십시오.** SupplyNet의 맥락적 다중 에이전트 [[llm|LLM]] 에이전트들은 스크립트된 것이 아니라 학습자의 결정들에서 창발하는 공급망 역학을 생성하며, 그것의 분기하는 타임라인은 학습자들이 불이익 없이 이전의 선택들을 다시 방문하게 합니다 — 결정과 성과의 연결에 대해 14명의 참가자 가운데 13명이 기준선 대비 3명에 비해 높게 평가했습니다([[supplynet-visual-exploratory-learning|Li et al. (2026)]]).
- **기반을 둔 역학이지, 프롬프트된 인격이 아닙니다.** [[adaptive-virtual-patient-psychotherapy-training|Chen et al. (2026)]]는 거의 2,000시간의 실제 심리치료 전사록으로부터 가상 환자의 자기 개방 역학을 매개변수화한 뒤, 매 차회 그 수준을 갱신했습니다. 20명의 임상의와 함께한 1,033 차회에 걸쳐 그것의 자기 개방은 치료사의 [[empathy|공감]]과 탐구와 함께 상승한 반면, 같은 LLM 위의 프롬프트 전용 기준선은 평평하게 머물렀습니다.
- **역할극이 학습자를 그 배역에 넣습니다.** 모의 에이전트가 상대방을 제공하는 곳에서, 역할극은 그 배역을 대신 학습자에게 줍니다. [[remind-robot-mediated-roleplay-antibullying-2026|Sanoubari and colleagues (2026)]]는 9–10세 아동 18명이 사회적 [[educational-robotics|로봇]]에 의해 연기된 괴롭힘 장면을 보고, 각 인물의 입장에 대해 추론한 뒤, 로봇 아바타를 인형 놀이하듯 조종하여 방어하는 예행연습을 하게 했으며, 방어에 대한 지각된 [[self-efficacy|자기효능감]]의 향상과 괴롭힘에 맞서는 것이 실제로 그것을 멈추는지에 관한 더 잘 보정된 신념을 보고했습니다. 그들의 틀 짓기인 로봇 매개 응용 드라마는 Forum Theatre 역할에 인간 촉진자를 유지하고 자동화를 서사 통제에 한정하며, 이것은 역할극의 요구되는 부분이 기계가 아니라 [[reflection|성찰]]이라는 유용한 상기입니다. [[lock-integrating-ai-online-learning-higher-ed-2025|Lock, Arteaga and Johnson (2025)]]는 역할극을 AI 지원 [[online-teaching-and-learning|온라인 학습]]이 의존하는 전략들 사이에 모의와 나란히 놓습니다.

비용과 전달 형식은 충실도와 분리되는 질문입니다. 두 코호트 파일럿은 의대 1학년 학생 19명을 대상으로 LLM 환자 사례 하나를 학생 1인당 세션당 약 US\$2에 운영했으며, 촉진된 집단 세션에는 교수진 한 명과 직원 한 명의 시간 1시간이 추가되었습니다([[tischkau-ai-simulated-patient-formats-2026|Tischkau et al. (2026)]]). 촉진된 집단 전달과 단독 노트북 만남은 동일하게 문구화된 아홉 개 항목 전반에서 감지 가능한 차이를 내지 않았고(r = 0.02~0.11) 종합 중앙값도 동일했습니다. 따라서 촉진이 더하는 것은 학습자 평가에서 보이지 않습니다.

- **모의 학습자:** 학생 행동의 모델들은 [[research-methods-aied|researchers]]과 설계자가 실시간 배치 이전에 [[intelligent-tutoring|튜터링 시스템]]과 [[curriculum-design|curriculum]]을 시험하게 하며, [[student-modeling|학습자 모델링과 적응형 수업]]과 [[knowledge-tracing|지식 추적]]에 기반을 둡니다.
- **신뢰와 충실도:** 모의의 가치는 실제 맥락을 얼마나 충실하게 모델링하는지 — 그리고 그것의 한계에 대한 학습자의 인식 — 에 달려 있으며, [[trust-calibration|신뢰 보정]]과 연결됩니다.
- 학생 모의 장치는 중요한 곳에서 충실도 시험을 통과하지 못합니다. 가장 잘 미세조정된 모델조차 실제 학생이 범하는 오류를 놓쳤고, [[prompt-engineering|프롬프트 방식]]은 가장 나쁜 성적을 냈습니다. 따라서 모의 장치는 신뢰받기 전에 측정되어야 합니다([[simulated-students-tutoring-dialogues-2026|Scarlatos et al. (2026)]]).
- **인간다움은 모델이 아니라 상호작용의 속성입니다.** 두 백엔드가 같은 아바타 뒤에 렌더링되자, 텍스트 기반 인간다움 이점은 사라졌습니다. 참가자들은 상업 모델을 자연스럽다고 불렀으나(54% 대 22%) 의사소통 수행은 동일했습니다. 음성, 지연, 그리고 차례 교대가 같은 대화의 질이 지각되는 방식을 재형성했습니다([[sophie-clinical-communication-ai-assessment-2026|Hasan et al. (2026)]]).
- **모의 기반 학습에서의 [[generative-ai|GenAI]].** [[genai-scenario-based-healthcare-education-2026|Neto and colleagues (2026)]]는 의학 교육에서 시나리오, 사례, 문제, 그리고 모의 기반 학습에 걸친 GenAI를 [[meta-analysis-systematic-review|systematically review]]하여, 고차원 인지 기술에 대해서는 긍정적 결과를 발견했으나 다른 곳에서는 일관되지 않은 결과를 발견하며, 하이브리드 [[human-ai-collaboration|human-AI collaboration]]이 완전 자동화된 접근을 능가함을 보였습니다. [[conversational-agents-business-simulation-gaming-2026|Wenzel, Geiger, and Liening (2026)]]는 사업 모의 [[game-based-learning|게임]]에서의 적응적 지원을 위한 AI 대화 에이전트를 개발하며, 모의 기반 학습에서 제한된 [[formative-assessment|formative]] 피드백과 구조화된 성찰의 흔한 공백을 다룹니다.
- **"진정성 간극"이 AI 모의가 대체할 수 있는 것에 경계를 긋습니다.** [[medical-education|clinical]] 모의에서, [[jiang-ai-powered-simulation-nursing-education-2026|Jiang et al. (2026)]]의 AI 추동 간호 모의에 관한 [[mixed-methods-research|mixed-methods]] 체계적 고찰(19개 연구, N=1,253)은 AI가 인지적 지식과 정서적 결과에는 효과적이나 복잡한 정신운동 기술에는 일관되지 않음을 발견합니다. 그들의 **진정성 간극** 개념 — 정서적 공명, 비언어적 단서 인식, 그리고 촉각적/신체적 검진 차원에서 학습자가 지각하는 부족 — 은 *왜* AI 모의가 고도로 구조화된 목표(기초 의사소통, 병력 청취)에 가장 적합한지를 설명하며, 고급 정신운동과 정서적으로 복잡한 시나리오를 인간 표준화 환자와 임상 배치에 넘기는 **단계적 모의 연속체** 안에 놓여야 한다고 말합니다. 기술적 불안정(예컨대 음성 인식 지연)은 외재적 [[cognitive-load-theory|cognitive load]]와 [[anxiety-and-stress|불안]]을 더할 수도 있으므로, 충실도와 안정성이 그 자체로 설계 지렛대입니다. 이것은 [[genai-scenario-based-healthcare-education-2026|Neto et al.'s]]의 발견인 하이브리드 인간–AI 접근이 완전 자동화된 것을 능가한다는 것과 평행합니다.
- **교사–AI 공동 설계 모의.** 개념적 학습과 역량 발달을 모두 떠받치는 상호작용적 모의는 실습 영역에서 드물며, GenAI 산출물은 종종 교수법적 타당성을 결여합니다. [[stem-education|drone-based STEM education]]에서, 달리 동일한 실습 교육 과정 안에 내장된 교사–AI 공동 설계 모의는 30명의 [[secondary-education|중등]] 학생에 걸친 준실험적 사전–사후 설계로 평가되어, 모의 지원 교수가 우수한 [[learning-gains|learning outcomes]]을 산출하는지를 검사했습니다([[simulation-assisted-drone-learning-stem-2026|Yeung, 2026]]). 별도로, ASTRA 같은 [[agentic-ai|multi-agent]] 튜터링 [[benchmark|benchmarks]]는 [[cs-education|introductory programming]]에서 참여가 균형 잡힌 [[collaborative-learning|협력]]을 연구하기 위해 모의된 사회적으로 지능적인 에이전트를 사용합니다([[astra-multi-agent-tutoring-benchmark-2026|Oyelere, 2026]]).
- **모의 속의 [[agency|학습자 통제]]는 부여되는 것이 아니라 실천됩니다.** 무리짓기 모의에서의 2 × 2 실험([[learner-agency-ai-simulation-2026|Su, Nair and Nagashima 2026]])은 일부 학생들에게 매개변수 슬라이더를, 일부에게는 선택적 대화 에이전트를, 일부에게는 둘 다를 주었습니다. 모든 조건이 향상되었으나, [[prior-knowledge|선행 지식]]이 통제되자 어느 편의 장치도 신뢰할 만한 차이를 만들어내지 못했습니다(p = .849와 p = .108). [[learning-gains|gains]]를 예측한 것은 학습자들이 매개변수를 어디에서, 얼마나 오래 조작했는가였습니다. 개념적으로 가장 복잡한 수업에서의 지속적인 슬라이더 사용은 향상과 양적으로 연관되었고, 더 쉬운 수업에서의 같은 행동은 음적으로 연관되었습니다. 모의 구축자들에게 함의는 통제를 제공하는 것이 개입이 아니라는 것입니다 — 학습자들이 무엇을 바꿀지 결정하도록 돕고, 무엇이 바뀌었는지를 등록하게 하는 것이 개입입니다.

- **주체성은 설계된 계층이지 기술의 속성이 아닙니다.** [[theelen-classroom-simulations-four-layer-framework-2026|Theelen et al. (2026)]]은 모의를 몰입 수준이 아니라, 재현되는 실천, 모의된 상황, 주체성과 적응이 어떻게 분배되는지, 그리고 학습이 어떻게 조율되는지에 따라 분류합니다.

- **디지털 트윈은 하드웨어 청구서가 붙은 모의이며, 그 청구서가 누가 참여할 수 있는지를 규정합니다.** [[engineering-education|engineering]]과 STEM [[higher-ed|고등 교육]]에서 디지털 트윈에 관한 11개 연구의 [[meta-analysis-systematic-review|systematic review]]는 모든 구현이 실시간 동기화와 함께 작동하는 프로토타입을 제공했으나, 단 세 개만이 통계적으로 유의미한 [[learning-gains|learning gains]]를 보고했음을 발견했습니다. 물리적 장비는 다섯 연구에서 접근을 동시 학생 1–3명으로 제한했으며, 감소된 사회적 상호작용이 여섯 연구에서 가장 많이 언급된 교수법적 도전이었습니다([[caee-digital-twins-stem-education-systematic-review-2026|Pelayo-González et al. (2026)]]).
- **에이전트 기반 모의는 [[metacognition|메타인지]] 이론을 검증 가능한 체계로 모형화할 수 있습니다.** 5수준 AMERT 모델과 NetLogo 모의를 결합한 에이전트 기반 디지털 트윈 발상의 틀은 연구자가 학습자 원형과 과제 조건을 바꾸며 메타인지 궤적을 관찰할 수 있게 했습니다. 다만 저자들은 그 산출물이 가설 생성일 뿐 실제 학습자에 관한 증거가 아니라고 강조합니다([[agent-based-digital-twin-metacognition-2026|Guo, 2026]]). 모의는 달리 관찰하기 어려운 이론을 위한 가상 실험실이 됩니다.
- **추론 향상은 대본 사례 안에서 측정되었습니다.** [[undergraduate-education|학부]] [[medical-education|의학 교육]]에서 AI 기반 임상 모의에 관한 30개 연구의 범위 검토는 그중 23개(76.7%)가 텍스트 기반 가상 환자나 챗봇 위에 세워졌음을 발견했으며, 사례는 대부분 사전 선택된 데이터 요소와 제한된 변이성으로 경계 지어져 있었습니다([[hernandez-ai-clinical-simulation-scoping-2026|Hernández Rincón et al., 2026]]). 따라서 보고된 임상 추론 향상은 잘 정의되지 않은 상황의 관리가 아니라 엄선된 시나리오 안에서의 수행을 서술합니다. 이 검토의 더 지속적인 기여는 과정 증거입니다. 타임스탬프가 찍힌 로그와 전사록은 약한 진단 수행 뒤에 있는 좁은 데이터 수집, 수정되지 않은 가설, 과신을 드러냈으며, 이는 [[summative-assessment|지필 시험]]으로는 볼 수 없는 것입니다.

- **교육과정이 모의의 가치를 결정하는 단위입니다.** 교육과정 연결 모형(Curricular Bridge Model)은 모의의 수익이 플랫폼 충실도가 아니라 프로그램 전반에 걸쳐 경험이 어떻게 배열되는지 — 맥락 재사용, 추론 요구의 변화, 진전에 먹이는 증거 — 에 달려 있다고 주장합니다([[herrera-alcaino-simulation-curricular-coherence-2026|Herrera Alcaíno, 2026]]).
- **모의 내담자가 증거를 앞질렀습니다.** 상담자 교육에서의 생성형 AI에 관한 14개 출처의 범위 검토는 AI 모의 내담자가 지배적인 응용임을 발견했으나, 어떤 연구도 훈련생 역량을 측정하거나, 비교 조건을 사용하거나, 위기 및 위험 평가 시나리오를 시험하지 않았습니다([[van-patten-freeman-rath-ai-counselor-education-scoping-2026|Van Patten-Freeman et al., 2026]]).

### 연결

모의는 [[active-learning|능동적 학습]], [[adaptive-learning|적응 학습]], 그리고 [[pedagogical-agent|교수 에이전트]]와 연결됩니다. 그것은 경험적이고 [[constructivist|구성주의]] 학습을 위한 기제이며, 적응적이고 현실적인 연습 환경을 생성하는 AI의 능력에 의해 증폭됩니다.

모의 기반 학습은 이제 합성 환자, 학생, 역할극 상대를 포함하며, [[ai-avatars-and-synthetic-instructors|AI 아바타와 합성 교수자]]는 이들의 동의, 공개, 인물 충실도 문제가 장비나 시나리오의 충실도와 같지 않다고 주장합니다.

## 모의라는 말이 더는 맞지 않는 곳

이 문헌에서 세 가지가 모의(simulation)라 불리며, 그것들은 서로 다른 기술을 가르칩니다. **가상 실험실**은 기구를 모의하므로 모든 판독값이 계산되고 모든 실패가 설계됩니다. 그것은 실험의 모형입니다. **원격 실험실**은 아무것도 모의하지 않습니다. 장비와 측정이 실제이고 방만 없는 것입니다. **디지털 트윈**은 물리 시스템의 살아 있는 계산 대응물을 옆에 두므로, 학생은 모형이 예측한 것과 실제 장치가 한 것을 비교할 수 있습니다.

그 구분은 한 연구가 무엇을 주장할 수 있는지에 중요합니다. 가상 실험실을 "모의"라 부르고 원격 실험실을 "직접 실습"이라 부르는 비교는 서로 다른 두 가지를 동시에 시험하는 것이며, 발표된 연구들은 이를 일상적으로 합니다. [[virtual-labs|가상 및 원격 실험실]]은 그 배치와 그에 관한 증거를 다루고, 모의는 세계를 대체하는 모형을 다룹니다.

**충실성은 내용과 과정으로 갈라지며, 과정이 에이전트가 대개 실패하는 부분입니다.** 물리치료 학생들을 위해 만든 텍스트 기반 환자 에이전트는 믿을 만한 병력, 증상, 감정을 갖추었지만 협조적이고 예측 가능한 상태에 머물렀습니다([[falling-carrington-ai-mirror-physiotherapy-2026|Falling과 Carrington (2026)]]). 학생들은 더 명확하고 더 노골적이며 더 선형적인 질문을 하도록 배웠는데, 시스템이 답한 것이 바로 그것이었기 때문이며, 그래서 대화는 정보 수집으로 붕괴했습니다. 어려움은 환자가 아니라 상호작용에 있었습니다. 같은 에이전트가 어떤 학생에게는 대화하기 어렵다고, 다른 학생에게는 매력적이라고 불렸습니다. 마오리 건강 모형에 근거한 그들의 에이전트는 추가적인 격차를 드러냈습니다. 학생과 경력 있는 임상의는 일, whānau, 주거에 관한 맥락을 이끌어냈지만, 그것이 다음 질문을 재구성하도록 두는 대신 생의학적 그림 옆에 두고 떠났습니다.

## 위임할 수 없는 것

모의 대화에 관한 대부분의 연구는 에이전트가 자기 역할을 얼마나 충실히 수행하는지를 묻습니다. [[alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026|Álvarez-Rubio (2026)]]는 그 이전의 질문을 던집니다. 브리핑, 시나리오, 디브리핑으로 이어지는 모의 순환 전체에서 [[teacher-role|교사]]가 아예 넘길 수 없는 것은 무엇인가입니다. 이 논문은 위임의 작동을 네 가지로 구분합니다. 실행, 전달, 촉진, 그리고 약속의 인수입니다. 실행과 전달은 교사가 나중에 실패를 교정할 수 있게 합니다. 촉진은 활동의 구조에 관한 판단을 넘깁니다. 네 번째는 다르게 실패합니다. 약속의 본질적 조건은 이유를 요구할 수 있는 사람들과의 관계로서의 답변 책임이기 때문입니다. 에이전트는 디브리핑 기능을 수행할 수 있지만, 그에 대해 답하는 당사자가 될 수는 없습니다. 이 설명에 따르면 인간만큼 디브리핑을 잘하는 챗봇도 결코 답변 책임을 지지 않으므로, 더 강한 디브리핑 증거가 그 선을 옮길 수는 없습니다.

이 틀은 목록이 아니라 검사로 쓰입니다. 세 가지 질문이 어떤 기능이든 결정합니다. 에이전트에게 무엇이 넘어가는지, 교사가 실패를 교정할 수 있는지, 그리고 에이전트의 말 뒤에 설 것을 누구에게 요구할 수 있는지입니다. 세 번째에 답이 없는 기능은 후보가 아닙니다. 준비 단계에 적용하면 이 검사는 여섯 가지 판정을 냅니다. 진단과 물류는 위임 가능하고, 명시된 목표는 부분적으로 위임 가능하며, 픽션 계약, [[pedagogical-safety|교수법적 안전과 심리적 안전]], [[assessment|평가]] 조건은 거부됩니다. 디브리핑에서 논문은 에이전트가 취할 수 있는 세 가지 입장, 즉 전문가, 등장인물, 마이유티크(Maieutic)를 제시하고, 마이유티크의 실패 양식을 보고합니다. 결코 답하지 않음으로써 가르치도록 만들어진 에이전트는 학생들을 좌절하게 남겼습니다. 이것은 설계 틀이지 결과 연구가 아닙니다. 저자들은 연구를 위해 수집된 데이터가 없으며, 보고된 배치는 교사 자신의 관찰을 통해 읽은 파일럿이라고 밝힙니다.

모의 환자가 애초에 겨냥한 정의적 성과에 실제로 도달하는지는 별개의 질문입니다. [[ismail-affective-domain-ai-healthcare-review-2026|AI 지원 의료 교육에서 정의적 영역을 다룬 고찰]]은 문헌이 적고 성과가 대부분 [[self-report-measures|자기보고]]된 확신이며, 관찰된 의사소통을 측정한 연구는 드물다고 봅니다.

모의 기반 약학교육에 관한 서사적 고찰은 생성형 AI를 새로운 양식이 아니라 기존 모의 위에 얹히는 증폭 계층으로 위치 짓습니다([[john-currie-pharmacy-simulation-ai-2027|John and Currie]]). 그 계층 안에서 예측형, 생성형, 에이전트형 도구는 서로 다른 위험을 지닙니다. 이 고찰의 증거는 그 구조가 가장 정교한 곳에서 가장 희박합니다. 모의에서 직무 수행으로의 [[transfer-of-learning|전이]]는 설계의 전제일 뿐 입증된 성과가 아닙니다.

## 실천을 위한 함의

- 교수자는 AI 모의를 증거가 가장 강한 곳 — 병력 청취와 기초 의사소통 같은 구조화된 목표 — 에 배치하고, 복잡한 정신운동과 정서적으로 부담 있는 시나리오는 인간 표준화 환자와 실습 배치에 남길 수 있습니다.
- 교육과정 설계자는 플랫폼 충실도가 아니라 연속된 프로그램 안에서의 위치로 모의를 판단하고, 어떤 맥락이 반복되는지와 한 경험의 증거가 다음으로 어떻게 이어지는지 결정할 수 있습니다.
- 교수진 개발자는 예비 교사가 모의 학생과 연습하게 하기 전에 실제 학생이 저지르는 오류에 비추어 시뮬레이터를 측정할 수 있습니다. 조정된 시뮬레이터조차 그런 오류를 놓치기 때문입니다.
- 평가 설계자는 디브리핑의 품질이 어떻든 평가 조건과 디브리핑의 책임을 에이전트에게 넘기지 않고 교사에게 둘 수 있습니다.
- 교수 설계자는 매개변수 통제를 무엇을 바꿀지에 관한 안내와 무엇이 바뀌었는지의 기록과 함께 제공할 수 있습니다. 통제에 접근하는 것만으로는 이득이 나지 않았기 때문입니다.
- 연구자는 모의 연구가 시나리오 내 수행을 측정했는지 실무로의 전이를 측정했는지 밝히고, 대본 사례의 이득을 잘 정의되지 않은 문제에 대한 준비로 제시하지 않을 수 있습니다.

## 흔한 오해

- **"모의는 더 저렴하므로 차선책이다."** 자율 [[llm|LLM]] 모의 조종사는 **항공 교통 관제 모의를 담당하는 전문 인간 역할 수행자를 대체하여 훈련 용량의 병목을 없앱니다**. 제약은 충실도가 아니라 인력이었습니다. 인간 역할 수행자를 구하기 어려운 곳에서 LLM 모의는 대체물이 아니라 유일하게 가능한 선택입니다.
- **"모의 장치는 평균적인 사례처럼 행동해야 한다."** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin et al., 2026)]]은 정책 에이전트를 **적대적으로 행동하도록 설계된 LLM 환자 모의 장치**와 짝지웁니다. 협력적으로 설계된 모의 장치는 학습자의 연습을 실제 진료보다 쉽게 만들며, 이는 훈련이 필요로 하는 것과 정반대입니다.
- **"대본이 있는 시나리오는 불확실성 속의 의사결정을 가르친다."** SupplyNet의 맥락적 다중 에이전트는 대본이 아니라 **학습자의 결정에서 창발하는 역학**을 생성합니다. 대본 시나리오는 알려진 경로를 예행연습하고, 창발적 시나리오는 결정을 예행연습합니다.

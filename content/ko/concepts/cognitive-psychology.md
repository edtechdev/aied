---
title: 인지 심리학
created: "2026-08-27T10:52:12-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
translation_of: concepts/cognitive-psychology
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
---
*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **인지 심리학/인지주의** — 학습을 관찰 가능한 행동만이 아니라 내면의 정신 과정 — 주의, 지각, 기억, 추론, 메타인지 — 을 통해 설명하는 이론의 계열입니다. [[ai-education|AI in education]]에서 인지주의적 가정은 이 분야의 가장 특징적인 기여들을 떠받칩니다. 학습자의 지식을 모형화하는 [[intelligent-tutoring|지능형 튜터링]] 체계, 학습자가 아는 것을 추적하는 [[knowledge-tracing|지식 추적]]과 [[cognitive-diagnosis|인지 진단]], 오류 진단에 뿌리를 둔 [[feedback|피드백]] 설계, 그리고 [[student-modeling|learner modeling and adaptive instruction]] 계열 전체가 그것입니다. 인지주의는 [[behaviorism|행동주의]](학습을 행동의 변화로 봄)와 [[constructivist|constructivism]](학습을 능동적인 의미 구축으로 봄) 사이의 중간 지대이며, 초기 AIED를 움직인 마음의 컴퓨터 은유와 가장 밀접하게 묶인 이론적 렌즈입니다.

## 생각해 볼 질문들

- '학습'을 생각할 때, 여러분은 누군가가 하는 것의 변화를 떠올립니까, 아니면 그가 아는 것과 인출할 수 있는 것의 변화를 떠올립니까? 그 구분이 AI 조력 도구가 실제로 작동하는지를 판단하는 방식을 어떻게 바꿀 수 있겠습니까?
- AI 조력은 '컴퓨터 은유' 위에 세워집니다. 기억의 한계를 지닌 정보 처리 체계로서 마음을 다루는 것입니다. 그 은유가 강력하다고 느껴지는 곳은 어디이며, 인간이 학습하는 방식의 중요한 무언가를 놓칠 수 있는 곳은 어디입니까?
- 어떤 AI 도구가 과제를 노력 없게 만듭니다. 다음 단계를 설명하고, 마찰을 줄이며, 학습자는 그것을 쓰는 동안 훌륭하게 수행합니다. 그것이 성공적인 [[teacher-role|teaching]]로 쳐 줍니까? 학습자가 이제 도구 없이 그것을 할 수 있는지를 어떻게 알 수 있겠습니까?
- [[cognitive-load-theory|인지 부하 이론]]은 내재 부하, 외재 부하, 본래적 부하를 구분합니다. AI 조력을 설계한다면 어떤 유형의 부하를 의도적으로 줄이려 하겠으며, 어떤 부하를 제거하지 않도록 조심하겠습니까?
- 학습자가 기억과 추론을 AI에 외주화할 수 있다는 것을 안다면, 그것이 현명한 전략인 때는 언제이며 학습을 조용히 막는 지름길인 때는 언제입니까? 무엇이 그 차이를 결정합니까?
- 인지주의는 지식이 구성 요소로 쪼개져 시간에 따라 추적될 수 있다고 가정합니다. 학습자의 이해를 추적 가능한 지식 구성 요소들의 집합으로 환원할 때 무엇이 손실될 수 있겠습니까?

## 들어가며

인지 심리학은 학습을 내면의 정신적 표상 — 기억에 담긴 개념, 도식, 절차 — 의 변화로 다루는 [[learning-theories|학습 이론]] 전통이며, 관찰 가능한 행동의 변화로 다루지 않습니다. 그것의 정보 처리 어휘(주의, 부호화, 인출, 제한된 작업 기억)는 학습 곤란의 진단 언어와 [[intelligent-tutoring|지능형 튜터링]]과 [[knowledge-tracing|지식 추적]]의 토대가 되는 구조를 모두 제공했습니다. 학습자의 내면 상태를 추론하고 그에 적응하는 체계들입니다. 이것은 이 지식 기반 전반에 걸친 [[metacognition|메타인지]], [[desirable-difficulties|바람직한 어려움]], [[self-regulated-learning|자기조절 학습]]의 참조 틀로 남아 있습니다.

과학 영상 시청 중 학습자의 EEG에서 이미지를 재구성한 [[seeing-cognitive-representations-eeg-reconstruction|Su et al. (2026)]]는 표상 충실도가 검사 수행을 추적한다는 것을 발견했습니다(회귀 계수 0.8481, R² = 0.79). 내적 표상의 측정치가 부호화를 지표화할 수 있다는 직접적인 증거입니다.

## 핵심 관념들

- **학습은 내면의 정신적 표상의 변화이다.** 인지주의는 학습이 기억 속 지식의 습득, 저장, 재구성 — 개념, 도식, 절차 — 을 수반하며, 관찰 가능한 반응의 변화만이 아니라고 주장합니다. 학습자가 *무엇을 아는가와 인출할 수 있는가*가 중요한 것이지, 그가 단지 무엇을 하는가만이 아닙니다.
- **정보 처리(컴퓨터) 은유.** 마음은 역량과 병목을 지닌 정보 처리 체계로 다루어집니다. 잠재 능력의 [[item-response-theory|measurement]], 작업 기억의 한계, 부호화와 인출이 그것이며, 이것이야말로 AI 조력(학습자의 인지를 모형화하고 적응하는 컴퓨터 프로그램)을 자연스러운 결합으로 만든 바로 그 모형입니다.
- **주의와 기억은 제한되어 있다.** 작업 기억은 제한된 역량을 지니며, 지속적인 학습은 복습, 정교화, [[retrieval-spacing-interleaving|retrieval practice]]을 통한 장기 기억으로의 부호화를 요구합니다. 이것은 인지주의를 [[cognitive-offloading|인지 부하 외주화]](기억/처리를 외부 도구에 위임하는 것)에 관한 [[research-methods-aied|research]]와 AI가 인출과 연습을 우회할 때의 "수행–학습 격차"에 연결합니다.
- **메타인지는 인지를 규제한다.** [[metacognition|메타인지]] — 자신의 사고를 감시하고 통제하는 것 — 은 특징적으로 인지주의적인 구성물이며, 언제 AI에 의존할지에 대한 학습자의 보정이 학습에 왜 중요한지를 설명합니다([[cognitive-offloading|인지 부하 외주화]]과 [[self-regulated-learning|자기조절 학습]] 참조).
- **지식은 분해 가능하고 추적 가능하다.** 인지주의적 AIED는 학습자의 지식이 구성 요소들로 표상되고 시간에 따라 추적될 수 있다고 가정합니다. 이것이 [[knowledge-tracing|지식 추적]], [[cognitive-diagnosis|인지 진단]], [[item-response-theory|문항반응이론]]의 기반입니다. 추적 가능성은 채점 규칙이기도 합니다. 네 가지 [[knowledge-tracing|지식 추적]] 갱신 규칙을 동일한 ASSISTments 사건 시퀀스에 적용한 결과, 보조를 받은 완료를 모두 인정하는 규칙은 학생-기술 쌍의 93.9%를 숙달로 판정한 반면, 보조를 받은 행을 실패한 첫 시도로 읽는 규칙에서는 72.8%였습니다. 관대한 규칙이 조기에 숙달로 판정한 쌍은 이후 무보조 정확도 0.709에 그쳤고, 두 규칙이 일치한 경우에는 0.857이었습니다([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). 모형은 증거 규칙이 세도록 허용하는 것만 추적합니다.

## AI 교육에서의 인지주의

### AIED의 인지주의적 계보

인지주의는 AI 교육이 존재하는 것 자체에 가장 책임이 있는 이론일 것입니다. 초기의 인지적 조력 도구들(예: Anderson의 ACT-R 기반 조력 도구들)은 학습이 생산 규칙으로 모형화될 수 있고 어떤 체계가 학습자가 숙달한 규칙을 추적할 수 있다는 가정을 [[embodied-learning|embodied]]했습니다. 이것은 여전히 이 분야를 규정하는 표준적 구조를 낳았습니다. 영역 모형, 학습자의 지식 상태를 추적하는 [[student-modeling|student model]], 수업을 적응시키는 [[pedagogy|pedagogical]] 모형이며, 모두 인지주의적 기원을 지닙니다. 현대의 [[knowledge-tracing|지식 추적]](베이즈적, 심층 학습, IRT 기반)과 [[cognitive-diagnosis|인지 진단]]은 이 전통을 이어갑니다. 같은 가정이 [[intelligent-tutoring|지능형 튜터링]], [[adaptive-learning|적응 학습]], [[personalized-learning|개인화 학습]]을 떠받치며, 이들은 지식 기반에서 [[student-modeling|Learner Modeling and Adaptive Instruction]]이라는 우산 아래 묶입니다.

### 인지 부하와 수업 설계

인지 부하 이론(CLT)은 [[learning-design|instructional design]]에서 가장 널리 적용되는 인지주의적 틀입니다. 내재 부하(과제 복잡성), 외재 부하(제시 마찰), 본래적 부하(도식 구축 노력)를 구분합니다. 잘 설계된 AI는 외재 부하를 줄이면서 본래적 처리를 보존해야 하며, 불충분하게 통합된 AI는 셋 모두를 줄여 완성된 과제와 빈 학습을 남깁니다. CLT의 작업 기억 틀짓기는 [[cognitive-offloading|인지 부하 외주화]]에 관한 논쟁에서도 중심적입니다. AI가 해로운 외재 부하를 줄이는지, 아니면 학습을 낳는 본래적 처리를 단락시키는지가 그것입니다.

부하는 얼마나 들였는지가 아니라 노력이 어떻게 조직되었는지를 추적했습니다. 생성형 AI로 수업 계획을 설계한 67명의 예비 교사 가운데 질이 높은 집단은 보고된 노력에서 차이가 없었지만(2.85 대 3.26) 정신적 요구(3.09 대 4.03)와 좌절(2.12 대 3.82)은 더 낮다고 보고했습니다([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang et al. (2026)]]).

Mayer의 멀티미디어 학습 인지 이론(CTML)은 같은 작업 기억 가정을 재료 자체에 적용합니다. 그 처방은 이례적으로 구체적입니다. 학습자는 말과 그림을 함께 볼 때 말만 볼 때보다 더 잘하고, 외재적 재료가 제외될 때, 수업이 하나의 연속된 단위로 제시되기보다 분절되고 학습자가 속도를 정할 때, 대응하는 말과 그림이 가까이 동시에 나타날 때 더 잘합니다. 또한 해설이 형식적이거나 기계 생성된 것이 아니라 대화체의 친근한 인간 음성일 때도 더 잘합니다.

### 주의: 끊임없이 측정되지만 좀처럼 정의되지 않음

인지주의는 주의를 핵심 과정 가운데 하나로 두었지만 그 용어를 느슨하게 남겨 두었고, AI 교육 문헌은 그 느슨함을 이어받았습니다. 이곳의 연구들에서 그것은 세 가지 다른 것을 지명합니다. 시선이 어디를 향하는지, 마음이 과제에 머무는지, 그리고 과제가 얼마나 많은 통제 노력을 동원하는지입니다. 각각은 고유의 측정을 지니며, 이것들을 뒤섞는 것이 정확도 수치가 논문 사이를 잘 건너가지 못하는 이유입니다.

마음 방황 탐지는 그 느슨함의 비용을 보여 줍니다. Bodonhelyi와 동료들은 60편의 연구를 검토한 뒤 하나의 개인 독립 프로토콜 아래 14개 데이터셋을 다시 실행했습니다. 평균 AUC는 보고된 87.6%에서, 모형을 보지 못한 학습자에게 시험했을 때 59.1%로 떨어졌습니다([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi 등, 2027]]). 모든 양상이 우연 이상으로 남았고 어느 것도 크게 그것을 넘지 못했는데, 이것이 교실에서 [[sensor-and-gaze-analytics|주의를 감지하는]] 일의 정직한 최신 상태입니다.

주의는 또한 AI 사용이 훼손한다고 비난받는 결과이며, 증거는 기제에 따라 갈라집니다. [[higher-ed|대학생]] 530명 가운데 디지털 방해가 낮은 것과 함께 나타난 전략은 의지력이 아니라 자기조절 전략 — 목표 설정, 환경 구조화, 시간 관리 — 이었습니다([[decreasing-digital-distraction-college-online-learning-2026|Shi 등, 2026]]). 6~7세 아동 13명과 성인 16명이 스캐너 안에서 ChatGPT와 같은 5분짜리 대화를 나누었습니다. 성인은 전두-두정 네트워크(F(1,27) = 8.77, P = 0.006)와 현저성 네트워크(F(1,27) = 5.65, P = 0.025)에서 더 강한 네트워크 내 연결성을 보였고, 아동은 그렇지 않았습니다([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus 등, 2026]]). 그것은 한 과제에서의 작은 발달적 차이이지 주의 지속 시간에 대한 판결이 아닙니다.

실천을 위해서는 이 구분이 중요합니다. "주의"를 보고하는 도구는 보통 시선이나 과제 이탈 분류기를 보고하는 것이며, 어느 것도 학습자가 참여하고 있거나 배우고 있다는 주장을 허가하지 않습니다. 결과 측면은 [[student-engagement|학생 참여]]를 참조하십시오.

### 인지주의 대 행동주의와 구성주의

- **[[behaviorism|행동주의]]와 비교:** 행동주의는 학습을 강화와 반복 훈련을 통한 관찰 가능한 행동 변화로 설명하며, 인지주의는 내면의 표상과 정신 상태의 추적을 주장합니다. AI 실천은 종종 "이름은 구성주의, 실천은 행동주의"의 격차를 보이지만, 인지주의적 설계(학습자 모형화, 지식 추적)는 반응을 단순히 강화하기보다 학습자의 추론된 지식을 *표상하고 그에 적응하기* 때문에 순수한 행동주의적 반복 훈련과 피드백과는 구분됩니다.
- **[[constructivist|constructivism]]와 비교:** 구성주의는 [[learners|학습자]]가 경험을 통해 능동적으로 의미를 구성한다고 보며, 인지주의는 (종종 사전 구조화된) 지식과 기술의 정확한 부호화를 강조합니다. AIED의 인지주의적 계보(구조화된 영역, 명시적 지식 구성 요소)는 구성주의자들에게 때로 지나치게 행동주의적이거나 지나치게 전달 지향적으로 비판받으며, 인지주의는 지식을 표상하고 추적하는 것이야말로 진정으로 적응적인 수업을 가능하게 하는 것이라고 반론합니다.
- **[[learning-sciences|learning sciences]]과 비교:** 인지주의는 그 분야가 설계에 사용하는 기제들 — 작업 기억, 부호화, 인출, 분해 가능한 지식 구성 요소 — 을 제공하지만, 그 자체로 설계 지향적이지는 않습니다. 인지주의는 학습이 어떻게 일어나는지를 설명하고, 학습 과학은 그것이 일어나는 환경을 어떻게 만들지를 묻고 그 설계들을 경험적 검증에 처합니다.

### AI 시대의 긴장: 인지주의의 경계가 압박받고 있다

[[generative-ai|Generative AI]]는 인지주의를 연장하기도 하고 도전하기도 합니다. 지식 표상을 더 강력하게 만들어([[knowledge-tracing|지식 추적]]으로 추적되고 [[student-modeling|학습자 모델링과 적응형 수업]]로 적응될 수 있는 지식 엔진으로서의 LLM) 연장합니다. 인지가 "어디 있는가"를 복잡하게 만들어 도전합니다. AI가 추론, 기억, 심지어 메타인지와 유사한 기능까지 수행할 때, 학습이 개인의 마음에서 일어나는 내면의 처리라는 인지주의적 가정은 동요합니다. [[distributed-cognition|분산 인지]], [[ai-cognitive-partner-co-regulation-learning|co-regulation]], 탈인간적 구상들은 인지가 인간과 인공 체계에 걸쳐 분산될 수 있다고 논증하기 때문입니다. 그럼에도 인지주의적 질문은 이 분야의 중심 질문으로 남습니다. *학습자가 지식을 내면화하는가, 아니면 도구가 그것을 담고 있는가?* 이것이 가장 순수한 형태의 인지 부하 외주화와 수행–학습 격차의 질문입니다.

2026년의 한 실험은 그 경계의 기억 측면에 구체적인 실패 양상을 부여합니다. 오해를 부르는 AI 요약을 읽은 성인 328명 가운데 44.8%만이 나중에 영상 세부 내용을 정확히 식별한 반면, 일관된 요약을 읽은 집단에서는 83.6%가 그랬습니다. AI 또는 인간이라는 표시는 차이를 만들지 않았고, AI에 대한 자기보고 [[trust|신뢰]]도 마찬가지였습니다([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). 이는 교실 학습이 아니라 출처 기억에 관한 것이지만, 유창한 요약은 학습자의 출처 기록을 덮어쓸 수 있으며, 이는 학습과 평가에 중요합니다.

## 실천을 위한 함의

1. **수행이 아니라 내면화를 위해 설계하십시오.** 인지주의적 AIED는 학습자가 도구 *없이* 지식을 인출하고 적용할 수 있는지로 평가되어야 하며, 보조된 수행으로 평가되어서는 안 됩니다. 이것이 [[ai-misuse-learning-harm|performance–learning gap]]이며 보조 없는 [[transfer-of-learning|transfer]]를 측정해야 할 근거입니다.
2. **학습자를 표상하되 단순히 반응하지는 마십시오.** 구조화된 [[student-modeling|학습자 모델링과 적응형 수업]]와 [[knowledge-tracing|지식 추적]]을 AI 대화에 부착하여, 체계가 유창하지만 맹목적으로 반응하기보다 추론된 지식에 적응하게 하십시오.([[educlaw-bench-pedagogical-llm-agents-2026|Lee, 2026]])
3. **작업 기억의 한계를 존중하십시오.** AI UX에 인지 부하 이론을 적용하십시오. 외재 부하(마찰, 과부하된 인터페이스)를 줄이는 한편 모든 인지적 요구를 최소화하기보다 본래적 처리([[desirable-difficulties|productive struggle]], 인출 연습)를 보존하십시오.
4. **메타인지를 보정하십시오.** 학습자가 언제 외주화할지를 [[metacognition|메타인지]]가 지배하기 때문에, 보정을 가르치는 것(자신이 보조 없이 실제로 할 수 있는 것을 아는 것)은 과잉 의존에 대한 인지주의적 답입니다([[cognitive-offloading|인지 부하 외주화]] 참조).

발달은 별개의 질문입니다. 이 기제들은 안정적인 것으로 다루어지는 반면, [[developmental-psychology|발달 심리학]]은 그것들이 연령에 따라 어떻게 변하며, 그것이 연령대별 AI 사용에 무엇을 의미하는지를 묻습니다.

## 흔한 오해

- **"정신적 표상은 관찰할 수 없으므로 학습에 관한 인지적 주장은 가정일 뿐입니다."** 과학 영상 시청 중 학습자의 **EEG**에서 이미지를 재구성한 연구는 **표상 충실도가 검사 수행을 추적한다**는 것을 발견했습니다(회귀 계수 **0.8481, R² = 0.79**). 내적 표상이라는 인지주의적 전제는 측정 가능하며, 그 측정은 결과를 예측했습니다.
- **"높은 R²는 표상이 학습을 설명한다는 뜻입니다."** R² = 0.79는 같은 자료에서의 충실도와 수행 사이의 강한 연관입니다. 충실도를 높이면 수행이 높아진다는 개입 주장을 확립하지는 않습니다.
- **"지식 구성 요소는 편의상의 모형화 허구입니다."** 분해 가능성은 [[knowledge-tracing|지식 추적]]과 [[cognitive-diagnosis|인지 진단]]를 가능하게 하는 것이며, 그 방법들은 이 가정이 성립하는 정도까지 작동합니다. 그것을 허구로 다루면 방법들이 쓸 만한 추정치를 내는 이유를 버리게 되고, 사실로 다루면 적합된 모형이 마음에 대해 말해 주는 것을 과장하게 됩니다.

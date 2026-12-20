---
title: 문제 기반 학습
created: "2026-08-20T06:55:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, collaborative-learning, scaffolding]
technology: [generative-ai]
discipline: [medical education, engineering education]
level: [higher ed]
confidence: high
translation_of: concepts/problem-based-learning
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [project-based-learning, case-based-learning, active-learning, collaborative-learning, scaffolding, critical-thinking, metacognition, cognitive-offloading, authentic-assessment, generative-ai, ai-literacy, medical-education, engineering-education, higher-ed, productive-failure]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, educators-engagement-ai-pbl-review-2026, genai-simulate-patient-history-pbl-2026, learn-framework-responsible-genai-pbl-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, pbl-biomedical-engineering-genai-2026, ai-pbl-computational-thinking-2026, genai-counter-learner-groupthink-2025, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, genai-scenario-based-healthcare-education-2026, chen-osman-preservice-physics-tpack-ctd-pbl-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026]
connected_faqs: [ai-help-hurt-collaborative-learning]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **문제 기반 학습(PBL)** — 학생들이 현실적이고 종종 비구조적인 문제를 이해하고 해결하기 위해 일하면서 지식과 기술을 습득하는 학습자 중심 교수법으로, 촉진자가 교수를 전달하기보다 탐구를 안내합니다. AI 시대에 PBL의 구조적 특징 — 문제 주도 탐구, [[collaborative-learning|협업적 지식 구성]], 교수보다 촉진, 그리고 [[reflection|초인지적 성찰]] — 은 [[generative-ai|생성 AI]] 통합이 대체적이 아니라 교육적으로 생산적이 되는 바로 그 조건으로 부상했습니다.

## 생각해 볼 질문들

- 문제 기반 학습에서 *문제*는 [[curriculum-design|교과 과정]]의 동력입니다. 다른 곳에서 가르친 내용의 예시가 아니라 그렇습니다. 진짜 문제를 먼저 해결했기 때문에 무언가를 깊이 배웠던 때를 떠올릴 수 있습니까?
- 이 페이지는 PBL의 특징(문제 주도 탐구, 협업, 촉진, 성찰)이 AI가 생산적인 동료가 되고 지름길이 되지 않는 바로 그 조건이라고 주장합니다. 그 까닭은 무엇일까요?
- AI는 제출된 산출물과 그것을 만들어 낸 노력 사이의 연결을 끊습니다. 이것이 'artifact-as-proxy'(대리물로서의 산출물) 문제입니다. 산출물이 아니라 과정을 평가하는 것이 어떻게 도움이 되며, 과정 [[assessment|평가]]을 어렵게 만드는 것은 무엇입니까?
- PBL은 전문적 역량이 반복적 실행이 아니라 적응적 판단을 필요로 하기 때문에 부분적으로 의학 교육에서 비롯했습니다. 그 둘의 차이는 무엇이며, AI는 우리가 어느 것을 훈련하는지를 어떻게 바꿉니까?
- AI가 이제 'wicked problems'(난해한 문제)와 복잡한 실제 사례를 더 많은 학생에게 접근 가능하게 만들 수 있다면, 도전에 이르는 것이 쉬워질 때 무엇이 잃힐 수 있습니까?
- PBL 환경에서 AI가 문제, 힌트, 답을 주는 것 사이의 선을 어디에 그어야 합니까? 어느 순간에 어느 것이 옳은 행동인지를 결정하는 것은 무엇입니까?

## 들어가며

PBL은 의학 교육(McMaster University, 1960년대)에서 비롯하여 이후 [[medical-education|보건 전문직]], 공학, 그리고 [[k-12]]로 퍼졌습니다. 학습자는 학습 욕구를 진단하고, 자원을 파악하며, 해결책을 구성할 책임을 지는 반면, 촉진자는 그 과정에 비계를 떠받칩니다. PBL의 독특한 주장은 *문제*가 교과 과정의 동력이라는 것 — 다른 곳에서 가르친 내용의 예시가 아니라 내용이 학습되는 맥락이라는 것 — 입니다.

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi and van der Merwe (2026)]]는 직접적인 비교를 제시합니다. 문제 기반 대화 열 개는 대화를 지속하며 더 깊은 설명에 이르렀고, 구조화된 절차적 대화 서른 개는 묻고 답하고 고맙다고 말하는 형태로 무너져 끝났습니다.

## AI 시대의 PBL

지식 기반의 [[research-methods-aied|연구]]는 PBL이 생산적인 AI 통합에 대한 사유의 초점이 되었음을 보여 줍니다.

- **PBL의 구조적 조건이 AI 통합을 생산적으로 만든다.** [[pbl-structural-conditions-ai-2026|Rowe (2026)]]는 PBL의 핵심 특징 — 문제 주도 탐구, 협업적 구성, 촉진, [[metacognition|초인지적]] 성찰 — 이 AI가 지름길이 아니라 [[educational-development|전문성 개발]]의 동료로 기능하는 바로 그 조건이라고 주장합니다. 이 조화는 구조적이며 소급적이지 않습니다. PBL은 AI가 존재하기 전에 전문적 역량이 반복적 실행이 아니라 적응적 판단을 필요로 한다는 인식에 뿌리를 두고 이러한 조건들을 중심으로 설계되었습니다.
- **AI가 문제 복잡성의 상한을 높인다.** 같은 논증은 AI가 PBL이 다룰 수 있는 문제의 범주를 확장하여, "wicked problems"와 복잡한 실제 사례를 이전에는 이르지 못했던 학생들에게 접근 가능하게 만든다고 합니다.
- **artifact-as-proxy 문제.** AI는 제출된 산출물과 그것을 만들어 낸 [[student-engagement|참여]] 사이의 연결을 끊습니다. 이것은 PBL이 산출물이 아니라 *과정*과 드러난 이해를 평가하기 때문에 잘 대처할 수 있는 문제입니다. 이것은 PBL을 [[authentic-assessment|진정한]] 평가 및 [[process-oriented-assessment|과정 기반 평가]], 그리고 지식 기반의 [[cognitive-offloading|과잉 의존]] 문헌과 연결합니다.

GenAI 지원 PBL을 프로젝트 기반 학습과 함께 묶는 3수준 메타 분석은 산출물과 해결책 수행을 별도의 모형에 두는데, 그것이 내면화된 학습이 아니라 인간-AI 협업 산출물을 측정하기 때문입니다. 그 추정치는 검토자들이 보고한 것 가운데 가장 큽니다(g = 1.958). 하지만 단 6개 연구에만 기반하고 0을 가로지르는 대략 [−0.740, 4.656]의 95% 예측 구간을 지니고 있어, 위의 artifact-as-proxy 주의의 [[quantitative-research|양적]] 형태가 됩니다([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]).
- **[[scaffolding|적응적 비계]]로서의 ChatGPT.** [[ai-enhanced-pbl-chatgpt-scaffolding-2026|La Sunra et al. (2026)]]는 AI 강화 PBL 프레임워크 안에 적응적 비계로 통합된 ChatGPT가 K-12(8학년 120명)에서 [[critical-thinking|비판적 사고]]와 [[personalized-learning|개인화된 학습]]을 향상시키는 것을 보여 줍니다. 이것은 AI를 답을 내는 기계가 아니라 PBL 안의 지원으로 다룹니다.
- **집단사고에 맞서는 이견 주입 에이전트.** 직업 간 PBL 세션에서 세 개의 지정된 시점에 목소리를 낸 genAI 에이전트가 논쟁적인 관점을 도입했고, 학생들은 그것을 반박하는 것이 발언할 수 있는 사회적으로 허용되는 방법을 주었다고 보고했습니다. 에이전트의 응답을 거부할 때에도 그 불일치가 성찰을 자극했습니다([[genai-counter-learner-groupthink-2025|Wiss et al. (2025)]]).
- **예비 교사 준비로부터의 준실험적 근거.** [[chen-osman-preservice-physics-tpack-ctd-pbl-2026|Chen and Osman (2026)]]는 130명의 3학년 예비 [[physics-education|물리]] 교사(조건당 65명)에게 8주간의 AI 지원 CTD-PBL 모듈을 전통적 교수와 비교하며, 과업별 프롬프트 템플릿을 통해 DeepSeek을 제한된 비계로 사용했습니다. 수업 아이디어 생성, 자원 조직, 설명 비교, 또래 [[feedback|피드백]] 프롬프트, 수정 계획이 그것입니다. 모든 AI 출력은 내용의 정확성, 교수법적 적절성, 실현 가능성, 그리고 [[ethics|윤리]]에 대한 검증을 통과해야 교수 인공물로 들어갈 수 있었습니다. 모듈 집단은 더 높은 사후 [[tpack|TPACK]](M = 4.04 대 3.40, d = 1.02)과 더 높은 지각된 [[problem-solving|협업적 문제 해결]](M = 3.62 대 3.05, d = 0.88)을 보고했으며, 가장 큰 상호작용 효과는 공유된 지식 구성과 사회적 규제에 나타났습니다. 이것은 바로 위의 구조적 논증이 AI가 강화하기보다 지름길로 만들 것이라고 예측하는 협업적 과정 차원입니다. 저자들은 AI가 독립 변수로 분리되지 않았다고 명시합니다. 그 차이는 문제 기반 과업, 구조화된 협업, [[teacher-role|교수자]] 비계, [[peer-assessment|또래 피드백]], 성찰적 수정이라는 전체 조건에 부착되며, 두 결과 모두 관찰된 실행이 아니라 [[self-report-measures|자기 보고]] 인식이었습니다.
- **책임 있는 사용 프레임워크.** [[learn-framework-responsible-genai-pbl-2026|Uden & Hwang (2026)]]는 신경과학에 기반한 **LEARN** 프레임워크([[lifelong-learning|평생 학습]], 참여(Engagement), 능동적 처리, 성찰(Reflection), 신경 기반 설계)를 발전시켜, PBL 안에서 생성 AI 사용을 윤리적으로 근거 짓고, [[cognitive-offloading|인지 외주화]]와 진실성 침식에 맞섭니다.
- **영역별 구현.** [[engineering-education|생체공학]]을 위한 PBL 프레임워크는 복제 패키지와 함께 요약과 코딩 지원을 위해 GenAI를 사용합니다([[pbl-biomedical-engineering-genai-2026|Nnamdi et al. 2026]]). AI 지원 PBL은 [[educational-robotics|로보틱스]]에서 [[computational-thinking|계산적 사고]]를 향상시킵니다([[ai-pbl-computational-thinking-2026|계산적 사고를 위한 AI 지원 PBL]]). genAI 기반 가상 환자는 병력 청취 지도 학습을 지원합니다([[genai-simulate-patient-history-pbl-2026|Mool et al. 2026]]).
- **근거 종합.** [[educators-engagement-ai-pbl-review-2026|Amdan et al. (2026)]]는 [[human-ai-collaboration|인간-컴퓨터 상호작용]] 프레임워크 안에서 PBL에서의 AI에 관한 교수자의 참여에 대한 50개 연구(2015–2024)를 [[meta-analysis-systematic-review|체계적으로 검토]]합니다.
- **시나리오 기반 PBL에서의 GenAI.** [[genai-scenario-based-healthcare-education-2026|Neto and colleagues (2026)]]는 보건의료 교육에서 GenAI에 관한 체계적 검토에서 시나리오 기반 접근법들 가운데 문제 기반 학습을 포함하며, [[prompt-engineering|프롬프트 설계]]가 교수 명세로 기능하고 하이브리드 인간-AI 협업이 완전 자동화된 접근보다 우수하다는 것을 발견합니다. 이 검토는 생성된 내용이 교수 프레임워크와 더 강하게 조화해야 하고, PBL 맥락에서 더 재현 가능한 프롬프트 관행이 필요함을 부각합니다.

- **단계적 철회는 최종 선택을 판단 과제로 만든다.** [[abril-jimenez-human-centred-engineering-genai-2026|Abril-Jimenez et al. (2026)]]에서 공학 2학년 학생 105명이 GenAI를 사용해 문제를 탐색하고 프로토타입을 만든 뒤, 도구를 의도적으로 제한하고 기준을 미리 설정한 상태에서 해결책을 선택했습니다. 저자들은 비판적 평가를 도구 덕분이 아니라 그 제한 덕분으로 돌립니다.

- **AI는 튜터의 지식 전달은 수행할 수 있지만 집단 학습의 사회적 조절은 하지 못합니다.** 4주간의 약리학 준실험에서, [[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty & Rao (2026)]]는 AI 매개 PBL이 촉진자 주도 집단의 학업 성취 이득과 맞먹었으며(집단 간 p = 0.474), 촉진자 주도 집단은 집단 역학(26.51 대 24.74, p = 0.035)과 비판적 사고(14.75 대 13.09, p < 0.001)에서 이점을 유지했습니다.

이제 시험 점수 증거가 그러한 설계 논증들 옆에 놓입니다 — 다만 AI를 분리할 수 없는 설계에서입니다. 응급의학과 4학년 학생 121명을 대상으로 한 자기 통제 연구에서, 두 교수 단계에 걸친 기말 시험 점수는 ChatGPT 지원 PBL에서 68.97로, 그 이전의 60.23과 대비되었으며 평균 차이는 8.74(95% CI 7.16–10.31)였고, 합격률은 55.4%에서 78.5%로 올랐습니다([[cheng-chatgpt-problem-based-learning-emergency-medicine-2026|Cheng et al., 2026]]). 저자들은 PBL과 ChatGPT가 서로 다른 주제에서 고정된 순서로 함께 투입되었다고 분명히 밝히므로, 그 이득은 모델이 아니라 전체 조건에 붙습니다.

## PBL과 관련 교수법

PBL은 [[project-based-learning|프로젝트 기반 학습]]과 밀접하게 관련되어 있습니다. 둘 다 학습자 중심이고 문제/맥락 주도적입니다. 그러나 PBL은 탐구와 지식 구성을 요구하는 비구조적인 *문제*를 중심에 두는 반면, 프로젝트 기반 학습은 유형의 *산출물*이나 프로젝트를 만들어 내는 것을 중심에 둡니다. PBL은 사례 기반 학습과 [[inquiry-based-learning|탐구 기반 학습]]과도 가까운 친척이며, 이들은 문제 주도적이고 촉진 주도적인 구조를 공유합니다. 지식 기반의 지도에서 생산적인 AI 통합을 위한 구조적 논증은 PBL만이 아니라 이러한 특징을 공유하는 모든 교수법에 적용됩니다.

[[case-based-learning|사례 기반 학습]]이 더 가까운 이웃입니다. 그것은 준비된 사례와 정의된 교수 목표에서 출발하는 반면, PBL은 문제를 더 열린 채로 두고 탐구를 학생 주도로 남깁니다.

## AI 통합에 PBL이 중요한 이유

PBL은 산출물 생산보다 과정, 협업, 드러난 이해를 전면에 내세우므로, [[ai-literacy|책임 있는 AI 사용]]의 자연스러운 터전입니다. 학생들은 AI를 대체물이 아니라 동료로 *함께* 배웁니다. 촉진자의 역할과 문제의 설계가 AI가 학습을 뒷받침하는지 대체하는지를 결정하는 지렛대가 됩니다. 이것은 지식 기반 전역에 되풀이되는 [[human-in-the-loop-ai|인간의 감독]]과 평가 설계의 관심사와 같습니다.

### 생산적 실패와 PBL

[[productive-failure|생산적 실패(PF)]]는 PBL의 [[constructivist|구성주의]] 핵심 — [[learners|학습자]]가 교수에 앞서 문제에 참여한다는 것 — 을 공유하지만 구조는 다릅니다. PF는 교수를 의도적으로 주지 않고, 학습자가 해결책을 생성하도록 고군분투한 *이후*까지 비계를 떠받치지 않는 반면, PBL은 촉진을 내내 내장합니다. AI 시대의 PF 문헌은 AI가 문제 기반 환경 안에서 어떻게 행동해야 하는지를 직접 알려 줍니다. [[kim-ai-productive-failure-adult-2026|Kim et al. (2026)]]는 AI가 PF의 여러 단계에 걸쳐 비지시적 지원과 함께 [[desirable-difficulties|생산적 고군분투]]를 보존해야 한다고 보여 줍니다. [[puech-pedagogical-steering-llm-productive-failure-2025|Puech et al. (2025)]]는 [[llm|대규모 언어 모델]] [[intelligent-tutoring|튜터]]가 답을 주지 않고 여러 해결 시도를 이끌어내도록 조종될 수 있음을 보여 줍니다. [[rhaimi-productivemath-2025|ProductiveMath]]는 AI를 사용하여 고품질의 PF/PBL식 문제를 설계하는 것을 돕습니다. AI가 언제 문제를 주고, 힌트를 주고, 답을 주어야 하는가라는 설계 질문은 두 [[pedagogy|교수법]]에 공통됩니다.

## 실천을 위한 함의

교사는 학생이 AI를 열기 전에 평가 기준을 정하고 최종 선택을 위해 도구를 거둘 수 있습니다. 후보 해법들 중에서 고르는 일이 하나를 생성하는 일이 아니라 평가되는 과제가 되도록 하기 위해서입니다.

교사는 AI가 내용 전달을 담당할 때 집단 역학과 비판적 사고에 대해 촉진자에게 명시적 책임을 줄 수 있습니다. 약리학 시험에서 AI 매개 조건과 일치하지 않은 결과가 바로 그것들이었기 때문입니다.

교수 설계자는 과제 특화 템플릿과 검증 단계로 조수를 제한할 수 있습니다. 생성된 수업 아이디어, 자원, 설명이 교수 인공물에 들어가기 전에 정확성, 교수 적합성, 실현 가능성 점검을 통과하도록 하기 위해서입니다.

평가 설계자는 제출된 산출물만이 아니라 탐구 기록, 프롬프트, 수정, 연속된 시도를 채점할 수 있습니다. 정교하게 다듬은 산출물이 그것을 만든 노력을 더 이상 보여 주지 않기 때문입니다.

교육과정 설계자는 공유 지식 구성과 사회적 규제 과제를 집단 순서에 쓸 수 있습니다. 예비 물리 교사 연구가 그 과정 차원들에서 가장 큰 효과를 발견했기 때문입니다.

교원 개발자는 조수가 언제 문제, 힌트, 답을 제공해야 하는지 촉진자가 판단하도록 훈련할 수 있으며, 비지시적 지원이 생산적 고투를 보존했다는 생산적 실패 발견에 기대면 됩니다.

## 흔한 오해

- **"PBL 성과는 프로젝트 기반 학습 성과와 함께 통합되어야 한다."** 3수준 메타분석이 **산출물과 해결책 수행을 별도의 모형**에 두는 이유는 그것이 학습자 자신의 추론이 아니라 **인간-AI 협업**을 측정하기 때문입니다. 둘을 합치면 공동으로 생산된 산물을 학생의 공으로 돌리게 됩니다.
- **"협업 이득은 AI 사용의 부작용이다."** 한 연구는 더 높은 지각된 협업적 문제 해결(**M = 3.62 대 3.05, d = 0.88**)과 공유된 문제 해결(**3.40, d = 1.02**)을 발견했으며, **가장 큰 상호작용 효과는 공유된 지식 구성과 사회적 규제**에 나타났습니다. 이는 설계가 예측하는 협업 과정 차원입니다. 메커니즘은 도구가 아니라 구조화된 협업입니다.
- **"AI를 활용한 PBL은 주로 촉진자의 시간을 절약한다."** 측정 가능한 이득은 집단 구조가 그것을 위해 설계될 때만 존재하는 차원의 과정 품질에 있습니다. 공유된 지식 구성을 구조화하지 않고 AI를 더하는 PBL 구현은 같은 효과를 기대해서는 안 됩니다.

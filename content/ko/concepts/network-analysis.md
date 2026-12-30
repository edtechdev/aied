---
title: 네트워크 분석
created: "2026-08-22T01:40:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
technology: [knowledge-graph, learning-analytics]
confidence: high
methods: [network-analysis, research-methods-aied]
translation_of: concepts/network-analysis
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
connected_concepts: [learning-analytics, knowledge-graph, meta-analysis-systematic-review, student-modeling, student-engagement, collaborative-learning, metacognition, ai-literacy, scaffolding, feedback]
connected_articles: [caeai-response-length-ai-ethics-education-2026, penny-transition-network-analysis-efl-writing-2026, tracing-genai-literacy-interaction-patterns, hao-human-ai-collaborative-problem-solving-cognition, misiejuk-cognitive-offloading-prompting-2026, youtube-frames-chatgpt-education, agency-gap-ai-writing, synthetic-educational-data-structural-fidelity-2026, dang-human-ai-collaboration-competency-2026, saqr-transition-network-analysis-framework-2025]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **네트워크 분석** — 개체(사람, 개념, 행동, 또는 코드)를 관계나 전이를 나타내는 **간선**으로 연결된 **노드**로 모형화한 뒤, 결과로 생기는 네트워크의 구조와 역학을 분석하여 빈도 계수나 쌍별 비교에는 보이지 않는 패턴을 드러내는 [[research-methods-aied|연구 방법]]의 가족입니다. AI 교육 연구에서 네트워크 분석은 [[learners|학습자]]와 AI 도구 사이의 상호작용 패턴을 매핑하고, 지식이나 담론 요소가 어떻게 공동으로 나타나는지를 모형화하며, 행동의 시간적 서열을 추적하는 데 사용됩니다. 이것은 서로 구별되는 변형들을 포함합니다 — **Epistemic Network Analysis**(ENA, 코드/구성개념의 공동 발생을 모형화), **Social Network Analysis**(SNA, 사람들 사이의 관계를 모형화), 그리고 **Transition Network Analysis**(TNA, 상태의 시간적 서열을 모형화) — 이들은 각각 "학습을 연결로 보기"를 다른 방식으로 운영화합니다. ([[tracing-genai-literacy-interaction-patterns|Chen and Jia, 2026]]) ([[penny-transition-network-analysis-efl-writing-2026|Woollaston, 2026]]) ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk, 2026]])

## 생각해 볼 질문들

- 교육에서 '네트워크 분석'이라는 말을 들을 때 어떤 이미지가 떠오릅니까 — 학생들의 우정 지도, 생각들 사이의 연결, 아니면 다른 무언가? 그것들은 단순히 사물들이 얼마나 자주 발생하는지를 세는 것과 어떻게 다릅니까?
- 학생들이 AI 쓰기 도구의 피드백에 실제로 참여하는지, 아니면 단지 답을 얻는 것뿐인지를 알고 싶다고 가정합시다. '그들이 몇 번 클릭했는가'라는 지표가 행동의 서열(예: 수정 순환 대 대화 순환)이 드러낼 이야기를 왜 놓칠 수 있습니까?
- 세 가지 변형이 중요합니다: Epistemic, Social, Transition 네트워크 분석. 세부 사항을 모르는 상태에서, (a) 사람들이 어떻게 협력하는지, (b) 학생의 추론에서 어떤 생각들이 공동으로 나타나는지, (c) 학습자가 시간에 따라 상태들 사이를 어떻게 이동하는지를 연구하는 데 어떤 변형을 사용할지 짐작할 수 있습니까?
- 한 연구자가 고수준과 저수준 리터러시의 학습자들이 같은 AI 도구를 사용하지만 매우 다른 추론의 네트워크 구조를 산출한다는 점을 발견했습니다. 이것은 하나의 평균 점수로 AI 도구를 평가하는 것에 관해 무엇을 말해줍니까?
- '밀도'와 '중심성' 같은 네트워크 지표들은 상호작용이 무작위인지 허브를 중심으로 조직되어 있는지를 서술합니다. 한 학습자를 중심으로 조직된 네트워크는 언제 좋은 협력의 신호이며, 언제 문제의 신호입니까?

## 들어가며

네트워크 분석 방법들은 하나의 핵심 전제를 공유합니다. 연결의 구조 — 그것의 존재나 빈도만이 아닌 — 가 의미를 담고 있다는 것입니다. "X가 얼마나 많이 발생했는가"라고 묻는 대신, 그것들은 요소들이 어떻게 연결되며 그 연결성이 [[metacognition|인지]], [[collaborative-learning|협력]], 또는 학습 과정에 관해 무엇을 드러내는지 묻습니다. 이것은 AI 교육에서 특히 가치 있습니다. 연구자들이 점점 더 제품(최종 점수, 오류율)만이 아닌 학습자–[[student-ai-interaction|AI 상호작용]]의 *과정*(학습자가 [[feedback|피드백]], 대화, 수정을 어떻게 항해하는지)을 이해하고자 하기 때문입니다.

## 연구에서 사용되는 변형들

- **Epistemic Network Analysis (ENA)** — 문헌에서 가장 흔한 변형(약 24편의 문서에서 논의됨). ENA는 담론이나 활동의 구간 안에서 코드나 구성개념의 공동 발생을 모형화하여, 주어진 맥락에서 어떤 생각, 기술, 또는 인식론적 행동들이 연결되는 경향이 있는지를 보여주는 네트워크를 산출합니다. 이것은 서로 다른 집단(예: 고수준 대 저수준 리터러시 학습자, 인간 대 AI 협력자)이 자신의 인지를 어떻게 구조화하는지를 비교하는 데 사용됩니다. ([[tracing-genai-literacy-interaction-patterns|Chen and Jia, 2026]]) ([[hao-human-ai-collaborative-problem-solving-cognition|Hao, 2026]])
- **ENA는 [[teacher-role|교육자]]의 역량 담화도 지도화합니다.** 뉴질랜드 고등교육 교육자 24명과의 인터뷰에 Epistemic Network Analysis를 적용해 일곱 HACC 차원 사이의 연결을 모형화한 결과, 수석 교육자들의 네트워크가 첫 번째 축에서 선임 교육자(U = 10.00, p = .04)와 초임 교육자(U = 7.00, p = .01)와 유의하게 달랐습니다([[dang-human-ai-collaboration-competency-2026|Dang 외(2026)]]).
- **Social Network Analysis (SNA)** — 협력 구조, 영향력, 중심성, 공동체를 드러내기 위해 사람들(학습자, 교사, 에이전트) 사이의 관계를 모형화합니다. [[collaborative-learning|협력적]] 학습과 동료 학습을 연구하는 데 유용합니다. ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk, 2026]])
- **Transition Network Analysis (TNA)** — 이산적 상태의 시간적 서열(예: 개인 지도 세션에서의 학습자 행동)을 유향 네트워크로 모형화하여, 상태들 사이를 이동할 확률을 정량화합니다. TNA는 학습자–AI 상호작용에서의 행동 순환, 경로, 수용 역학을 드러내는 데 사용됩니다. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston, 2026]])

이것들은 **[[knowledge-graph|지식 그래프]]**와 구별됩니다. 지식 그래프는 사실들을 표현하고 추론하기 위한(온톨로지/트리플 저장소) 데이터 구조이며, 과정이나 관계 구조를 연구하기 위한 분석 방법이 아닙니다.

## AI 교육 연구에서의 네트워크 분석

네트워크 방법들은 집합적 지표들이 답할 수 없는 질문들에 답하기 위해 증거 기반 전반에 걸쳐 사용됩니다:

- **학습자–AI 상호작용의 "블랙박스" 열기.** TNA는 학생들이 AI 도구를 사용할 때 취하는 행동 순환과 경로라는 *과정*을 드러냅니다(예: [[conversational-ai|챗봇]]이 비계를 제공하는 [[writing-education|쓰기]]에서의 "수정 순환" 대 "대화 순환") — 최종 산출물만이 아닙니다. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston, 2026]])
- **집단에 걸친 인지적 구조화 비교.** ENA는 서로 다른 집단이 구성개념을 다르게 연결하는 방식을 보여줍니다 — 예: [[metacognition|메타인지]]이 인간–AI 협력에서 위임 대 인간의 추론과 어떻게 공동으로 나타나는지로, 서로 다른 협력 방식을 드러냅니다. ([[hao-human-ai-collaborative-problem-solving-cognition|Hao, 2026]])
- **AI 리터러시와 상호작용 서명 추적.** 상호작용 기록에 대한 ENA는 [[llm|LLM]] 사용의 구별되는 패턴들(반복적 전략적 정제 대 선형적 명령)을 확인하여, 학습자 [[ai-literacy|숙련도]]와 발달을 구별합니다. ([[tracing-genai-literacy-interaction-patterns|Chen and Jia, 2026]])
- **담론과 틀짓기 분석.** ENA는 [[qualitative-research|질적]]이고 [[multimodal|멀티모달 AI]] 데이터(예: 교육에서의 [[generative-ai|ChatGPT]]에 관한 YouTube 틀)에 적용되어 공적·학문적 담론의 구조를 드러냅니다. ([[youtube-frames-chatgpt-education|Chen, 2026]])
- **[[self-report-measures|자기보고]]와 제품 지표 보완.** 네트워크 방법들이 관찰된 행동 데이터를 사용하기 때문에, 그것들은 학습자들이 주장하는 것과 실제로 하는 것 사이의 불일치를 드러낼 수 있습니다 — 이는 피드백 수용 문헌에서 되풀이되는 발견입니다.

- **서술적 요약이 아닌 검증 수량으로서의 그래프 구조.** [[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]]는 고정된 유클리드 임계값에서 학습자들에 대한 주별 근접 그래프의 연결 성분 개수인 β0를 추적하여 합성 집단이 실제 집단을 재현하는지 검정합니다. 이 측도를 선호하는 이유는 그래프만으로 고정되고, 모듈성 최대화와 달리 최적화나 난수 시드가 필요 없으며, 학습자의 7분의 1에서 3분의 1이 하나의 성분에 홀로 남아 있어도 여전히 정의되기 때문입니다.

## 방법론적 고려 사항들

- **코딩이 기초입니다.** 모든 네트워크 변형들은 원시 데이터(발화, 사건, 관계)를 이산적 노드/코드로 신뢰성 있게 코딩하는 데 의존합니다. 자동화된 LLM 기반 코딩이 점점 더 사용되지만 인간의 검증을 요구합니다(예: TNA 연구에서 Fleiss' κ 0.70–0.71). ([[penny-transition-network-analysis-efl-writing-2026|Woollaston, 2026]])
- **일회성 통계가 아닌 진행 중인 점검으로서의 코더 일치도 다루기.** [[preservice-teachers-noticing-ai-simulations-2026|Galiç et al. (2026)]]은 304개의 noticing 진술을 Krippendorff's α = .803으로 코딩하고 연구 전반에 걸쳐 일치도를 모니터링하며, 통합 κ가 그들의 .85 재보정 임계값 아래로 떨어질 때마다(18번째와 27번째 사례에서) 논쟁이 되는 진술들을 재코딩했고, 36번째에서 51번째 사례에 이르면 더 이상의 재보정이 필요하지 않았습니다. 그 서열이 요점입니다. 일치도를 끝에서만 측정했다면, 초기의 전이 모형들이 코더 표류 위에 놓였을 것입니다. 왜냐하면 그 주별 전이 패턴들이 바로 그 연구의 발견이었기 때문입니다.
- **네트워크 수준의 지표들이 구조를 요약합니다.** 밀도, 상호성, 집중화, 그리고 내/외부 강도는 상호작용이 무작위인지 "중력적" 허브를 중심으로 조직되어 있는지, 그리고 교환이 얼마나 상호적인지를 서술합니다.
- **집단 차이에는 통계적 비교가 필요합니다.** 카이제곱 검정이나 치환 검정이 관찰된 네트워크 차이(예: 숙련도에 따른)가 우연이 아님을 확립하는 데 사용됩니다. [[caeai-response-length-ai-ethics-education-2026|Shao et al. (2026)]]은 귀무 가설이 텍스트에 맞춰 구축되어야 한다는 점을 보여줍니다. 스무 명의 다양한 학문의 [[higher-ed|대학원생]]이 참여한 사례 논의에서, 크기 3의 공유 용어 비중은 5.2%에서 8.0%로 상승한 반면 내용 토큰들은 읽기 후 수준의 대략 0.65배로 떨어졌습니다. 전체 꾸러미 치환 검정은 그 상승을 유의하다고 판단했을 것입니다. 그들의 길이 조건화된 토큰 치환 검정은 그렇지 않았습니다(Q6 p = .62, Q7 p = .15).
- **네트워크를 읽기 전에 도구를 검증하십시오.** [[alatoai-ai-learning-environments-self-regulation-2026|Alatoai & Alshahri (2026)]]은 45문항의 AI-STEM-MLCS를 전체 척도 개발 경로로 구축했습니다 — 전문가 내용 타당성 비율, 탐색적 이어 확인적 요인 분석(CFI = 0.983, RMSEA = 0.019), McDonald's ω 0.888–0.905, 그리고 2주 검사-재검사 ICC 0.751–0.900 — 탐색적 그래프 분석으로 네 차원을 모형화하기 전에 말입니다. 노드가 검증되지 않은 척도 점수인 네트워크로부터 구조를 도출하는 것이 바로 그 순서가 막는 것입니다. 그리고 저자들은 사우디 특정적인 검증을 그 구조의 전이에 대한 경계로 명명합니다.
- **주의하여 해석하십시오.** 노드의 세분성(예: 조잡한 "대화" 노드)은 의도를 흐릴 수 있습니다. 자동화된 분류는 일부 모호성을 담고 있습니다. 그리고 횡단적 네트워크 구조는 인과성을 확립하지 않습니다.
- **집합적 지표가 숨기는 것을 드러내는 네트워크들.** [[genai-social-annotation-epistemic-network-analysis-2026|Pan et al. (2026)]]은 GenAI 주석을 다는 집단이 통제 집단을 능가하고 더 많이 참여했음을 발견한 뒤, 실험 집단을 중위수 수행으로 나누어 그 향상이 공유되지 않았음을 보여주었습니다. 고성취 집단은 자신들의 주석에 걸친 피드백 요청의 60.7 퍼센트를 개시한 반면, 저성취 집단은 34.0 퍼센트였고 이들은 자기 지시적 순환 안에 머물렀습니다(집단 분리는 ENA X축에서 유의, U = 25.00, p = 0.01). 설계의 교훈은 하나의 집단 수준 효과가 두 가지 다른 상호작용 구조를 요약할 수 있다는 것이며 — 그리고 두 집단이 온전한 학급들이었으므로, 그 비교는 인과적으로 귀속하지 않고 패턴을 확인합니다.
- **공동 단어 및 공동 저자 군집은 지적 친화성만큼 출판 관행을 기록합니다.** [[bulut-technology-supported-formative-assessment-2026|Bulut(2026)]]는 서지 중심성과 군집화가 어떤 학술지, 언어, 지역이 색인되는지를 반영하므로 분야의 지도가 그 분야의 중립적 측정은 아니라고 경고합니다.

## 실천을 위한 함의

1. **제품 전용 지표보다 과정 방법을 선호하십시오.** AI 도구가 학습을 지원하는지를 평가하기 위해, 최종 점수에만 의존하기보다 서열/네트워크 방법으로 학습자들이 실제로 어떻게 참여하는지(수용, 대화, 수정)를 모형화하십시오.
2. **ENA를 사용하여 인지적 구조화를 비교하십시오.** 서로 다른 학습자들이나 방식(인간 대 AI)이 자신의 추론을 어떻게 구조화하는지를 물을 때, ENA는 공동 발생 네트워크의 직접적이고 시각적인 비교를 제공합니다 — 이것은 학습자들이 생각들을 어떻게 연결하는지에 관한 [[student-modeling|학생 모형화]]에 잘 맞는 기법입니다.
3. **자동화된 코딩을 검증하십시오.** 대규모 로그 데이터셋으로, [[llm|LLM]] 기반 분류는 강력하지만 네트워크 구조를 해석하기 전에 인간 코딩과 대조하여 점검되어야 합니다(평가자 간 일치도를 보고하십시오).
4. **환경을 시스템으로 다루십시오.** [[learning-environments-as-systems|학습 환경을 시스템으로 보기]]는 계층에 걸쳐 부분과 상호작용의 그림을 운영화하기 위해 네트워크 방법을 사용합니다.
5. **차별화를 위해 설계하십시오.** 네트워크 분석은 종종 *같은* AI 도구가 학습자 하위 집단에 걸쳐 다른 상호작용 패턴을 산출한다는 점을 드러냅니다 — 일률적인 평가가 아닌 적응적 설계에 정보를 제공하는 것입니다.

## 시뮬레이션된 협력적 대화의 ENA 검증

- **시뮬레이션된 대화를 위한 검증으로서의 ENA.** Fang (2026)은 미세 조정된 LLM [[agentic-ai|에이전트]]가 실제 협력적 [[problem-solving|문제 해결]] 대화의 구조를 재현하는지를 평가하기 위해 Epistemic Network Analysis를 적용합니다. 시뮬레이션된 인접 벡터를 경험적 네트워크와 비교하여, ENA 거리 0.17을 보고합니다 — 귀무 분포의 95번째 백분위수 임계값 안에 있으며, 치환 p값은 0.65입니다 — 이는 담론의 생성적 [[simulation|시뮬레이션]]의 충실도에 관한 [[quantitative-research|양적]] 점검으로서의 ENA의 힘을 입증하며, 교육 연구에서의 ENA/SNA/TNA의 다른 응용들과 나란히 놓입니다.

## 흔한 오해

- **"네트워크 분석은 계산적이므로 객관적이다."** **코딩이 기초입니다.** 모든 네트워크 변형은 원시 데이터(발화, 사건, 관계)를 이산적 노드로 신뢰성 있게 코딩하는 데 의존하며, 자동 코딩은 그 정의를 설정한 사람에게서 물려받습니다. [[visualization|시각화]]는 창발적 구조처럼 보이지만 그 노드들은 해석적 선택입니다.
- **"네트워크 구조의 변화는 그 자체로 학습 이득이다."** 혼합 전공 대학원생 **스무 명**과의 사례 토론에서 **크기 3 공유 용어 비중이 5.2%에서 8.0%로 상승**한 반면 **내용 토큰은 사후 비율의 약 0.65배로 떨어졌습니다.** 두 구조적 측정이 반대 방향으로 움직였으므로, "네트워크가 변했다"는 어느 측정을 따라 왜 중요한지를 말하기 전까지는 발견이 아닙니다.
- **"용어를 더 많이 공유한다는 것은 더 나은 협업을 뜻한다."** 공유 용어 비중의 상승과 내용 토큰 다양성의 하락은 더 작은 어휘로의 수렴과 일치합니다. 합의와 협소화는 구조적으로 유사하므로, 그 측정에는 그것이 계산된 내용이 필요합니다.

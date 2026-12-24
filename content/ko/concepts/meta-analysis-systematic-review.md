---
title: 메타분석과 체계적 문헌고찰
created: "2026-08-14T05:24:40-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education]
connected_faqs: [reporting-interpreting-aied-research]
research_method: [literature review]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation, meta-analysis-systematic-review, research-methods-aied]
translation_of: concepts/meta-analysis-systematic-review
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
connected_concepts: [interpreting-and-applying-aied-research, research-methods-aied, rct, ai-ed-evaluation, ai-assisted-educational-research, benchmark, educational-measurement, assessment-validity, learning-gains, summative-assessment, ai-education, higher-ed, simulation]
connected_articles: [edurev-100741-tpack-genai-review, genai-meta-analysis-programming-learning, ai-vocational-education-training-review, ai-collaborative-learning-systematic-review, genai-higher-education-systematic-review-2026, zerkouk-comprehensive-review-its-2025, chatgpt-critical-creative-thinking-review, stanford-evidence-base-ai-k12-2026, liu-ai-literacy-interventions-meta-analysis-2026, genai-writing-performance-meta-analysis-2026, ai-literacy-heptagon-2026, genai-scenario-based-healthcare-education-2026, alsheikh-mapping-ai-integration-higher-education-2026, agarwal-ethical-values-norms-aied-2026, li-language-educators-genai-review-2026, dabaghi-ai-dyslexia-education-review-2026, riedmann-reinforcement-learning-education-review-2026, weidlich-chatgpt-effect-search-cause-2025, bartos-ai-learning-meta-meta-analysis-2026, oneill-presumed-effective-meta-analysis-2026, teacher-intervention-k12-ai-based-instruction-2026, chen-digital-ai-foreign-language-skills-meta-analysis-2026, jing-genai-learning-outcomes-higher-ed-meta-analysis-2026, yu-k12-ai-education-ai-literacy-meta-analysis-2026, yalcin-genai-programming-education-systematic-review-2026, genai-cognitive-offloading-learner-agency-review-2026, khodjaev-genai-outcomes-meta-analysis-2026, tie-responsible-genai-use-academic-writing-review-2026, kim-ai-embodied-learning-review-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, schroeder-ai-assisted-data-extraction-systematic-reviews-2026, ngo-genai-learning-outcomes-scoping-review-2026, shehata-llm-pedagogy-synthesis-2026, ling-knowledge-structures-thematic-evolution-ai-theoretical-education-2026, aray-araauz-ecuador-genai-systematic-mapping-review-2026, otto-fragmented-yet-concentrated-meta-analysis-overlap-2026, min-young-meta-analysis-chatgpt-influence-learning-2026, garcia-carreno-genai-risks-benefits-systematic-review-2025, dos-chatgpt-higher-education-systematic-review-2025]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **메타분석과 체계적 문헌고찰** — 연구자들이 하나의 새로운 실험을 운용하기보다 연구의 집합을 모으고 평가하는 데 쓰는 증거 종합 방법의 계열입니다. **체계적 고찰**은 초점 맞춰진 질문에 관한 문헌을 검색하고 선별하고 평가하고 종합하는 투명하고 재현 가능한 절차를 적용하며, **메타분석**은 거기서 더 나아가 적격 연구에 걸친 효과 크기를 통계적으로 묶어 가중 요약 추정치를 만들고 조절 변수를 검정합니다. [[ai-education|교육에서의 AI]]에서 이 방법들은 AI 도구가 작동하는지, 어떤 조건에서, 누구에게 작동하는지를 위한 증거 기반을 세우는 데 중심이며, 공백, 편향, 이 분야의 방법론적 질을 드러내는 데도 중심입니다.([[genai-meta-analysis-programming-learning|Maier, 2026]])([[zerkouk-comprehensive-review-its-2025|Zerkouk, 2025]])

## 생각해 볼 질문들

- AI 튜터링이 작동하는지에 관한 연구 열 편을 읽었다고 상상해 보십시오. 둘은 큰 향상을, 셋은 아무 향상도, 다섯은 작은 긍정적 효과를 보입니다. 무엇을 결론지을지 어떻게 결정하겠습니까? 그 긴장이 바로 체계적 고찰과 메타분석이 해결하려고 세워진 것입니다.
- 체계적 고찰과 메타분석은 흔히 같은 것으로 다루어지지만, 둘은 다릅니다. 고찰은 문서화된 절차에 따라 종합하며, 메타분석은 효과 크기를 통계적으로 묶습니다. 조심스런 고찰이 존재하더라도 묶음이 언제 부적절하거나 불가능하겠습니까?
- 체계적 고찰이 증거 위계의 꼭대기에 놓이는 이유는 부분적으로 연구들 사이의 작은 표본, 이질적인 설계, 모순되는 결과를 보상하기 때문입니다. 종합된 증거가 훨씬 더 혼합된데도 단 하나의 극적인 연구가 여론을 형성하는 것을 어디서 보셨습니까?
- 메타분석은 가중 요약 추정치, 이를테면 '평균 효과 0.125 표준편차' 같은 하나의 수치를 만들어 냅니다. 묶인 평균은 효과가 다른 조건, 학습자, 맥락에 관해 무엇을 숨기며, 그것이 여러분이 그것에 따라 행동할 것인지를 두고 왜 중요합니까?
- 두 방법 모두 무엇을 검색하고 포함할 것인가의 선택이 결과를 편향시킬 수 있기에, 투명하고 재현 가능한 절차(흔히 PRISMA)에 헌신합니다. 자신의 검색과 선별 결정을 공개하지 않는 고찰을 얼마나 신뢰하겠습니까?

## 들어가며

체계적 고찰과 메타분석이 전통적인 증거 위계의 꼭대기에 놓이는 이유는, 그들이 많은 개별 연구를 종합하여 어떤 빠르게 움직이는 응용 분야도 지니는 작은 표본, 이질적인 설계, 모순되는 결과를 보상하기 때문입니다. 교육에서의 AI에서 새로운 도구와 연구가 끊임없이 나타나므로, 고찰은 재고를 다지는 결정적 역할을 합니다. 무엇이 연구되었는지를 지도로 만들고, 무엇이 알려졌는지를 모으며, 증거가 박하거나 방법론적으로 약한 곳을 표시하는 것입니다. 이들은 [[qualitative-research|질적]] 종합을 제공하는 서사적·통합적 문헌 고찰과, 문서화된 절차에 대한 헌신과(메타분석의 경우) 통계적 묶음에서 다릅니다.([[ai-literacy-heptagon-2026|Hackl et al., 2026]])

## 체계적 고찰 대 메타분석

| | 체계적 고찰 | 메타분석 |
|---|---|---|
| **핵심 활동** | 문서화된 절차에 따른 연구의 검색, 선별, 평가, 종합 | 적격 연구에 걸친 효과 크기의 통계적 묶음 |
| **산출물** | 흔히 PRISMA 흐름도를 동반하는 서사적·주제적 종합과 증거 지도 | 신뢰 구간을 갖춘 묶인 효과 추정치와 조절 변수 분석 |
| **통계적 묶음** | 선택적(많은 고찰이 질적이다) | 필수적 |
| **언제 쓰이는가** | 파편화된 문헌을 지도로 만들 때, "무엇이 연구되었고 그것은 무엇을 보여 주는가?"에 답할 때 | 비교 가능한 [[quantitative-research|양적]] 연구가 여러 개 존재할 때, "전체 효과는 얼마나 큰가?"에 답할 때 |
| **강점** | 투명하고 재현 가능한 범위와 평가 | 검정력과 정밀도의 증가, 조절 변수와 이질성의 탐지 |

둘 다 **PRISMA**(Preferred Reporting Items for Systematic Reviews and Meta-Analyses)를 보고 기준으로 따르며, 이는 [[explainable-ai|투명성]]과 재현 가능성을 위해 검색, 선별, [[inclusive-learning|포함]] 과정을 문서화합니다. 통합적 고찰은 통계적 묶음에는 이르지 않으면서 투명성을 위해 PRISMA 원칙을 따를 수 있습니다.([[ai-collaborative-learning-systematic-review|Kovari, 2025]])([[ai-literacy-heptagon-2026|Hackl et al., 2026]])

## 교육에서의 AI의 증거 종합

### 고찰이 이루는 것

교육에서의 AI의 체계적 고찰과 메타분석은 몇 가지 구분되는 목적을 섬깁니다.

- **증거 기반을 세운다** — AI 도구(튜터링, [[feedback|피드백]], [[assessment|평가]], [[conversational-ai|챗봇]])가 [[learning-gains|학습 성과]]를 내는지, 그리고 그 향상이 얼마나 큰지를 결정하는 것.
- **분야와 그 공백을 지도로 만든다** — 범위 고찰은 무엇이 연구되었는지, 증거가 어디에 집중되는지, 어디에 빠져 있는지를(예: 직장 맥락, 비영어 작업, 실패 사례) 문서화합니다.([[ai-vocational-education-training-review|Deutscher et al., 2026]])
**고찰이 빈도를 보고할 때는 연구 수가 아니라 기록 수를 세십시오.** 21,720건의 기록에서 31편의 연구에 도달한 범위 고찰에서 다섯 편의 연구가 192건의 실천 기록 가운데 62건을 제공했으므로, 그 백분율은 독립적 관찰이나 유병률이 아니라 추출된 자료를 서술합니다([[tie-responsible-genai-use-academic-writing-review-2026|Tie, Gil Ortega and Zhao (2026)]]).
- **조절 변수와 조건을 규명한다** — 메타분석은 효과가 [[learners|학습자 인구]], 영역, AI 시스템 유형, 연구 설계에 따라 다른지를 검정하여, 어떤 도구가 누구에게 어떤 조건에서 작동하는지를 드러냅니다. 그러나 조절 변수는 그것 뒤의 연구만큼만 신뢰할 만합니다. [[genai-writing-performance-meta-analysis-2026|2026년 생성형 AI 지원 L2 쓰기에 관한 한 메타분석]]에서 방법론적 통제를 넘어선 조절 변수는 연구들의 편향 위험 분류 하나뿐이었으며, 하위집단 분석에서 유의미해 보였던 교수 모형 차이는 연구 질과 표본 크기가 들어오자 무너졌습니다. 교수법이 아니라 방법론적 질이 효과를 나르고 있었습니다. 따라서 겉보기 교수법적 조절 변수는 묶인 추정만큼 같은 시선을 받을 만합니다. 귀무 조절 변수는 거꾸로 같은 교훈을 나릅니다. [[chen-digital-ai-foreign-language-skills-meta-analysis-2026|디지털·AI 기술의 외국어 기술에 관한 Chen과 Wei의 메타분석]](연구 40편, 참여자 3,367명, 묶인 g = 0.962)에서 살아남은 조절 변수는 연구 설계(준실험 g = 1.019 대 진실험 g = 0.474), 개입 기간, 도구 수였습니다. 언어 기술 유형, 기술 유형, 교육 수준, 맥락, 표본 크기는 유의미한 집단 간 차이를 보이지 않았고, 저자들은 효과가 기술 라벨이나 기술 범주에 돌릴 수 없다고 결론지었습니다. [[yu-k12-ai-education-ai-literacy-meta-analysis-2026|K-12 AI 교육에 관한 Yu와 동료들의 메타분석]](연구 16편, 효과 크기 57개, g = 0.892)은 검정된 세 조절 변수(출판 출처, 출판 연도, 학교 수준)가 모두 귀무였음을 발견하고 잔차 이질성(I2 = 94.68%)을 이 분야가 [[ai-literacy|AI 리터러시]]를 어떻게 측정할 것인지에 전혀 합의하지 않았음을 보여 주는 증거로 읽었습니다. 조절 변수가 귀무로 돌아오고 이질성이 높게 남을 때, 종합의 결론은 종종 결과 구인이나 1차 연구 설계에 관해, 개입에 관해만큼이나 많이 말합니다.
- **방법론적 질을 드러낸다** — 고찰은 이 분야가 검정력이 부족하고 전실험적이거나 준실험적인 설계와 즉각적인 사후 검사에 의존함을 늘 찾아내어 결론을 누그러뜨립니다.([[ai-vocational-education-training-review|Deutscher et al., 2026]])([[zerkouk-comprehensive-review-its-2025|Zerkouk et al. (2025)]]) 실제로 무엇을 했는지의 박한 보고도 그 그림의 일부이며, 그것은 이후 어떤 종합이 말할 수 있는 것을 제한합니다. [[yalcin-genai-programming-education-systematic-review-2026|프로그래밍 교육에서의 생성형 AI에 관한 Yalcin과 동료들의 체계적 고찰]]은 46개 연구 중 26개에서 교수적 접근을 규명할 수 없었고, 46개 중 32개가 학회 논문집에 실렸으므로, 이 고찰은 포함 연구의 절반도 채 되지 않는 부분에 교수법을 부호화할 수 있었고 혼합된 영향 증거로 끝맺습니다(일부 연구는 시험과 코딩 수행의 향상을, 다른 연구는 교수 피드백에 비해 유의미한 차이 없음을 보였습니다). 종합은 자기 분야의 보고 습관을 물려받습니다.

선별의 신뢰성은 구인에 따라 달라질 수 있습니다. 생성형 AI 123개 연구에 대한 PRISMA-ScR 범위 고찰에서, [[cognitive-offloading|오프로딩]]과 [[agency|학습자 주체성]]에 관해 제목/초록 합의(Fleiss' κ = 0.7103)가 전문 수준에서는 κ = 0.4884로 떨어졌으며, 저자들은 이를 넓은 생성형 AI 관련성과 그 메커니즘에 대한 실질적 관련성 사이의 해석적 경계에 돌립니다([[genai-cognitive-offloading-learner-agency-review-2026|Wang 외(2026)]]).

### 교육에서의 AI 사례들

- **[[genai-meta-analysis-programming-learning|생성형 AI와 프로그래밍의 메타분석]]** — 생산성-학습 절충에 관한 증거를 묶어, 유의미한 생산성 향상을 발견하지만 유의미한 학습 성과는 없음을(g ≈ 0) 발견합니다. 이는 메타분석이 단기 효율성과 지속적 학습을 분리하는 능력을 보여 줍니다.([[genai-meta-analysis-programming-learning|Maier et al., 2026]])

- **[[edurev-100741-tpack-genai-review|TPACK 렌즈로 본 학생 학습에서의 생성형 AI 메타분석]]** — 71개 연구(효과 크기 74개)를 중간에서 큰 효과(g = 0.752)로 묶으며, 그 효과는 고르게 분해되지 않습니다. 인지적(g = 0.831)과 정의적(g = 0.729) 향상은 강하나 행동적 참여 효과는 작고 유의미하지 않습니다(SMD = 0.057, p = 0.828)(Liu & Zhong, 2025).
- **[[ai-vocational-education-training-review|VET에서의 AI 체계적 고찰]]** — 26개 연구의 첫 체계적 고찰로, 이름으로는 [[constructivist|구성주의]]이나 실천으로는 행동주의인 간극과 직장 연구의 부재를 문서화합니다.([[ai-vocational-education-training-review|Deutscher et al., 2026]])

- **[[genai-higher-education-systematic-review-2026|고등 교육에서의 생성형 AI 체계적 고찰]]** — 5년의 창에 걸친 기회, 도전, [[pedagogy|교수법적]] 혁신을 지도로 만듭니다.
- **[[zerkouk-comprehensive-review-its-2025|종합적인 ITS 고찰]]** — 방법론적 엄정성에 초점을 둔 [[intelligent-tutoring|지능형 튜터링 시스템]]의 체계적 고찰.
- **[[chatgpt-critical-creative-thinking-review|ChatGPT와 비판적·창의적 사고의 체계적 고찰]]** — [[llm|대규모 언어 모델]] 사용이 [[critical-thinking|고차원적 사고]]를 뒷받침하는지 훼손하는지에 관한 증거를 종합합니다.
- **[[stanford-evidence-base-ai-k12-2026|K-12에서의 AI에 관한 증거 기반]]** — [[k-12|학교]]의 AI 튜터링에 관한 증거의 강도를 고찰합니다.
- **[[liu-ai-literacy-interventions-meta-analysis-2026|AI 리터러시 개입의 메타분석]]** — 59개 연구의 삼층 메타분석(효과 172개, 참여자 7,211명)으로 큰 전체 효과(g = 0.837)를 추정하면서, 효과가 지역과 학습 결과 초점에 따라 다름을 보여 줍니다(지식 중심 개입이 기술, 태도, [[ethics|윤리]]를 겨냥한 것보다 나았습니다).
- **[[ai-literacy-heptagon-2026|AI 리터러시 칠각형]]** — PRISMA 원칙을 따르는 통합적 문헌 고찰로, 메타분석에는 이르지 않는 질적 종합을 보여 줍니다.([[ai-literacy-heptagon-2026|Hackl et al., 2026]])
- **[[chen-digital-ai-foreign-language-skills-meta-analysis-2026|외국어 기술을 위한 디지털·AI 기술의 메타분석]]** — Chen과 Wei(2026)는 실험·준실험 연구 40편(참여자 3,367명)을 큰 효과(g = 0.962, 95% CI 0.765~1.159)로 묶으며, 높은 이질성(I2 = 85.178)과 그 추정을 뒷받침하는 출판 편향 점검(Orwin의 fail-safe N = 5853, Egger 검정 p = 0.84465)을 보입니다. 가르침이 되는 부분은 설계 조절 변수입니다. 준실험이 g = 1.019를 보고한 반면 진실험은 g = 0.474였고, 비선형적인 기간과 도구 수 패턴은 하나 또는 두 개의 연구로 된 하위집단 위에 놓입니다.
- **[[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|고등 교육에서의 생성형 AI와 학습 결과의 메타분석]]** — Jing과 동료들(2026)은 연구 35편과 효과 크기 175개를 g = 0.53(95% CI [0.48, 0.64])으로 묶으며, 전문 기술에서 가장 크고(g = 0.72), 다음으로 학업 수행(g = 0.46), 정서적 태도(g = 0.44)입니다. 기간은 모든 차원을 조절하며, 그 하락이 요점입니다. 학업 수행 효과는 0~4주의 개입에 대해 g = 5.07에서 4~12주에는 g = 0.64로, 12주를 넘어서는 g = 0.01로 떨어집니다(Q = 35.19, p < 0.001). 학문 유형과 학습 방법은 유의미한 조절 변수가 아니었습니다.
- **[[yu-k12-ai-education-ai-literacy-meta-analysis-2026|K-12 AI 교육과 AI 리터러시의 메타분석]]** — Yu와 동료들(2026)은 연구 16편(효과 크기 57개, 학생 3,837명, 모든 효과가 긍정적)을 g = 0.892(95% CI [0.548, 1.236])로 묶으며, trim-and-fill 보정 뒤에도 g = 0.952로 남습니다. 검정된 세 조절 변수(출판 출처, 연도, 학교 수준)가 모두 귀무로 돌아왔고, 저자들은 94.68%의 이질성을 측정에 돌립니다. 연구들이 [[ai-literacy|AI 리터러시]]를 AI 지식과 윤리에서 태도, [[self-efficacy|자기효능감]], 진로 관심에 이르기까지 모든 것으로 조작화했기 때문입니다.
- **[[yalcin-genai-programming-education-systematic-review-2026|프로그래밍 교육에서의 생성형 AI 체계적 고찰]]** — Yalcin과 동료들(2026)은 PRISMA로 기록 151건을 연구 46편으로 선별하며, 그 가운데 26편은 쓸 만한 교수적 접근 서술을 주지 않고, 38편이 단일 도구를 검사합니다(ChatGPT 혼자가 46편 중 35편에 나타납니다). 이 고찰은 도구, 언어, 장소를 믿을 만하게 지도로 만들지만 말뭉치의 절반도 채 되지 않는 부분에 교수법을 부호화할 수 있어, 1차 연구의 박한 보고가 종합이 결론지을 수 있는 것을 제한한다는 깔끔한 시연입니다.
- **[[nlp-student-evaluation-teaching-scoping-review-2026|교수 평가에서의 NLP에 관한 범위 고찰과 증거 지도]]** — Eicher와 da Silva(2026)는 기술 축과 네 가치 차원에 421개 연구에 점수를 매기며, 주장된 유용성부터 결정에 대한 측정된 영향에 이르는 6수준 척도로 실행 가능성을 부호화하고, 421개 연구 중 258개(61.3%)에서 쓸 만한 산출물을 얻으며 49개(11.6%)에서만 의도된 사용자 평가를 얻습니다. 공백을 부호화된 차원으로 바꾸는 것은, 이 고찰이 "모형이 작동한다"와 "그 피드백이 교수를 바꾼다" 사이의 49.7포인트 경계를 그 중심 발견으로 이름 붙일 수 있게 합니다. 그것을 경고가 아니라 말입니다.
- **[[genai-scenario-based-healthcare-education-2026|보건 의료 시나리오 학습에서의 생성형 AI에 관한 PRISMA 2020 고찰]]** — Neto와 동료들(2026)은 시나리오, 사례, [[problem-based-learning|문제]], [[simulation|모의]] 기반 보건 의료 교육에 걸쳐 동료 검토된 생성형 AI 연구를 위해 다섯 데이터베이스를 체계적으로 검색하여(2025년 11월 9일), 기록 1,151건을 선별하여 포함 연구 23편으로 줄이고 [[mixed-methods-research|Mixed Methods]] Appraisal Tool(MMAT)로 평가했습니다. 그들의 주제적 종합은 교수 명세로서의 [[prompt-engineering|프롬프트 설계]]에 닻을 둔 여섯 교차 주제를 떠올리게 하고, 검증 표준화, 종단·비교 설계, 효율의 양화에서 공백을 문서화했습니다. 이는 엄밀한 [[medical-education|영역 특정적]] 생성형 AI 체계적 고찰의 틀입니다.
- **[[li-language-educators-genai-review-2026|언어 교육자와 생성형 AI의 체계적 고찰]]** — 언어 교육자가 생성형 AI를 어떻게 인식하고 채택하고 통합하는 법을 배우는지에 관한 PRISMA 정렬 고찰(SSCI 색인 실증 연구 23편, 2022년 12월~2024년 9월)로, episteme(이론적 이해), techne(실천적 기술), phronesis(실천적 지혜)의 아리스토텔레스적 지식 유형론을 통해 종합됩니다. 이 고찰은 무대 뒤 준비 쪽으로 기울어진 조심스럽고 선택적인 채택, 세 지식 유형 모두에 걸친 지속되는 역량 공백, 그리고 구조화된 전문성 개발 개입이 셋뿐임을 문서화합니다. 이는 고찰이 증거 기반과 분야의 방법론적 공백(여기서는 구조화된 전문성 개발 연구의 희소성)을 함께 드러낼 수 있음을 보여 줍니다.
- **[[ai-higher-ed-service-delivery-systematic-review-2026|세계 고등 교육에서의 AI와 서비스 제공의 체계적 고찰]]** — Nyamboga(2026)는 다섯 영역에 걸쳐 155개 연구를 종합하며, 각 영역의 확실성을 변형된 CASP와 JBI 정보 기준으로 등급을 매겨 AI 통합과 인프라 준비를 높게, 리더십을 중간으로, 윤리 거버넌스와 지속가능성을 낮게 평가합니다. 이 고찰은 또한 자신의 말뭉치에 질의 렌즈를 돌립니다. 117개 연구(75.5%)가 성공적인 실행을 보고했고, 124개(80.0%)가 단기 영향만을 다루었으며, 23개(14.8%)만이 윤리, [[equity-in-ai-education|형평성]], 거버넌스의 실패를 보고했습니다. 종합은 증거가 얼마나 확실한지를, 그 방향만이 아니라 영역별로 보고할 수 있습니다.
- **[[riedmann-reinforcement-learning-education-review-2026|교육에서의 강화 학습 체계적 고찰]]** — Riedmann, Schaper & Lugrin(2025)은 [[reinforcement-learning|강화 학습]] 연구 89편(2000–2024)을 종합하기 위해 PRISMA 표준 절차를 적용했습니다. 이 고찰은 종합 방법과 그 한계의 교훈적 사례 연구입니다. 이 분야는 빠르게 성장하지만 방법론적으로 고르지 않은데, 연구의 절반 이상(n = 54)이 통계 검정을 보고하지 않았습니다. 그리고 묶음에 적합한 15편의 논문에만 효과 크기 분석을 운용하여, 살아있는 평가에서 중간에서 큰 효과(Cohen's d)를 보고합니다. 이 고찰은 또한 출판 편향 점검(깔때기 그림, Egger 검정, PET-PEESE)을 수행하여 유의미한 편향을 찾지 못했으나 검정력이 제한적이었습니다(n = 6). 그리고 이 고찰은 이질적인 평가 절차가 더 넓은 묶음을 막았기에 정확히 전체 메타분석이 아니라 주제적이고 제한된 양적 종합에 머무릅니다. 이는 아래에 서술된 이질성과 쓰레기-투입·쓰레기-산출 한계의 구체적 예화입니다.
- **[[critical-review-critical-thinking-hci-research-ai-2026|AI에 관한 HCI 연구에서 비판적 사고의 범위 고찰]]** — Inie와 동료들(2026)은 실증 논문 80편을 지도로 만들고 의도적으로 어떤 질 평가도 수행하지 않으므로, "주장된" 영향은 각 논문이 진술하는 결론을 뜻합니다. 23편(29%)만이 비판적 사고를 정의하고, 46편(57%)은 이론적 입장을 배정할 수 없으며, 49편(61%)은 그 구인을 [[self-report-measures|자기보고]]로 측정합니다. 이것이 50편(62%)이 긍정적 영향을 보고할 수 있게 하는 것입니다. 구인이 이렇게 정의되지 않고 그 측정이 공통성이 없을 때, 분야를 묶는 것보다 지도로 만드는 것이 더 정보를 주며, 평가를 보류하는 것은 주장을 효과에서 연구들이 주장한 것에 대한 서술로 옮깁니다.
- **[[alsheikh-mapping-ai-integration-higher-education-2026|고등 교육에서의 AI 통합 매핑 고찰(FACETS + SAMR)]]** — PRISMA 2020 고찰로, 기록 959건을 개입 연구 22편으로 선별하여, 부호화 틀(FACETS: Form, AI use case, Context, Education focus, Technology, [[samr-model|SAMR]])과 평가적 렌즈(SAMR)가 파편화된 문헌을 지도로 만들고 변형의 깊이에 등급을 매기는 방식을 보여 줍니다. 포함된 대부분의 연구가 SAMR 대체/증강에 머물러, 매핑 고찰이 넓으나 얕은 통합 분야를 드러낼 수 있음을 보여 줍니다. 효과를 추정하는 대신 지형을 묘사하는 것이 목표일 때의 대안입니다.
- **[[teacher-intervention-k12-ai-based-instruction-2026|K-12 AI 기반 교수에서 교사 개입의 체계적 고찰]]** — Lee(2026)는 기록 1,565건을 연구 29편으로 선별하며, 모든 단계에서 두 명의 독립적인 평가자를 두고(κ = 0.655 선별, κ = 0.647 적격성) MMAT 질 평가를 적용하여 한 연구를 제외했습니다. 이는 의도적으로 묶음에는 이르지 않는 종합의 교훈적 사례입니다. [[teacher-role|교사]] 개입의 독립적 효과가 포함된 대부분의 연구에서 AI 시스템 설계, 교수 구조, 교실 맥락과 분리될 수 없었으므로, 이 고찰은 효과 크기가 아니라 조건적 결과와 과정, 전략, 효과의 설명적 틀을 보고합니다. 이는 고찰을 메타분석과 구분하는 것과 같은 한계입니다.
- **[[agarwal-ethical-values-norms-aied-2026|AIED의 윤리적 가치와 규범의 체계적 고찰]]** — Agarwal과 동료들(2026)은 Web of Science, ERIC, IEEE CSDL, ACM DL(그리고 역방향 눈덩이 표집)에 걸쳐 기록 736건을 포함 논문 25편으로 선별했습니다. 이 고찰은 파편화된 [[ethics|AIED 윤리]] 문헌을 여섯 주요 윤리적 가치(차별 금지, 자료 관리, [[human-in-the-loop-ai|인간 감독]], 선의, 설명 가능성, 교육적 적합성)로 통합하고 윤리적 규범을 이해관계자별·가치별 행렬로 대응시킵니다. 이 고찰은 체계적 절차가 개념적으로 파편화되고 대체로 비실증적인 문헌(25편 중 3편만이 방법론 논문이나 원래 연구였습니다)을 종합하여 — 여기서는 [[governance|AI 거버넌스]]와 [[educational-policy-ai|정책]]의 토대인 — 실행 가능한 틀로 바꿀 수 있음을 보여 줍니다.
- **[[chen-pbl-pjbl-genai-meta-analysis-2026|PBL/PjBL에서의 생성형 AI의 삼층 메타분석]]** — Chen과 동료들(2026)은 통제 연구 22편과 효과 크기 66개를 학습자 내부 결과에 대한 큰 효과(g = 0.819, 95% CI [0.655, 0.983])로 묶었습니다. 그들은 PET-PEESE 소규모 연구 보정이 그 추정을 g = 0.378로 낮추며, 제품 수행 모형(g = 1.958, 연구 6편)은 0을 가로지르는 예측 구간을 나른다고 보고합니다. 두 연구가 더 0.25 SD의 What Works Clearinghouse 기준선 동등성 문턱을 넘지 못해 제외되었습니다. 보고된 효과는 종합이 적용하는 편향 보정과 설계 선별에 조건적이며, 둘 다 각주가 아니라 해석에 속합니다.

### 난독증을 위한 AI의 학제 간 고찰

**[[dabaghi-ai-dyslexia-education-review-2026|Dabaghi, D'Urso & Sciarrone(2026)]]**는 교육에서 난독증 학생을 돕는 AI와 생성형 AI에 관한 PRISMA 안내의 학제 간 체계적 고찰(2018–2024, n=72)을 제시합니다. 이 고찰은 AI를 탐지, 보조적 지원, [[personalized-learning|개인화 학습]]에 걸쳐 지도로 만들며, 이 갈래가 통합 속에서가 아니라 병렬로 진화하며, 통합된 교육 이론보다 기술적 기회에 더 많이 움직임을 발견합니다. 이 고찰은 생성형 AI가 이 영역에서 충분히 쓰이지 않음을(GAI 연구는 모두 2024년 것으로, 챗봇, 교사 훈련 지원, 탐구적 연구로 묶입니다), ML 기반 도움-교육 도구가 다섯 영역(특정 응용, [[student-engagement|참여]], 개인화, 추천, 범용 지원)으로 떨어지며 기술적 수행을 생태학적 타당성보다 강조함을 문서화합니다. 열린 도전에는 제한된 실험 검증, 진단 도구의 확장성과 [[accessibility|접근성]], 민감한 학생 자료에 관한 윤리/[[privacy|프라이버시]] 문제, 제한된 교사 지원, 언어·문화 장벽이 포함됩니다. 이 고찰 자신의 방법론적 한계 — 해석적 분류 편향, 비영어 연구의 배제, [[quantitative-research|양적]] 종합을 막는 이질적인 평가 절차, 빠르게 진화하는 GAI 증거 기반 — 은 체계적 고찰 계열의 핵심 긴장을 예화합니다. 투명한 절차가 파편화된 분야를 지도로 만들 수 있으나, 이질적인 평가가 통계적 묶음을 막으므로, 이 고찰은 메타분석이 아니라 주제적 종합에 머무릅니다.
- 고찰은 자기 코퍼스를 감사하지 못할 수도 있습니다. [[libraries|도서관 서비스]]에서의 AI에 관한 45편 종합(2019–2025)은 설계나 효과 추정치 대신 이득별로 저자를 인용하므로, 같은 연구들이 개선된 결과와 인프라 장벽을 모두 뒷받침하며, 포함 집합을 두 번 — 45편, 그다음 155편 — 보고합니다([[giwa-ai-library-education-national-development-2026|Giwa와 Giwa, 2026]]).

## AI 시대의 종합 과제: 생산성 대 학습

생성형 AI 개입의 고찰은 종합 연구가 조명하는 구분되는 도전에 부딪힙니다. **생산성 향상을 지속적인 학습 향상과 분리하는 것**입니다. [[generative-ai|생성형 AI]]가 학습을 만들어 내지 않고도 즉각적 과제 수행(숙제, 보조 연습)을 부풀릴 수 있으므로, 메타분석은 어떤 결과를 묶는지에 조심해야 합니다. [[genai-meta-analysis-programming-learning|생성형 AI와 프로그래밍에 관한 메타분석]]은 큰 생산성 향상을 발견했지만 유의미한 학습 성과는 없었습니다(g ≈ 0). 이것이 깔끔한 예화입니다. [[stromberg-generative-ai-learning-penalty-secondary-2026|대규모 현장 연구*]]와 [[generative-ai-reduced-study-time-math|보조 없는 측정 연구]]는 측정된 효과가 결과가 AI 지원인지 감독 하에 보조 없는 것인지에 따라 달라짐을 보여 줍니다. 따라서 고찰은 보조된 결과와 보조 없는 결과를 별도로 보고하고, 수행과 [[learning-gains|학습]]을 구분하며, 즉각적인 AI 지원 수행만을 측정하는 연구에 표시를 달아야 합니다. [[liu-ai-literacy-interventions-meta-analysis-2026|AI 리터러시 메타분석]]에서 더해지는 보완적 경고는, 어떤 **결과**를 묶는지 역시 답을 규정한다는 것입니다. 지식 중심의 [[ai-literacy|AI 리터러시]] 개입이 기술, 태도, 윤리를 겨냥한 것보다 큰 효과를 보였으므로, 지식 결과만을 묶는 고찰은 AI 리터러시 교수가 전체적으로 이루는 것을 과장할 수 있습니다. 이는 [[ai-ed-evaluation|교육 분야 AI 개입 평가]]와 [[summative-assessment|총괄평가]]에 연결됩니다.

같은 산출물이 시간 차원에서도 나타납니다. [[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing과 동료들의 2026년 고등 교육에서의 생성형 AI 메타분석]](연구 35편, 효과 크기 175개, 묶인 g = 0.53)은 학업 수행 효과가 0~4주의 개입에 대해 g = 5.07에서 4~12주에는 g = 0.64로 떨어짐을 보고합니다. 12주를 넘어서면 g = 0.01로 더 떨어지며(Q = 35.19, p < 0.001), 같은 구간에서 정서적 태도 효과는 g = 2.05의 최고점에서 g = 0.18로 떨어집니다. 그렇게 크고 그렇게 이른 효과는 대부분 과제 수준의 지원을 기록하고 있을 뿐 지속적인 [[learning-gains|학습]]을 기록하는 것이 아니므로, 짧은 연구가 지배하는 묶인 추정은 실제 실행이 유지할 것의 상한으로 읽혀야 합니다. 결과를 묶는 고찰은 따라서 효과 크기와 나란히 개입 기간을 기록해야 합니다. 기간은 이 종합들에 걸쳐 살아남은 몇 안 되는 조절 변수 가운데 하나이기 때문입니다.

## 강점과 한계

**강점:**
- 크고 파편화된 문헌의 효율적 종합
- 메타분석은 묶인 효과 추정치를 만들고, 통계적 검정력을 높이며, 조절 변수와 이질성을 탐지합니다
- 체계적 절차가 서사적 고찰에 비해 투명성과 재현 가능성을 개선합니다
- 증거 기반 실천과 연구 공백 규명에 필수적입니다

**한계:**
- **쓰레기 투입, 쓰레기 산출** — 종합은 포함된 연구의 질만큼만 좋습니다. 약한 1차 설계는 약한 묶인 결론을 냅니다
- **출판 편향** — 귀무나 부정적 결과는 덜 출판되어 묶인 효과를 부풀립니다
- **이질성** — 다양한 설계, 결과 측정, [[ai-technologies|AI 시스템]]이 직접 묶음을 어렵게 만들고 단일 효과 크기의 의미를 훼손할 수 있습니다. [[genai-writing-performance-meta-analysis-2026|생성형 AI 쓰기에 관한 메타분석]]은 그것을 구체적으로 만듭니다. 크고 통계적으로 유의미한 묶인 우위가 연구 간 이질성과 함께 왔는데, 그 이질성이 너무 극단적이어서 새로운 실행에 대한 예측 구간이 여전히 0을 가로질렀습니다. 이는 새로운 배치가 그럴듯하게 아무 이득도 내지 못할 수 있음을 뜻합니다. 평균의 방향은 강건했습니다. 그 크기는 아니었습니다. 이는 채택의 결정이 묶인 추정치만이 아니라 예측 구간에 정보를 받아야 하는 이유입니다. 해결되지 않은 이질성은 설계 쪽이 아니라 결과 쪽에서도 올 수 있습니다. [[yu-k12-ai-education-ai-literacy-meta-analysis-2026|K-12 AI 리터러시 메타분석]]은 어떤 조절 변수도 설명하지 못하는 I2 = 94.68%를 발견하고, 그것을 [[ai-literacy|AI 리터러시]]에 합의된 측정의 부재에 돌렸으며, 16개 연구가 인지적 결과와 정의적 결과를 하나의 라벨 아래 섞었습니다. 무엇을 했는지뿐 아니라 무엇을 측정했는지에 의해 움직이는 이질성은 묶음으로 해결될 수 없습니다.
- **빠른 노후화** — AI 도구 지형이 빠르게 변하므로, 고찰은 금세 낡을 수 있습니다
- **범위 제약** — 단일 데이터베이스나 영어 전용 검색이 관련 작업을 놓칠 수 있습니다.([[ai-collaborative-learning-systematic-review|Kovari, 2025]])([[ai-vocational-education-training-review|Deutscher et al., 2026]])

네 연구 메타분석은 같은 교훈을 소표본 쪽에서 보여 줍니다. [[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor와 García Ortiz(2026)]]는 컴퓨팅 및 공학에서의 AI 기반 개인화 학습에 관한 네 개의 통제 연구에 걸쳐 학생 420명을 묶어 *g* = 1.01, 95% CI 0.33에서 1.68을 보고했습니다. 연구 수가 그렇게 적을 때 방어 가능한 보정인 Hartung-Knapp 조정은 구간을 −0.10에서 2.11로 넓혔고(*p* = .063), 따라서 묶인 추정치는 더 이상 효과 없음을 배제하지 못했습니다. *k* = 4에서는 출판 편향 검정을 아예 돌릴 수 없고, GRADE 확실성은 매우 낮음으로 평가되었습니다. 네 연구를 묶으면 아무리 커 보여도 채택 결정을 지탱할 수 없는 추정치가 나옵니다.

**메타연구는 AIED 종합 기반이 현재 약하다고 경고한다.** 커지는 비판의 집합은 이 분야의 대표적인 AI 효과 크기 — 특히 초기 메타분석에서 나온 것 — 가 출판 편향, 구인의 비일관성, 방법론적 지름길에 의해 부풀려져 있음을 문서화합니다. [[bartos-ai-learning-meta-meta-analysis-2026|Bartoš 외(2026)]]는 67개 메타분석의 효과 크기 1,840개를 메타분석하여, 출판 편향 보정된 AI 효과가 보고된 크기의 대략 3분의 1(SMD ≈ 0.196)임을 추정하며, 극단적 이질성을 보입니다. [[oneill-presumed-effective-meta-analysis-2026|O'Neill(2026)]]는 영향력 있는 AIED 메타분석 14개를 감사하여, 일관된 구인, 타당한 출판 편향 평가, 해결된 이질성을 가진 것이 하나도 없었고, 12개가 종속 효과 크기를 독립적인 것처럼 다루었음을 발견합니다. [[weidlich-chatgpt-effect-search-cause-2025|Weidlich 외(2025)]]는 대부분의 1차 비교가 잘 정의된 처치, 대조, 학습 측정을 결여하고 있음을 보여 줍니다. 이는 독자들이 종합의 질이 향상될 때까지 묶인 AIED 효과 크기를 상한으로 다루어야 함을 뜻합니다. 전체 분석은 [[limitations-in-aied-research|AIED 연구의 한계]]를 참고하십시오.
- **보고 기준이 자동화의 속도를 따라가지 못했다.** PRISMA-LLM은 SciLitBench, 주석 14,726개가 달린 고찰 자동화 논문 888편의 말뭉치를 분석하여, 월 4.7%에 가까운 성장률과 함께 책임성 공백을 문서화합니다. 2023년 이래로 소프트웨어와 제품 논문의 38.0%가 평가 없음으로 보고된 반면 LLM 논문은 9.3%였고, 긍정 결과만 보고한 LLM 평가의 52%가 충족되지 않은 높은 기준의 우려를 보고했습니다. LLM과 소프트웨어 파이프라인이 이제 증거 기반을 바꿀 수 있는 단계에 참여하므로, 이 틀은 고찰 작업 흐름의 어디에서 자동화가 운용되었는지, 무엇이 평가되었는지, 어떤 한계가 점검되었는지의 공개를 요구합니다. 이는 [[limitations-in-aied-research|AIED 고찰 비판]]이 학습 효과의 메타분석에 관해 문서화한 투명성 문제의 직접적 연장입니다. ([[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta et al., 2026]])
- **의도적으로 풀링하지 않은 고찰의 실례.** [[spyropoulou-genai-instructional-design-systematic-review-2026|Spyropoulou and Kameas (2026)]]는 AI 지원 [[learning-design|교수설계]]에 관한 78편의 연구(2022-2026)를 종합하고, 코퍼스가 실천가 보고와 소표본 사례 연구, 혼합방법 설계를 섞고 있어 양적 종합이 **부적절**하다고 판단했습니다. 풀링된 효과를 억지로 만들지 않고 질적 주제 종합을 수행했으며, 증거의 강도는 가정이 아니라 전 과정에서 가중된다는 점을 명시했습니다. 코퍼스가 풀링을 지지하지 못할 때 풀링을 거부하는 것은 고찰의 방법론적 결함이 아니라 분야에 관한 발견입니다.
- **질 평가는 배제가 아니라 가중에 사용되었습니다.** 이 고찰은 모든 연구를 **MMAT 2018**로 평가하고, 그 평가가 약한 설계를 걸러 내는 대신 각 종합 발견에 부여되는 확신도에 반영되게 했습니다. 따라서 질이 낮은 연구는 그에 상응해 낮은 가중치로 기여하며, 이는 걸러진 버전을 제시하는 대신 취약점을 포함한 증거 기반의 형태를 보존합니다. 배제 준거와 가중 규칙은 프로토콜 준수를 바꾸지 않고도 고찰의 결론을 바꿀 수 있기 때문에 이 선택은 중요합니다.

- **질 평가는 배제와 재계산으로도 작동합니다.** [[kim-ai-embodied-learning-review-2026|Kim과 Han(2026)]]은 포함 연구 23편으로 다른 길을 걸었습니다. 가중 대신 낮게 평가된 세 편과 평가 불가능한 네 편을 제거한 16편으로 모든 빈도를 다시 계산하고, 그 절단에서 무엇이 살아남았는지 보고했습니다. 딥러닝은 1위를 유지했고(22개 태그 중 45.5%), [[multimodal|멀티모달 AI]] 사용은 거의 움직이지 않았으며(논문의 31.3%), 결과 순서는 2.4퍼센트 포인트 안에서 유지되었습니다. 반면 상호작용은 12.5%에서 6.7%로, 콘텐츠 생성은 7.5%에서 3.3%로 떨어졌고, 이미지 데이터는 1위에서 4위로 내려가면서 동작 데이터가 가장 빈번한 양상이 되었습니다. 두 접근은 서로 다른 질문에 답합니다. 가중은 말뭉치의 형태를 보존하고, 재계산은 그 패턴 가운데 어느 것이 가장 약한 구성원에 기대는지를 보여 줍니다.

- **자기보고 우세는 그 자체의 주의 문구를 가질 자격이 있습니다.** 저자들은 연구 수준 평가 위에 코퍼스 수준 한계로 자기보고를 명명하며, 여기서는 그 주의가 두 번 물립니다. 이 고찰의 실질적 발견 자체가 교육자들이 **자신의 평가 기술을 과대평가한다**는 것이므로, 방법론적 한계와 주제가 같은 문제입니다. [[self-assessment|자기 평가]]가 입증 가능하게 신뢰할 수 없는 주제에서 포함 연구가 역량을 자기보고로 측정하는 종합은 그것을 지나가며 언급하는 대신 한계 절에서 말해야 합니다.
- **단일 코더 코딩은 생략이 아니라 한계로 보고되었습니다.** 선별과 코딩은 제1저자가 수행하고 경계 사례는 제2저자와의 합의로 해결되었으며, 신뢰도는 **독립적 이중 코딩으로 정량화되지 않았습니다**. 따라서 특히 AI 역할과 감독 수준 같은 해석적 범주에는 단일 코더 편향의 위험이 있으며, 저자들은 이를 분명히 밝힙니다. 이 분야의 많은 고찰은 그 문장을 빼지만, 그것을 포함하면 독자가 해석적 범주가 얼마나 많은 무게를 지탱할 수 있는지 판단할 수 있습니다.
- 오픈 액세스 필터는 그 자체의 비용을 지닌 세 번째 범위 제약입니다. K–12 [[statistics-and-data-science-education|통계 교육]]에서의 AI에 관한 2026년 고찰은 490개의 Scopus 기록에서 시작해 영어 기록 426편 가운데 196편을 오픈 액세스 제한만으로 잃었고, 어떤 편향 위험 도구도 적용하지 않았으며, 열두 연구 가운데 네 편을 한 집단에서 끌어왔습니다([[putri-ai-k12-statistics-education-review-2026|Putri, 2026]]).

## 다른 방법과의 관계

방법론적 지형 안에서, 메타분석과 체계적 고찰은 1차 설계를 보완하는 **종합** 계열입니다.

- **1차 연구**(실험, 조사, 질적 작업, [[design-based-research|설계 기반 연구]])는 개별 발견을 만들어 냅니다. 고찰은 그것들을 모읍니다. [[research-methods-aied|AIED 연구 방법]]를 참고하십시오.
- 1차 연구의 **효과 크기 보고**(예: [[rct|무작위 대조 시험]])가 이후 메타분석을 가능하게 하는 것입니다. 고찰은 비교 가능하고 추출 가능한 효과 크기를 보고하는 연구에 의존합니다.
- **평가**([[ai-ed-evaluation|교육 분야 AI 개입 평가]], [[benchmark|벤치마크]])는 개별 시스템을 평가합니다. 고찰은 시스템과 개입에 관한 *문헌*을 평가합니다.
- **교육 측정**([[educational-measurement|교육 측정]], [[assessment-validity|평가 타당도]])은 고찰이 묶는 결과 측정의 질을 다룹니다.

- **코퍼스 지도는 고찰이 아닙니다.** 단일 색인에서 2016–2025년 초록 5,821건에 대한 주제 모델링은 선별도, 평가도, 프로토콜도 없이 문헌을 열 개 주제로 정렬하므로, 그 산출물은 연구가 무엇을 발견했는지가 아니라 초록이 무엇을 말하는지를 서술합니다. 여기서 유병률은 주제의 어휘를 포함한 초록을 세는 것이며, 희박하다고 보고된 주제는 증거의 부재가 아니라 낮은 출판량을 보고합니다. 지도는 주의를 위치시킬 뿐 무엇이 효과가 있는지는 말할 수 없고, 색인과 언어 필터의 모든 경계를 지닙니다([[limitations-in-aied-research|증거 기반의 한계]])([[askarnia-aied-topic-modeling-2026|Askarnia, 2026]]).

## 실천을 위한 함의

1. **추출 가능한 효과 크기를 보고하라.** 문헌이 메타분석 가능하려면, 1차 연구가 비교 가능한 효과 크기와 충분한 방법 세부 사항을 보고해야 합니다. 이는 모든 AIED 연구의 책임입니다([[research-methods-aied|AIED 연구 방법]]). 충분한 세부 사항에는 교수적 접근이 포함됩니다. [[yalcin-genai-programming-education-systematic-review-2026|프로그래밍 교육에서의 생성형 AI에 관한 체계적 고찰]]은 46개 연구 중 26개가 무엇을 했는지 전혀 서술하지 않았기에 절반도 채 되지 않는 부분에 교수법을 부호화할 수 없었고, 1차 저자들이 생략하는 세부 사항은 이후 종합이 회복할 수 없는 세부 사항입니다.
2. **투명한 절차를 따르라.** PRISMA 안내의 검색, 선별, 평가가 고찰을 재현 가능하고 방어 가능하게 만듭니다.
3. **묶인 효과를 조심스럽게 해석하라.** 강한 결론을 내리기 전에 이질성, 출판 편향, 포함된 연구의 질에 주의를 기울이십시오.
4. **의제를 세우는 데 고찰을 써라.** 고찰이 문서화한 공백(실패 사례, 직장 맥락, 비영어 및 비색인 작업, 장기적 결과)은 새로운 1차 연구가 필요한 곳을 안내해야 합니다.([[ai-vocational-education-training-review|Deutscher et al., 2026]])
5. **귀무 조절 변수를 발견으로 다루라.** 조절 변수가 귀무로 돌아오고 이질성이 높게 남을 때, 그것은 개입만큼이나 분야의 상태(구인의 비일관성, 박한 설계 보고)에 관한 증거이며, 그것은 버려지는 것이 아니라 종합의 서사에 속합니다.([[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu et al., 2026]])([[chen-digital-ai-foreign-language-skills-meta-analysis-2026|Chen et al., 2026]])
6. **보정하지 않은 조절 변수 p값은 발견이 아닙니다.** Khodjaev 등(2026)은 일곱 개 조절 변수 가운데 세 개를 보정하지 않은 p < .05로 보고하고 Holm 보정을 통과한 것은 없었지만, 논의에서는 교육 수준 가설을 padj = .233에서 지지되었다고 서술합니다([[khodjaev-genai-outcomes-meta-analysis-2026|Khodjaev 등(2026)]]). 보정된 값을 보고하거나 조절 변수를 귀무로 보고하십시오.

## 보건 의료 시나리오 학습에서의 생성형 AI

- **보건 의료 시나리오 학습에서의 생성형 AI에 관한 PRISMA 2020 고찰.** Neto와 동료들(2026)은 시나리오, 사례, 문제, 그리고 [[simulation|시뮬레이션]] 기반 보건 의료 교육에 걸친 동료 검토 생성형 AI 연구를 위해 다섯 개 데이터베이스를 체계적으로 검색하고(2025년 11월 9일), 기록 1,151건을 선별하여 포함 연구 23편으로 줄였으며, 이들은 [[mixed-methods-research|Mixed Methods]] Appraisal Tool(MMAT)로 평가되었습니다. 그들의 주제적 종합은 교수 명세로서의 [[prompt-engineering|프롬프트 설계]]에 닻을 둔 여섯 가지 교차 주제를 드러냈고, 검증 표준화, 종단·비교 설계, 효율 정량화의 공백을 문서화했습니다 — 엄밀한 [[medical-education|영역 특정]] 생성형 AI 체계적 고찰을 위한 하나의 본보기입니다.

**AI 되먹임 문헌은 방대하고, 최근 것이며, 집중되어 있습니다.** 2026년 범위 고찰은 32,000건이 넘는 기록을 선별해 2008년에서 2024년 사이에 출판된 104편의 연구를 포함했습니다. 실험 설계(49편)와 혼합 방법(44편)이 지배적이고, 55편이 아시아 국가에서 나왔으며(중국 30편, 미국 15편), 41편에서 연구 대상 도구는 ChatGPT였습니다([[lipnevich-ai-driven-feedback-scoping-review-2026|Lipnevich 등, 2026]]). 부재가 수치보다 중요합니다. K–12 표본, [[global-south|저소득 국가]], [[neurodiversity|신경다양성 학습자]]는 거의 대표되지 않으므로, 이 문헌에서 끌어낸 통합 추정치는 하나의 상용 모형을 쓰는 소수 체제의 고등교육 학생에 관한 추정치입니다.

## 흔한 오해

- **"유의한 풀링 효과는 개입이 작동한다는 뜻이다."** [[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu 등이 수행한 K-12 AI 교육 메타분석]](**16개 연구, 57개 효과 크기, g = 0.892**)은 큰 효과를 발견했지만 저자들도 그것을 한정합니다. 16개 연구는 좁은 기반이며, 그 기반 위의 큰 효과는 넓은 구간을 가진 가설입니다.
- **"고찰자들은 기본적으로 분야의 질을 정확히 보고한다."** 고찰의 임무에는 **방법론적 질을 드러내는 일**이 포함되며, 고찰은 **이 분야가 검정력이 부족하고 전실험적이거나 준실험적인 설계와 즉각적 사후 검사에 의존한다**는 것을 늘 발견합니다. 풀링된 수치는 그 취약점을 물려받습니다.
- **"풀링은 언제나 증거의 무게를 높인다."** [[chen-digital-ai-foreign-language-skills-meta-analysis-2026|Chen과 Wei의 메타분석]]은 외국어 기술에 관한 **40개 연구**를 매우 다른 기술들에 걸쳐 풀링하며, 그 평균은 포함된 어떤 특정 개입도 서술하지 않습니다.

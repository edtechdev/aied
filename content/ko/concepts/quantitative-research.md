---
title: 양적 연구
created: "2026-08-24T02:05:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
translation_of: concepts/quantitative-research
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **양적 연구** — 패턴을 기술하고, 관계를 검정하며, 인과 효과를 추정하기 위해 *수치* 자료를 수집하고 분석하는 경험적 방법의 계열입니다. [[ai-education|AI 교육]]에서 양적 방법은 AI 도구가 [[learning-gains|학습 결과]], [[student-engagement|참여]], [[motivation|동기]], [[self-efficacy|자기효능감]]에 영향을 미치는지, 그리고 어떻게 영향을 미치는지를 정량화하고, AI 사용의 심리적·행동적 메커니즘을 모형화합니다. 양적 방법은 [[qualitative-research|질적 방법]]이 깊이와 맥락을 위해 내주는 폭, 정밀성, 인과 추론력을 제공합니다.

## 생각해 볼 질문들

- '[[intelligent-tutoring|AI 튜터]]를 사용하는 학생이 더 높은 점수를 받는다' — 읽기 전에, 이것은 인과에 관한 주장입니까, 아니면 상관에 관한 주장입니까? 그리고 둘 중 하나를 다른 것으로 바꿀 단 하나의 증거는 무엇입니까?
- 횡단면 설문조사는 복잡한 매개 모형을 검정할 수 있으면서도 인과를 확립할 수는 없습니다. 두 변수가 서로를 야기하지 않는데도 설문조사에서 상관을 보일 수 있는 이유는 무엇이며, 교육에서 그런 상관에 의해 진정으로 오도될 수 있는 상황을 떠올릴 수 있습니까?
- 양적 검사 도구는 그것이 측정하는 대상만큼 좋을 뿐이며, 이 페이지는 도구가 잘못된 구인을 측정할 수 있다고 지적합니다. '자신감'이나 '참여'에 관한 자기보고 설문에 응답할 때, 그것이 실제로는 무엇을 포착하고 있을 수 있으며, 그것을 어떻게 알아낼 수 있습니까?
- 무선배정 실험(RCT)은 [[learners|학습자]]를 조건에 무작위로 배정하여 인과 효과를 추정합니다. 무작위 배정을 강력하게 만드는 것은 무엇이며, '처치'가 일부 학생에게는 박탈되는 잠재적으로 도움이 될 AI 도구일 때 어떤 실천적·[[ethics|윤리적]] 문제가 생깁니까?
- 종단 설계는 동일한 학습자를 시간의 흐름에 따라 추적합니다. 이것은 AI에 의해 부풀려진 수행과 지속되는 학습을 구분하는 데 필수적입니다. 높은 점수의 단일 스냅샷이 학습이 실제로 일어났는지를 밝히지 못하는 이유는 무엇입니까?
- 양적 연구는 폭과 인과력을 제공하고, 질적 연구는 깊이와 의미를 제공합니다. 짝을 이루는 부분을 읽기 전에, 숫자만으로는 어떤 학습 주장에서 여러분을 가장 오도했을 것 같으며, 그것을 점검하기 위해 어떤 방법을 더하겠습니까?

## 들어가며

양적 연구는 기술 설계(유병률과 패턴의 측정), 상관/관찰 설계(변수 간 관계의 검정), 실험 및 준실험 설계(인과 효과의 추정)를 아우릅니다. 이들을 하나로 묶는 것은 관찰을 숫자로 체계적으로 환원하고 통계로 분석하는 것이며, **신뢰도, 타당도, 일반화 가능성**에 부여하는 우선순위입니다. 이것이 [[educational-measurement|교육 측정]]의 핵심 관심사입니다.

## 주요 양적 접근

### 종단 및 패널 설계

동일한 학습자를 반복 측정하면 상관이 궤적으로 바뀝니다. 패널 모형은 안정적 특성을 시점 특정적 변화로부터 분리하고, 성장 모형은 물결에 걸친 변화의 형태와 속도를 추정합니다. 설계 계열, AI 연구에서 실제로 문제가 되는 위협(이탈, 도구 표류, 지원받은 수행), 그리고 더 강한 사례들은 [[longitudinal-research|종단 연구]]에서 다룹니다.

### 설문조사와 상관 연구
횡단면 설문조사는 자기보고된 태도, 인식, 동기, [[self-efficacy|자기효능감]], 기술 수용을 측정하며, 종종 회귀나 구조방정식 모형(SEM/PLS-SEM)으로 모형화하여 가설된 관계와 매개 변수를 검정합니다. 이런 연구는 특히 수용, 동기, 심리적 메커니즘 질문에서 지식 기반의 자료 집합을 지배합니다. [[acceptance-ai-english-tools-2026|AI 지원 영어 도구의 수용]]은 [[technology-acceptance-model|TAM]] 위에 SEM을 더해 구축되었고, [[tian-genai-learning-adoption-pathways-2026|생성형 AI 도입 경로]]는 PLS-SEM, fsQCA, 중요도-성과 매핑을 사용하며, [[teacher-education-ai-literacy-sdt-2026|교사 AI 리터러시]]는 [[self-determination-theory|자기결정이론]]에 기반한 요인 타당화된 설문을 사용합니다.

- **강점:** 큰 표본; 폭넓고 저비용의 포괄성; 복잡한 매개 모형의 검정; 관찰하기 어려운 태도에도 실천 가능함.
- **한계:** 횡단면 자료는 인과를 확립할 수 없음; 자기보고 편향; 편의 표집이 일반화 가능성을 제한함; 매개 변수는 조작이 아닌 공분산으로부터 추론됨. 이런 한계의 검사 도구 측 다룸은 [[self-report-measures|자기보고식 측정]]를 참조하십시오.
- **포화된 매개 모형은 자신의 순서를 검증할 수 없습니다.** 1,020명 간호대학생에 대한 단일 시점 설문은 총효과 1.36을 직접효과 0.92와 [[self-regulated-learning|자기조절 학습]]을 통한 간접효과 0.44로 나누었고, 간접효과는 총효과의 32.35%였습니다. 이 모형은 자유 모수가 관측 공분산 수와 같아 자료를 구성상 재현합니다([[li-nursing-genai-interaction-self-regulated-learning-2026|Li 외(2026)]]).
- **‘부분적’이라는 라벨은 거의 0에 닿는 구간 위에 놓일 수 있습니다.** 중국 대학생 438명에서 AI 사용에서 수행으로의 직접 경로는 β = 0.18, 95% CI (0.02, 0.34)였습니다([[yuan-ai-assisted-learning-engagement-performance-2026|Yuan 외(2026)]]).

**총 간접효과가 거의 0이어도 두 개의 살아 있는 경로를 가릴 수 있습니다.** 디자인 전공 학생 568명의 자기보고 한 시점에서 간접 연관은 향상 초점을 통해 0.0929, 예방 초점을 통해 -0.0884였고, 합은 0.0045인 반면 직접 경로가 총효과의 98.7%를 지녔습니다([[wang-ai-disruption-design-innovation-competence-2026|Wang 외(2026)]]).

### 실험 및 준실험 연구
실험은 학습자를 조건(예: AI 튜터 대 인간 튜터, 또는 AI 비계 대 무지원)에 무작위로 배정하여 결과에 대한 인과 효과를 추정합니다. **무선배정 대조 시험([[rct|무작위 대조 시험]])**은 내적 타당도의 황금 기준입니다. [[access-not-enough-ai-tutoring-2026|인간 지원과 AI 튜터링을 더한 무작위 현장 연구]]와 [[genai-can-harm-teaching-rct-2026|교수에서의 생성형 AI에 관한 한 RCT]]는 인과 효과를 분리하기 위해 배정을 사용합니다. **준실험** 설계(전후 설계, 무작위화 없는 매칭 집단)는 그대로의 교실에서 더 실천 가능하지만 인과 주장은 더 약합니다.
 [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin 등(2025)]]은 대신 피험자 내 교차 설계를 채택합니다. 모든 학생이 동일한 [[physics-education|물리]] 내용을 두 번 접하는데, 한 번은 수업 내 [[active-learning|능동 학습]] 수업으로, 다른 한 번은 해당 과정 자체의 AI 튜터를 통해 접하며, 각 경우의 전후에 검사를 봅니다. 이렇게 하여 각 학습자가 자신의 대조군 역할을 하여 개인 간 차이가 상쇄됩니다.

- **강점:** 가장 강한 인과 추론; 깔끔한 결과 측정; 효과 크기 추정과 효능 주장을 뒷받침함.
- **한계:** 비용이 많이 들고 느림; 인위적 조건이 생태 타당도를 떨어뜨림; 빠르게 변하는 AI 도구가 실험을 빠르게 노화시킴; 작은 표본은 효과를 탐지할 검정력이 부족함; 도움이 되는 도구를 박탈하는 데 대한 윤리적 제약.

- **집단 무선 배정 접근 시험에는 사용 점검이 필요합니다.** 처치된 학급 학생의 약 15%만이 튜터를 사용한 연구에서 의도-처치(ITT) 추정치는 도구를 사용한 효과가 아니라 도구를 도입한 효과를 반영합니다. 낮은 사용률은 ITT 수치를 실행에 관한 진술로 만들며, 그것을 도구 효과로 보고하는 것은 측정된 것을 과장합니다([[liu-course-integrated-ai-tutoring-rct-2026|Liu 외(2026)]])).

### 종단 연구
종단 설계는 동일한 학습자를 시간의 흐름에 따라 추적하여, 단일 시점 측정이 놓치는 변화, 성장, 지속되는 학습을 포착합니다. [[ai-lms-middle-school-longitudinal|한 종단 LMS 연구]]는 한 학년에 걸쳐 학생들을 추적합니다. 종단 설계는 AI에 의해 부풀려진 수행과 [[genai-performance-vs-learning|지속되는 학습]]을 구분하는 데 필수적입니다.

데이터 집합 간 비교에는 고정된 작업 지점이 필요합니다. 합성 교육 자료에 대한 구조적 점검은, 각 데이터 집합을 자체 임계값으로 분석하면 공유 지점에서 성립했던 대비가 뒤집힘을 발견했고, 해당 대용 비교가 합성 자료와 그 자료의 순열만을 필요로 했습니다. 이는 절대적 임계값이 아니라 순열 기반 귀무분포입니다([[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake(2026)]]).

### 계산적 및 심리측정적 정량화
양적 방법은 검사 도구를 통한 구인의 직접 측정도 포함합니다. 이것이 [[educational-measurement|교육 측정]]와 [[item-response-theory|문항반응이론]]의 영역입니다. 이 지식 기반의 [[jin-glat-genai-literacy-assessment|GLAT]]은 IRT로 타당화된 20문항 양적 검사 도구이며, [[ai-literacy|AI 리터러시]], 수용, 자기효능감 전반의 [[educational-measurement|측정 검사 도구]]는 설문조사와 실험 연구가 의존하는 타당화된 척도를 제공합니다.

서지 분석은 또 다른 양적 계열입니다. [[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram 외(2026)]]는 1,403편의 [[medical-education|의학 및 보건 전문직 교육]] 출판물을 국가, 기관, 키워드 공동 출현 네트워크로 지도화하여, 연구를 평가하는 대신 문헌의 형태를 읽습니다. 그래서 [[governance|AI 거버넌스]] 연구가 역량 검증의 속도를 따라가지 못했다는 그들의 결론은 학습이 아니라 분야에 관한 주장이 됩니다.

## 양적 연구가 지식 기반에서 어떻게 나타나는가

- **효능과 인과 주장.** RCT와 준실험은 AI 도구가 학습을 향상시키는지 검정합니다([[access-not-enough-ai-tutoring-2026|Robinson, 2026]], [[genai-can-harm-teaching-rct-2026|Sungu et al. (2026)]], [[adaptive-pretesting-retention|Akgun and Toker (2026)]]).

- **사전등록과 재현.** [[chatbot-outreach-course-performance-2026|Meyer 등(2026)]]은 시험에 앞서 가설과 분석 계획을 밝히고, 두 학기와 두 개의 대규모 비동기 과정에 걸쳐 무작위 비교를 합산하여, 추정치가 단일 표본이 아니라 고정된 계획과 재현 위에 서도록 했습니다.
- **메커니즘 모형화.** SEM/PLS-SEM은 AI 도입과 학습의 매개 변수와 조절 변수를 검정합니다([[tian-genai-learning-adoption-pathways-2026|Tian, 2026]], [[acceptance-ai-english-tools-2026|Wu (2026)]], [[teacher-education-ai-literacy-sdt-2026|Chiu (2026)]]).

- **개인 내 효과와 개인 간 효과를 분리하는 패널 모형.** [[genai-reliance-human-agency-collaborative-learning-2026|Wu와 Lu(2026)]]는 협력적 글쓰기 자료의 세 물결에 대해 무작위 절편 교차 지연 패널 모형을 추정하여, 학생 간의 안정적 차이를 개인 내 시간 순서로부터 분리합니다. 이것이 의존의 심화가 지각된 [[agency|주도성]]의 하락에 선행한다고 읽을 수 있게 해 주는 구분입니다.
- **측정과 척도 개발.** 이 지식 기반은 양적 검사 도구의 개발과 타당화를 기록합니다([[jin-glat-genai-literacy-assessment|GLAT]], [[educational-measurement|교육 측정]]).

- **수행 대 지속되는 학습.** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui(2025)]]는 학생 120명을 AI 지원 학습과 전통적 학습에 무작위 배정하고, 개입 45일 후 20문항 깜짝 검사로 유지를 측정하여, 결과가 세션 말에 나타난 것이 아니라 지연을 견뎌 낸 것이 되도록 했습니다.

## 실천을 위한 함의

연구자는 모집 전에 1차 결과와 설계가 탐지할 수 있는 가장 작은 효과를 등록할 수 있습니다. 그 약속이 여러 상관 결과 중 어느 것이 믿어지는지를 결정하기 때문입니다.

연구자는 배정된 참가자 중 몇 명이 실제로 도구를 사용했는지를 의도치료(ITT) 추정치 옆에 보고할 수 있습니다. 접근 제공이 사용의 효과로 읽히지 않도록 하기 위해서입니다.

연구자는 세션 끝에서만이 아니라 지연 후 학습을 시험할 수 있습니다. 그렇게 한 설계들이 수행과 지속적 유지를 분리했기 때문입니다.

연구자는 단일 파동 공분산 모형보다 측정된 기준선이나 무작위 순서가 있는 설계를 선호할 수 있습니다. 완전히 모수화된 모형은 구성상 자체 데이터를 재현하기 때문입니다.

정책 입자는 수천 명 학생에 관한 연구가 묘사될 때 군집 수와 참여율을 요구할 수 있습니다. 교수자별 배정은 유효 표본을 수십 명으로 남길 수 있기 때문입니다.

연구자는 데이터 집합을 비교하기 전에 하나의 작업 지점을 고정할 수 있습니다. 각 데이터 집합을 자체 임계값으로 분석하면 공유 지점에서 성립했던 대비가 뒤집혔기 때문입니다.

## 강점과 한계

- **강점:** 정밀성과 통계적 검정력; 정의된 모집단으로의 일반화 가능성; 인과 추론(실험 설계의 경우); 효율적인 대규모 표본 포괄; 연구 간 누적적이고 비교 가능함.
- **한계:** 측정 가능한 것만을 포착하여 과정, 의미, 맥락을 흔히 놓침([[qualitative-research|질적 연구]] 참조); 자기보고 편향; 검사 도구가 잘못된 구인을 측정할 수 있음([[educational-measurement|측정의 문제들]] 참조); 인과 없는 상관; AI 변화에 비해 인위적이고 느릴 수 있음.
- **통합은 검토 규모에서 실패할 수 있습니다.** [[higher-ed|고등교육]] [[generative-ai|생성형 AI]]에 관한 103편 연구의 PRISMA 검토는 설계, 비교 대상, 측정치가 너무 이질적이라 [[meta-analysis-systematic-review|메타분석]]을 수행하지 못했고, 대신 결과 유형론 일치도를 κ = 0.781로 보고했습니다([[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi & Samaha (2026)]]).

양적 방법과 [[qualitative-research|질적]] 방법은 상호 보완적입니다. 양적 연구는 폭과 인과력을, 질적 연구는 깊이와 의미를 제공합니다. [[mixed-methods-research|혼합 방법 설계]]는 둘을 결합합니다. 전체 방법 비교와 실험, 설문, 질적 및 기타 설계 간의 대비는 [[research-methods-aied|AIED 연구 방법]]를 참조하십시오.

## 흔한 오해

- **"의도-처치 추정치는 도구가 하는 일을 서술한다."** 처치된 학급 학생의 **약 15%만이 튜터를 사용한** 집단 무선 배정 접근 시험에서 ITT 추정치는 **도구를 도입한 효과**를 반영하며, 도구를 사용한 효과가 아닙니다. 낮은 사용률은 ITT 수치를 실행에 관한 진술로 만들고, 그것을 도구 효과로 보고하면 측정된 것을 과장합니다.
- **"과제 수행이 결과다."** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui(2025)]]는 **120명의 학생**을 AI 지원 또는 전통 학습에 무작위 배정하고 **기억 유지**를 측정합니다. 즉각적 수행과 지속되는 학습을 분리하는 설계입니다. 과제에서 멈춘 연구는 더 쉬운 양을 측정한 것입니다.
- **"데이터셋 간 비교는 간단하다."** 합성 교육 자료에 대한 구조적 점검은 **각 데이터셋을 자체 임계값으로 분석하면 공유 작업 지점에서 성립한 대비가 뒤집힘**을 발견했습니다. 비교의 부호가 분석적 선택에 달려 있었고, 이는 사전 등록된 작업 지점이 막으려는 취약성입니다.

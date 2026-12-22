---
title: 신경다양성
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
translation_of: concepts/neurodiversity
source_updated: "2026-12-17T09:01:06-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **신경다양성** — 자폐, ADHD, 난독증, 실행기능장애와 같은 신경학적 차이를 교정해야 할 결손이 아니라 [[cognitive-psychology|인간 인지]]의 자연스러운 변이로 규정하는 틀입니다. 교육에서 신경다양성을 긍정하는 접근은 단일한 인지 규범으로의 순응을 강요하기보다 이러한 차이를 수용하고 활용하는 학습 환경을 설계합니다.

## 생각해 볼 질문들

- 이 페이지는 신경다양성을 신경학적 차이가 교정해야 할 결손이 아니라 자연스러운 변이라는 틀로 규정합니다. 이러한 규정의 전환은 여러분의 현장에서 자폐, ADHD, 난독증을 지닌 학습자를 '돕는다'는 것이 어떤 모습이어야 하는지를 어떻게 바꿀까요?
- 긴 텍스트 중심의 응답을 만들어 내는 생성형 AI 도구 하나를 떠올려 보십시오. 그것이 어떤 신경다양 [[learners|학습자]]를 도울 수 있으며 어떤 학습자를 불리하게 할 수 있을까요? 그리고 균형을 이쪽이나 저쪽으로 기울게 할 수 있는 설계 선택을 떠올리실 수 있나요?
- 실행기능이나 사회적 기대에 어려움을 겪는 학습자를 돕기 위해 [[cognitive-load-theory|인지 부하]]를 줄이는 AI가 있을 수 있지만, 의존을 부추기는 AI는 이들을 무너뜨릴 수 있습니다. 특정 학습자에게 있어 지원과 과잉 의존 사이의 선을 어디에 그으시겠습니까?
- 이 페이지는 지배적인 의사소통 방식을 전제하는 AI 도구가 형평성 격차를 재현할 수 있다고 경고합니다. 모든 사람이 똑같은 방식으로 학습한다고 가정했던 '누구에게나 맞는' 도구나 교실의 사례를 떠올리실 수 있나요? 그것이 무엇을 간과했습니까?
- 학습 분석에서 한 학습자의 신경 유형이 그 행동 신호가 어떻게 해석되는지를 어떻게 바꿀 수 있을까요? AI가 특정 뇌가 어떻게 작동하는지를 알지 못한 채 [[student-engagement|참여]]나 어려움을 읽어 낼 때 어떤 위험이 생길까요?
- 이 페이지에서 가장 강력한 증거는 한 진단을 위해 만들어진 도구가 아니라, 모두를 돕고 한 격차를 메운 일반적 설계 변경을 두고 있습니다. 왜 보편적 변경이 진단을 관문으로 세운 변경보다 나은 성과를 낼 수 있으며, 이는 제한된 접근성 예산을 어떻게 쓰시겠는지에 대해 어떤 함의를 가질까요?

## 들어가며

신경다양성 패러다임은 [[special-education|특수 교육]]과 [[accessibility|접근성]] 작업의 목표를 "학습자를 고친다"에서 "환경을 적응시킨다"로 옮깁니다. 이는 [[universal-design-for-learning|보편적 학습 설계]]와 [[inclusive-learning|포용적 학습]]과 겹치지만, 보상으로서의 수용 조치보다 정체성을 긍정하고 강점에 기댄 설계를 강조합니다.

AI 시대에 이 규정은 슬로건이 아니라 하나의 설계 시험이 됩니다. [[generative-ai|생성형 AI]]는 신경다양 학습자에게 실제 약속을 제공합니다. 참여, 표상, 표현의 대안적 수단, 실행기능에 대한 지원, 외재적 부하의 감소가 그것입니다. 동시에 실제 위험도 있습니다. 지배적인 의사소통 방식을 전제하거나, 지원을 공식 진단 뒤에 가두거나, 의존을 부추기는 도구는 자신이 섬기겠다고 하는 바로 그 학습자들을 불리하게 할 수 있습니다. 이 페이지는 증거가 실제로 보여 주는 것을 범주별로, 그리고 그것이 끊어지는 지점을 지도화합니다.

## 연구가 다루는 것

두 편의 고찰이 이 분야의 윤곽을 규정하며, 둘 다 통합이 아닌 파편화를 서술합니다.

[[assistive-tech-neurodivergent-higher-ed-review-2026|PRISMA-ScR 범위 고찰(Rempel et al., 2026)]]은 다섯 데이터베이스와 10년 치 출판물(2015-2025)을 뒤져, 766건의 기록을 걸러 [[higher-ed|고등 교육]]의 신경다양 학생들을 위한 디지털 보조 기술에 관한 실증 연구 40편을 얻었습니다. 이 분야는 [[generative-ai|생성형 AI]]를 중심으로 재편되었으며, 40편 중 15편이 이에 해당하고 몰입형 형식이 11편으로 그 뒤를 잇습니다. 이 고찰의 중심 비판은 설계에 대한 비판입니다. 공식 진단을 중심으로 조직된 개별 수용 조치와 신경 유형 특정 도구는 신경 유형을 가로질러 나타나는 기능적 차이를 다룰 수 없으므로, 보편적 설계와 참여적 개발을 권고합니다. 또한 가장 몰입적인 도구가 확장성은 가장 낮다고 지적합니다.
- **초등 교실은 같은 집중을 보여 줍니다.** 신경포용적 [[k-12|초등 교실]]을 위한 에듀테크 범위 검토(기록 3,340건 선별, 연구 93편)는 증거가 자폐 학습자와 개별화된 학업·인지 지원에 집중되어 있고, 사회적, 의사소통적, 또래 상호작용 결과는 소외되었으며, 교육적 가치는 주로 교실 사용자가 아니라 연구자에 의해 검증되었음을 발견했습니다([[gibson-neuro-inclusive-edtech-scoping-2026|Gibson, Tervola & Goodacre(2026)]]).

[[dabaghi-ai-dyslexia-education-review-2026|난독증을 위한 AI의 학제간 고찰(Dabaghi, D'Urso and Sciarrone, 2026)]]은 2018-2024년 연구 72편을 대상으로, AI가 탐지, 보조 지원, [[personalized-learning|개인화]]에 쓰이고 있으며 이 갈래들이 통합되지 않고 나란히 진화하고 있고, 이 분야가 통합된 교육 이론보다는 기술적 기회에 더 많이 이끌린다는 것을 발견합니다. 탐지 연구([[sensor-and-gaze-analytics|EEG]], 시선 추적, [[machine-learning|머신러닝]] 모델)는 조기 개입을 위한 진단적 가능성을 보여 주지만, 흔히 특수 장비와 통제된 조건을 필요로 하여 보통 교실에서의 쓰임을 제한합니다. 이것이 이 흐름 전체가 계속 통과하지 못하는 실천적 시험입니다. 지원은 학생이 실제로 수강하고 있는 강좌에 안착해야 합니다.

한 1차 연구는 사후 설문 대신 사용 자체를 관찰합니다. [[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff, Dommett, and Compton (2027)]]는 학생 24명(신경다양성 12명, 신경전형 12명)이 Microsoft Copilot에서 자료를 요약하고 자신의 세션을 재생하며 해설하게 했습니다. 두 집단 모두 요약하고, 출처를 밝히고, 바꿔 쓰고, 점검했습니다. 이유가 달랐습니다. 신경다양성 참가자는 자신의 정보처리 필요를 언급하고, 에너지를 아끼고 실행 요구를 관리하려 도구를 사용했으며, 학업 작업을 위한 [[scaffolding|비계]]로 서술했고, 일부는 상호작용을 인간화했습니다. 반면 신경전형 참가자의 서술은 속도와 편의에 머물렀습니다.

## 교실에서의 자폐와 ADHD

[[neurodivergent-computing-students|자폐 및/또는 ADHD를 지닌 신경다양 컴퓨팅 학생 24명과 신경전형 또래 20명을 대상으로 한 설문조사]](심층 인터뷰 네 건 포함)는, 구조가 분명하지 않거나 기대가 모호한 과제에 대한 상당한 불편을 발견했습니다. 그리고 [[active-learning|능동적 학습]]의 협력 구조 중 신경전형 학습자에게 잘 맞는 것이 신경다양 또래를 배제할 수 있습니다. 저자들은 이를 예비적 연구이자 [[cs-education|컴퓨팅 교육]]에서 신경다양 학습자의 목소리를 중심에 둔 최초의 연구 중 하나로 제시하며, 이는 동시에 증거가 얼마나 적은지를 재는 척도이기도 합니다.

[[adhd-video-segmentation-computing-education|영상 구간화 연구(Pimenova, Begel and colleagues, 2026)]]는 이 페이지에서 가장 강력한 단일 결과입니다. [[video-education|교수 영상]]을 사후 처리 문제로 다루는 것, 즉 외재적 부하를 줄이기 위해 한 지시 단위의 덩어리로 잘라 고정된 일시 정지를 두는 것은, 참가자 내 설계(ADHD 17명, 비ADHD 10명)에서 모두의 성과를 높였고, ADHD 참가자들의 오류와 망설임이 비ADHD 또래와 동등한 수준으로 내려갔습니다. 진단도, 공개도, 별도의 도구도 필요 없는 평등화 변경은, 자동화된 콘텐츠 변환을 통한 [[universal-design-for-learning|Universal Design for Learning]]의 가장 깨끗한 입증입니다.

## 특정 학습장애, 난독증, 인지적 오프로딩

[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]]는 장애를 지닌 학생들을 위한 AI 기반 개입에 관한 (준)실험 연구 29편을 종합하여, 41개의 독립 표본에서 나온 효과크기 239개에 걸친 중간 크기의 긍정적 전반 효과(Hedges' g = 0.588, 95% CI [0.349, 0.826])를 발견했습니다. 대표 수치보다 더 중요한 세부가 둘 있습니다. 첫째는 효과가 장애 범주에 따라 달라진다는 것입니다. 특정 학습장애, 지적·발달장애를 지닌 학생이나 난청 학생은 더 큰 효과(g = 0.952)를 보인 반면, 자폐 스펙트럼 장애(ASD)를 지닌 학생은 더 작은 효과(g = 0.368)를 보였습니다. 다만 저자들은 이 차이가 통계적으로 유의하지 않다고 보고합니다. 둘째는 출판 편향입니다. Egger 검정이 유의했고(β = 2.837, p < .001), trim-and-fill을 적용하면 종합 추정치가 g = 0.2694로 줄었으나 여전히 긍정적입니다. '신경다양 학생'은 하나의 집단이 아니며, 범주를 가로질러 낸 종합 효과는 그 어느 한 집단에 대한 약속이 아닙니다.

위험 쪽에도 그 나름의 문헌이 있습니다. [[seung-basham-cognitive-offloading-swld-2026|Seung and Basham (2026)]]는 생성형 AI가 인지적 오프로딩을 주변적인 학습 보조 수단에서 고차원 인지 과정의 위임으로 바꾸었다고 주장합니다. 이는 학습장애를 지닌 학생들에게 특히 중대한 함의를 지닙니다. 이들은 지름길을 가장 먼저 제안받으면서도, 위임된 과정이 과제의 요점이었다면 그 지름길로부터 가장 덜 혜택받을 가능성이 높기 때문입니다.

## 실행기능과 의존

[[genai-reliance-executive-functioning-2026|Klarin, Hoff and Daukantaitė (2026)]]은 의존을 좁게 정의합니다. 자신의 노력이나 [[teacher-role|교사]]의 지원보다 생성형 AI를 더 선호하고, 그것 없이는 학교 과제를 시작하기 어려운 상태로 정의하고, 스웨덴의 두 공동체 표본 청소년(하급 중학생 849명, 분석 n = 735, 상급 중학생 898명, 분석 n = 839)에서 이를 시험했습니다. 실행기능의 어려움은 두 표본 모두에서 [[technology-acceptance-model|지각된 유용성]]과 습관적 사용을 거쳐 의존으로 이어졌으며, 간접 효과는 작았습니다(하급 중학생 표본에서 β = .10, 95% CI [.06, .14], 상급 중학생 표본에서 β = .08, 95% CI [.04, .12]). 실천적 읽기: 시작에 대한 지원을 가장 필요로 하는 학생들은, 편리한 도구가 하나의 선택지가 아니라 기본 경로로 가장 쉽게 굳어지는 이들입니다. 그리고 여기서의 효과크기는 이 문제가 진단이 아니라 설계의 관심사가 될 만큼 작습니다.

## 설계상 주의사항

- **인간적 온기와 맞춤화는 설계 브리프의 일부입니다.** 18명의 학부생이 AI 발표 피드백 도구를 사용한 질적 연구에서, 신경다양성 학생들은 인간적 온기와 맞춤화 가능한 시각적 선택지를 더 자주 요청했고, 두 집단 모두 시스템이 무엇을 탐지했는지 설명해 주기를 바랐습니다([[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson et al., 2026]]). 연구는 작고 자기 식별에 기반하므로, 인구 추정이 아니라 설계 신호로 다루십시오.
- **진단을 관문으로 세우는 지원은 자신이 이름 내지 않은 학습자를 배제합니다.** [[meta-analysis-systematic-review|범위 고찰]]의 비판은 AI 기능이 배치되는 방식에 그대로 적용됩니다. 어떤 기능이 수용 조치 증명서로 열린다면, 기능적 차이는 있지만 진단은 없는 학습자들은 그것을 결코 보지 못합니다.
- **도구는 잘못되어서가 아니라 인식론적으로 배제할 수 있습니다.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]]은 영어권이고 서구 중심인 훈련 데이터가 비패권적 존재 방식들을 소외한다고 주장하며, 그 비판의 중심에 장애 학습자들의 상황을 놓습니다. 이는 "포용적인" AI가 여전히 누구의 지식이 인정되는지를 부호화할 수 있다는 경고입니다.
- **행동 신호는 학습자를 모르는 시스템에 의해 읽힙니다.** [[learning-analytics|학습 분석]]과 [[student-modeling|학습자 모델링과 적응형 수업]]에서 [[student-engagement|참여]], 어려움, 주의의 해석은 규범적인 반응 패턴을 전제합니다. 그 가정에 대한 공정성 증거는 [[differential-effects-across-learner-groups|Differential Effects Across Learner Groups]]를 보십시오.
- **의존은 학습자의 실패가 아니라 설계의 산출물입니다.** 위의 의존 경로를 감안하면, 어떤 AI 기능에 대해 던져야 할 질문은 그것이 그 과제가 이루어지게 하려는 바로 그 고차원 과정을 대체하는지 여부입니다. 이것이 Seung and Basham이 학습장애에 대해 짚는 요점입니다.
- **탐지기 기반 절차는 정당한 수용 조치 사용을 억제할 수 있습니다.** 언어 기술이 신경다양성 학습자에게 효과적인 수용 조치로 기능하는 곳에서, 전면적 금지나 정당한 사용을 억제하는 탐지기 기반 절차는 평등 고려를 제기합니다. [[ai-detection|탐지]] 문헌이 기록한 무효화된 위법 사례는 자폐 스펙트럼 지원 프로그램의 학생과 관련되어 있었습니다([[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier (2026)]]).

## 실천을 위한 함의

교수 설계자는 지원을 진단서로 잠금 해제되는 것이 아니라 강좌의 일반적 기능으로 만들 수 있습니다. 구획화, 명확한 구조, 명시적 역할은 공개를 요구하지 않고도 필요한 학습자에게 도달합니다.

강사는 영상을 먼저 보고 일시 정지를 두어 단일 지시 덩어리로 구획할 수 있습니다. 같은 변화가 격차를 닫았습니다. ADHD 참가자의 실수는 또래 수준으로 떨어졌고 모든 학습자가 이득을 보았습니다.

교수진 개발자는 지원과 대체의 차이에 대해 직원에게 브리핑할 수 있습니다. 의존은 실행기능의 어려움에서 출발해 편의를 통해 자라므로, 학교 과제를 시작해 주는 도구가 기본 경로가 될 수도 있습니다.

평가 설계자는 탐지기 기반 절차가 억제하는 정당한 수용 조치를 검토할 수 있습니다. 전면적 금지는 신경다양성 학생에게 허용된 바로 그 보조적 사용을 불리하게 할 수 있습니다.

관리자는 분석이 참여와 어려움을 단일 규범적 패턴에 비추어 해석하는지 감사할 수 있습니다. 분석은 학습자가 어떻게 반응해야 하는지에 관한 규범적 가정을 담을 수 있으며, 이는 개인적 문제이기 전에 공정성 문제입니다.

연구자는 자신을 돕는다고 주장하는 기능을 설계할 때 신경다양성 학습자를 참여시킬 수 있습니다. 고찰들은 참여적 개발에 수렴합니다. 교실 타당성이 주로 연구팀에 의해 판정되어 왔기 때문입니다.

## 증거가 얇은 곳

- **여기 있는 것의 거의 전부가 단일 집단 대상입니다.** 장애 메타분석에는 신경전형 비교 집단이 없어, 개입이 도움이 되었다는 것만을 확립할 뿐 이 집단이 다르게 도움받았다는 것을 확립하지는 못합니다.
- **표본이 작습니다.** 컴퓨팅 연구는 학생 24명과 인터뷰 네 건, ADHD 영상 연구는 17명과 10명, 난독증 고찰은 연구 72편에 이르지만 갈래는 여전히 분리되어 있습니다.
- **범주의 경계가 연구마다 달라,** "같은" 신경 유형의 연구 간 비교가 제한됩니다. 그리고 메타분석의 범주 간 차이는 유의하지 않은 것으로 보고되었습니다.
- **이 분야의 고찰자들 스스로가 기술 주도적이라고 서술하는데,** 이는 개입에 대한 증거가 설계 지침이 가장 강한 바로 그 지점에서 얇다는 것을 뜻합니다.
- **이제 생성형 AI 사용에 대한 비교 집단 연구가 나왔습니다.** [[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji et al. (2026)]]는 신경발달 장애가 있는 집단과 없는 집단의 일본 대학·대학원생 477명을 조사하여, 주간 사용, 자기 평가 기술, 지각된 혜택, 지원 필요에서 집단 간 유의미한 차이를 발견하지 못했습니다. 음성과 이미지 상호작용에서만 DD 집단이 약간 높았으므로, 위의 단일 집단 격차에는 이제 하나의 직접적인 비교 사례가 존재합니다.

**교수 태도가 설계 목표가 될 수 있습니다.** 지적 및 발달 장애가 있는 10명을 포함한 청년 21명의 소규모 사용자 연구는 신경다양성 참가자가 [[llm|LLM]] 기반 로봇을 가르칠 수 있는 파트너로 대하고, 신경전형 참가자보다 더 많은 피드백과 더 많은 환경 안내를 주었음을 발견했습니다([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). 이 연구는 교실이 아니라 모의 가정에서 이루어졌지만, 신경다양성 학습자를 위한 설계 브리프에는 과제 지원만이 아니라 [[agency|주체성]]도 들어가야 함을 시사합니다.

## 연결

신경다양성은 [[special-education|특수 교육]], [[inclusive-learning|포용적 학습]], [[universal-design-for-learning|보편적 학습 설계]], [[equity-in-ai-education|형평성]]와 연결됩니다. 이는 AI가 [[student-experience|학생 경험]]을 위해 어떻게 배치되는지와 [[assessment|평가]]와 리터러시 프로그램이 인지적 변이에 걸쳐 공정하도록 어떻게 설계되는지 양쪽에 정보를 줍니다. 이 발견들이 다른 학습자 집단, 즉 언어, 성별, 사회경제적 지위, 지리와 나란히 어떻게 놓이는지는 [[differential-effects-across-learner-groups|Differential Effects Across Learner Groups]]를 보십시오.

ADHD 대학생을 위한 AI에 관한 연구 28편에 대한 [[deep-adhd-ai-cognitive-emotional-ethical-2026|Deep, Ghosh, Natoli의]] 고찰은 증거를 지원, 예측, 윤리로 분류합니다. 예측은 가장 얇은 부분입니다. 동공 측정 모델은 AUROC 0.856에 도달한 반면, SVM 분류기는 66.1~68.8퍼센트의 정확도에 그쳐 임상적 유용성에 미치지 못했습니다. 실행기능 절충이 윤리적 핵심입니다. 요구를 보상해 주는 도구는 그 능력을 길러 주었을 연습까지 흡수할 수 있습니다([[executive-function|실행기능]]).

## 흔한 오해

- **"신경다양성 연구는 [[ai-education|AIED]]의 변두리다."** 이 분야는 [[generative-ai|생성형 AI]]를 중심으로 **재편되었습니다. 40개 연구 가운데 15개**가 그것이며, 몰입형 형식이 11개로 두 번째입니다. 문헌은 안정된 질문을 중심으로 축적되기보다 기술을 따라 움직였습니다.
- **"난독증을 위한 AI가 많을수록 더 나은 지원이다."** [[dabaghi-ai-dyslexia-education-review-2026|난독증을 위한 AI에 관한 학제 간 검토(Dabaghi, D'Urso and Sciarrone, 2026)]]는 **2018년부터 2024년까지 72개 연구**를 다루며 AI가 매우 넓은 목적 범위에서 사용됨을 발견합니다. 적용의 폭은 그 가운데 어느 하나에 대한 효과의 증거가 아닙니다.
- **"수용 조치는 신경다양성 학습자에게 맞는 틀이다."** [[neurodivergent-computing-students|신경다양성 컴퓨팅 학생 24명과 신경전형 또래 20명을 대상으로 한 설문]]과 네 건의 심층 인터뷰는, 필요가 진단 이후 부여되는 개별 조정이 아니라 **일반적 설계 요구사항**(구조화된 과제, 작고 일관된 팀, 명시적 역할)임을 발견했습니다.

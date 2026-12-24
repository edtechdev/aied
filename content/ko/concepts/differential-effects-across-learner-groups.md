---
title: 학습자 집단에 따른 차등적 효과
created: "2026-09-19T06:20:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, digital-divide, accessibility, neurodiversity, multilingual-learning, bias-mitigation, culturally-relevant-pedagogy]
technology: [personalized-learning]
methods: [meta-analysis-systematic-review, mixed-methods-research]
assessment: [assessment-validity]
research_method: [quasi-experiment, survey]
audience: [instructors, instructional designers, administrators, researchers, learners]
page_kind: [evaluation, synthesis]
confidence: medium
connected_faqs: [equity-ethics-pedagogical-safety-research, research-gaps-aied, ai-bias-fairness-education, ai-inclusive-equitable-teaching]
translation_of: concepts/differential-effects-across-learner-groups
source_updated: "2026-12-17T20:22:47-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
connected_concepts: [equity-in-ai-education, inclusive-learning, digital-divide, neurodiversity, accessibility, special-education, multilingual-learning, language-learning, bias-mitigation, culturally-relevant-pedagogy, universal-design-for-learning, assistive-technology, global-south, personalized-learning, learners, learner-identity, interpreting-and-applying-aied-research]
connected_articles: [ada-female-coded-chatbot-gender-stereotypes-2026, adhd-video-segmentation-computing-education, ai-divide-ses-personality-primary-education-2026, ai-tutoring-micro-rct-gcse-science-2026, all-girls-genai-makerspace-gender-equity-2026, arc-hubs-k12-ai-robotics-rural-2026, assistive-tech-neurodivergent-higher-ed-review-2026, bjet-genai-engagement-minority-ethnic-students-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, demographic-signals-llm-student-assessment-2026, edufair-bench-pedagogical-fairness-llm-tutors-2026, fairness-theatre-early-warning-systems-2026, genai-minoritized-knowledges-disability, gender-bias-transfer-llm-writing, hadra-ai-detector-accuracy-efl-2026, international-students-conversational-ai-adaptation, liu-course-integrated-ai-tutoring-rct-2026, marked-pedagogies-linguistic-bias-writing-feedback, nagy-ai-use-domestic-international-students-2026, neurodivergent-computing-students, petricini-ai-literacy-communication-equity-2026, porcaro-ai-grader-reliability-2026, porcaro-ai-grading-benchmark-2026, robot-assisted-language-learning-meta-analysis-2026, structural-silence-underrepresented-language-ai-2026, student-ai-inquiry-types-cs2-2026, student-attention-estimation-fairness-2026, wang-genai-metacognitive-prompting-preconceptions-2026, zhang-ai-students-disabilities-meta-analysis-2024, li-visual-ai-equity-tension-2026, sultana-ai-attitudes-competence-academic-tracks-2027, lu-genai-acceptance-disciplinary-contexts-2026, ederoclite-digital-bias-sexuality-education-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **학습자 집단에 따른 차등적 효과** — [[ai-education|교육에서의 AI]] 연구가 AI의 *사용*과 그 *효과*가 다양한 종류의 [[learners|학습자]]들 사이에서 어떻게 다른지에 관해 발견한 것: [[special-education|장애 학생]]과 [[neurodiversity|신경다양성 학생]], 제2언어 및 [[multilingual-learning|다중언어 학습자]], 여학생과 남학생, 소수화된 학생들, 저소득 배경의 학생들, 농촌 학생들, 첫 세대(first-generation) 학생들, 국제 학생들, 그리고 [[adult-learning|성인 학습자]]. 떠나갈 가치가 있는 패턴은 동시에 두 방향으로 고르지 않습니다: 어떤 계열은 실제 증거를(장애, 언어) 가진 반면 다른 것들은 거의 비어 있고(첫 세대, 국제, 난민), 심지어 강한 계열조차도 드물게 *집단*이 다르다는 것을 확립하지 않습니다. 그것들은 도구가 그 집단의 표본을 돕거나 해쳤다는 것을 확립하는데, 이는 다른 주장입니다. 이 페이지는 무엇이 존재하는지, 그것이 무엇을 보여주는지, 그리고 집단 평균이 학습자에 대한 예측이 아닌 방법론적 이유를 매핑합니다.

## 생각해 볼 질문들

- 여러분의 도구는 대체로 수업의 학생들에게 잘 작동하고, 다섯 명의 하위 집단이 어려움을 겪었습니다. 그 크기의 하위 집단 차이가 이런 종류의 연구에서 애초에 탐지될 수 있을까요? 그리고 그 증거로 전체 학급의 도구를 바꾸고 싶으시겠어요?
- 장애 학생에 대한 연구는 장애 범주에 따라 달라지는 효과를 보고합니다. 만약 두 범주가 같은 [[meta-analysis-systematic-review|메타분석]]에서 매우 다른 효과 크기에 놓인다면, 설계 결정에서 "장애"를 하나의 집단으로 다루는 것에 대해 무엇을 말해줄까요?
- 여러 연구는 성별에 따라 효과가 다르지 *않은* AI 도구를 발견하고, 다른 연구는 [[ai-feedback-quality|AI 피드백]]과 AI 지원 글쓰기가 페르소나나 프롬프트가 그것을 담고 있을 때 성별 고정관념을 *재생산함*을 보여줍니다. 어떻게 둘 다 동시에 참일 수 있을까요?
- 대부분의 [[bias-mitigation|공정성]] 연구는 실제 학습자가 아닌 [[simulating-students|모의 학생]] 페르소나를 검증합니다. 왜냐하면 대부분의 배포에서 모델은 추론 시점에 실제 인구통계 속성을 사용할 수 없기 때문입니다. 반사실 페르소나 감사가 확립할 수 있는 것은 무엇이며, 확립할 수 없는 것은 무엇일까요?
- 이 페이지의 계열들을 검토할 때, 여러분 도구의 검증 뒤에 있는 연구들에 실제로 표현된 학습자 집단은 무엇이며, 결석한 집단에 대해 무엇을 하시겠습니까?
- 모든 사람의 결과를 높이면서 격차를 메우는(가장 뒤처진 학생들을 가장 많이 돕는) 중재는 평균을 높이는 것과 다른 형평성 이야기를 가집니다. 파일럿을 평가할 때, 여러분은 격차를 측정하고 있나요, 평균을 측정하고 있나요?

## 들어가며

"AI가 *이런 종류의* 학생에게 효과가 있나?"라는 질문 안에는 두 개의 질문이 숨어 있습니다. 첫째는 효과에 관한 것입니다: 도구가 다른 집단에 다른 결과를 낳는지. 둘째는 사용에 관한 것입니다: 다른 집단이 같은 도구를 다르게 채택하거나, 접근하거나, 상호작용하는지. 이는 차등적 효과가 전혀 없이도 결과를 형성할 수 있습니다. 이 페이지는 둘 다를 집단별로 다루며, 문헌이 멈추는 곳을 분명히 밝힙니다.

이것은 의도적으로 이웃들의 중복이 아닙니다. [[equity-in-ai-education|교육에서의 AI 형평성]]은 규범적·구조적 틀 — 접근, 표현, 결과 형평성, 그리고 교육에서의 AI가 *해야 할* 일에 대한 논증 — 을 담습니다. [[inclusive-learning|포용적 학습]]은 [[universal-design-for-learning|보편적 학습 설계]]를 포함한 설계 틀을 담습니다. [[digital-divide|디지털 격차]]는 접근과 기술 계층을 다룹니다. [[neurodiversity|신경다양성]], [[special-education|특수교육]], [[accessibility|접근성]], [[multilingual-learning|다중언어 학습]]은 단일 집단을 깊이 다룹니다. 이 페이지에 남은 것은 집단 간 증거 지도와 평가 질문입니다: 이 효과들이 어떻게 추정되는지, 어떤 집단이 애초에 연구되는지, 그리고 집단 수준 발견이 여러분에게 무엇을 허용하는지.

## 집단 차이가 보고되는 방식, 그리고 왜 대부분은 그럴 수 없는가

**단일 집단 연구는 차등 효과 연구가 아니다.** 이 영역의 문헌 대부분은 비교 집단의 부재 속에서 하나의 집단을 측정합니다. [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]]는 장애 학생을 위한 AI에 대한 29개의 (준)실험 연구를 통합하여 중간 정도의 긍정적 효과(Hedges' g = 0.588, 95% CI [0.349, 0.826])를 발견했습니다. 신경전형 비교자가 없는 상태에서. 이것은 중재가 도움이 되었다고 말할 뿐, 이 집단을 다르게 도왔다고 말하지 않습니다.

**하위 집단 분석은 대개 질문에 답하기에 너무 작다.** [[ai-tutoring-micro-rct-gcse-science-2026|GCSE 과학 마이크로-RCT]]는 예외적으로 명시적입니다: 그 처치×지위 상호작용은 0.57점(95% CI −2.25 ~ 3.39)이었고, 한 집단에 대해 g = 0.28(95% CI −0.04 ~ 0.59), 다른 집단에 대해 g = 0.35(95% CI 0.18 ~ 0.52)의 층화 추정치를 보였습니다. 영과 겹치는 하위 집단 구간은 학급 전체 규칙의 근거가 아니라 지역 파일럿을 위한 질문입니다.

**평균은 개선되면서 분포는 갈라질 수 있다.** [[li-visual-ai-equity-tension-2026|Li et al. (2026)]]는 구조화된 시각적 AI 튜터가 텍스트 챗봇보다 [[usability-research|사용성]]과 지각된 효과성에서 더 높은 평가를 받았지만, 같은 데이터에서 이전 챗봇 경험이 불편했던 학습자와 노트북이 아닌 태블릿이나 휴대폰으로 작업한 학습자에게서는 더 낮은 평가가 나타났음을 발견했습니다.

학습자 집단 격차의 크기는 어느 몰입 차원을 측정했는지에 달려 있습니다. 412명의 학생에서 도출된 세 가지 잠재 성격 프로필은 인지적, 행동적, 정서적 [[student-engagement|몰입]]에서 동일한 순서를 보였지만, 양 극단 사이의 거리는 행동에서 가장 컸고(−1.32에서 0.39 표준화 평균, 전체 χ² = 211.70) 인지에서 가장 좁았습니다(−0.91에서 0.29, χ² = 75.99). 따라서 하위 집단 대비는 선택한 도구에 따라 크거나 중간 정도로 보이며, 이는 몰입을 다르게 조작화한 연구들 사이에서 격차 크기를 비교할 수 없게 하고, 그 차원을 분석의 세부가 아니라 주장의 일부로 만듭니다([[xia-personality-profiles-ai-engagement-2026|Xia 외, 2026]]).

**인구통계 속성은 대개 모의된다.** 실제 학습자 인구통계는 모델 입력에 거의 부착되지 않으므로, 감사는 대신 페르소나를 제공합니다. [[demographic-signals-llm-student-assessment-2026|Rooein, Benedetto, and Hovy (2026)]]는 모델 기본값, 명시적 페르소나, 암묵적 이력 조건 하에서 세 가지 교육 과업에 걸쳐 여섯 개의 지시 튜닝된 모델을 실행했습니다. 192,480회 추론 호출. 그리고 명시적 페르소나와 *암묵적* 대화 이력 둘 다 모델 행동을 움직인다는 것을 발견했습니다. 그들의 구분은 간직할 가치가 있습니다: 학습자 차이에 대한 인식은 바람직할 수 있는 반면(학습자의 모국어에 맞춰 피드백을 조정하는 것), 동일한 민감성은 동일한 작업에 대한 판단을 변화시킬 때는 해악입니다.

**실제 학습자 감사는 존재하며, 교차적 주장을 뒷받침할 수 있습니다.** [[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar et al. (2026)]]는 8,549명 학생의 MATHia 로그 2년치를 분석하여, 모의 페르소나 감사가 공급할 수 없는 증거를 발견했습니다. 2021–2022년 여학생 안에서 나타난 초기 독자 기저율 격차 .1007, 2022–2023년 히스패닉 학생 안에서 .0926에 이른 차이, 그리고 비초기 독자 가운데 12개 인종×읽기 집단 통계 중 8개가 유의한 반면 초기 독자 가운데서는 12개 중 1개만 유의했다는 점입니다.

**공정성 수정은 일반화되지 않을 수 있다.** [[student-attention-estimation-fairness-2026|Fragkiadakis et al. (2026)]]는 학생 주의 추정에서 성별 및 연령 표적 오차 격차를 [[assessment-validity|검증]] 데이터에서 줄였지만, 그 향상은 홀드아웃 피험자나 반복된 피험자 수준 분할에 일관되게 이전되지 않았습니다.

**집단 라벨은 그 안의 변동을 숨긴다.** 같은 장애 메타분석에서, 특정 학습 장애, 지적·발달 장애가 있거나 농성 학생들은 더 큰 효과(g = 0.952)를 보인 반면, 자폐 스펙트럼 장애 학생은 더 작은 효과(g = 0.368)를 보였습니다. 저자들이 41개 독립 표본의 239개 효과 크기에 걸쳐 통계적으로 유의하지 않다고 보고한 차이입니다. "장애"는 하나의 집단이 아니며, "L2 학습자"도 마찬가지입니다.

## 장애와 신경다양성

이것은 지식 베이스에서 가장 깊은 계열이며, 보고가 가장 강한 곳입니다.

- **효과는 실제이지만 결과에 따라 고르지 않게 분포한다.** [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]]에서 [[learning-gains|학업 성과]]는 가장 큰 효과를 보였고(k = 80, g = 0.929), 일상생활 및 기타 기술(g = 0.766)과 사회정서 기술(k = 144, g = 0.382)보다 앞섰습니다. 출판 편향이 존재했으며(Egger's test β = 2.837, p < .001); trim-and-fill은 통합 추정치를 g = 0.2694로 줄였고, 이는 통계적으로 유의하게 남았습니다. 표면 효과와 편향 조정 효과를 함께 읽으십시오.
- **이 분야는 [[generative-ai|생성형 AI]]를 중심으로 재조직되었다.** [[assistive-tech-neurodivergent-higher-ed-review-2026|신경다양성 학생을 위한 디지털 보조 기술의 범위 검토]]는 766개의 기록을 심사하여 40개의 실증 연구를 포함했으며, 그중 15개는 생성형 AI를, 11개는 몰입형 형식을 사용했습니다. 이 계열은 성숙이라기보다 작고 최근입니다.
- **어떤 AI 지원은 차별하기보다 평등하게 만든다.** [[adhd-video-segmentation-computing-education|Pimenova, Begel and colleagues]]는 피험자 내 연구(ADHD 17명, 비ADHD 10명)에서 [[video-education|수업 영상]]을 단일 지시 단위로 분할하고 고정된 일시정지를 두었습니다. 모두가 향상되었고, ADHD 참가자들의 오류와 망설임은 비ADHD 또래와 동등한 수준으로 떨어졌습니다. 이것이 자동화된 콘텐츠 변환을 통한 [[universal-design-for-learning|보편적 학습 설계]]에 대해 이용 가능한 가장 강한 형태의 증거입니다: 집단 표적 수정이 아니라 격차를 메우는 일반적 변화입니다.
- **신경다양성 학생들이 필요하다고 말하는 것은 종종 평범하다.** 네 개의 인터뷰와 함께한 [[neurodivergent-computing-students|24명의 신경다양성 컴퓨팅 학생과 20명의 신경전형 또래에 대한 설문]]은 명확한 구조가 없거나 모호한 기대를 담은 과제에 대한 유의한 불편함을 발견했습니다. 제공하는 데 아무것도 들지 않는 수용 조치입니다.
- **설계 선택은 인식론적으로 배제할 수도 있다.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]]는 영어 중심, 서구 중심 훈련 데이터가 비패권적 인식 방식을 주변화하고 장애 학습자의 상황을 그 비판의 중심에 놓는다고 주장합니다.

- **"동일한 인간 성적에서, 채점자는 신원이 드러난 학생과 그렇지 않은 학생을 똑같이 대한다."** 판정된 성적에서 정확히 일치시킨 **3,000**개의 ASAP 2.0 에세이에서, **22개 모델 모두** 장애가 식별된 집단에 더 낮은 점수를 주었고, 6점 척도에서 **−0.086**에서 **−0.429**까지였으며, **20개**는 GAP REPLICATES로 읽혔습니다. 관례 오류와 길이는 **20개 중 17개** 모델에서 그 차이의 최대 5분의 1을 설명했을 뿐이며, ASAP 2.0이 성적을 하나만 공개하므로 이 설계는 인간 패널이 공유한 편향과 모델이 공유한 편향을 분리할 수 없습니다([[porcaro-ai-grading-benchmark-2026|이 해석은 모델 편향이 아니라 SHARED GAP입니다]]).

## 언어: 제2언어, 다중언어, 영어 학습자

문서 수로 보면 이것이 가장 큰 계열이며, 도구 효과와 도구 해악으로 깔끔하게 나뉩니다.

- **도구 효과는 유망하고 시끄럽다.** [[robot-assisted-language-learning-meta-analysis-2026|Wang, Zhang, and Zou (2026)]]는 로봇 지원 [[language-learning|언어 학습]]에 대한 11개 연구(17개 효과 크기, N = 595)를 메타분석하여 높은 이질성(I² = 84.4%)과 함께 전반적 긍정적 효과(g = 0.83, 95% CI [0.46, 1.21])를 발견했습니다. 검증한 여섯 개의 조절 변인 중 로봇-학습자 상호작용 유형만이 유의했습니다. 이 크기의 증거 기반은 조달 결정이 아니라 잠정적 [[benchmark|벤치마크]]를 뒷받침합니다.
- **인프라 자체가 어떤 도구가 사용되기 전부터 고르지 않다.** [[structural-silence-underrepresented-language-ai-2026|Roy and Roy (2026)]]는 벵골어를 사례로 코퍼스 격차를 기록합니다: 영어의 약 49.5%에 비해 전 세계 웹 콘텐츠의 0.5% 미만임에도, 벵골어 사용자는 세계 인구의 거의 4%입니다.
- **수업 언어가 294명의 고등교육 학생에 걸쳐 결과를 변화시킨다.** 같은 검토는 외국어 콘텐츠가 모국어 수업보다 낮은 결과를 낳았으며, 이중언어 [[cs-education|프로그래밍]] 수업이 영어 전용 수업을 능가했다고 보고합니다.
- **탐지기가 제2언어 작가를 불리하게 대한다.** [[hadra-ai-detector-accuracy-efl-2026|Hadra, Cambridge, and Mesbah (2026)]]는 Turnitin과 Originality를 192개의 텍스트에 대해 검증했습니다: 한 탐지기는 전문가가 저술한 텍스트 48개를 모두 정확히 분류했으나 EFL 학생 텍스트 48개 중 4개를 오분류했습니다(91.6%). 비대칭성이 요점입니다 — 오차는 글쓰기가 이미 면밀히 검토되는 집단에 떨어집니다.

## 성별

여기서 성별 연구는 도구가 학습자를 다르게 대하는지, 그리고 학습자가 고정관념이 담긴 도구에 노출되는지로 나뉩니다.

- **의도적으로 성별 중립적인 설계는 성별 차이를 보이지 않았다.** [[ada-female-coded-chatbot-gender-stereotypes-2026|195명의 9학년 학생에 대한 준실험 연구]]는 Ada Lovelace에 기반한 여성으로 코딩된 [[conversational-ai|챗봇]] ADA를 검증했습니다: 상황적 흥미는 두 성별 모두에서 높아졌고, 정서 반응, [[cognitive-load-theory|인지 부하]], 학업 성과에서 성별 차이는 없었습니다. 역할 모델 페르소나는 고정관념 위협을 촉발하지 않고 구축될 수 있습니다.
- **그러나 프롬프트 내용은 편향을 학생의 작업으로 전이시킨다.** [[gender-bias-transfer-llm-writing|123명의 참가자를 대상으로 한 통제 연구]]는 학생들이 성별만 다른 짝지어진 프로파일에 대해 진로 계획 에세이를 쓰게 했으며, AI 없음, 중립 AI, 성별 편향 AI 조건 하에서, 편향 조건은 성별로 차별화된 언어를 학생 글쓰기로 전이시키고 여성의 [[agency|학습자 주체성]]를 비대칭적으로 억압했습니다. 연구자들은 먼저 1,600개의 생성된 에세이에서 그 효과를 확인했습니다.
- **공간과 프레이밍이 도구만큼 중요하다.** [[all-girls-genai-makerspace-gender-equity-2026|여학생 전용 생성형 AI 메이커스페이스 사례 연구]]는 여학생들이 단성별 환경을 더 안전하고 편안하다고 평가했음을 발견하고, 권력 관계를 손대지 않는 표면적 적응인 "소녀화(girlification)"에 반대한다고 경고합니다.
- **모델 민감성은 모델 속성이지 상수가 아니다.** [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]]에서 7B부터 70B까지의 다섯 튜터가 아홉 개의 인구통계 수준에 걸쳐 감사되었습니다: Qwen2.5-7B는 12개 영역×차원 셀 중 7개에서 |r| ≥ 0.10 편향 기준을 넘었고, LLaMA-3.1-8B는 한 번 넘었습니다. 교육학 특정 훈련은 어떤 편향은 줄이고 다른 편향은 늘렸습니다.
- **단일 축 수정은 집단을 더 나쁘게 남길 수 있다:** "Unknown Gender" 범주로 축소된 성별 다양성 학생들은 모든 공정성 방법 하에서 가장 낮은 진양성률을 보였고, 어떤 단일 축 방법도 그들의 처리를 개선하지 못했습니다. 이는 위의 집단 라벨 변동이며, 튜터가 아닌 예측 조기 경보 모델 안에서입니다([[fairness-theatre-early-warning-systems-2026|McConvey et al. (2026)]]).

부담이 낮은 [[ai-literacy|AI 리터러시]] 활동의 한 학기는 집단에 따라 자신감을 다르게 움직일 수 있습니다. [[petricini-ai-literacy-communication-equity-2026|Petricini와 Cruz(2026)]]는 비동기 [[speaking-and-presentation|대중 연설]] 수업의 2주차부터 11주차에 걸쳐 열 가지 활동을 삽입하고, 등록된 학생 200명에게서 사용 가능한 응답 133건을 분석했습니다. 지각된 역량은 전체적으로 1–7 척도에서 5.63에서 5.12로 떨어졌으며, 그 하락은 고르지 않았습니다. 여성으로 정체화한 학생들은 두 개의 역량 문항에서 사전-사후 간 유의한 하락을 기록한 반면, 남성으로 정체화한 학생들은 한 문항에서 하락하고 수업의 가치 문항에서는 상승했으며, 남성으로 정체화한 학생들은 사후 검사에서 수업 중 새로운 도구를 사용하는 항목에 대해 자신을 더 높게 평가했습니다(p = .02). 같은 중재는 백인으로 정체화한 학생들에게 세 개의 압박-긴장 문항 모두에서 유의한 하락을 가져왔으며(수행에 대한 걱정이 2.67에서 1.90로), 다른 인종·민족·문화적 유산 정체성의 학생들은 그중 어느 것에서도 유의한 변화를 보이지 않았습니다.

- **피드백은 텍스트만이 아니라 필자를 위치시킵니다.** 250,368개의 [[feedback|피드백]] 스팬 쌍에 대한 스팬 수준 감사([[gender-agentic-writer-llm-feedback-2026|Du와 Cukurova, 2026]])에서 여성 프로필은 GPT-4o-mini로부터 더 많은 과제 수준 판단과 더 적은 과정 수준 안내를 받았으며, 이 변화는 전체 응답 점수에서는 보이지 않았고 피드백 모듈을 고정했을 때 뒤집혔습니다.

## 인종, 민족, 소수화된 학생들

이 계열은 문서 수에서는 작고 메커니즘에서는 강합니다. 왜냐하면 증거가 AI가 인구통계 속성을 *얻은 뒤* 그것으로 무엇을 *하는지*에 관한 것이기 때문입니다.

- **[[personalized-learning|개인화]]는 편향 벡터다.** [[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]]는 학생의 인종, 언어, 장애, 성취, [[motivation|동기]]로 피드백이 개인화될 때 [[llm|대규모 언어 모델]] 글쓰기 피드백 도구가 고정관념에 정렬된 칭찬과 보류된 비평 쪽으로 이동함을 보여줍니다. 동일한 에세이에서.
- **인구통계 단서는 암묵적일 수 있다.** 위의 반사실 감사는 대화 이력이 명시적 페르소나만큼이나 채점과 피드백 행동을 움직였음을 발견했습니다. 같은 [[demographic-signals-llm-student-assessment-2026|192,480회 추론 호출]] 결과이며, *선언된* 인구통계에 관한 공개 규칙이 불충분한 이유입니다.
- **이주와 언어 격차가 지배할 수 있다.** EduFair-Bench에서 70B 모델은 가장 큰 언어와 이민 격차를 가장 작은 교육학 격차와 짝지어, 교육적으로 강해 보이는 튜터가 학생이 누구로 보이는지에 가장 민감할 수 있음을 보였습니다.
- **인식론적 배제이지 단순한 오류가 아니다:** 위의 [[genai-minoritized-knowledges-disability|소수화된 지식의 주변화]]를 보십시오.

## 사회경제적 지위, 지리, 연령

- **디지털 리터러시가 AI 사용이 아니라 매개자다.** [[ai-divide-ses-personality-primary-education-2026|Wang and colleagues (2026)]]는 네덜란드 4,497명의 6학년 학생에 대한 설문과 국가 등록 데이터를 모델링하여, 성격 특성과 학업 성과 사이의 연결이 AI 사용 강도가 아닌 디지털 리터러시를 통해 흐름을 발견했습니다. 디지털 리터러시의 차이는 사회경제적 지위보다 성격에 의해 더 많이 구동되었으며, SES 이점은 AI 참여와 독립적으로 작동했습니다. 고전적 SES 전용 프레이밍은 불완전합니다.
- **지리가 구속 조건이 될 수 있다.** [[arc-hubs-k12-ai-robotics-rural-2026|ARC의 기록]]은 [[k-12]] [[educational-robotics|로봇 공학]]과 AI 교육에 대해 농촌 FIRST LEGO League 참여가 2020년 원격 시즌에 감소한 뒤 결코 회복되지 않은 반면 도시 참여는 점진적으로 회복되었음을 보고하며, 키트나 [[curriculum-design|교육과정]]이 아니라 지속적인 지역 기술 멘토십이 지리적으로 분배되는 구속 조건임을 식별합니다.
- **성인 학습자는 별도의 설계 사례이며**, K-12 연구가 아닌 [[adult-learning|성인 학습]]과 지식 베이스의 안드라고지 작업이 다룹니다.
- **접근은 여전히 다른 모든 것을 제한한다:** [[digital-divide|디지털 격차]]와 [[pedagogy|교육적]] 통합 없이는 [[access-not-enough-ai-tutoring-2026|AI 튜터링에 대한 접근은 충분하지 않다]]는 발견을 보십시오.
- 교육 수준은 이 지도가 아직 담지 않은 차등 축입니다. 생성형 AI 글쓰기 연구의 [[higher-ed|대학]] 표본은 대체로 이득을 보고하는 반면, 홍콩의 중학교 1학년 100명을 대상으로 한 두 달 시험에서 단계에 맞춘 챗봇은 [[worked-examples|실행 예제]]와 [[group-work|모둠 작업]]을 대신 사용한 과정 중심 통제 조건과 같은 수준이었고 첫 에세이에서는 뒤졌습니다(15.93 대 16.23, 13.87 대 16.61). 저자들은 그 대비를 [[self-regulated-learning|자기조절 학습]]과 도구 사용의 성숙도로 읽으며, 이는 수준을 한 학생의 결과를 예측하는 인구통계 범주가 아니라 학습자별로 시험 가능한 규제 역량에 관한 가설로 만듭니다([[lau-genai-secondary-writing-cognitive-processes-2026|Lau 외, 2026]]).

## 학문 배경

학문 배경은 이 페이지의 집단별 지도가 아직 담지 않은 차등적 축입니다: 같은 도구는 학생 인구통계가 아닌 분야에 걸쳐 이점을 고르지 않게 분배할 수 있습니다.

- **도구는 한 분야를 참여시키고 다른 분야를 이탈시킬 수 있다.** 혼합 분야 팀의 130명 [[undergraduate-education|학부생]]을 대상으로 한 2주 준실험에서, [[generative-ai|ChatGPT]]는 STEM 학생의 물리적 [[student-engagement|몰입]]을 높이고 비STEM 학생의 몰입을 낮췄으며(Q = 9.87, p < .05), ChatGPT 없이 쓴 노트는 학문적 아이디어의 다양성과 통합에서 더 높은 점수를 받았습니다([[caeai-chatgpt-interdisciplinary-stem-nonstem-2026|Zhu et al. (2026)]]).
- **능력이 아니라 학문 트랙입니다.** [[secondary-education|중등]] 학생 1,025명의 세 트랙 표본에서 AI 태도에서 지각된 역량으로 가는 경로는 사회과학에서 가장 강했고(β = 0.611, 95% CI 0.518~0.697, R² = 0.374) 기술에서 가장 약했습니다(β = 0.463, 95% CI 0.358~0.644, R² = 0.214). 일반과학은 그 사이에 있었습니다(β = 0.488, 95% CI 0.410~0.564, R² = 0.238). 사회과학–일반과학 격차만 유의했으며(0.123, p = 0.041), 저자들은 그 순서를 능력이 아니라 교육과정 노출로 읽습니다([[sultana-ai-attitudes-competence-academic-tracks-2027|Sultana 외, 2027]]).
- **전공 분야는 채택을 예측하는 이유를 바꿉니다.** 베트남 6개 대학의 학생과 교직원 605명을 커뮤니케이션, 공학, 경제로 나눈 설문에서 학습 자료 설계에 생성형 AI를 사용하려는 의도의 유의한 선행 요인은 분야에 따라 달랐습니다. 커뮤니케이션에서는 사회적 영향, 경제에서는 [[technology-acceptance-model|지각된 유용성]], 공학에서는 지각된 위험이었습니다. 지각된 유용성은 분야 간에 -0.012에서 0.344까지 분포했고 표본을 풀링하면 유의하지 않았습니다. 지각된 위험은 -0.037에서 0.214까지 분포했고 세 분야 모두에서 의도와 정적으로 상관했습니다. 저자들은 분야 간 차이를 탐색적으로 보고합니다. 어느 것도 Holm 보정을 통과하지 못했기 때문입니다([[lu-genai-acceptance-disciplinary-contexts-2026|Lu et al., 2026]]).

## 실천을 위한 함의

교사는 도구가 포용적으로 보이는지 확인하려면 자신과 같은 학습자가 그 검증 표본에 있었는지 물을 수 있습니다. 개발 단계의 대표성은 규칙이 아니라 예외이기 때문입니다. 평가 설계자는 증거가 허용하는 곳에서 격차를 닫는 일반적 변경을 선택할 수 있습니다. 보편적 수정이 집단 표적 추가 조치보다 혼합 교실에 더 잘 맞기 때문입니다. 관리자는 하위 집단 발견을 교실 전체 규칙의 근거가 아니라 지역 시범 운영을 위한 가설로 취급할 수 있으며, 평가할 때 평균이 아니라 격차를 읽을 수 있습니다. 교수 설계자는 개인화된 피드백이나 웰빙 점검에서 인구통계 속성을 보류할 수 있습니다. 그 메커니즘이 동일한 작업에 대한 코멘트를 바꾸었기 때문입니다. 연구자는 도구 없이 결과를 측정할 수 있습니다. 지원과 함께 추정된 효과는 철회되면 뒤집힐 수 있기 때문입니다. 프로그램 책임자는 사전 지식으로 집단을 구성할 수 있습니다. 가장 직접적인 과정 증거를 지니지만, 단일 단기 과제에서 나온 가설로 취급해야 합니다.

## 증거가 없는 곳

이 조사의 정직한 발견은 어떤 집단들이 얼마나 빈약한가입니다. 이들 각각은 증거 기반의 실제 공백이며, 이 페이지의 공백이 아닙니다.

- **첫 세대 학생들:** 한 연구가 효과가 아닌 사용 차이를 보고합니다. [[student-ai-inquiry-types-cs2-2026|한 CS2 탐구 연구]]에서, 계속 세대 학생들은 AI를 능동적인 [[problem-solving|문제 해결]] 파트너로 대한 반면, 첫 세대 학생들은 확인적이고 검증 지향적인 역할을 취하고 전반적으로 더 적은 질문을 했습니다.
- **첫 세대 학생들: 첫 효과 추정치이며, 그것은 잘못된 방향으로 향한다.** [[liu-course-integrated-ai-tutoring-rct-2026|Liu et al. (2026)]]의 강좌 통합 [[intelligent-tutoring|AI 튜터]]의 [[rct|무작위 시험]]은 위 항목이 결여한 것을 제공합니다. 즉 사용 패턴이 아닌 측정된 차등. 전체 표본에서 튜터 접근의 기말 성적에 대한 효과는 첫 세대 학생에게 2.87점(0.28 SD) 더 부정적이었으며, 그들에게 −5.10점(−0.50 SD)을 암시하고 또래에게는 −2.23점(−0.22 SD)을 암시합니다. 차등은 정확 일치 표본에서 더 컸으며(−3.89점, −0.35 SD), 첫 세대 학생들은 또한 더 많은 숙제 점수와 플랫폼 페이지 조회를 잃었습니다. 이 연구는 메커니즘을 보고하지 않으며 정밀도는 결과에 따라 다르지만, 방향은 격차 축소 이야기의 반대입니다: [[student-support-and-success|학업 지원]]에 대한 사전 접근이 가장 적었던 학생들이 측정된 가장 큰 비용을 짊어졌습니다.
- **국제 학생들:** [[international-students-conversational-ai-adaptation|문화 간 적응 지원]]에 관한 한 개의 [[mixed-methods-research|혼합 방법]] 연구(설문 n = 60, 인터뷰 n = 14).
- **국제 학생들: 측정된 참여 패턴이며, 효과 추정치가 아니다.**
- **같은 기관의 국제 학생과 국내 학생.** [[nagy-ai-use-domestic-international-students-2026|Nagy, Lukács & Torkos(2026)]]는 헝가리의 한 대학에서 767명의 학생을 설문하고, 국내 학생과 국제 학생 사이의 원래 빈도 차이는 연령과 성별을 보정한 뒤 사라졌지만 적용 폭의 차이는 남았다는 것을 발견했습니다. 군집 분석은 이어서 양 집단에 걸쳐 분포하는 네 가지 사용자 프로파일을 복원했으므로, 집단 라벨은 사용의 양이 아니라 폭을 예측했습니다. 영국 일곱 개 [[business-education|경영대학]]의 270명의 소수 민족 국제 학생에 걸쳐, 보고된 [[generative-ai|생성형 AI]] 사용은 네 가지 [[student-engagement|참여]] 계열 모두와 긍정적으로 연관되었으며, 주체적 참여(agentic engagement)에서 가장 강하게(β = 0.429), 사용 의도의 가장 강한 예측 변인은 촉진 조건(β = 0.369)이었습니다([[bjet-genai-engagement-minority-ethnic-students-2026|Adekoya et al. (2026)]]).
- **영재 및 고성취 학생들:** 이 코퍼스에서 집단으로서 사실상 연구되지 않았습니다.
- **난민, 이주, 실향 학습자들:** 연구 없음.
- **성별은 여전히 대부분의 위 작업에서 이분법적으로 분석되며**, 장애 범주는 연구마다 다르므로, "같은" 집단의 연구 간 비교에는 한계가 있습니다.

- **"학습자 맥락은 채점자를 더 공정하게 만든다."** 두 모델이 채점한 **3,000**개 에세이에 대한 절제 실험에서, 시험할 수 있었던 모든 집단에 대해 상-하위 레이블 격차가 같았고, 모든 차이는 한 수준의 **0.045** 이내였습니다. Qwen에서는 낮은 레이블이 영어 학습자, 경제적으로 불리한 학생, 장애가 식별된 학생에게서 또래보다 **0.06~0.08점** 더 깎았습니다. 레이블이 없을 때도 두 모델 모두 동일한 인간 점수에서 마지막 두 집단을 또래 아래로 표시했습니다. [[porcaro-ai-grader-reliability-2026|틀릴 수 있는 기록은 점수를 움직이며, 이미 과소평가된 이들에게 가장 세게 움직입니다]].

## 집단 라벨에 과대적합하지 않고 이 증거를 사용하기

- **집단 평균을 모집단에 관한 가설로, 결코 개인에 관한 예측으로 다루기.** 위의 모든 차등 주장은 분포적 진술입니다.
- **도구가 주장하는 포용성을 신뢰하기 전에 여러분의 학습자가 검증 표본에 있었는지 묻기.** 신경다양성과 언어 계열 모두 개발에서의 표현이 예외임을 보여줍니다.
- **증거가 허락하는 곳에서는 평등하게 만드는 설계를 선호하기.** ADHD 영상 분할 결과 — 모두가 향상되고 격차가 메워짐 — 은 집단 표적 애드온보다 일반 교실에 더 잘 맞는 목표입니다.
- **인구통계 속성을 소비하는 개인화에 주의하기.** [[marked-pedagogies-linguistic-bias-writing-feedback|marked pedagogies]] 발견은 바로 그 메커니즘에 관한 것이며, 학습자를 프로파일링하는 [[well-being|웰빙]] 체크인, [[affective-computing|정서적 튜터]], [[recommender-systems-and-learning-paths|추천 시스템]]에도 적용됩니다.
- **여러분이 관심 갖는 집단에서, 도구 없이 측정된 결과로 지역적으로 검증하기.** 평가 습관은 [[interpreting-and-applying-aied-research|Interpreting and Applying AIEd Research]]를, 지역 검증을 방어 가능하게 만드는 설계는 [[research-methods-aied|Research Methods in AI in Education]]를 보십시오.

- **가장 직접적인 과정 증거를 지닌 집단 구분 변수는 인구통계가 아니라 지식 기반입니다.** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang et al. (2026)]]는 [[prior-knowledge|사전 지식]]에서 집단을 매칭했고(U = 293.50, p = 0.515), 그런데도 학습자가 추론하는 방식이 일어난 일을 형성함을 발견했습니다. 서로 다른 선개념을 지닌 여덟 집단과 유사한 선개념을 지닌 여섯 집단이 같은 종류의 질문을 했지만, AI는 다양한 집단에서 통합 허브로 기능했고 유사한 집단에서는 선형 경로에 머물렀으며, 지속적 평가는 반대였습니다. 이는 60분짜리 과제 하나의 열네 집단에 기반하므로, 규칙이 아니라 집단을 어떻게 구성하는지에 관한 가설로 다루십시오.

## 흔한 오해

- **"집단 라벨은 중요한 변이를 담아냅니다."** **집단 라벨은 그 안의 변이를 감춥니다.** 장애 메타분석에서는 **특정 학습장애, 지적 및 발달 장애** 학생과 다른 범주가 함께 모아지므로, 집단 평균은 그들 중 누구도 설명하지 못합니다.
- **"하위 집단 분석이 차별적 효과 질문에 답합니다."** 그것들은 보통 **그 질문에 답하기에 너무 작습니다.** [[ai-tutoring-micro-rct-gcse-science-2026|GCSE 과학 소규모 RCT]]는 그 **처치** 대비가 전체 효과를 위해 검정력이 설계되었고 하위 집단 차이를 위해서는 아니라고 이례적으로 분명히 밝힙니다. 검정력이 부족한 하위 집단 발견은 결과가 아니라 가설입니다.
- **"중간 크기의 통합 효과가 특정 집단의 이득 여부를 알려 줍니다."** [[zhang-ai-students-disabilities-meta-analysis-2024|29편의 (준)실험 연구]]가 장애 범주에 걸쳐 **Hedges의 g = 0.588(95% CI [0.349, 0.826])**로 통합되었습니다. 그 구간은 그 범주들에 걸친 평균을 서술하며, "어느 집단, 어느 필요"는 별개의 분석입니다.

---
title: 교육에서의 인공지능
created: "2026-09-22T14:35:21-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education, ai-literacy, teacher-role]
technology: [generative-ai, intelligent-tutoring, llm]
assessment: [assessment, feedback, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment]
ethics: [equity-in-ai-education]
audience: [instructors, learners, faculty developers, administrators]
level: [higher ed, k 12]
connected_faqs: [top-10-findings-ai-education-instructors]
confidence: high
institutions: [educational-policy-ai]
translation_of: concepts/ai-education
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-22"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-27"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, pedagogical-patterns, ai-literacy, automation-bias, human-ai-collaboration, pedagogy, case-based-learning, metaphors-and-analogies, learning-theories, ai-technologies, discipline-specific-aied, assessment, feedback, stakeholders, learners, ai-ed-evaluation, research-methods-aied, ai-assisted-educational-research, governance, educational-policy-ai, equity-in-ai-education, learning-sciences, ethics, misconceptions, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, history-of-aied, philosophy-of-ai-in-education, theories-and-frameworks, theory-development-aied, sensor-and-gaze-analytics, ai-avatars-and-synthetic-instructors, civic-and-political-education, expectancy-value-theory, achievement-goal-theory, prerequisite-skills, cognitive-apprenticeship, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment, discourse-analysis, audio-and-podcasts]
connected_articles: [rismanchian-ai-education-four-decades-aixed-2026, mishra-control-vs-agency-history-2025, genai-higher-education-systematic-review-2026, stanford-evidence-base-ai-k12-2026, genai-educational-outcomes-meta-analysis, perez-montesdeoca-genai-secondary-systematic-review-2026, luo-ai-readiness-graduate-research-self-efficacy-2026, guanilo-pareja-genai-doctoral-supervision-2026, chen-genai-self-directed-learning-graduate-seminar-2026, zaripova-genai-self-regulation-neuroai-competence-2026, ohaka-non-llm-ai-classroom-workflows-scoping-2026]
connected_notebooks:
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **교육에서의 인공지능(AIED)**: 인공지능을 교수와 학습에 적용하고 그 설계, 활용, 평가, 결과를 연구하는 광범위한 학제 간 분야입니다. 지식베이스의 상위 개념으로서 교육에서의 인공지능은 **교육을 위한 AI**(AI로 교수와 평가를 개선하는 것)와 **AI에 관한 교육**([[ai-literacy-development|AI 리터러시를 기르는 것]]과 비판적 이해를 기르는 것)을 아우릅니다. 이 분야는 교수 공학, [[learning-sciences|학습과학]](학습자가 실제로 달라졌는지를 묻는 경험적 연구 분야로, 도구가 성과를 냈는지만 묻는 것과는 다릅니다), 컴퓨터 과학, [[educational-policy-ai|교육 정책]], [[ethics|윤리]], [[equity-in-ai-education|형평성]]이 교차하는 지점에 있습니다. 이 페이지는 이 분야에 대한 소개이자 지식베이스가 다루는 모든 개념으로 가는 지도입니다.

## 생각해 볼 질문들

- '교육에서의 인공지능'은 두 방향을 아우릅니다. 교육을 위한 AI(교수를 개선하기 위해 AI를 활용하는 것)와 AI에 관한 교육(리터러시와 비판적 이해를 기르는 것)입니다. 어느 쪽이 더 익숙하시며, 어느 쪽을 자주 놓치시나요?
- 이 분야의 역사는 통제와 학습자 주체성 사이의 되풀이되는 긴장으로 서술됩니다. AI 도구가 도입되는 모습을 지켜보면서, 같은 긴장이 오늘날 어디에서 나타난다고 보시나요?
- 교육에서의 인공지능은 기술, 학습과학, 정책, 윤리, 형평성이 만나는 지점에 있습니다. AI 도구를 평가하실 때 자연스럽게 적용하시는 관점은 어느 것이며, 잊기 쉬운 것은 어느 것인가요?
- 이 지식베이스는 이 분야를 교수법, 학습 이론, 기술, 전공 분야, 평가, 피드백, 이해관계자, 거버넌스라는 갈래로 구성합니다. 직접 AI를 활용하시는 방식을 정리해 본다면, 어느 갈래에 속하게 되나요?
- AIED는 학생들이 AI를 비판적으로 사용하도록 가르치는 것 자체를 목표로 삼습니다. 여러분의 맥락에서 AI는 가르쳐야 할 교과로 더 다루어지나요, 사용할 도구로 더 다루어지나요? 그리고 그 균형은 [[learners|학습자]]가 실제로 필요로 하는 것을 반영하나요?
- 학생들은 AI에 대해 배우는 것만이 아니라 AI를 비판적으로 사용함으로써 AI 리터러시를 익힐 수 있습니다. 직접 해 보는 비판적 사용은 수동적인 강의가 줄 수 없는 이해를 어떻게 길러 줄 수 있을까요?

## 들어가며

교육에서의 인공지능은 다른 모든 개념 페이지가 함께 정의하는 상위 개념입니다. 이 지식베이스는 이 분야를 아래의 주요 갈래로 구성하며, 각 갈래는 해당 개념 페이지로 연결됩니다.

[[history-of-aied|역사적]] 관점을 제시한 중요한 연구인 **[[mishra-control-vs-agency-history-2025|Mishra 외]]**는 AIED를 사이버네틱스와 1956년 다트머스 회의에서 시작해 [[intelligent-tutoring|인지적 튜터]]와 Papert의 [[constructivist|구성주의]]를 거쳐 오늘에 이르기까지 추적하며, 오늘날의 [[generative-ai|생성형 AI]] 논쟁이 이 분야의 근본적인 통제 대 [[agency|주체성]] 긴장을 다시 연기한다고 주장합니다.

## 지식베이스의 구성: 상위 페이지들

이 지식베이스의 개념 커버리지는 관련 개념들을 탐색 가능한 갈래로 묶는 여러 **상위 페이지**를 축으로 삼습니다. 이 분야를 살펴보는 좋은 출발점이 됩니다.

- **교육에서의 인공지능**: 이 페이지로, 분야의 개요이자 모든 내용으로 가는 지도입니다.
- **[[ai-literacy|AI 리터러시]]**: AI를 이해하고 사용하고 비판적으로 평가하기 위한 상위 개념으로, [[prompt-engineering|프롬프트 엔지니어링]], [[critical-thinking|비판적 사고]], [[ethics|AI 윤리]], [[reducing-ai-misuse|책임 있는 사용]]을 아우릅니다. 그와 나란히 [[human-ai-collaboration|인간-AI 협업]]과 [[agentic-ai|에이전트형 AI]]가 사람과 AI가 함께 일하는 방식을 규정합니다. 권력과 저항의 갈래는 [[critical-ai-literacy|비판적 AI 리터러시]]입니다.
- **[[pedagogy|교수법과 교수 전략]]**: 교수가 이루어지는 방식에 대한 상위 개념으로, AI가 그 안에서 작동하는 교수 방법과 전략([[active-learning|능동적 학습]], [[collaborative-learning|협력 학습]], [[project-based-learning|프로젝트 기반 학습]], [[problem-based-learning|문제 기반 학습]], [[experiential-learning|경험 학습]], [[game-based-learning|게임 기반 학습]], [[socratic-method|소크라테스식 문답법]], [[scaffolding|스캐폴딩]] 등)을 다루며, [[online-teaching-and-learning|온라인 교수와 학습]]이라는 별도의 맥락도 포함합니다.
- **[[learning-theories|학습 이론]]**: 학습이 이루어지는 방식에 대한 상위 개념으로, AI의 설계와 평가를 형성하는 이론적 틀([[behaviorism|행동주의]], [[cognitive-psychology|인지주의]], [[constructivist|구성주의]], [[sociocultural-learning|사회문화적 접근]], 인지적 접근, [[motivation|동기적 접근]])을 다룹니다.
- **[[ai-technologies|기술]]**: 기술적 층위에 대한 상위 개념으로, AIED를 가능하게 하는 AI 시스템([[llm|LLM]], [[generative-ai|생성형 AI]], [[multimodal|멀티모달]], [[educational-robotics|로보틱스]])과 기법([[rag|RAG]], [[prompt-engineering|프롬프트 엔지니어링]], [[reinforcement-learning|강화 학습]], [[llm-training-and-fine-tuning|모델 훈련]], [[agentic-ai|에이전트형 오케스트레이션]])을 다룹니다. 학습자 모델링 계열, 즉 [[knowledge-tracing|지식 추적]], [[cognitive-diagnosis|인지적 진단]], [[simulating-students|학생 시뮬레이션]]과 이를 활용하는 시스템([[intelligent-tutoring|지능형 튜터링]], [[adaptive-learning|적응형 학습]], [[personalized-learning|개인화 학습]])은 이 기술 갈래 안의 [[student-modeling|학습자 모델링과 적응형 교수]] 상위 개념 아래에 묶입니다.
- **[[discipline-specific-aied|전공 분야에서의 AI]]**: AI가 여러 교과 영역에 어떻게 적용되는지에 대한 상위 개념으로, 네 개의 군집으로 묶입니다. [[humanities-education|인문학과 예술]]은 역사, 철학, 문학, 언어를 다루며 그 옆에 [[arts-and-media-education|예술과 미디어]], [[music-education|음악]]이 있습니다. [[social-sciences-education|사회과학]]은 시민성, 경영과 경제, 환경 연구를 다룹니다. [[stem-education|STEM]]은 수학, 물리, 화학, 생물, 컴퓨팅, 공학을 다룹니다. [[professions-education|전문직]]은 인증 프로그램 — [[medical-education|의학 및 보건 전문직]], [[nursing-education|간호]], [[legal-education|법학 교육]], [[teacher-education|교사 교육]], [[design-education|디자인 교육]], [[libraries|사서직]] — 을 다루며, 여기서는 평가가 인증된 판단이 지원자 자신의 것임을 보여주어야 합니다. 이 군집들은 교과뿐 아니라 학교급 전반에도 적용됩니다.
- **[[assessment|평가]]**([[formative-assessment|형성평가]], [[summative-assessment|총괄평가]], [[authentic-assessment|실제적 평가]], [[oral-assessment|구두]], [[automated-assessment|자동화 평가]] 갈래 포함): AI가 학습자를 평가하는 방식과 함께 평가의 타당성과 정직성을 재편하는 방식에 대한 상위 개념입니다.
- **[[feedback|피드백]]**: 피드백이 생성되고 전달되고 활용되는 방식에 대한 상위 개념으로, 피드백 루프, [[ai-feedback-quality|피드백 품질]], [[feedback-literacy|피드백 리터러시]]와 그 평가 맥락([[formative-assessment|형성평가]], [[peer-assessment|동료 평가]], [[automated-assessment|자동화 평가]])을 다룹니다.
- **[[stakeholders|AI 교육의 이해관계자]]**: 행위자가 누구인지에 대한 상위 개념으로, 학습자, [[teacher-role|교수자]], [[learning-design|학습 설계자]], [[administrator|관리자]], [[educational-policy-ai|정책 입안자]]를 다룹니다.
- **[[ai-ed-evaluation|교육 분야 AI 개입 평가]]**와 **[[research-methods-aied|AIED 연구 방법]]**: AI가 효과가 있는지 우리가 어떻게 아는지에 대한 상위 개념으로, 효과 연구, [[benchmark|벤치마크]], [[rct|무작위 대조 시험]], [[meta-analysis-systematic-review|메타분석]], 그리고 핵심 결과 지표인 [[learning-gains|학습 성과]]를 다룹니다. 독자께서는 [[limitations-in-aied-research|이 근거가 전반적으로 지닌 한계]]도 함께 저울질하시기 바랍니다.
- **[[governance|AI 거버넌스]]**, **[[educational-policy-ai|교육 AI 정책]]**, **[[equity-in-ai-education|형평성]]**: 제도, 규제, 공정성 층위에 대한 상위 개념입니다([[regulation|규제]]와 [[privacy|프라이버시]]도 참고하십시오).

이 상위 페이지들은 아래 각 절에서 연결되며, 아래의 각 갈래는 그 상위 페이지와 그에 속한 개념을 모두 밝힙니다.

## 교육에서의 인공지능의 두 가지 방향

교육에서의 인공지능 연구는 서로 맞물린 두 방향을 아우릅니다.

- **교육을 위한 AI**: AI 시스템으로 교수, 학습, 평가, 행정을 개선하는 것입니다. [[intelligent-tutoring|AI 튜터링]], [[adaptive-learning|적응형 학습]], [[personalized-learning|개인화 학습]], [[automated-essay-scoring|자동 에세이 채점]], [[automated-question-generation|자동 문항 생성]], [[automated-assessment|자동화 평가]], [[formative-assessment|형성평가]], [[learning-analytics|학습 분석]], [[feedback|피드백 루프]]가 여기에 포함됩니다.
- **AI에 관한 교육**: 학습자와 교육자가 AI를 이해하고 사용하고 비판적으로 평가하도록 가르치는 것입니다. 핵심은 [[ai-literacy|AI 리터러시]]이며, [[prompt-engineering|프롬프트 엔지니어링]], [[critical-thinking|비판적 사고]], [[ethics|AI 윤리]], [[governance|거버넌스 교육]], 디지털 리터러시, [[reducing-ai-misuse|책임 있는 사용]]이 이를 뒷받침합니다.

이 두 방향은 서로 분리되어 있지 않습니다. [[ai-literacy|AI를 잘 사용하는 것]]은 AI를 이해하는 것을 전제로 하고, AI에 관한 교육은 AI를 사용해 볼 때 더 풍부해집니다. 이러한 [[human-ai-collaboration|인간-AI 협업]]이 중심 주제입니다.

## 교육에서의 인공지능의 기초

이 분야의 교차적이고 기초적인 개념들은 지식베이스 전체의 토대가 되며 사이드바에서 가장 먼저 나타납니다. 이들은 모든 독자가 먼저 시작해야 할 개념을 모은 **핵심** 묶음으로 시작합니다. 상위 개념 자체, [[misconceptions|AI에 관한 오해]], [[ai-literacy|AI 리터러시]], [[agentic-ai|에이전트형 AI]], [[cognitive-offloading|인지적 오프로딩]], [[framing-ai-use-for-students|학생에게 AI 사용의 기준을 제시하기]], [[reducing-ai-misuse|오용 줄이기]], [[academic-integrity|학문적 정직성]], [[teacher-role|교수]], [[learning-design|학습 설계]], [[educational-development|교육 개발]]입니다. 이어서 **분야** 갈래는 [[history-of-aied|이 분야의 역사]], [[limitations-in-aied-research|근거 기반이 전반적으로 지닌 한계]], [[philosophy-of-ai-in-education|이 분야의 철학]], [[theories-and-frameworks|이론과 프레임워크]] 지도, [[theory-development-aied|이론 개발]], 그리고 학습 환경을 부분이 상호작용하는 다층적 시스템으로 다루는 [[learning-environments-as-systems|학습 환경으로서의 시스템]]을 다룹니다. 한 수준에서 도입된 도구나 정책은 다른 수준에서도 효과를 낳습니다. 교차 주제인 [[human-ai-collaboration|인간-AI 협업]], [[agency|학습자 주체성]], [[learner-identity|학습자 정체성]], [[design-thinking|디자인 사고]], [[curriculum-design|교육과정 설계]], [[critical-thinking|비판적 사고]], [[computational-thinking|컴퓨팅 사고]]는 모든 갈래를 가로지릅니다. 사람들이 AI에 대해 품는 부정확한 심적 모형이 [[ai-misuse-learning-harm|오용]]과 충분히 보정되지 않은 [[trust-calibration|신뢰]]보다 앞서기 때문입니다.

## 학습과 교수

AI가 교수와 학습을 어떻게 지원하는가는 이 분야의 핵심입니다. 주요 개념은 다음과 같습니다.

- **핵심 교수법:** [[pedagogy|교수법과 교수 전략]]은 지식베이스의 교수 방법 커버리지를 총괄하는 상위 개념이며, [[pedagogical-patterns|교육학적 패턴]](그 방법들이 귀결되는 검증된 순서들), [[active-learning|능동적 학습]], [[collaborative-learning|협력 학습]], [[group-work|모둠 활동]], [[project-based-learning|프로젝트 기반 학습]], [[problem-based-learning|문제 기반 학습]], [[productive-failure|생산적 실패]], [[inquiry-based-learning|탐구 기반 학습]], [[experiential-learning|경험 학습]], [[game-based-learning|게임 기반 학습]], [[learning-by-teaching|가르치며 배우기]], [[scaffolding|스캐폴딩]], [[worked-examples|예제]], [[socratic-method|소크라테스식 문답법]], [[critical-pedagogy|비판적 교수법]], [[pedagogical-partnerships|교수 파트너십]], [[storytelling-in-education|스토리텔링]], [[learning-design|학습 설계]], [[online-teaching-and-learning|온라인 교수와 학습]], [[video-education|교육에서의 영상]]이 함께합니다.
- **학습 이론과 과정:** [[learning-theories|학습 이론]] 상위 개념([[behaviorism|행동주의]], [[cognitive-psychology|인지주의]], [[constructivist|구성주의]], [[sociocultural-learning|사회문화적 접근]], [[distributed-cognition|분산 인지]], [[situated-learning|상황 학습]], [[embodied-learning|체화 학습]], [[community-of-inquiry|탐구 공동체]])이 [[self-regulated-learning|자기조절 학습]], [[self-determination-theory|자기결정이론]], [[motivation|동기]], [[self-efficacy|자기효능감]], [[self-directed-learning|자기주도 학습]], [[metacognition|메타인지]], [[desirable-difficulties|바람직한 어려움]], [[transfer-of-learning|학습 전이]], [[prior-knowledge|선행 지식]], [[icap-framework|ICAP 인지적 참여]], [[reflection|성찰]], [[refutation-text|반박 텍스트]], [[retrieval-spacing-interleaving|인출, 간격, 교차 학습]], [[activity-theory-aied|활동 이론]]처럼 학습자에게 향하는 과정과 나란히 자리합니다. 발달적 틀은 이것들을 가로지릅니다. [[developmental-psychology|발달 심리학]]은 같은 과정이 다섯 살, 열다섯 살, 스물다섯 살에서 왜 다르게 보이는지를 설명합니다.
- **학습자 참여와 경험:** [[student-engagement|학생 참여]], [[help-seeking|도움 요청]], [[social-emotional-learning|사회정서 학습]], [[well-being|웰빙]], [[creativity|창의성]], [[problem-solving|문제 해결]], [[mastery-learning|완전 학습]], [[student-ai-interaction|학생-AI 상호작용]]은 학습자가 실제로 AI를 어떻게 마주하고 영향을 받는지를 규정하며, [[empathy|공감]]은 흔히 주장되지만 좀처럼 측정되지 않는 정서적 결과입니다. 그리고 [[social-norms-ai-use|AI 활용을 둘러싸고 자리 잡는 사회적 규범]]이 그것을 얼마나 공개적으로 논의할 수 있는지를 결정합니다. 과목 너머에서는 [[student-support-and-success|학생 지원과 성공]]가 제도 쪽의 작업 — 상담, 외연, 의뢰, 그리고 희소한 지원의 배분 — 을 다루며, AI는 거기서 과제 완수는 확실히 움직이지만 지속이나 졸업은 움직이지 않습니다.

## 기술과 기법

[[ai-technologies|기술]] 페이지는 기술적 층위를 총괄하는 상위 개념입니다.

- **모델과 기법:** [[generative-ai|생성형 AI]], [[llm|대규모 언어 모델]], [[rag|검색 증강 생성]], [[multimodal|멀티모달 모델]], [[educational-nlp|교육 분야 NLP]], [[reinforcement-learning|강화 학습]], [[knowledge-graph|지식 그래프]], [[educational-robotics|교육용 로봇]], [[conversational-ai|대화형 AI]], [[simulation|시뮬레이션]], [[llm-training-and-fine-tuning|교수를 위한 LLM 훈련]]입니다. 그 바탕이 되는 방법도 중요합니다. [[machine-learning|머신러닝]]은 이런 시스템이 만들어지는 곳이고, [[speech-and-voice-technologies|음성 및 음성 기술]]은 구두 튜터링과 언어 연습을 가능하게 하며, [[visualization|시각화]]는 학습자와 교수자를 위한 대시보드와 시각적 분석을 다루고, [[virtual-and-augmented-reality|가상 및 증강 현실]]은 이제 모델이 시각적 층위를 생성할 수 있는 몰입형 실습을 담습니다. 더 새로운 상호작용 방식도 여기에 속합니다. 가장 두드러지는 것은 [[vibe-coding|바이브 코딩]]으로, 사용자가 LLM에 프롬프트를 주어 프로그램을 지정하고 소스를 읽거나 편집하는 대신 결과 동작을 판단하는 자연어 기반 작업 흐름입니다. 이는 [[cs-education|프로그래밍]]을 표현하고 검증하는 행위로 재규정하고 [[teacher-role|최종 사용자]]가 자신만의 도구를 만드는 문턱을 낮춥니다. [[samr-model|SAMR]]과 같은 통합 심도 프레임워크와 [[technology-acceptance-model|TAM]]과 같은 수용 이론은 AI가 얼마나 깊이 받아들여지고 과제를 얼마나 바꾸는지를 분류합니다.
- **학습자 모델링과 적응형 시스템:** 학습자를 표상하고 그에 적응하는 기술 시스템은 [[student-modeling|학습자 모델링과 적응형 교수]] 상위 개념 아래에 묶입니다. [[knowledge-tracing|지식 추적]], [[cognitive-diagnosis|인지적 진단]], [[simulating-students|학생 시뮬레이션]], [[intelligent-tutoring|지능형 튜터링]], [[adaptive-learning|적응형 학습]], [[personalized-learning|개인화 학습]], [[recommender-systems-and-learning-paths|추천 시스템과 학습 경로]], [[pedagogical-agent|교수 에이전트]], [[affective-tutoring|정서적 튜터링]], [[affective-computing|정서 컴퓨팅]], [[sensor-and-gaze-analytics|센서 및 시선 분석]], [[ai-avatars-and-synthetic-instructors|AI 아바타와 합성 교수자]], [[human-in-the-loop-ai|인간 참여형 AI]], [[learning-analytics|학습 분석]]입니다. 이들은 기술적 층위에 속하는데, 이들이 구현하는 교수법과는 구별되는 AI 시스템 자체이기 때문입니다.
- **플랫폼, 개방성, 채택:** 모델을 둘러싼 층위로, 교수 자료가 직접 만들어지는 대신 라이선스되고 호스팅되고 비용이 지불되는 곳입니다. [[open-education|개방형 교육]]은 개방 라이선스 콘텐츠로 가르치는 일과 학생을 그 콘텐츠의 생산자로 다루는 교수법을 포괄하며, 생성된 자료가 이제 제기하는 라이선스와 적응의 문제가 논의되는 자리입니다. 이는 소프트웨어 의미의 개방성, [[edtech-platform|에듀테크 플랫폼]]의 플랫폼 수준 분석, [[technology-acceptance-model|TAM]]이 다루는 채택 연구와 나란히 놓입니다.

## 전공 분야에서의 AI

교과 영역 커버리지는 이 분야에서 가장 큰 부분입니다. [[discipline-specific-aied|학문 분야에서의 AIED]]가 그것을 담고, 그 옆에 [[learning-sciences|학습 과학]]이 있습니다. 후자는 가르치는 교과는 아니지만 학습 자체를 연구하고 교과 내용을 여러 변수 중 하나로 취급하는 교차적 연구 분야입니다. 교과 페이지는 네 개의 군집으로 조직됩니다:

- **인문학과 예술:** [[humanities-education|인문학 교육]], [[arts-and-media-education|예술 및 미디어 교육]], [[music-education|음악 교육]], [[writing-education|글쓰기 교육]], [[reading-education|읽기 교육]], [[language-learning|언어 학습]], [[english-education|영어 교육(EAP/EFL/ESL)]].
- **사회과학:** [[social-sciences-education|사회과학 교육]], [[civic-and-political-education|시민 및 정치 교육]], [[business-education|경영, 경제, 관리]], [[environmental-education|환경 교육]].
- **STEM:** [[stem-education|STEM 교육]], [[science-education|과학교육]], [[math-education|수학]], [[statistics-and-data-science-education|통계 및 데이터 과학]], [[physics-education|물리]], [[chemistry-education|화학]], [[biology-education|생물]], [[cs-education|컴퓨터 과학]], [[engineering-education|공학]], [[information-technology|정보 기술]].
- **전문직:** [[professions-education|전문직 교육]], [[medical-education|의학 및 보건 전문직]], [[nursing-education|간호]], [[legal-education|법학 교육]], [[teacher-education|교사 교육]], [[design-education|디자인 교육]], [[libraries|도서관 및 정보 과학]]. 그 옆에는 [[writing-education|쓰기와 의사소통]] 묶음이 있습니다 — [[composition|작문]], [[creative-writing|창작 쓰기]], [[technical-and-professional-writing|기술·전문 쓰기]], [[speaking-and-presentation|말하기와 발표]] — 이 장르들은 하나의 군집 안이 아니라 모든 프로그램에서 평가되기 때문입니다.

한 교과가 어느 군집에 속하는지는 어느 페이지가 그 증거를 소유하는지도 결정합니다. [[vocational-education|직업 교육과 훈련]]은 학문 분야보다 자격 경로를 지칭하므로 이곳이 아니라 교육 수준 아래에 분류됩니다.

## 수준과 맥락

같은 AI 도구가 아주 다른 환경을 만납니다. 연구 결과가 어느 한쪽에서 다른 쪽으로 조용히 전이되지 않도록 교육 수준은 교수법과 분리해 둡니다. [[k-12|K-12 학교]]는 이제 [[early-childhood-elementary-ai-education|유아기]], [[primary-education|초등 교육]], [[secondary-education|중등 교육]]으로 나뉘고, [[higher-ed|고등 교육]]은 [[undergraduate-education|학부]]와 [[graduate-education|대학원]] 과정으로 나뉩니다. 그 사다리 밖의 환경으로는 [[adult-learning|성인 학습]], [[vocational-education|직업 교육과 훈련]], [[special-education|특수 교육]], [[teacher-education|교사 교육]]이 있습니다. [[education-levels|교육 수준]]은 그것들을 비교합니다.

[[rural-education|농촌 교육]]은 이런 수준들을 가로지르는 환경으로, 접근성, 인력, 지역사회라는 고유한 제약을 지닙니다. 수준을 가로지르는 영역 인접 개념으로는 [[universal-design-for-learning|보편적 학습 설계]], [[neurodiversity|신경다양성]], [[multilingual-learning|다언어 학습]], [[social-emotional-learning|사회정서 학습]]이 있습니다.

## 같은 도구, 반대의 설계 선택

교육 수준은 설계 권고를 가장 깔끔하게 뒤집는 변수입니다. 중등 증거는 교사를 학생과 도구 사이에 놓습니다. 33개 연구에 걸쳐, 학생들이 산출물을 비교한 곳에서 이득이 나타났고 도구가 작업을 대신한 곳에서는 사라졌습니다([[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca 등(2026)]]).

대학원 증거는 반대 방향, 즉 책임을 지는 인간과의 파트너십을 가리킵니다. 준비도 촉진 요인은 도구 사용이 아니라 지도 교수의 지원을 통해 연구 [[self-efficacy|자기효능감]]에 도달했습니다(β = 0.201 간접).([[luo-ai-readiness-graduate-research-self-efficacy-2026|Luo 등(2026)]]) 박사 과정 고찰은 윤리에서 같은 설계 결론에 도달합니다. 정당성은 도구가 아니라 과제에 달려 있고, 공개는 지적 중요성에 비례하며, 거버넌스는 마일스톤에서 검토됩니다([[guanilo-pareja-genai-doctoral-supervision-2026|Guanilo Pareja 등(2026)]]).

변하지 않는 것은 인간이 판단을 쥔다는 점입니다. 대학원 세미나 학생들은 지식 있는 문지기가 확인한 뒤에야 AI 산출물을 받아들였고, Chen은 이를 항복된 주체성이 아니라 위임된 주체성으로 읽습니다([[chen-genai-self-directed-learning-graduate-seminar-2026|Chen (2026)]]). 빈도는 수준을 가로지르는 잘못된 지표입니다. 윤리와 자기조절이 모형에 들어오자 빈도는 대학원 역량을 β = 0.030으로 예측했습니다([[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova 등(2026)]]).

## 평가와 측정

AI는 학습자를 평가하는 방식과 AI 시스템 자체를 평가하는 방식을 모두 바꿉니다.

- **평가와 피드백:** [[assessment|평가]], [[formative-assessment|형성평가]], [[summative-assessment|총괄평가]], [[authentic-assessment|실제적 평가]], [[eportfolio|전자 포트폴리오]], [[feedback|피드백]]과 [[feedback-literacy|피드백 리터러시]], [[ai-feedback-quality|AI 피드백 품질]], [[peer-assessment|동료 평가]], [[oral-assessment|구두 평가]], [[automated-assessment|자동화 평가]], [[automated-essay-scoring|자동 에세이 채점]], [[automated-question-generation|자동 문항 생성]], 그리고 [[rubrics|루브릭]]입니다. 루브릭은 기준을 담는 도구로, 어떤 작업물에 대한 읽기를 재현 가능하게 만드는 명시된 차원과 수준 서술이자 모델이 채점할 때 읽는 사양입니다. 모델이 이제 요구만 하면 그럴듯한 완성본을 만들어 낼 수 있기 때문에, 지식베이스는 학습자 자신에게 남는 역량을 앞세웁니다. 바로 [[evaluative-judgment|평가적 판단]], 즉 자신의 작업과 동료의 작업, AI 산출물의 품질을 근거 있는 기준에 비추어 헤아리는 능력입니다. 이는 여러 피드백 및 실제적 평가 연구가 수렴하는 구성 개념입니다. 다기관 실험에서 혼합 피드백 조건이 AI의 직접 피드백보다 더 나은 성과를 냈다는 결과, AI 형성 피드백의 지속가능성 격차, 그리고 산출물만이 아니라 학생이 내리는 결정을 평가하는 실천적 전환이 모두 이 지점을 가리킵니다. 또한 AI 시대의 재설계가 [[ai-detection|탐지]]에서 검증을 견뎌 내는 과제로 옮겨 가는 핵심 이유이기도 합니다. [[group-work|모둠 활동]] 역시 과정과 산출물 양쪽으로 평가되는데, 이때 팀은 누구의, 어떤 종류의 AI 활용이 용인되는지를 협상해야 합니다.
- **측정과 타당성:** [[assessment-validity|평가 타당성]], [[psychometrically-aware-ai|심리측정을 고려한 AI]], [[educational-measurement|교육 측정]], [[item-response-theory|문항반응이론]], [[self-report-measures|자기보고 측정]](이 근거의 상당 부분을 떠받치는 도구이자 되풀이되는 한계), [[ai-detection|AI 탐지]], [[remote-proctoring|원격 감독]], [[academic-integrity|학문적 정직성]]입니다.

## 연구 방법과 검증

AI가 효과가 있는지 우리가 어떻게 아는가는 그 자체로 하나의 갈래이며, 지식베이스도 그렇게 다룹니다.

- **연구 방법:** 상위 개념은 [[research-methods-aied|AIED 연구 방법]]이며, [[qualitative-research|질적]], [[quantitative-research|양적]], [[mixed-methods-research|혼합 방법]], [[design-based-research|설계 기반]], [[usability-research|사용성]], [[longitudinal-research|종단적]] 접근과 함께 [[rct|무작위 대조 시험]], [[meta-analysis-systematic-review|메타분석과 체계적 문헌고찰]], [[network-analysis|네트워크 분석]]이 있습니다.

이 분야의 연구 작업 자체가 이제 하나의 주제가 되었습니다. [[ai-assisted-educational-research|AI 지원 교육 연구]]는 문헌 검색, 스크리닝, 질적 코딩, 분석, 글쓰기에 이르기까지 도구로서 사용되는 AI를 다루며, 교수학술(scholarship of teaching and learning)과 같은 실천자 연구도 포함합니다. 이것은 AI가 학습자에게 무엇을 하는지를 연구하는 데 쓰이는 설계와는 구별됩니다.

- **AI 시스템의 검증:** 시스템의 역량을 판단하기 위한 [[ai-ed-evaluation|교육 분야 AI 개입 평가]]와 [[benchmark|벤치마크]]가 있으며, 중요한 결과는 [[learning-gains|학습 성과]]입니다. 이 근거의 [[limitations-in-aied-research|교차적 한계]]와 [[interpreting-and-applying-aied-research|단일 연구를 읽는 방법]]이 경계의 역할을 합니다.

## 사람

교육에서의 인공지능은 모든 이해관계자의 역할을 바꿉니다. 지식베이스의 [[stakeholders|AI 교육의 이해관계자]] 페이지가 이 모두를 총괄하는 상위 개념입니다.

- **학습자:** [[student-experience|학생 경험]], [[career-development-and-readiness|진로 개발과 준비]], [[anxiety-and-stress|AI 불안과 스트레스]]가 학생이 AI를 마주하는 방식을 규정합니다.
- **가족과 지역사회:** [[parents-and-families|학부모와 가족]]은 학교가 AI에 관해 가장 자주 이야기를 건네는 대상이면서, 그 지침을 뒷받침하는 연구가 가장 적은 대상입니다. 그래서 이들의 우려는 이해관계자 구도 바깥이 아니라 그 안에 속합니다.
- **교수자와 교수 프레임워크:** [[teacher-ai-competency|교수자의 AI 역량]], [[tpack|기술적 교수 내용 지식(TPACK)]], [[samr-model|SAMR]], [[educational-development|교육 개발]]이 교육자의 준비와 지원을 다룹니다.
- **개발자:** [[educational-technology-developers|교육 기술 개발자]]는 모델의 역량을 기관이 조달할 수 있는 무언가로 바꾸는 제품 설계자, 소프트웨어 개발자, 학습 엔지니어, 분석 설계자입니다. 이들은 위의 실무자나 관리자와는 다른 독자층이며, 자신의 도구를 도입하는 기관 바깥에 있습니다. 그래서 기본값 설정, 공동 설계, 자금 지원 종료 후의 유지보수가 이 지식베이스에서 상업적 문제가 아니라 교수법적 문제로 등장합니다.

## 기관과 정책

제도적 층위는 AI 관련 결정이 실제로 내려지고 정당화되는 곳입니다. [[administrator|관리자]]와 기관 리더, [[educational-policy-ai|교육 AI 정책]], [[governance|AI 거버넌스]], 도입을 정착시키는 작업인 [[change-management|변화 관리]], [[regulation|AI 규제]], 그리고 [[technology-acceptance-model|기술 수용]], [[open-source|오픈 소스]], [[edtech-platform|에드테크 플랫폼]]에서 이어지는 조달과 플랫폼 문제가 여기에 속하며, [[lifelong-learning|전문 및 평생 학습]]과 [[professional-training|전문 훈련]]도 함께합니다.

## 형평성, 윤리, 책임 있는 사용

공정성, 접근성, 책임은 교육에서의 인공지능의 핵심입니다.

- **형평성과 접근:** [[equity-in-ai-education|형평성]], [[differential-effects-across-learner-groups|학습자 집단 간 차별적 효과]](연구 결과가 누구에게 성립하는가라는 질문), [[digital-divide|디지털 격차]], [[bias-mitigation|편향 완화]], [[culturally-relevant-pedagogy|문화적으로 적합한 교수법]], [[multilingual-learning|다언어 학습]], [[inclusive-learning|포용적 학습]], [[accessibility|접근성]], [[assistive-technology|보조 기술]], [[neurodiversity|신경다양성]], [[universal-design-for-learning|보편적 학습 설계]], [[global-south|글로벌 사우스]] 연구입니다. [[rural-education|농촌 교육]]은 관련된 환경입니다.
- **윤리와 책임:** [[ethics|AI 윤리]], [[ai-misuse-learning-harm|AI 오용과 학습 피해]], [[legal-issues-and-risks|법적 문제와 위험]], [[ai-use-disclosure|AI 사용 공개]], [[guardrails|가드레일]], [[privacy|프라이버시]], [[hallucination-risk|환각 위험]], [[ai-sycophancy|AI 아부]], [[trust|신뢰]], [[trust-calibration|신뢰 보정]], [[automation-bias|자동화 편향]], [[reducing-ai-misuse|오용 줄이기]], [[framing-ai-use-for-students|학생에게 AI 사용의 기준을 제시하기]], [[pedagogical-safety|교수법적 안전]], [[sustainability|지속가능성]], [[cognitive-offloading|인지적 오프로딩]]입니다.

이 분야의 윤리 문헌을 다룬 [[meta-analysis-systematic-review|체계적 고찰]]([[agarwal-ethical-values-norms-aied-2026|Agarwal 외 2026]], 논문 25편)은 AIED 윤리를 여섯 가지 주요 윤리적 가치로 정리합니다. 차별 금지, 데이터 관리, 인간 감독, 선의, 설명 가능성, 교육적 적합성입니다. 그리고 윤리적 규범을 이해관계자별·가치별 행렬로 대응시킵니다. 이 고찰은 윤리 문헌에서 최종 사용자가 대체로 수동적이며 학생의 목소리는 사실상 부재하다고 지적하고, 윤리를 AIED 설계에 통합할 것과 AIED 윤리의 교육적(교수법적) 차원에 더 집중할 것을 촉구합니다.

## 새롭게 부상하는 주제와 교차 주제

여러 주제가 이 분야를 가로지릅니다.

- **신뢰와 비판적 사용:** [[trust|신뢰]], [[trust-calibration|신뢰 보정]], [[ai-sycophancy|AI 아부]], [[critical-thinking|비판적 사고]], [[cognitive-offloading|인지적 오프로딩]], [[critical-pedagogy|비판적 교수법]], [[reducing-ai-misuse|AI 오용 줄이기]]입니다([[framing-ai-use-for-students|학생에게 AI 사용의 기준을 제시하기]]도 참고하십시오). 학습자와 교사가 AI를 어떻게 받아들이고 의존할지 결정하는 방식은 [[technology-acceptance-model|기술 수용]] 연구가 모형화하며, [[global-south|글로벌 사우스]] 연구는 수용에서 형평성과 문화적 맥락을 앞세웁니다. 경험적으로는 AI가 자신을 설명하는 방식이 이 신뢰를 형성합니다. [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor 외(2025)]]는 [[explainable-ai|설명 가능한 AI]]가 이해 가능성을 통해 교사의 AI 추천 신뢰를 높인다는 것을 보여 주었으며, 도메인 기반(교육과정 언어) 설명이 데이터 기반 특성 중요도 출력보다 더 신뢰받고 수용되었습니다.

- **의도, 신념, 소속감:** 학생들이 자신이 중요하게 여긴다고 말하는 것에 따라 실제로 행동하는지는 태도, 사회적 기대, 지각된 통제를 구분하는 [[theory-of-planned-behavior|계획된 행동 이론]]으로 모형화됩니다. 어려움을 겪으면서도 계속 해나가는지는 [[mindset|마인드셋]]에, 해당 분야에 남아 있는지는 [[belonging|소속감]]에 달려 있습니다. 이 세 가지는 행동을 설계하는 데보다 이미 일어난 행동을 사후에 설명하는 데 더 자주 사용됩니다.
- **AI가 상상되는 방식:** [[metaphors-and-analogies|은유와 유추]]는 교육자와 학생이 AI에 대해 기대하는 것을 형성하며, [[roe-perkins-furze-metaphors-critical-ai-literacy-2025|Roe, Perkins, and Furze (2025)]]가 보여 주듯 [[ai-literacy|AI 리터러시]]를 위한 교수 방법으로도 기능할 수 있습니다.
- **분야의 진화:** 지식베이스는 교육에서의 인공지능을 초기의 [[intelligent-tutoring|지능형 튜터링 시스템]]과 [[knowledge-tracing|지식 추적]]에서 LLM 기반 [[intelligent-tutoring|튜터링]], [[pedagogical-agent|에이전트]], [[agentic-ai|에이전트형 AI]]로 이어지는 흐름으로 추적합니다. 도구 중심 연구에서 사회기술적 프레임워크([[design-thinking|디자인 사고]], [[curriculum-design|교육과정 설계]], [[institutional-change-framework-ai|기관 변화]])로, 그리고 직접 작성한 시스템에서 학습자나 [[teacher-role|비프로그래머]]가 자연어로 동작을 지정하는 사용자 주도 작업 흐름([[vibe-coding|바이브 코딩]])으로의 빠른 전환입니다. [[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian과 Doroudi]]는 AI×Ed 프레임워크로 이 궤적을 형식화하며, 40년에 걸친 학회 논문집의 논문들을 추적해 이 분야가 다양한 구성(AI를 인간 지능과 학습에 대한 유추로 다루는 상당한 연구 포함)에서 응용적이고 데이터 기반이며 연구자 대상인 활용으로 거의 전적으로 옮겨 갔음을 보여 줍니다. 이 전환은 이제 [[llm|LLM]]의 부상으로 일부 되돌려지는 것으로 보입니다(AIED 2024의 "AI-as-analogy" 논문 네 편 중 세 편이 LLM 기반이었습니다).
- **정서, 불안, 진로의 미래:** AI는 정서적 반응을 유발하고 형성합니다. 감독 감시, 정직성에 대한 두려움, 진로 상실을 아우르는 [[anxiety-and-stress|AI 불안과 스트레스]]가 그렇고, [[career-development-and-readiness|진로 개발과 준비]]는 AI로 뒤흔들린 노동 시장을 위해 교육이 학습자를 어떻게 준비시키는지를 다룹니다([[well-being|웰빙]]도 참고하십시오).

## 분야의 성숙

지식베이스는 빠르게 진화하는 분야를 반영합니다. 초기 지능형 튜터링 시스템에서 LLM 기반 튜터링과 에이전트형 AI로, 탐지 중심의 학문적 정직성 도구에서 평가 재설계로, 도구 중심 연구에서 사회기술적이고 형평성에 초점을 둔 프레임워크로 이동하는 중입니다. 근거 기반은 점점 더 엄정한 [[research-methods-aied|연구 방법]], [[ai-ed-evaluation|검증]], [[rct|실험 설계]], 장기적 결과를 강조합니다.

## 연결

교육에서의 인공지능은 지식베이스의 모든 개념과 연결됩니다. 다른 모든 개념 페이지가 함께 정의하는 분야이기 때문입니다. 이 페이지를 지식베이스 전체를 탐색하는 출발점으로 삼으십시오.

## 실천을 위한 함의

- 교육과정 설계자는 수준별로 AI 사용을 순서화하여, 중등 학생과 도구 사이에 교사를 두면서 대학원 학습자에게는 책임 있는 인간 동반자와 지도 감독 지원을 제공할 수 있습니다.
- 교수자는 학생이 AI 산출물을 자신의 추론과 비교하는 과제를 설계할 수 있습니다. 도구가 대신 작업을 산출하는 곳에서는 이득이 사라지기 때문입니다.
- 관리자는 도구를 과제 완수만이 아니라 지속과 졸업을 움직이는지로 판단하고, 어떤 프로그램과 수준에 관한 발견인지 물을 수 있습니다.
- 정책 입안자는 도구를 확장하기 전에 관련 전공 분야와 수준의 증거를 요구할 수 있습니다. 한 갈래의 발견이 수준이나 교과를 가로질러 전이되지 않기 때문입니다.
- 교수진 개발자는 교사가 AI 권고를 교육과정 언어로 설명하는 역량을 기를 수 있게 할 수 있습니다. 영역 기반 설명이 특성 중요도 산출물보다 더 많은 신뢰를 얻기 때문입니다.
- 교사 교육자는 직접 해 보는 비판적 사용을 AI에 관한 교수와 짝지을 수 있습니다. 이 분야의 두 차원이 서로를 풍부하게 하기 때문입니다.

## 흔한 오해

**"교육에서의 인공지능은 하나의 근거 기반을 지닌 하나의 분야다."** 이 분야는 서로 다른 갈래 — 전공 분야, 수준, 평가, 연구 방법, 기관, 형평성 — 를 아우르는 상위 개념이며, 그 갈래들은 방법과 결과 지표와 성숙도에서 서로 다릅니다. 한 갈래의 발견은 다른 갈래로 전이되지 않으며, 지식베이스가 단일한 문헌이 아니라 이런 방식으로 구성된 이유도 여기에 있습니다.

**"교과 성과를 개선하는 도구는 학생 성공도 개선한다."** 기관 갈래는 정반대의 양상을 보여 줍니다. [[student-support-and-success|학생 지원과 성공]]에서 AI는 **과제 완수는 확실히 움직이지만 지속이나 졸업은 움직이지 않습니다**. 어떤 개입이 교과 안의 모든 지표를 이기고도 완수 결과는 그대로일 수 있습니다.

**"기술의 성능은 학습에 관한 증거다."** 이 분야는 교수 공학과 [[learning-sciences|학습과학]]이 교차하는 지점에 있으며, 둘 사이의 구분은 정확히 이것입니다. 도구가 성과를 냈는지만이 아니라 학습자가 달라졌는가라는 질문입니다. 시연은 도구에 관한 주장입니다.

**"AI는 범용이므로 어디서 얻은 발견이 어디에나 적용된다."** 기술의 범용성이 증거의 범용성을 만들어 내지는 않습니다. 전공 분야, 수준, 맥락이라는 갈래가 존재하는 이유는 같은 도구가 이들 사이에서 다르게 작동하기 때문이며, 경계를 넘어 그대로 옮겨진 발견은 외삽입니다.

**"이 분야의 성숙도는 출판량에서 읽어 낼 수 있다."** 양과 성숙도는 갈라집니다. 연구 방법 갈래는 양으로는 고쳐지지 않는 반복적인 설계 약점을 기록하고 있으며, 프레임워크는 검증되는 속도보다 빠르게 늘어납니다.

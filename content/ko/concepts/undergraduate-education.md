---
title: 학부 교육
created: "2026-11-15T00:10:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
assessment: [formative-assessment, assessment, learning-gains]
technology: [generative-ai, conversational-ai, intelligent-tutoring, llm]
level: [undergraduate, higher ed]
confidence: medium
translation_of: concepts/undergraduate-education
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: qwen/qwen4-max:free
    role: translation
    date: "2026-11-19"
    agent: hermes-agent
connected_concepts: [scaffolding, help-seeking, feedback-literacy, self-regulated-learning, desirable-difficulties, process-oriented-assessment, self-report-measures, ai-detection, learning-analytics, student-support-and-success, equity-in-ai-education, writing-education, stem-education]
connected_articles: [guardrails-ai-teaching-assistants-programming-2026, genai-use-changing-institutional-policy-physics-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, patrick-ai-higher-order-thinking-systematic-review-2025, genai-reliance-human-agency-collaborative-learning-2026, genai-cognitive-offloading-learner-agency-review-2026, ai-enabled-course-development-first-year-adjustment-2026, thulin-chatbot-mental-health-students-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **학부 교육** — 학사 학위로 이어지는 고등 교육 단계로, 보통 지속적 평가가 있는 대규모 입문 강좌에서 가르칩니다. AI 튜터링, 피드백, 학습 지원이 학생들이 도움 없이 할 수 있는 것을 보존하면서 규모 있게 작동할 수 있는지를 다룹니다.

> **종합:** 학부 교육은 AI가 가장 큰 규모의 수업과 가장 표준화된 [[assessment|평가]]를 만나는 곳입니다. 한 명의 교수자가 공유 [[rubrics|루브릭]] 아래 수백 명의 학생을 가르치는 1·2학년 관문 강좌입니다. 이 수준의 시험들은 모델이 아니라 설계를 따라 갈립니다. 강좌 자체의 교수법으로 구축된 [[intelligent-tutoring|튜터]]는 교실 내 [[active-learning|능동 학습]]을 능가한 반면, 교수적 통합 없이 배포된 잘 기반된 강좌 어시스턴트는 성적과 참여를 낮췄습니다. 가장 강한 증거는 규모의 [[feedback|피드백]], [[help-seeking|도움 요청]] [[scaffolding|비계]], 검증된 학습 자료, 행정 마감을 움직이는 아웃리치에 관한 것이며, 가장 약한 증거는 범용 어시스턴트가 학생들이 무보조로 할 수 있는 것을 높여 준다는 주장에 관한 것입니다.

## 생각해 볼 질문들

- 튜터가 과제 점수를 이 점 반 올려 주지만 시험은 움직이지 않는다면, 그 강좌는 무엇을 산 것입니까?
- 학생 일곱 명 중 여섯 명이 [[conversational-ai|챗봇]]을 한 번도 열지 않은 강좌에서 성적이 떨어졌습니다. 가용성 자체가 바꾼 것은 무엇입니까?
- 학생 600명 강좌에서 어느 쪽이 더 방어 가능합니까: AI가 작성한 제출물을 탐지하는 것, 아니면 제출물이 반드시 담아야 할 것을 바꾸는 것?
- 1학년 강좌는 학생들이 [[secondary-education|중등 학교]]에서 익힌 AI 습관에 대해 무엇을 가정할 수 있습니까?
- 설계의 단위가 [[learners|학습자]] 한 명이 아니라 900명 코호트일 때, 어떤 [[personalized-learning|개인화]] 주장이 살아남습니까?

## 들어가며

학부 공부는 학사 과정의 수업입니다. 강의, 분반, 실험실, 서비스 교과로, 지속적으로 평가되어 학위로 합산됩니다. 학생들은 자신의 공부 시간을 스스로 선택하는 성인이며, 어떤 학교 수업보다 훨씬 큰 코호트로 가르침을 받습니다. 그들은 아직 연구자가 아니며, 그들의 판단을 형성할 책임이 있는 지도교수가 없는데, 이것이 이 구간을 대학원 공부와 구분합니다.

규모가 정의적 제약입니다. [[physics-education|물리]], 경제학, [[cs-education|프로그래밍]]의 입문 강좌는 수백에서 수천 명의 학생이 등록할 수 있으며, 각각 수십 개의 에세이나 증명을 채점하는 조교들이 인력을 구성합니다. 피드백 물량, 도움 가용성, 어려움을 겪는 학생을 알아차리는 비용이 반복되는 설계 문제입니다. AI가 도움이 되었는지를 결정하는 질문은 시스템이 답을 생성했는지가 아니라, 그것이 답을 생성했을 때 학생들이 여전히 무엇을 했는가입니다.

## 이 수준의 증거가 측정하는 것

학부 시험은 세기는 쉽지만 비교는 어렵습니다. 결과는 대개 강좌 성적, 교수자가 작성한 테스트, 또는 하나의 산출물에 적용된 루브릭입니다.

- **풀링된 효과는 양수이며 기간에 의존합니다.** 175개 효과 크기를 아우르는 실험 및 준실험 연구 35건이 학부생에 대해 g = 0.53, [[learning-gains|학업 수행]]에 대해 g = 0.46을 산출했습니다([[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing et al., 2026]]). 학업 효과는 4주 이하 개입의 g = 5.07에서 12주 초과 g = 0.01로 떨어졌으며, 이질성은 96% 이상이었습니다.

- **지연된 [[educational-measurement|측정]]은 예외입니다.** 학생 120명 경영 강좌 45일 후의 기습 테스트가 여기 있는 몇 안 되는 파지 측정 중 하나입니다. AI 보조 학생들은 3.2시간 대 5.8시간을 공부하고 57.5% 대 68.5%를 득점했으며, d = 0.68이었습니다([[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui, 2025]]).

- **채점된 산출물이 통상적 증거 단위입니다.** 그것은 [[assessment-validity|평가 타당도]]에 중요합니다. 루브릭으로 채점된 에세이나 통과하는 테스트 스위트는 향상될 수 있지만, 강좌가 존재하여 길러야 할 역량은 그렇지 않을 수 있습니다.

## 대규모 수강에서의 튜터링과 도움

가장 큰 긍정적 결과는 범용 어시스턴트가 아니라 강좌 자체의 교수법으로 구축된 튜터에서 나옵니다.

- **설계된 튜터가 강좌 자체의 능동 학습을 능가했습니다.** Harvard의 Physical Sciences 2에서 학생 194명이 동일한 두 수업을 두 번 만났는데, 한 번은 교실에서, 한 번은 맞춤 튜터와였습니다. 사후 테스트 중앙값은 4.5 대 3.5, 과제 소요 시간은 49분 대 약 60분, 모형화된 효과는 0.63이었습니다([[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin, 2025]]). 튜터는 일곱 가지 교수 관행을 인코딩했고 교수자가 작성한 해답을 사용했습니다.

- **교수적 통합이 없는 같은 기술은 뒤처졌습니다.** 강좌에 기반한 GPT-4o 어시스턴트는 [[teacher-role|교수자]] 30명에 걸쳐 학생 2,379명에게 도달했습니다. 같은 강좌의 분반에서 기말 성적은 4.12점(0.37 SD) 떨어졌고 기록된 참여는 약 0.90 SD 떨어졌습니다. 학생의 15%가 그것을 사용했고, 약 4회 세션이었습니다([[liu-course-integrated-ai-tutoring-rct-2026|Liu, 2026]]). 첫 세대 대학생은 0.50 SD를 잃어 또래의 0.22와 대비되었습니다.

- **맞춤 검색 챗봇은 아무것도 낳지 않을 수 있습니다.** 분반 내 무작위화된 학생 454명 마케팅 강좌에서, 흥미, [[self-efficacy|자기효능감]], 참여, 테스트 점수 어느 것에도 집단×시간 효과가 나타나지 않았습니다. 학생들은 주당 0.89회 로그인했고 즐거움을 80/100으로 평가했습니다([[thoeni-ai-chatbots-higher-education-expectations-evidence-2026|Thoeni and Fryer, 2026]]).

- **상호작용 설계가 모델 선택보다 결과를 더 움직입니다.** HelpCoach는 모호한 질문에만 개입했습니다. 첫 초안의 57.3%가 구체적 질문을 던져 40.5%와 대비되었고, 일주일 후 파지는 6점 중 1.9 대 0.3이었습니다([[helpcoach-ai-help-seeking-scaffolding-2026|Jin, 2026]]).

## 점수와 학습 사이의 격차

네 가지 설계가 지원된 과업의 점수와 학생들이 도움 없이 할 수 있는 것을 분리하며, 방향에 대해 일치합니다.

- **CS1: 연습 점수는 올랐지만 개념 지식은 그렇지 않았습니다.** 학생 275명 Java 강좌에서 [[generative-ai|ChatGPT]] 사용자는 연습에서 71.84%를 득점해 일반 웹 자원을 사용한 학생의 29.85%와 대비된 반면, 사전-사후 지식 이득은 0.71, 0.85, 0.83점이었고 시간×집단 상호작용은 없었습니다([[bassner-performance-learning-dissociation-ai-programming-2026|Bassner, 2026]]).

- **증명 강좌: 과제 이득이 시험에 도달하지 못했습니다.** Carnegie Mellon에서 챗봇과 증명 피드백 인터페이스를 받은 학생 153명은 과제에서 2.56점 더 높았습니다. AI 없이 치른 다음 시험에서는 유의한 차이가 없었고, 챗봇 메시지 100건 추가마다 다음 시험에서 3.02점 낮아지는 것과 연관되었습니다([[ai-proof-learning-cognitive-offloading-2026|Chen, 2026]]).

- **피드백: 수정은 나아졌지만 사후 테스트는 평평했습니다.** 학생 354명 경제학 강좌에서 AI 매개 피드백은 에세이 1,366건에 걸쳐 d = 0.50으로 수정 품질을 향상시켰고, 블라인드 사후 테스트는 0.59 대 0.56이었습니다([[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu, 2026]]).

- **사용 패턴이 이득이 제거 후에도 살아남는지를 결정했습니다.** 기성 챗봇은 Middlebury 학생 211명의 무보조 테스트 점수를 6.7점(0.27 SD) 올렸고, 그것은 지속되었습니다. 작업을 자동화하는 데 그것을 사용한 32%는 사용 가능할 때 에세이에서 0.54 SD를 얻었지만 사라진 후에는 0.02 SD였습니다([[contractor-learning-impact-generative-ai-2026|Contractor and Reyes, 2026]]).

통상 제시되는 기제는 [[cognitive-offloading|인지 부하 외주화]]입니다. 도구가 과업이 이끌어 내도록 설계된 과정을 수행합니다. 그다음에 오는 것은 금지가 아니라 순서입니다. 먼저 시도, 그다음 도움, 그리고 도구 없는 채점 판단 하나.

## 학생들이 자신에 대해 보고하는 것

이 수준의 설문은 학생들에게 무엇을 얻었는지 묻고, 그 답은 자신들이 했다고 말하는 것과 느슨하게 맞물립니다. [[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta 외(2026)]]는 멕시코 Sonora에서 대학생 765명을 포함해 응답자 1,477명을 설문했습니다. 그들의 참여 지수는 세 가지 보고된 행동 — 읽기, 수정하기, 자기 아이디어 더하기 — 에 기반하며, 학습에 대한 단일 0–10 자기평가와는 풀링 상관 0.052로 거의 움직이지 않았습니다. 대학생은 고등학생보다 ChatGPT를 더 많이 사용했고 자신의 학습을 약간 더 높게 평가했습니다. 저자들은 어떤 결과도 측정되지 않았으므로 이 결과를 학습에 대한 평결이 아니라 [[assessment-validity|평가 타당도]]에 대한 경고로 읽습니다.

예측 변수도 자기보고인 경우, 모형은 기제보다는 마음가짐을 기술합니다. [[kumar-chatgpt-academic-assignments-2025|Kumar 외(2025)]]는 Karnataka의 두 대학 학생 304명에 대해 자기보고 과제 수행으로 가는 경로를 모형화했습니다. 디지털 리터러시는 β = 0.393, [[technology-acceptance-model|지각된 유용성]]은 β = 0.259에 도달한 반면 [[ethics|윤리 의식]]은 수행을 예측하지 못했습니다(β = −0.006, p = .924). 수행, 리터러시, 윤리가 모두 자기평가였으므로, 가장 강한 경로는 자신을 디지털 리터러시가 있다고 평가하는 학생이 자기 작업도 더 높게 평가한다는 것을 말합니다. 윤리 무효가 여전히 유용한 결과입니다. 저자들은 그것을 윤리가 점수가 아니라 행동을 형성한다고 읽고, 공개와 인용을 직접 평가할 것을 권합니다.

수준 비교는 학부 쪽을 균일하게 낮은 것이 아니라 들쭉날쭉하게 보이게 합니다. [[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova 외(2026)]]는 우즈베키스탄 한 공과대학의 학생 381명을 302명의 균형 부분표본으로 비교했습니다. 학부생은 윤리 척도에서 평균 3.527로 대학원생 4.627과 대비되었고, 윤리와 학업 자율성에서 d = 1.47이었습니다. 지각된 [[cognitive-load-theory|인지 부하]]는 수준에 따라 다르지 않았습니다(p = .296). 분포가 설계 요점을 담고 있습니다. 윤리와 [[self-regulated-learning|자기조절]]에서 대학원생 표준편차는 학부 값의 약 3분의 1이었던 반면, 학부생은 척도 최솟값에 도달했습니다. 따라서 1학년 코호트에는 산출물을 비판적으로 평가하는 학생과 그 성향을 거의 보고하지 않는 학생이 함께 있습니다.

함께 읽으면, 설문은 [[self-report-measures|자기보고]]가 확립할 수 있는 것과 없는 것을 보여줍니다. 설문은 분포와 자기개념 — 코호트가 얼마나 퍼져 있는지, 학생들이 자신을 어떻게 평가하는지 — 을 확립하지, 학습을 확립하지는 않습니다. 위의 수행 증거가 둘을 가르며, 57.5% 대 68.5% 파지 테스트에서 챗봇이 제거되자 사라진 0.54 SD 이득까지입니다. 따라서 자기보고 이득과 자기보고 예측 변수는 반대 방향으로 같은 주의를 필요로 합니다. 자기평가로 측정된 이득은 역량일 수도 자신감일 수도 있고, 같은 방식으로 측정된 예측 변수는 하나의 도구가 둘 다를 낳았기 때문에 결과를 추적할 수도 있습니다. 테스트는 설계가 학생이 하는 무언가를 바꾸는지입니다. 수정된 초안, 검증된 출처, 공개된 사용.

## 작문, 피드백, 그리고 무결성

[[writing-education|작문]]은 AI 사용이 가장 가시적이고 평가 계약이 가장 약한 곳입니다. 유창한 제출물에는 그 뒤의 과정에 대한 흔적이 없기 때문입니다.

- **[[ai-feedback-quality|AI 피드백]]은 에세이에서 교수자와 동등했고 관계에서는 졌습니다.** 1학년 작문자 312명에 걸쳐, 수정된 에세이 품질은 AI 피드백에서 d = 0.60, 교수자 피드백에서 d = 0.59로 올라 사전 설정 오차범위 내에서 동등했습니다. [[motivation|내재적 동기]]는 4.90 대 5.16으로, 지각된 관계성에 의해 매개된 d = 0.31 격차였습니다([[liu-ai-generated-teacher-feedback-writing-motivation-rct-2026|Liu and Shi, 2026]]).

- **과정 요구는 채택을 높이고 품질은 그대로 두었습니다.** 약 570명의 1학년 컴퓨팅 강좌에서, 자발적 채택은 3분의 2 부근에 머물다가 표시된 [[reflection|성찰]]과 공개 양식을 갖춘 AI 전 초안 워크플로가 그것을 93%로 끌어올렸습니다. 사전 작문을 통제하자 AI 사용은 에세이 품질을 예측하지 못했습니다([[shakil-scaffolding-genai-ethical-essay-2026|Shakil, 2026]]).

- **탐지 출력은 판단이 아니라 분류로 작동합니다.** Argus는 Purdue CS2 강좌의 6개 개설을 채점했습니다. 평균 H-점수는 2020년 1.1 대 2026년 11.9였고, 수동 검토 후 학생 584명 중 45.7%가 플래그되었습니다. 플래그된 학생들은 감독 시험에서 평균 61.9%로 73.5%와 대비되었고, 학생당 직원 검토 시간 중앙값은 1.5분이었습니다([[argus-academic-integrity-genai-2026|Racovan, 2026]]).

- **탐지기 오류는 판정을 자격 박탈합니다.** 비원어민 영어 작문자의 TOEFL 에세이 91건에 적용된 일곱 개 [[ai-detection|탐지기]]는 평균 61.22% 위양성률을 보였고, 97%가 적어도 하나에 의해 플래그되었습니다([[ragab-ai-integrity-verification-model-2026|Ragab, 2026]]). 그다음에 오는 것은 진급 지점에서의 지도 하 역량 평가로, 부담을 소프트웨어가 아니라 [[academic-integrity|학문적 진실성]] 정책으로 옮기는 것입니다.

## 1학년: 전환, 학사 상담, 지원

1학년 학생들은 학교에서 형성된 습관과, 그럴듯한 답에 의문을 제기할 위치가 거의 없이 도착합니다. 그들을 겨냥한 도구는 대부분 행정 일을 합니다.

- **습관은 회의보다 먼저 도착합니다.** 12세에서 25세 학생 1,598명에 걸쳐, 보고된 사용은 12세와 17세 사이 0-4 척도에서 1.24에서 1.77로 오른 반면 판단된 신뢰성은 움직이지 않았습니다. 대학에서는 사용이 평평해지고 번역 쪽으로 이동했습니다. 연구 과업에서의 강한 신중함은 4학년 23.3% 대 1학년 10.1%에 도달했습니다([[cuenca-rodriguez-genai-use-caution-trajectories-2026|Cuenca-Rodríguez, 2026]]).

- **검증된 자료가 필요한 학생들을 도왔습니다.** 1학년 경제학 강좌에서, AI가 생성하고 조교가 검증한 팟캐스트와 학습 가이드에 접근한 학생 170명은 50점 만점 시험에서 2.34점 더 높았습니다. 그 이득의 4분의 3이 하위 5분위에 있었고, 60% 미만 비율은 24.7포인트 떨어졌으며, 검증에는 학생당 직원 시간 1.8분이 들었습니다([[verified-study-materials-learning-gains-2026|Dang and Nguyen, 2026]]).

- **학사 상담 아웃리치는 성적이 아니라 마감을 움직입니다.** 두 개의 대규모 [[online-teaching-and-learning|온라인 강좌]]에서 텍스트 챗봇은 A나 B를 받는 비율을 4포인트, 튜터링 참석을 2포인트 높였으며, 학생 2,483명에 걸쳤습니다([[chatbot-outreach-course-performance-2026|Meyer et al., 2026]]). 8학기에 걸친 학생 8,708명에서 유사한 서비스는 등록을 34포인트 움직였고 GPA와 지속성은 그대로 두었습니다([[mata-sustaining-ai-enabled-student-support-2026|Mata, 2026]]).

- **조기경보 모형은 징계가 아니라 학사 상담의 것입니다.** 프로그래밍 학생 52명의 첫 8주 LMS 흔적은 이후 시험 중 위험 사건을 AUC 0.763으로 예측했습니다. 저자는 그 점수를 지원을 촉구하는 신호로 틀짓습니다([[akcapinar-ai-cheating-risk-lms-prediction-2026|Akçapınar, 2026]]).

## 연결

학부는 서로 다른 방법으로 연구되는 두 구간 사이에 있습니다. [[secondary-education|중등 교육]]은 의무 출석, 도구를 매개하는 성인, 배포 단위로서의 교실을 가정합니다. 학부 교수는 스스로 시간을 정하는 학습자를 가정하고 강좌를 단위로 취급합니다. [[higher-ed|고등 교육]]는 더 넓은 틀 — [[governance|AI 거버넌스]], [[educational-development|교수자 개발]], 조달, [[professions-education|전문 프로그램]] — 이며, 채점 정확도와 [[educational-policy-ai|기관 정책]]에 관한 증거의 대부분이 거기에 있습니다. [[graduate-education|대학원 교육]]은 작업의 단위를 수업에서 지도 하 연구로 옮기며, 그곳에서 질문은 판단이 됩니다. [[education-levels|교육의 수준]]가 구간 전체를 제시합니다.

## 실천을 위한 함의

**교수자를 위해**

- **도구가 아니라 상호작용을 가르치십시오.** 모델이 무엇을 틀리는지에 대한 단일 45분 세션이 오답을 정답으로 수정한 비율을 41.3%에서 69.3%로 높였습니다([[structured-genai-training-physics-problem-solving-rct-2026|Huang, 2026]]).
- **무보조 수행에 채점 비중을 두십시오.** 둘을 분리한 모든 설계는 지원된 산출물이 먼저 향상됨을 발견했습니다. 작업 하나를 AI 없이 채점하십시오.
- **도움 전에 시도를 요구하십시오.** Carnegie Mellon 증명 강좌의 시도 우선 인터페이스는 시험 페널티가 없었지만, 열린 챗봇은 있었습니다.

**교과 및 프로그램 리더를 위해**

- **강좌 챗봇을 [[pedagogy|교수적]] 개입으로 취급하십시오.** 같은 기술이 한 무작위 강좌에서는 측정 가능한 효과를 낳지 못했고 다른 강좌에서는 성적을 낮췄습니다.
- **검증 노동을 예산에 넣으십시오.** 검증된 학습 자료는 학생당 직원 시간 1.8분이 들었고 가장 약한 학생들 사이에서 가장 큰 이득을 낳았습니다.
- **규모화 전에 [[differential-effects-across-learner-groups|하위집단 효과]]를 모니터링하십시오.** 학생 2,379명 시험에서 첫 세대 대학생 격차가 가장 큰 해였고 강좌 평균에서는 보이지 않았습니다.

**연구자를 위해**

- **무보조 결과와 지연된 결과를 보고하십시오.** 그렇지 않으면 산출물 효과가 학습 효과로 읽힐 것입니다.
- AI 피드백이 교수자 피드백만큼 좋다고 주장할 때 **동등성 오차범위를 사전 지정하십시오.**

## 흔한 오해

- **"강좌 챗봇은 중립적 인프라다."** 학생 2,379명 시험에서 학생의 15%가 도구를 사용했고 성적은 0.37 SD 떨어졌으며 참여는 0.90 SD 떨어졌습니다.
- **"연습 점수가 높으면 학습이 더 많다."** ChatGPT 사용자는 CS1 연습에서 71.84% 대 29.85%를 득점한 반면 개념 이득은 집단 간 통계적으로 동일했습니다.
- **"탐지기가 무결성 사건을 해결할 수 있다."** 일곱 개 탐지기는 비원어민 영어 작문자의 에세이에서 평균 61.22% 위양성을 보였고, 97%가 적어도 하나에 의해 플래그되었습니다.
- **"매일 사용하면 [[ai-literacy|AI 리터러시]]를 가정할 수 있다."** 보고된 사용은 중등 학교 매년 오른 반면 판단된 신뢰성은 평평했고, 연구 과업에서의 신중함은 4학년에만 나타났습니다.

---
title: 자동화 편향
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
pedagogy: [metacognition]
ethics: [trust-calibration, automation-bias]
audience: [instructors, learners, administrators, software developers]
confidence: high
connected_faqs: [reducing-over-reliance, verify-ai-output]
translation_of: concepts/automation-bias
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
connected_concepts: [trust-calibration, bias-mitigation, cognitive-offloading, human-in-the-loop-ai, explainable-ai, learning-analytics, recommender-systems-and-learning-paths, automated-assessment, scaffolding, self-efficacy, ai-detection, remote-proctoring, ai-literacy]
connected_articles: [shi-human-ai-complementarity-safety-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, in-the-loop-educational-ai-learning-sciences-2026, factria-responsible-institutional-analytics-2026, ludia-udl-ai-thought-partner-2026, extended-minds-coupling-flexibility-2026, ground-truth-reliability-aied, polished-artifacts-fragile-engagement-2026, page-cognitive-partnership-cycle-human-ai-2026, eight-mode-ai-engagement-typology-2026, assessing-student-drive-framework-2025, sun-llm-nursing-education-professional-identity-2026, geoscience-field-learning-genai-2026, ahmadfard-interactive-oer-review-2026, alshahrani-health-sciences-ai-use-2026, ai-literacy-legal-translation-2026, morales-cevallos-ai-forensic-science-education-2026, rana-genai-design-thinking-2025, kim-overtrust-ai-literacy-2026, haiml-human-centered-ai-metacognitive-model-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, academic-erasure-complexity-ai-writing-2026, llm-fallacy-misattribution, surdilovic-diagnostic-deference-ai-faculty-2026, liu-teachers-detect-ai-factual-errors-2026, automation-bias-human-ai-review-2025, mason-framing-substitution-proxy-confidence-medical-2026]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **자동화 편향** — 사람들이 자동화된 권고를 자기 판단보다 더 신뢰하고, 이용 가능한 증거에 비추어 그것을 확인하지 않거나 못하는 양상입니다. 자동화된 결정의 인간 측면, 특히 누군가 그 결과를 검토할 것으로 기대되는 곳에 관한 것입니다.

> **종합:** 자동화 편향은 시스템이 옳을 때조차 AI 지원 결정을 틀리게 만드는 인간의 실패 양식입니다. 사람들은 같은 결론에 스스로 도달했다면 의심했을 자동화된 권고를 받아들이고, 그것을 반박했을 증거를 찾는 일을 그칩니다. 교육에서 결정적인 판단은 이미 여러 지점에서 자동화되어 있습니다 — 점수, 준비도 표시, 감독 판정, 정답 라벨, 힌트 — 따라서 편향은 그 산출물에 서명하는 사람에게 붙습니다. 지식베이스는 이것을 인격 특성이라기보다 워크플로의 속성으로 다룹니다: 검증이 선택 사항인 곳, 산출물이 유창한 곳, 확인하는 사람이 의심에 대가를 치르는 곳에서 나타납니다.

## 생각해 볼 질문들

- 교사가 알고리즘을 뒤집을 때, 그 뒤집기가 보통 검증입니다. 교사가 알고리즘이 자신보다 더 잘 안다고 믿을 때 그 검증은 어떻게 됩니까?
- 두 가지 실패가 가능합니다: 틀린 권고를 받아들이는 것과 옳은 권고를 거부하는 것. 여러분 기관의 절차는 어느 쪽을 잡아내며, 어느 쪽에 보상을 줍니까?
- 대시보드가 어떤 학생을 위험군으로 표시한다면, 그것에 동의하지 않으려면 무엇을 알아야 하며, 그 지식은 어디서 올까요?
- [[trust-calibration|신뢰 연구]]는 자신을 의심하는 사람들이 기계에 가장 의지한다고 예측합니다. 지식베이스가 학생들 사이에서 그 반대를 발견한다는 것은 무엇을 뜻합니까?
- AI가 [[feedback|피드백]]을 쓰고, 성적을 정하고, 개입을 초안할 때 누구의 판단이 밀려나는 것이며, [[human-in-the-loop-ai|루프 안의 인간]]에게는 실제로 개입할 기회가 있습니까, 아니면 형식적인 기회만 있습니까?

## 들어가며

학생과 [[teacher-role|교사]]는 이미 판단을 산출하는 시스템 곁에서 일합니다: 에세이 채점기, 참여도 [[visualization|대시보드]], 감독 탐지기, 라벨을 만들어 내는 주석 모형, 교습 힌트. 그러한 산출물은 각각 그것을 받아들일지 결정해야 하는 사람에게 도달하며, 자동화 편향은 그 사람이 검증하지 않고 실패하는 예측 가능한 방식을 가리킵니다. 이 페이지는 문제의 인간 쪽을 다룹니다. 모형 내부의 편향 — 치우친 훈련 데이터, 집단별로 고르지 않은 오류율 — 은 [[bias-mitigation|편향 완화]]에 기록되어 있습니다. 여기서 묻는 것은 모형이 말을 한 뒤에 무슨 일이 일어나는가입니다.

이 개념이 교육에서 중요한 이유는 루프 안의 인간이 좀처럼 전문가가 아니기 때문입니다. 학생에 관한 알고리즘 권고를 믿을지 결정하는 교사는 방에 다른 학생 서른 명이 있고 감사 기록도 없는 영역 전문가입니다. 에세이를 판단하기 전에 기계 점수를 보여 받은 평가자는 이력이 보이지 않는 숫자에 동의하지 말라는 요구를 받는 것입니다. 자동화 편향은 그런 처지가 왜 어려운지를 설명하며, "인간이 산출물을 검토한다"는 안전장치가 들리는 것보다 약한 이유이기도 합니다.

## 편향이란 무엇이며, 무엇이 아닌가

문헌은 두 가지 오류를 구분합니다. **누락**은 자동화 시스템이 마땅히 행동해야 했을 때 아무것도 하지 않았거나, 잡아내도록 되어 있던 사례를 놓친 것을 알아차리지 못하는 것입니다.

**작위**는 시스템이 잘못 산출한 행동이나 판단을 받아들이는 것입니다. 교육에서의 판본은 익숙한 것입니다: 좋은 점수를 받고 다시 읽히지 않은 에세이, 표시되었지만 면담되지 않은 학생, 확인 없이 따라간 힌트.

세 가지 인접 개념이 이것과 혼동되기 쉬우며, 지식베이스는 그것들을 구분합니다:

- [[trust-calibration|신뢰 보정]]은 시스템의 실제 신뢰도에 대한 한 사람의 의존 상태입니다. 자동화 편향은 잘못된 보정이 허용하는 특정한 오류로, 둘은 서로 다르게 측정됩니다.
- [[cognitive-offloading|인지적 전가]]는 정신적 작업을 도구에 위임하는 것입니다. 전가는 건전할 수 있고, 자동화 편향은 그 위임이 검토를 벗어날 때 일어나는 일입니다.
- 모형 쪽 편향은 시스템의 속성입니다. 자동화 편향은 상호작용의 속성이며, 모형이 완벽하게 정확해도 여전히 존재합니다.

이것을 생생하게 만드는 불일치는 자동화 편향에 기계의 오류가 필요 없다는 점입니다. [[geoscience-field-learning-genai-2026|생성형 AI에 관한 지구과학 고찰]]은 현장 학습에서 앵커링, 확증 편향, 자동화 편향 위에 세 가지 기제를 세웁니다 — 주의의 사전 구조화, 해석적 앵커링, 권위 이전 — 그리고 그중 어느 것도 산출물이 거짓일 것을 요구하지 않는다고 분명히 말합니다.

## 교육적 결정이 노출되는 이유

다섯 지점이 위험의 대부분을 지며, 각각 서명하는 사람이 다릅니다:

1. **채점과 피드백.** [[automated-assessment|자동 채점기]]와 글쓰기 분석기는 인간이 작품을 다시 읽지 않고도 받아들일 수 있는 숫자나 논평을 산출합니다.
2. **분석과 조기 경보.** [[learning-analytics|분석 대시보드]]는 클릭스트림과 제출 데이터로 참여와 위험을 추론한 뒤 그 추론을 표시로 제시합니다. [[recommender-systems-and-learning-paths|추천기]]는 더 나아가 학생이 다음에 무엇을 해야 할지 순위를 매깁니다.
3. **감독과 부정행위 탐지.** [[remote-proctoring|감독 시스템]]과 [[ai-detection|탐지 도구]]는 인간이 판정하는 의혹을 제기하며, 흔히 시간 압박 아래에서 그렇습니다.
4. **정답 그 자체.** 모형이 연구가 나중에 진실로 다루는 라벨을 주석할 때, 편향은 [[educational-measurement|측정]] 장치로 들어옵니다.
5. **학습자 대면 지원.** [[intelligent-tutoring|힌트]], 설명, 초안은 학생이 스스로 구성하는 대신 자료에 대한 설명을 받아들이도록 권합니다.

## 지식베이스가 보여 주는 것

### 점수와 권고에 따르는 교사들

기제에 대한 가장 분명한 서술은 교사 대상 연구에 있습니다. [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe 외(2026)]]는 수행과 완료 시간은 보지만 [[motivation|동기]], 학습 이력, 교실 역학은 보이지 않는 진단 시스템을 서술하며, 자동화 편향이 교사를 그 얇은 조각에 기초한 권고에 따르도록 밀 수 있다고 경고합니다. 그들의 해법은 더 나은 점수가 아니라 다른 태도입니다: 설명이 약한 곳에서는 교사가 AI를 쓰는 동안 학생이 어떻게 행동하는지에 대한 자기 관찰에 더 의지해야 한다는 것입니다.

가장 뾰족한 격차는 판단의 지점에 있습니다. [[human-in-the-loop-ai-scoring-national-assessment-2026|국가 평가 채점 연구(2026)]]는 평가자가 기계 점수를 검토하게 하며, 저자들은 검증되지 않은 기제를 직접 지목합니다: 판단 전에 AI 점수를 본 평가자가 그 점수에 앵커링되는지 아니면 그것에 따르는지는 측정되지 않았으며, 다음 단계로 눈가림 대 비눈가림 평가자 실험을 제안합니다. 따라서 그 설계의 인간 참여형 주장은 발견이 아니라 가정이며, 그것도 설계의 좋은 쪽 판본입니다.

이제 안전 감독 실험이 인접한 환경에서 그 측정을 제공합니다. 평가자 416명과 문항 3,957개에 걸쳐, 인간의 답보다 모형 후보를 먼저 제시하자 모형이 틀린 문항에서 평가자 정확도가 36.7%에서 20.6%로 떨어진 반면, 모형이 맞힌 문항에서는 정확도가 7.3포인트 올랐습니다([[shi-human-ai-complementarity-safety-2026|Shi 외, 2026]]). 평가자들은 전체적으로는 더 정확해졌지만 정작 잡아내야 할 오류는 덜 잡아내게 되었습니다. 이는 국가 평가 연구 저자들이 의심했던 그대로 편향이 작동하는 것입니다. 기계의 답이 틀을 설정하고, 인간은 그 안에서 조정합니다.

점수가 아니라 내용을 대상으로 한 교사 대상 판본도 이제 실행되었습니다. [[liu-teachers-detect-ai-factual-errors-2026|Liu 외(2026)]]는 303명의 초등 교사에게 심어 놓은 오류가 담긴 AI 답안 12개를 검토하게 했는데, 49.2%는 아무런 표시도 하지 않았으며, d′ = 0.287과 c = 1.105라는 값은 이것이 보지 못한 결과라기보다 표시하지 않은 결과임을 보여 줍니다.

### 분석 대시보드와 인간 참여형 주장

[[in-the-loop-educational-ai-learning-sciences-2026|루프 안의 교육 AI에 관한 학습과학 고찰(2026)]]은 이 패턴에 일반적 형태를 부여합니다: 대시보드는 클릭으로 참여를 추론하고, 자동 [[writing-education|글쓰기 피드백]]은 논증보다 표면적 특징을 우대하며, 조기 경보 신호등은 궤적을 미리 해석합니다. 자동화 편향은 그 각각을 심화하며, 이 고찰은 [[trust|신뢰]]를 안정된 태도가 아니라 투명성, 지각된 역량, 그리고 의미 있는 재정의 권리에 의해 형성되는 사회기술적 결과로 다룹니다.

지식베이스의 두 설계는 그것을 진지하게 받아들입니다. [[factria-responsible-institutional-analytics-2026|FACTRIA(2026)]]는 권고하기를 거부함으로써 인간을 루프 안에 둡니다: 네 가지 실제 분석 사례를 읽는 열한 명의 [[stakeholders|이해관계자]]를 대상으로 한 사고 구술 연구(Cohen's k = 0.76으로 코딩)에서 [[conversational-ai|챗봇]]은 해석을 지원하고 결정을 내리기를 명시적으로 거부했으며, 저자들은 자동화 편향과 무비판적 수용을 잔여 위험으로 지목합니다. [[ludia-udl-ai-thought-partner-2026|LUDIA(2026)]]는 모든 산출물을 교육자를 거치게 한 뒤, 그 안전장치가 보이는 것보다 약하다고 인정합니다. 형편없는 제안을 받아들일 가능성이 가장 큰 교육자가 바로 LUDIA가 [[universal-design-for-learning|보편적 학습 설계]]를 이해한다고 믿는 사람이기 때문입니다.

이것들을 묶는 개념적 요점은 [[extended-minds-coupling-flexibility-2026|확장된 마음의 결합-유연성 설명(2026)]]에서 나옵니다: 자동화 편향이 그것을 무력화한다면, 받아들이거나 거부할 형식적 기회만으로는 인간을 판단의 생산 안에 놓지 못합니다. 감독에는 개입할 실질적 기회가 필요하며, 아무도 누르지 않는 거부 버튼은 감독이 아닙니다.

### 정답과 LLM 주석

이 개념은 주석을 통해 연구 파이프라인에 도달합니다. [[ground-truth-reliability-aied|정답의 신뢰도 분석(2026)]]은 LLM을 주석자로 쓰는 위험을 나열합니다: 검증 없는 산출물의 과신, 모형이 자기 산출물을 평가하는 순환적 검증, 라벨이 기만적으로 일관된 채 잘못된 쪽으로 표류하는 조용한 성능 저하. 여기서 자동화 편향은 이후의 모든 측정이 그것에 비추어 채점되는 준거 기준을 오염시킵니다.

### 학습자와 인식론적 권위

학생에게 이 기제는 사고의 공로가 누구에게 돌아가는가에 관한 것입니다. [[polished-artifacts-fragile-engagement-2026|매끄러운 산출물에 관한 CSCL 분석(2026)]]은 사회인지적 줄기를 자동화 편향 — 상황이 정당화하는 것보다 AI에 더 큰 인식론적 역량을 부여하는 것 — 에 두고, 매끄러운 외부 산출물이 종결감을 유도하는 두 번째 줄기와 짝지웁니다. [[page-cognitive-partnership-cycle-human-ai-2026|인지적 파트너십 순환(2026)]]은 반복이 사고를 대체하게 만드는 네 가지 실패 양식 가운데 하나로 자동화 편향을 들며, [[cognitive-offloading|전가]], 이해의 착각, 재귀적 오류 증폭과 나란히 놓습니다. [[eight-mode-ai-engagement-typology-2026|참여 유형론(2026)]]은 그것을 여덟 가지 양식 중 하나로 다룹니다: 모형에게 문헌이 무엇을 말하는지 묻는 것은 오라클 행동이며, 그 특징적 위험은 답을 받아들이는 것입니다.

두 논문은 균형추가 규칙이 아니라 성향이라고 주장합니다. [[assessing-student-drive-framework-2025|Drive 프레임워크(2025)]]는 자동화 편향과 전가를 뒤따르는 [[deskilling|기술 위축]]에 대한 인지적 안전장치로 능동적 [[agency|인간 행위성]]을 제안합니다. [[sun-llm-nursing-education-professional-identity-2026|간호학 고찰(2026)]]은 47개국 489편의 연구를 Benner의 기술 습득, [[cognitive-load-theory|인지 부하 이론]], 자동화 편향, Wenger의 정체성 형성을 통해 읽으며, 같은 도구가 역량에 부수적인 작업을 대체하는지 아니면 역량을 구성하는 작업을 대체하는지에 따라 돕기도 하고 해치기도 한다고 결론짓습니다.

### 편향이 측정되지 않고 위험으로만 언급될 때

지식베이스의 상당 부분은 자동화 편향을 검증 없이 위협 모형에 나열하며, 이 구분은 이 개념이 얼마만큼의 무게를 실을 수 있는지에 중요합니다. [[ahmadfard-interactive-oer-review-2026|상호작용형 OER 고찰(2026)]]은 [[learners|학습자]]와 교사의 행위성을 침식하는 되풀이되는 위험 가운데 하나로 그것을 포함시키되, 측정하지 않고 나열합니다. [[alshahrani-health-sciences-ai-use-2026|보건과학 설문(2026)]]은 310명 학생의 [[ethics|윤리적]] 우려를 자동화 편향을 명시적으로 다루는 [[professional-training|전문 훈련]]의 근거로 읽습니다. [[ai-literacy-legal-translation-2026|법률 번역 연구(2026)]]는 오역을 놓치기 쉽게 만드는 자동화 편향과 품질 착각 압력을 지목하며, 교정과 검증을 채점되는 기술로 가르칠 것을 요구합니다. [[morales-cevallos-ai-forensic-science-education-2026|법과학 고찰(2026)]]은 포함된 연구들에서 자동화 편향이 기록되어 있음을 발견하고, 보고된 실패로 구성한 사례 기반 연습을 제안합니다. [[rana-genai-design-thinking-2025|디자인 사고 연구(2025)]]는 그것을 설계 요건으로 바꿉니다: 인간 판단을 중심에 두는 [[scaffolding|비계]]가 전가와 자동화 편향을 모두 막습니다.

또 다른 편향은 사용자가 아니라 산출물에 있습니다. 에콰도르 에스메랄다스에서 교육 및 지역사회 활동가 90명은 이미지 도구가 아프리카계 에콰도르인 참가자의 피부색, 머리카락 질감, 얼굴 특징을 바꾼다고 서술했으며, 한 사람은 그것을 “디지털일지라도 일종의 인종주의”라고 불렀습니다 — 어떤 정확도 지표도 포착하지 못하는 재현의 해악입니다([[medranda-morales-ethnoeducation-ai-literacy-ecuador-2026|Medranda Morales & García Iturralde, 2026]]).

치의학 교육 실험은 동일한 권고에 붙은 출처 레이블만 조작했는데, AI 귀속과 교수진 귀속 조건에서 수용과 수정 비율이 비슷했으며, 추정치가 동등성을 확립하기에는 너무 정밀하지 못했습니다([[surdilovic-diagnostic-deference-ai-faculty-2026|Surdilovic 외(2026)]]).

[[automation-bias-human-ai-review-2025|Romeo와 Conti(2025)]]는 이 구성개념이 하나의 오류로 다루어져 왔으나 실제로는 두 가지라고 주장합니다. 작위 오류는 잘못된 조언을 받아들이는 것이고, 부작위 오류는 시스템이 침묵할 때 행동하지 않는 것입니다. 35개 연구에 걸쳐 전문성은 작위 오류를 줄였으나 부작위 오류는 그대로 두었고 — 방사선과 의사 27명을 대상으로 한 한 연구에서 거짓 경보 수용률은 79.7%에서 19.8%로 떨어졌습니다 — 사용자들은 AI의 누락을 거짓 경보보다 덜 쉽게 탐지했으며, 이것이 설명이 첫 번째는 고칠 수 있지만 두 번째에는 닿지 못하는 이유입니다.

## 증거가 얇거나, 혼재하거나, 뒤집히는 곳

**실패한 예측.** 자동화 편향 문헌은 자기 판단을 의심하는 사람이 기계에 가장 의지한다고 예측하므로, 낮은 [[self-efficacy|자기효능감]]은 높은 과신을 낳아야 합니다. [[kim-overtrust-ai-literacy-2026|과신 연구(2026)]]는 반대 부호를 발견했습니다: 자신감 있는 학생이 [[generative-ai|생성형 AI]]를 더 일찍 받아들이고, 긍정적 경험을 축적하고, 그 도구를 더 신뢰했습니다. 이 설계는 횡단적이어서 어떤 순서도 확립할 수 없으며 저자들도 그렇게 여러 번 말하므로, 이 발견이 기제를 뒤집지는 않습니다. 다만 교실 판본이 실험실 판본이 예측하는 방향으로 작동하지 않을 수 있음을 보여 줍니다.

**결정적 실험이 빠져 있습니다.** 지식베이스 어디에서도 기계 점수에 의한 앵커링을 분리해 낼 눈가림 대 비눈가림 채점 비교가 수행되지 않았으므로, 채점에서의 인간 참여형 안전장치는 그럴듯함에 기대고 있습니다. 대시보드도 마찬가지입니다: 연구들은 교사에게 무엇이 보이는지를 서술할 뿐, 그 때문에 교사가 무엇을 다르게 하는지는 좀처럼 다루지 않습니다.

**개념적 주장이 측정보다 많습니다.** [[haiml-human-centered-ai-metacognitive-model-2026|HAIML 모형(2026)]]은 자동화 편향 연구 위에 틀 짓기를 세우며, 그것을 검증하기보다 가르치기 위한 프레임워크를 제시합니다. 인지적 파트너십 순환은 여섯 가지 명제와 연구 의제를 제시합니다. 둘 다 설계에는 유용하지만, 어느 것도 교육에서 이 현상의 크기에 대한 증거는 아닙니다.

**이해관계 논증이 가장 강한 부분입니다.** 이 에세이들은 기제를 기관적 결과에 묶습니다: [[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz와 Castro Samayoa(2026)]]는 자동화 편향을 비판적 시민성의 실천을 침식하는 세 기제 중 하나로 지목하고, [[academic-erasure-complexity-ai-writing-2026|AI 사용을 기관이 단속하는 방식에 관한 분석(2026)]]은 그것을 [[educational-policy-ai|AI 정책]] 집행의 정동 노동과 연결합니다. [[llm-fallacy-misattribution|LLM 오류의 분석]]은 가장 깔끔한 인접 구분을 제공합니다: 자동화 편향은 결정 중 시스템에 대한 과의존에 관한 것이고, 그 주제는 산출물이 자기 역량이었다는 사용자의 인식입니다.

## 실천을 위한 함의

- **검증을 값싸고 눈먼 것으로 만들어라.** 기계의 판단을 보여 주기 전에 인간의 판단을 기록하거나, 평가가 들어올 때까지 점수를 보류하라. 눈가림은 지식베이스가 계속 제안하면서도 검증하지 않은 개입이다.
- **시스템이 무엇을 볼 수 있었는지 공개하라.** 완료 시간만으로 만들어진 권고는 그렇다고 말해야 한다; 교사는 입력이 얇다는 것을 알면 얇은 입력을 할인할 수 있다.
- **거부 버튼을 감독으로 세지 마라.** 한 사람이 그것을 누르려면 무엇이 참이어야 하는지, 그리고 그 절차가 무엇에 보상을 주는지 물어라.
- **검증을 채점되는 기술로 가르쳐라.** 교정, 재계산, 출처 확인은 정책 문단이 아니라 [[curriculum-design|교육과정]]에 속한다.
- **구성적 작업을 보호하라.** 간호학 증거는 지켜야 할 경계가 "AI 없는 과제"가 아니라 전문성이 형성되는 과제라고 시사한다.

## 흔한 오해

- **"AI가 틀릴 때만 문제다."** 그것은 AI가 옳고 인간이 검증을 멈출 때 가장 깔끔하게 작동합니다; 현장 연구의 기제들은 거짓 산출물을 필요로 하지 않습니다.
- **"낮은 신뢰나 높은 신뢰와 같은 것이다."** 보정은 상태이고, 자동화 편향은 잘못 보정된 워크플로가 허용하는 오류입니다. 과소 신뢰는 그 나름의 실패를 낳습니다 — 좋은 권고를 거부하는 것입니다.
- **"인간이 루프에 있으면 해결된다."** 루프는 개입 기회만큼만 좋으며, 채점 연구들은 앵커링을 측정하지 않았습니다.
- **"학생 문제다."** 교사, 평가자, 주석자, [[administrator|관리자]]가 지식베이스가 서술하는 모든 설계에서 서명자입니다.
- **"더 나은 훈련이 없애는 성격 결함이다."** 훈련은 도움이 되지만, 같은 사람도 검증이 값싼지, 산출물이 유창한지, 불일치에 비용이 따르는지에 따라 다르게 행동합니다.

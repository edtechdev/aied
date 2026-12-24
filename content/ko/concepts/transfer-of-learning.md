---
title: 학습의 전이
created: "2026-05-07T18:02:28-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
translation_of: concepts/transfer-of-learning
source_updated: "2026-12-16T03:20:22-05:00"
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
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **학습의 전이** — 한 맥락(예: AI 도구와의 연습)에서 습득한 지식이나 기술이 다른 맥락(예: 도구 없이 독립적으로 수행하는 것)에서 지속되고 적용되는 정도입니다. [[ai-education|AI in education]]에서 전이는 핵심 미해결 질문입니다: 학생들이 AI 도구와 *함께* 보여주는 수행 능력 향상이 그들 *없이* 입증할 수 있는 지속 가능한 학습으로 번역되는지 여부입니다.

## 생각해 볼 질문들

- 놀라운 패턴이 하나 있습니다: 학생들은 AI 지원 작업에서 종종 즉각적인 향상을 보이지만, AI가 제거되면 그 향상은 사라지거나 — 심지어 역전될 수도 — 있습니다. 설명을 읽기 전에, 순간에 분명히 도움이 되는 도구가 왜 결국 학생을 그것 없이는 더 나쁘게 남길 수 있다고 생각하시나요?
- 튜터, 계산기, 또는 보조 도구와 함께 배운 것을 기억한 뒤 혼자 해야 했던 적을 떠올려 보십시오. 그 기술이 이어졌나요, 아니면 보조 도구에 의존하고 있다고 느꼈나요? 잘 전이된 경험과 그렇지 않은 경험의 차이는 무엇이었나요?
- 흔한 직관은 '연습은 연습이다' — 도움을 받아 작업을 수행하는 것이 혼자 수행하는 것과 같은 기술을 구축한다는 것입니다. 특히 그 도움이 당신을 이끌어주기보다 추론을 완성해주는 AI일 때, 그 직관이 어디에서 오도할 수 있을까요?
- 구분은 기술을 '함께' 사용하는 것의 효과와 그것의 '결과로서 생기는' 효과 사이에 있습니다 — 도구를 사용하는 동안 더 잘 수행하는 것 대 도구 없이 더 유능해지는 것. 만약 당신이 교수자, 설계자, 또는 학생이라면, 이 둘 중 어느 쪽이 당신의 진짜 목표이며, 그것을 달성했다는 것을 어떻게 알 수 있을까요?
- 증거는 당신이 위임하는 인지 작업의 양이 중요하다고 제안합니다: 문법 같은 표면 작업을 오프로드하는 것이 깊은 추론과 구조를 오프로드하는 것보다 전이를 덜 해칩니다. AI를 과제에 마지막으로 사용했을 때를 생각해 보십시오. 당신은 어떤 '층'을 위임했으며, 당신의 선택은 당신이 무엇을 유지할지에 대해 무엇을 예측합니까?
- 여러 조건이 긍정적 전이를 지원할 수 있습니다 — [[pedagogy|교수법적]] [[guardrails|가드레일]], 지원의 페이딩, 학습자 준비 상태로의 보정. 만약 당신이 AI 학습 도구를 설계한다면(또는 그 사용자라면), 사용 중의 향상이 그것 없이의 지속 가능한 능력이 되도록 무엇을 고집하겠습니까?

## 들어가며

학습의 전이는 교육 [[research-methods-aied|연구]]의 기초적 관심사이며, AI 도구가 그것을 긴박하게 만들었습니다. AI in education 연구 전반에 문서화된 결정적 경험적 패턴은 **전이 역설**입니다: AI를 사용하는 학생들은 AI가 사용 가능한 작업에서 전형적으로 즉각적이고 측정 가능한 향상을 보이지만, AI가 제거되고 학생들이 독립적으로 이해를 입증해야 할 때 그 향상은 종종 지속되지 못하거나 — 심지어 역전됩니다. 이 패턴은 [[cognitive-offloading|과잉 의존(Over-Reliance)]], 인지 부하 이론, 그리고 [[metacognition|메타인지]]을 작용하는 메커니즘으로 연루시키며, [[intelligent-tutoring|AI 튜터링]] 설계에 대한 논쟁에 직접 연결됩니다.

준비 상태는 전이가 아닙니다: AI 지원 말하기 연습은 말하기 [[anxiety-and-stress|불안]] 감소와 인간과의 의사소통 의지 증가와 연관되었으나, 두 연구 모두 인간의 말하기를 관찰하지 않아, AI 리허설에서 인간 의사소통 능력으로 가는 경로는 검증되지 않은 교수법적 제안으로 남아 있습니다([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### 전이 역설

AI를 사용하는 학생들은 AI가 사용 가능한 작업에서 **즉각적이고 측정 가능한 향상**을 보입니다. 그러나 AI가 제거되면:

- 효과가 **혼재되거나 부정적**이 됩니다
- 향상은 종종 평가되지 않는 환경으로 **전이되지 못합니다**
- 학생들은 독립적 추론을 희생하면서 **도구에 의존**하게 될 수 있습니다

[[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]] 검토에 종합된 근거 자료는 영역 전반에 걸쳐 일관됩니다:

| 연구 | 맥락 | 즉각적 효과 | 전이 효과 | 메커니즘 |
|---|---|---|---|---|
| Bastani et al. (2025) | [[secondary-education|고등학교]] 수학 | 더 높은 연습 성적 | 폐쇄형 기말고사에서 **약 17% 더 나쁨** | 범용 챗봇이 작업을 수행함 |
| Chen et al. (2025) | [[cs-education|프로그래밍]] 과제 | 더 높은 과제 점수 | 비지원 시험에서 **향상 없음** | [[llm|대규모 언어 모델]]-Tutor가 학생을 위해 문제를 풀었음 |
| Lehmann et al. (2025) | 프로그래밍 | 더 많은 주제를 다룸 | **이해를 해침**; 격차 확대 | 낮은 사전 지식 학습자를 위한 범용 AI |
| Stadler et al. (2024) | 학술 연구 | 더 빠른 작업 완료 | 검색 대비 **낮은 품질의 추론** | 감소된 인지적 [[student-engagement|참여]] |
| Kosmyna et al. (2025) | 에세이 쓰기 | 더 높은 에세이 품질 | **83%가 자신의 인용을 회상하지 못함** | 저자 권위의 외주화 |

다섯 연구 모두 범용 AI가 개입일 때 **부정적이거나 무의미한 전이** 패턴을 보여줍니다.

### 전이를 저해하는 메커니즘

**메타인지적 대체(metacognitive displacement).** AI가 추론을 완성하면 학생들이 자신의 이해를 모니터링하고 전략을 선택할 기회가 줄어듭니다. AI를 사용한 학생들은 질문을 받았을 때 답을 설명하는 능력이 더 낮았습니다. 이것은 자기 모니터링에 관한 [[metacognition|메타인지]] 연구와 [[vibe-compiler-metacognition-genai-agency-2026|구조화된 과정이 메타인지적 능력을 높이는 반면 원시 LLM 보조 도구는 그렇지 않다는 증거]]에 연결됩니다.

**본유 부하 억제(germane load suppression).** 범용 AI는 외재적(주의를 분산시키는) 인지 부하뿐 아니라 *본유(germane)* 부하 — 지속 가능한 지식을 부호화하는 생산적 정신 노력 — 도 감소시킵니다. 더 쉬운 연습은 더 좋게 느껴지지만 더 약한 흔적을 남깁니다. [[cognitive-load-theory|인지 부하 이론]]과 [[stanford-evidence-base-ai-k12-2026|튜터링 특화 AI 대 범용 AI]]의 구분을 참조하십시오.

**과잉 의존 / 전문성 역전.** 답을 받은 초보자는 스키마를 구축하지 않습니다. 범용 AI는 답을 제공합니다; 효과적인 튜터링은 구조화된 안내를 제공합니다. 초보자가 전문가 수준의 지름길을 받으면 학습이 방해됩니다 — [[desirable-difficulties|바람직한 어려움]] 원칙의 역전입니다.

**도구 의존적 수행.** 학생들은 영역 일반화를 구축하기보다 AI 도구의 특정 가능성([[prompt-engineering|프롬프트 엔지니어링]], 생성된 코드 구조에 대한 의존)에 최적화할 수 있습니다 — 생산적으로 느껴지지만 지속 가능한 학습을 대체하는 [[cognitive-offloading-speedup-illusion|인지적 오프로딩]]의 한 형태입니다.

보호된 교실 역시 잘못된 습관을 가르칠 수 있습니다: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]]은 규칙이 사전에 고정된 [[simulation|시뮬레이션]]이 불확실성을 걸러내고 규칙 따르기를 강화하므로, 그 안에서 형성된 의사결정 습관은 학생들이 실제 환경에서 경쟁하는 이해관계와 불완전한 정보를 만날 때 인지적 부담이 될 수 있다고 경고합니다.
**층 민감적 오프로딩과 전이.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]]는 Salomon, Perkins & Globerson의 "기술과 함께하는 효과 대 기술의 결과로서 생기는 효과" 구분을 [[generative-ai|GenAI]] 지원 글쓰기에서 직접 검증합니다: 8주 준실험에서 개방적 AI 협업은 지원된 글쓰기 수행을 극대화했지만 AI 없는 독립적 근전이(near-transfer) 결과는 *가장 낮았고*, 성찰을 동반한 제한적 지원은 독립적 능력을 보존했습니다. 더 깊은 오프로딩 층(추론, 구조)은 표면 층(문법)보다 더 나쁜 전이를 예측했습니다. 이것은 AI의 *함께하는* 지원 하의 수행 향상이 *결과로서*의 독립적 수행으로 전이되지 않는다는 직접적인 교실 증거이며 — 위임의 깊이가 AI 사용 여부뿐 아니라 전이를 형성한다는 증거입니다.

[[physics-education|물리학]]에서 온 보완적이나 다소 교란된 사례: Ruhr University Bochum의 입문 핵물리학과 입자물리학 과정 재설계([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]])에서 학생들은 AI 도움으로 협업적이고 자료가 풍부한 연구 문제를 성공적으로 완료했습니다. 그러나 동일한 학생들은 전통적인 무보조 서술 시험에서 80점 만점에 평균 20.6점을 기록했고, 여러 진지한 시도가 표준 계산을 완료하지 못했습니다. 저자들은 이것을 지원된 수행이 촉발되지 않은 수행으로 자동 전이되지 않는다는 증거로 읽으며, 그들의 해결책은 의도적인 설계입니다: 서술 시험을 유일한 성적 결정 요인으로 만들고, 수업 시간이 준비된 토론이 되도록 튜토리얼 문제를 미리 공개하고, 탐색적 AI 허용 작업 주변에 선수 준비, [[worked-examples|풀이 제시된 예시]], 통합을 추가하는 것입니다.

그 거울상이 [[deskilling|탈숙련]]입니다 — 능력이 아예 형성되지 않거나 쓰이지 않아 사라지는 경우입니다.

## 긍정적 전이를 지원하는 조건들

제한된 증거는 다음의 경우 전이가 가능하다고 제안합니다:

- **교수법적 가드레일이 존재할 때** — 단계별 힌트, [[misconceptions|오개념]] 타겟팅, [[socratic-method|소크라테스식 질문]](Bastani et al., 2025 튜터링 변형)
- **전통적 전략이 보존될 때** — 노트 필기가 AI 사용과 짝지어지면 유지가 향상되었습니다(Kreijkes et al., 2026)
- **AI가 [[formative-assessment|형성적]]이지 [[summative-assessment|총괄적]]이지 않은 연습에 사용될 때** — 학습 중 스캐폴딩, 평가 중이 아니라
- **연습 형식이 전이되는 지식과 일치할 때.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]]는 인출 연습 향상이 익숙하지 않은 문제로 전이되는 데 종종 실패하며 — 절차에 대한 기억을 강화할 뿐 새로운 맥락에서의 사용을 가능하게 하지 않는다고 — 발견하고, 새로운 적용으로의 지속 가능한 일반화에는 기술 귀납을 지원하는 풀이 제시된 예시와 연습의 짝짓기가 필요하다고 합니다. 따라서 최적의 예시-문제 비율은 내용이 문자 그대로의 사실인지 일반화 가능한 기술인지에 달려 있습니다.
- **학습자의 전문성이 보정될 때** — 도구가 완전한 지원으로 기본 설정하기보다 준비 상태에 맞춰 지원을 조정합니다
- **학습과 지원을 구분하는 기준으로서의 전이.** [[yan-agentivism-learning-theory-ai-2026|Yan과 Gašević (2026)]]은 축소된 지원 하의 전이를 중심으로 인간-AI 학습 이론을 구축합니다: 지원된 수행은 지원이 철회된 뒤에도 능력이 지속될 때만 학습으로 간주되며, 이는 전이를 여러 결과 중 하나가 아니라 검증으로 만듭니다. 그들의 명제는 방향적입니다: AI 지원 작업 중 출처 확인이나 정당화를 요구하면 지연된 수행이 향상되어야 하며, 재구성 없는 반복적 저마찰 위임은 학습자의 자기 능력에 대한 보정을 약화시켜야 한다는 것입니다.
- **안내가 작업과 같은 장소에 있을 때.** 위 표의 부정적 전이 패턴과 대조적으로, 36명 비교 실험에서 [[educational-robotics|책상 로봇]]의 도움을 받은 [[learners|학습자]]는 도움이 철회된 뒤에도 10점 만점에 7.0점을 유지한 반면, ChatGPT 지원 학습자들은 4.4/10으로 떨어져 단기 전이 점수가 60% 더 높았습니다([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). 이 결과는 작업 후 약 35분에 측정된 단기 전이로, 지연된 유지 검사가 없으며, 한 캠퍼스의 36명 참가자입니다.

이것은 교수법적 가드레일을 갖춘 튜터링 특화 도구가 범용 [[conversational-ai|챗봇]]보다 능가한다는 [[intelligent-tutoring|AI 튜터링]] 연구, 그리고 능력이 성장함에 따라 지원을 페이딩하는 것에 관한 [[scaffolding|스캐폴딩]] 원칙과 일치합니다.

### 미해결 질문들

시간 규모 질문에는 이제 형식화가 있습니다. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]]는 지원이 철회된 뒤의 구간을 인지적 세척(cognitive washout)이라고 명명하고, 네 가지 후보 결과를 제시합니다. 탄성적 반등, 부분적 정체, 잠재적 비계, 그리고 과잉 회복입니다. 이 논문은 가역성이 심각도를 결정한다고 주장하며, 그것을 측정하기 위한 사전 등록 가능한 3군 22주 프로토콜을 제안합니다. 위의 연구들은 지원이 끝난 뒤 몇 시간 시점의 전이를 시험했으므로, 그 이후의 몇 주는 이 페이지의 첫 번째 미해결 질문 가운데 진정으로 측정되지 않은 부분으로 남아 있습니다.

1. **시간 규모:** 전이가 몇 주/몇 달의 사용에 따라 향상됩니까, 아니면 의존이 깊어집니까?
2. **영역 차이:** 잘 구조화된 영역(수학) 대 잘 구조화되지 않은 영역(글쓰기)에서 전이가 더 좋습니까?
3. **개인차:** 높은 [[prior-knowledge|사전 지식]] 학생들이 초보자보다 전이 손실을 덜 겪습니까?
4. **기술 교정:** 명시적인 "AI 제외" 연습 세션이 도구 의존을 역전시킬 수 있습니까?

위의 연구들만의 문제가 아닙니다. GenAI 보조 [[writing-education|학술 글쓰기]]에 관한 ESL/EFL 연구 41편을 검토한 결과, 성찰적 이득이 지속되는지를 지연 사후 시험으로 확인한 연구는 Tekir 하나였고, 도구를 철회한 뒤에도 이득이 남는다는 것을 입증한 연구는 없었습니다. 포함된 다른 어떤 연구도 모형이 사라진 뒤 같은 필자에게 돌아가지 않으므로, 이 영역에서 철회 이후 구간은 얇게 측정된 것이 아니라 측정되지 않은 것입니다([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo and Ithindi, 2026]]).

**도구를 철회하면 과제가 아니라 조건이 바뀌므로, 같은 과제 재검사는 전이가 아니라 독립성을 측정합니다.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]]는 AI 매개 학습을 잔여 역량으로 채점할 것을 제안합니다. AI를 제거한 뒤의 독립적 수행을 기준선에 비추어, 네 수준 중 하나로 보고하는 것입니다. 엄격한 의미의 전이는 바깥쪽 두 수준인 근전이와 원전이뿐이며, 처음 두 수준은 철회와 지연을 시험합니다. 같은 회계는 의존을 측정 가능한 것으로 만듭니다. 두 학습자가 같은 보조–독립 하락을 보이면서도 한 명이 무보조 측정에서 훨씬 더 많은 것을 얻었을 수 있기 때문입니다. 이것은 자료가 없는 이론 논문이며, 그 기여는 어떤 프로그램이 잔여 역량을 낳는다는 증거가 아니라 회계 방식입니다.

언어를 가로지르는 전이는 기록에서 가장 빈약한 형태입니다. 사우디아라비아에서 진행된 15주 [[english-education|EAP]] 연구에서, 논증 전략이 아랍어로 옮겨 갔다는 주장은 부호화된 [[reflection|성찰]] 330건 가운데 18건의 [[self-report-measures|자기보고]] 구절에 기대고 있었고, 그것을 확인할 제1언어 논증 과제는 실행되지 않았습니다. 증거를 제공한 동일한 로그가 성찰하라는 지시도 제공했습니다. 자기보고 전이는 학습자가 자신이 무엇을 했다고 믿는지에 대한 진술이며, 일반화와 학생이 성찰이 무엇을 담아야 하는지를 배우는 것을 구별하지 못합니다([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**점수를 높이는 보조는 그것이 제거된 뒤에도 살아남지 못할 수 있습니다.** [[wan-ai-radiology-education-meta-analysis-2026|Wan 등 (2026)]]은 AI 지원 영상의학 교육의 무작위 시험 23건을 통합하여 단기 시험 수행에서 큰 이득을 발견했지만(g = 0.96, 95% CI 0.75–1.16), 도구 없이 판독을 평가한 시험은 학습자 252명이 참여한 네 건뿐이었고 그것들은 통합하기에 너무 이질적이었습니다(I² = 89.5%; 예측 구간 −0.60에서 3.07). 저자들은 유지와 무보조 전이를 이 분야가 아직 측정하지 않은 결과라고 지목합니다.

### 관련 개념들과의 연결

학습의 전이는 [[metacognition|메타인지]](이해의 자기 모니터링), 인지 부하 이론(본유 대 외재적 부하), [[desirable-difficulties|바람직한 어려움]](생산적 투쟁), [[scaffolding|스캐폴딩]](지원의 페이딩), [[cognitive-offloading|과잉 의존(Over-Reliance)]](도구 의존), 그리고 [[sociocultural-learning|사회문화적 학습]](범용 AI가 학생을 위해 작업을 완성함으로써 ZPD 바깥에서 작동함)에 연결됩니다. 이것은 지원된 수행과 진정한 학습 사이의 다리입니다 — [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]]과 [[intelligent-tutoring|AI 튜터링]] 효과성의 핵심 질문 사이의 구분입니다.

**두 번째 AI 없는 시험은 검토가 아니라 교실 연구에서 나옵니다.** [[error-based-instruction-challenge-ai-stem-2026|Agastine과 Badhri Narayanaa (2026)]]는 미리 배정된 물리 교실 12곳에서 AI를 제거한 지연 전이를 측정했습니다. 학생 480명 중 459명이 AI 없는 시험을 완료했고, 오류 비평 조건은 어느 단일 교실을 제외해도 유지되는 교실 수준 우위를 보였습니다. 이 설계는 무작위가 아니므로 추정치는 기준선 조정과 교실 수준 모형화에 기대지만, 오류 비평 작업이 도구를 넘어 전이되는지를 시험한 몇 안 되는 시도 중 하나입니다.

## 실천을 위한 함의

강사는 무보조 과제를 나중에 덧붙이는 것이 아니라 강좌의 채점 요소로 만들 수 있습니다. 서술 시험을 유일한 성적 결정 요인으로 만든 물리학 강좌가 그 설계 선택이며, 지원된 작업이 스스로 촉발되지 않은 계산으로 이어지지 않았기 때문입니다.

평가 설계자는 모든 핵심 과제의 도구 없는 판을 두고 따로 채점할 수 있습니다. 철회 후 재시험이 전이가 아니라 독립성을 측정하기 때문입니다. 근전이와 원전이, 지연, 단순 철회는 학생이 무엇을 유지했는지에 관한 서로 다른 주장입니다.

교수 설계자는 연습 순서 안에서 도구가 할 수 있는 일의 범위를 정할 수 있습니다. 학습자가 문법 검사와 힌트를 요청하되 도구는 추론과 구조에서 물러나게 두십시오. 작문 연구에서 위임의 깊이가 더 나쁜 독립성과 함께 움직였기 때문입니다.

교사 교육자는 학생의 자기 모니터링을 명시적인 교수 대상으로 만들 수 있습니다. 밀려난 메타인지가 그 쇠퇴 뒤의 이름 붙은 메커니즘이기 때문입니다. 도구를 참조하기 전에 답을 재구성하게 하는 것은 지원된 작업이 제거하는 모니터링을 연습시킵니다.

연구자는 도구가 있는 상태에서 취한 점수에서 멈추지 않고 지연 사후 시험과 철회 간격을 설계할 수 있습니다. 작문 검토에서, 포함된 어떤 연구도 모형이 사라진 뒤 같은 필자에게 돌아가지 않았습니다.

## 흔한 오해

**"AI 지원 과제에서의 성과 상승은 전이 가능한 학습을 보여 준다."** 증거가 발견하는 것은 정반대 양상입니다. 여기서 종합한 다섯 연구 **모두**가 일반 목적 AI가 개입일 때 **부정적이거나 영에 가까운 전이**를 보고했습니다. 연습 성적이 더 높았던 고등학교 [[math-education|수학]] 학생들은 폐쇄형 기말고사에서 **약 17% 더 나쁜** 점수를 받았고, 에세이 작성 연구에서는 **83%가 자신이 인용한 문장을 기억하지 못했습니다**. 즉각적인 지원 수행은 이용 가능한 측정치 가운데 전이 가능성이 가장 낮은 것입니다.

**"학생이 AI와 함께 할 수 있다면, 그 학생은 할 수 있는 것이다."** 그것은 실패가 없음을 뜻하는 것이 아니라 실패의 정의 자체입니다. 전이는 지원이 제거된 뒤에도 역량이 남아 있을 것을 요구하는데, 제거를 시험한 연구들은 그 역량이 도구 안에 있었음을 발견합니다. 추론이 다른 곳에서 수행되는 동안 산출물만 만들어 낼 수 있는 학습자는 다른 기술, 즉 도구 조작을 훈련받은 것입니다.

**"전이는 더 유능한 모델에서 나온다."** 전이는 그것을 낳는 조건에서 나옵니다. 연습의 일반성, 맥락의 변동성, 그리고 학습자가 추론을 스스로 생성한 정도입니다. 모델의 역량은 지원 수행의 상한을 높일 뿐, 모델이 사라진 뒤에 남는 것에는 특별히 기여하지 않습니다.

**"안내는 항상 전이를 돕기 때문에 많을수록 좋다."** 추론을 대신 수행하는 안내는 전이가 의존하는 과정을 대체합니다. 구분은 학습자가 다음 단계를 계속 생성하도록 돕는 도움과 그것을 대신 생성하는 도움 사이에 있으며, 전이의 편에 서는 것은 오직 전자입니다.

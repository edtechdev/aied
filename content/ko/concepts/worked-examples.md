---
title: "풀이 예시"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_faqs: [when-should-an-ai-tutor-help]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
created: "2026-11-28T18:50:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
translation_of: concepts/worked-examples
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **풀이 예시** — [[learners|학습자]]가 유사한 문제를 도움 없이 시도하기 전에 공부하는, 완전히 또는 부분적으로 풀이된 문제입니다. 교수적 주장은 초심자가 문제 진술을 해결 경로로 옮기는 데 작업 기억을 쓰는데, 예시가 그 경로를 보여 주면 노력이 그것을 찾는 데가 아니라 그것을 이해하는 데 쓰인다는 것입니다. 이 주장은 주로 관련 [[prior-knowledge|사전 지식]]이 없는 학습자에게, 그리고 사실보다 기술에 대해 성립하며, 그래서 풀이 예시는 교수의 기본 상비품이라기보다 예정된 비계로 작동할 때 더 잘 작동합니다.

## 생각해 볼 질문들

- 칠판에 풀이를 보여 줄 때, 교수자가 보여 주는 동안 학생들은 무엇을 하고 있어야 합니까? 그 활동을 지목할 수 없다면, 학생들은 무엇을 배우고 있습니까?
- 풀이 예시는 초심자를 돕고 이미 사전 지식이 있는 학생에게는 해가 될 수 있습니다. 선택하기 전에 특정 학생이 어느 집단인지 어떻게 알겠습니까?
- 풀이 예시는 [[problem-solving|문제 해결]]을 힘들게 만드는 탐색을 제거합니다. 그 제거가 도움이 될 때는 언제이며, 학습을 빼앗을 때는 언제입니까?
- 학생들은 종종 상호작용 버전보다 정적 예시를 선호합니다. 그 선호는 학생들이 그것을 무엇에 쓰고 있는지에 관해 무엇을 말해 줍니까?
- [[intelligent-tutoring|AI 튜터]]가 요청하면 예시를 생성할 수 있다면, 그것이 모든 어려움에 대한 기본 답이 되는 것을 무엇이 막습니까?

## 들어가며

풀이 예시는 지원과 교수의 경계에 있습니다. 고전적 설명에서 해법은 단계로 나뉘고 학습자는 그 단계들을 공부하며, 목표는 그것들을 잇는 규칙을 귀납하는 것입니다. 대안은 안내 없는 연습으로, 학습자가 방법을 탐색합니다. 어떤 과제에는 생산적이고 다른 과제에는 좌절스럽습니다.

이 구분은 교과서에서보다 AI 지원 수업에서 더 중요합니다. 튜터는 어느 문제에든 어느 순간에든 예시를 만들어 낼 수 있기 때문입니다. 그 가용성은 설계된 비계를 상시적 비계로 바꾸며, 둘 사이의 차이가 학습 결과를 결정하는 지점입니다.

## 왜 작동하며, 누구에게 작동하는가

메커니즘은 [[cognitive-psychology|주의]]에 관한 것입니다. 학습자에게 관련 사전 지식이 없을 때, 문제 진술과 빈 페이지는 절차 선택에 주의를 소모하고 구조를 이해할 몫은 거의 남지 않습니다. 예시는 그 구조를 공급하므로, 같은 주의가 각 단계가 왜 뒤따르는지로 갈 수 있습니다.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf의 GenAI 지원 실험]]은 그 경계를 분명히 보여 줍니다. 지원은 전문성이 낮은 학습자에게 외재적 부하를 줄이고 무지원 수행을 가장 많이 높였으며, 상세한 안내가 그들에게 도움이 되었습니다. 전문성이 높은 학습자에게는 같은 고수준 안내가 외재적 부하를 높이고 점수를 낮췄는데, 안내가 빌려 쓸 구조가 아니라 처리해야 할 자료가 되었기 때문입니다. 이것이 전문성 역전 효과이며, 한 집단 전체에 예시를 표준화하고 싶은 사람에게 가장 중요한 단일 유의점입니다.

[[naim-bypass-offload-scaffold-llm-learning-2026|LLM과 함께하는 우회, 외주화, 비계 경로에 관한 연구]]는 같은 조절을 사전 지식에서 찾습니다. 한 학생에게 [[scaffolding|비계]]가 되는 지원이 다른 학생에게는 우회가 됩니다. [[llm-adaptive-programming-error-explanations-2026|프로그래밍에서의 적응적 오류 설명 연구]]는 전문성 역전을 미리 수준을 고르는 대신 안내의 양을 적응시킬 이유로 다룸으로써 설계상의 귀결을 명시합니다.

## 예시가 도움이 되는지를 결정하는 유의점들

**지식이 무엇인지가 비율을 결정합니다.** [[rachatasumrit-example-problem-ratio-2026|예시와 문제의 배합을 조작한 실험]]은 최적값이 내용에 달려 있음을 발견했습니다. 예시 공부는 일반화 가능한 기술 학습을 뒷받침한 반면, 연습 시험은 그대로의 사실 학습을 뒷받침했고, 둘 다에 맞는 단일한 예시 대 문제 비율은 없었습니다. 하나의 일정으로 정한 수업은 한 종류의 지식에 최적화하면서 다른 쪽을 소홀히 합니다.

**전달 형식은 학습이 아니라 [[usability-research|사용성]]을 삽니다.** [[hahn-ai-worked-examples-physics-undergraduate-2026|정적 풀이 예시, AI 대본 풀이 예시, 대화형 지능형 예시의 비교]]는 모든 조건이 향상되었고 학습에서 이들 사이에 신뢰할 만한 차이가 없음을 발견했습니다. 4주 추적에서 정적 조건이 대본 조건보다 나았고, 자유 선택을 받은 학생들은 압도적으로 정적 자료를 사용했습니다. 대화형 버전은 사용성에서 더 높은 점수를 받았습니다. 따라서 AI 포장은 학습이 아니라 참여나 가용성으로 자신을 정당화해야 합니다.

**예시는 이해를 낳는 노력을 밀어낼 수 있습니다.** 풀이 예시는 [[desirable-difficulties|바람직한 어려움]]과 같은 계열에 속하지만 반대 방향을 향합니다. 의도적으로 어려움을 제거합니다. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|수학에서의 지각적 비계 연구]]는 실제에서의 긴장을 보여 주는데, 문제를 읽을 수 있게 만드는 지원이 동시에 그것을 생각하기에 너무 쉽게 만들 수 있습니다. 질문은 비계를 놓을지 여부가 아니라 비계가 어떤 처리를 학생에게 남기는가입니다.

**적응적 일정 배치가 고정된 배급을 앞섭니다.** [[adaptive-scaffolding-cognitive-engagement-its|적응 정책을 비교한 지능형 튜터링 연구]]는 두 적응 정책이 비[[adaptive-learning|적응적 교수]]를 앞섬을 발견했고, [[reinforcement-learning|강화 학습]] 정책은 대부분의 배정에서 안내된 예시를 선택하면서도 고정된 순서를 앞섰습니다. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]]는 [[help-seeking|도움 요청]] 쪽에서 같은 결론에 도달합니다. 모호한 질문에만 발동하는 적응적 시점은 전문성 역전 문제가 되지 않습니다. OATutor는 [[open-source|오픈 소스]] 튜터에서 같은 원리를 보여 주는데, 예시로 안내하는 연습이 어디에나 제공되는 것이 아니라 순서화되어 있습니다.

**풀이 예시는 학습자 자신의 시도에 대한 피드백을 대체하지 않습니다.** 예시 문헌은 초기 습득에 관한 것입니다. 학생이 작업을 산출하기 시작하면 질문은 [[feedback|피드백]]이 그들의 시도에 관해 무엇을 말하는지로 옮겨가고, 올바른 해법의 예시는 다른 질문에 답합니다.

## AI와 함께 예시를 쓰되 과잉 비계 없이

AI 지원 수업에서의 실천적 위험은 예시가 어떤 어려움에도 첫 번째 대응이 되는 것입니다. [[ai-particle-physics-education-redesign-2026|입자 물리 강좌 재설계]]는 예시를 선수 준비, 풀이 예시, 피드백, 공고화의 순서로 구성했는데, 이것이 증거가 뒷받침하는 패턴입니다. 예시를 연습 앞에 두고 유능함이 자라면서 걷어들입니다.

위 연구들에서 두 가지 설계 규칙이 나옵니다. 첫째, 예시를 배우는 지식에 묶으십시오. 기술에는 예시를, 사실에는 연습과 인출을 씁니다. 둘째, 걷어들임을 판단의 재량이 아니라 가시적 규칙으로 만드십시오. 그래야 예시가 더 이상 필요 없는 학생이 계속 그것을 받지 않습니다.

더 어려운 규칙은 시점에 관한 것입니다. 아직 시도하지 않은 학생은 예시에서 무엇을 볼지 모르고, 생산적으로 씨름한 학생은 구조를 볼 준비가 되어 있습니다. 성공하지 못한 시도라도 시도 후에 예시를 두면 예시가 정보를 주려는 [[desirable-difficulties|생산적 투쟁]]이 보존됩니다.

[[generative-ai|생성형 해결자]]에 접근하는 것은 정적 예시를 제시하는 것과 다른 설계 문제입니다. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González, Dans Álvarez de Sotomayor(2026)]]는 *생산적 인지 지연*을 제안합니다. 시스템이 그것을 해결하기 전에 형성적으로 가치 있는 조작을 학습자가 여전히 수행해야 하는, 규율된 간격입니다. 그들이 지명하는 역설은 예시 사용을 지배하는 것과 같은 비대칭입니다. 지식이 더 많은 학습자는 지원을 더 잘 평가할 수 있으므로, 규율 없는 접근은 그것이 좁히려는 격차를 넓힙니다. 그들의 규칙은 간격이 고정된 지연에 맡겨지는 것이 아니라 설계된다는 것입니다.

## 실행을 위한 함의

- **예시를 연습 앞에 두되 연습을 대신하지 마십시오.** 풀이된 사례를 공부하고, 유사한 사례를 도움 없이 시도하고, 그다음 비교하십시오. 학습이 공고화되는 곳은 그 비교입니다.
- **예시를 사전 지식에 맞추십시오.** 관련 배경이 있는 학생은 덜 얻고 오히려 뒤처질 수 있습니다. 그들이 먼저 시도하게 하고 예시는 참고 자료로 찾아보게 하십시오.
- **절차에는 예시를, 사실에는 연습을 쓰십시오.** 한 강좌에 걸친 단일한 예시 대 문제 비율은 내용의 절반에는 틀린 것입니다.
- **AI가 전달한 예시가 더 많이 가르칠 것이라고 기대하지 마십시오.** 그것은 더 사용하기 좋고 더 가용적일 수 있지만, 학습 증거는 그것이 잘 만든 정적 예시를 앞선다는 것을 보여 주지 않습니다.
- **시연 앞에 투쟁을 두십시오.** 어떤 시도도 전에 제공된 예시는 뒤따르는 설명을 의미 있게 만드는 탐색을 제거합니다.

## 흔한 오해

- **"풀이 예시가 많을수록 지원이 많다."** 학습자가 구조를 갖게 된 지점을 넘으면, 예시는 빌려 쓸 구조가 아니라 처리할 자료를 더하며, 전문성이 높은 학생은 그것으로 더 나쁜 성과를 냅니다.
- **"대화형 예시는 인쇄된 예시보다 더 많이 가르쳐야 한다."** 비교에서 움직인 것은 사용성과 선호였고 학습은 아니었으며, 선택권을 받은 학생들은 정적 버전을 골랐습니다.
- **"풀이 예시와 생산적 투쟁은 반대이므로 하나를 고르라."** 둘은 순서화됩니다. 투쟁이 예시를 읽을 수 있게 만들고, 예시가 다음 투쟁을 생산적으로 만듭니다.
- **"예시는 누구에게도 해가 될 수 없으므로 안전한 기본값이다."** 이미 지식이 있는 학습자에게는 해가 될 수 있고, 사실에 필요한 [[retrieval-spacing-interleaving|인출 연습]]을 조용히 대체할 수 있습니다.

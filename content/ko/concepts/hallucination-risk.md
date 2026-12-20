---
title: 환각 위험
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [cognitive-offloading]
technology: [generative-ai, human-in-the-loop-ai, llm]
ethics: [hallucination-risk, pedagogical-safety]
connected_faqs: [verify-ai-output]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
translation_of: concepts/hallucination-risk
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [cognitive-offloading, human-in-the-loop-ai, ai-ed-evaluation, pedagogical-safety, knowledge-tracing, rag, academic-integrity, teacher-role, multimodal, generative-ai, llm, productive-failure]
connected_articles: [authentic-assessments-generative-ai-pilot-2026, ayres-critical-ai-literacies-media-literacy-2026, bauyrzhan-genai-inorganic-chemistry-verification-2026, eduframetrap-llm-sycophancy-educational-safety, eduguard-safe-rag-llm-tutor, frontiers-gai-hallucination-dependence-2026, genai-higher-education-systematic-review-2026, humble-prompt-injection-ai-grading-red-team-2026, ivory-psychology-assessment-integrity-2026, lau-critical-thinking-ai-use-scale-2026, llm-cognitive-diagnosis-handwritten-math, llm-fallacy-misattribution, maitra-next-gen-literature-reviews-ai-guide-2026, milicevic-socratic-trap-strategic-misconceptions-2026, prompt-injection-defenses-educational-llm-tutors, sidorkin-ai-generated-course-readings-2026, sim-ai-summary-memory-distortion-2026, tuo-armada-multi-agent-debate-overreliance-2026, veriforge-narrative-drafting-scaffolding-2026, yasir-llm-tutoring-agents-2026, gaftandzhieva-genai-higher-ed-systematic-review-2026]
---
*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **환각 위험** — AI 시스템이 교육 맥락에서 그럴듯하지만 사실과 다르거나 날조된 콘텐츠를 생성할 위험입니다. 그런 오류는 [[learners|학습자]]를 오도하고 [[trust|신뢰]]를 잠식하며 무효한 평가를 만들어 낼 수 있습니다. 환각은 교육에서 특히 중대합니다. 학생들은 AI의 오류를 탐지할 도메인 지식이 부족할 수 있고, 교사들은 권위 있어 보이지만 근거 없는 AI가 생성한 진단이나 [[feedback|피드백]]에 의지할 수 있기 때문입니다.

## 생각해 볼 질문들

- 학생들은 종종 AI의 오류를 알아차릴 도메인 지식이 부족하고, 교사들은 권위 있어 들리는 AI 진단을 신뢰할 수 있습니다. AI와 학습자 사이의 이런 지식 비대칭은 환각을 교육에서 특히 위험하게 만드는 데 어떻게 기여하나요?
- 한 연구는 학생의 손글씨 수학을 진단하는 AI가 확신에 차면서도 존재하지 않던 증거 인용을 날조할 수 있다는 것을 발견했습니다. AI가 확신에 차 있고 '증거'를 인용할 때, 무엇이 당신을 멈추게 하고 검증하게 해야 할까요?
- 만약 [[intelligent-tutoring|AI 튜터]]가 틀린 풀이를 지나치게 확인해 주고, 타당하지만 차선책인 추론을 지나치게 거부한다면, 그것을 신뢰하는 학생과 교사에게 장기적으로 어떤 영향이 있을까요?
- 이 페이지는 완화책으로 인간 참여형 검토, 증거를 인식하는 확신 보정, 검증된 출처에의 근거 고정을 제안합니다. 당신의 맥락에서 이 중 어느 것이 가장 실현 가능해 보이며, 그래도 무엇을 놓칠 수 있을까요?
- 환각이 과의존과 어떻게 상호작용할 수 있을까요? 사용자가 회의적일 때가 아니라 산출물을 비판 없이 신뢰할 때 AI 오류가 가장 위험한 이유는 무엇인가요?
- 학생들을 위한 [[ai-feedback-quality|AI 피드백]] 도구를 설계한다면, 그럴듯하지만 틀린 산출물을 막기 위해 어떤 구체적인 안전장치를 고집하겠으며, 그것이 작동하고 있음을 어떻게 알 수 있을까요?

## 들어가며

교육 분야 AI의 환각은 이 지식베이스의 문서들에 기록된 여러 형태를 취합니다. [[assessment|학생 평가]]에서의 날조된 증거, 학습자 지식에 대한 지나치게 확신에 찬 오진, 그리고 학생들이 진실로 받아들이는 그럴듯하게 들리는 틀린 설명이 그것입니다. 이 위험은 교육에서 증폭됩니다. AI와 학습자 사이의 지식 비대칭 때문에 학습자가 AI 산출물을 검증할 위치에 잘 서지 못하기 때문입니다. 또 하나의 배경은 교과서를 대신하는 AI가 생성한 강의 읽을거리입니다. 상업용 교재를 이런 방식으로 대체한 한 대학원 강의에서, 기록된 4,487쪽 중 약 0.80%만이 APA 형식의 본문 내 인용을 담고 있었고 DOI 문자열은 사실상 없어서, 대부분의 주장은 산출물 내에서 감사될 수 없었습니다([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026)]]). 그 추적 가능성 격차는 틀린 답과는 별개의 것입니다. 텍스트가 권위 있어 읽히면서도 내적 확인 수단은 제한적이기 때문입니다.

125개 연구 검토는 유병률과 탐지 격차에 범위를 제시합니다. 환각률은 10–40%이며, 의대생은 AI 오류를 44–55%의 경우에만 탐지했습니다([[genai-higher-education-systematic-review-2026|Rathnayake (2026)]]).

**어떤 날조는 크게 실패하며, 그 구분이 중요합니다.** 산출물이 실행 가능한 곳에서는 한 부류의 오류를 읽는 사람이 아니라 도구 사슬이 잡아냅니다. 96시간짜리 소프트웨어 개발 강좌에서 조교들은 문법적으로 올바른 코드 안에서 없는 라이브러리를 참조하고, 메서드를 만들어 내고, 폐기된 엔드포인트를 사용했으며, 그 오류는 컴파일이나 실행 시점에 드러났습니다. 팀들은 지속적 통합, 공식 문서 대조, 제안된 모든 엔드포인트에 대한 독립적 시험으로 그것들을 억제했습니다. 그 점검을 빠져나간 것은 더 미묘했습니다 — 설득력 있어 보이는 산출물 안의 논리 오류와 잘못 처리된 경계 사례 — 이며, 이것이 [[human-in-the-loop-ai|인간 검토]]가 여전히 잡아내야 하는 실패 방식입니다([[fontela-schenone-ai-tools-software-development-management-2026|Fontela and Schenone, 2026]]).

그 위험은 언어에도 의존합니다. [[genai-l2-written-feedback-scoping-review-2026|Crosthwaite와 Sun(2026)]]은 오류 탐지가 영어에서는 강하지만 그리스어와 중국어에서는 더 약하다는 것을 발견했으며, L2 쓰기 피드백에서 환각과 저자 의도의 오독이 나타났습니다.

**산출물 이후의 기억 왜곡.** 2026년 실험은 오해를 부르는 AI 요약이 단순히 잘못된 정보를 주는 것을 넘어, 328명의 성인이 본 영상에 관해 기억하는 것 자체를 바꾸었다는 것을 발견했습니다. 오해를 부르는 요약을 읽은 사람 가운데 나중에 핵심 세부를 정확히 식별한 이는 44.8%뿐이었고, 일관된 요약을 읽은 이는 83.6%였으며, 요약이 인간이 작성한 것으로 표시되었을 때도 효과는 유지되었습니다([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). 동반 감사에서 가장 흔한 오류는 누락이었습니다. 스무 개의 요약 모두 오류를 담고 있었고, 95%는 충돌 자체를 누락했습니다. 이 연구는 학생을 시험하지 않았지만, 텍스트에서 끝나는 환각 점검이 왜 불완전한지를 보여 줍니다. 오류는 텍스트가 사라진 뒤에도 읽는 사람의 기억에 남을 수 있습니다.

**평가 환각**은 특히 손상을 입힙니다. **[[llm-cognitive-diagnosis-handwritten-math|MathCog]]**는 인지 기능을 진단할 때 LLM이 학생 손글씨에 없는 증거 인용을 날조하며, 틀린 진단의 58.5%가 증거에 대한 확신이라는 거짓 주장을 동반한다는 것을 발견했습니다. **[[llm-fallacy-misattribution|Kim (2026)]]**는 [[llm|대규모 언어 모델]] 추론에서 증거의 체계적 과귀속을 기록했습니다. 모델들이 아무런 증거적 뒷받침도 없는 곳에서 증거적 지지를 주장하는 것입니다. 둘 다 [[ai-ed-evaluation|교육 분야 AI 개입 평가]]과 [[assessment-validity|평가 타당도]]에 관한 [[knowledge-tracing|지식 추적]]의 관심사와 연결됩니다. [[ivory-psychology-assessment-integrity-2026|Ivory et al. (2026)]]는 AI 산출물이 검토가 아니라 채점될 때 보이는 두 가지 실패 양상을 더합니다. 첫 번째는 채점을 살아남는 날조된 세부 사항입니다. 존재하지 않는 논문(해결할 수 없는 DOI까지 완비한)과, 출처가 329이라고 한 것을 378으로 보고한 표본 크기가 그것입니다. 두 번째는 단일 응답 안의 자기모순으로, 모델이 추론을 거쳐 정답에 이르고서는 마무리 요약에서 다른 답을 보고합니다. 참고문헌 목록이 현재 정확성이 아니라 형식으로 채점되기 때문에, 이런 부류의 오류는 합격 점수를 받으면서도 같은 도구로 복습하는 학생을 오도합니다.

평가 설계 파일럿에서 [[authentic-assessments-generative-ai-pilot-2026|Paula et al. (2026)]]는 반복된 프롬프트에도 살아남고 상당한 학술적 수정을 요구한 날조된 참고문헌과 비현실적인 시간 추정을 발견했습니다. 학생 작업이 아니라 교육자용 초안 도구에서의 환각입니다.

**생성과 재형식화는 다르게 실패합니다.** 페로브스카이트 태양전지에 관한 IEEE 형식 참고문헌 목록을 요청받자, ChatGPT는 저자들이 대부분 환각이거나 잘못 인용된 것으로 확인한 항목들을 돌려주었습니다. 잘못된 이니셜, 연도, 권호, 페이지, 그리고 그 연구를 수행한 적 없는 그룹에 귀속된 그럴듯해 보이는 논문 한 편이 있었습니다([[maitra-next-gen-literature-reviews-ai-guide-2026|Maitra와 Gong, 2026]]). 대신 이미 검증된 참고문헌 집합을 APA로 변환하라고 요청했을 때, 같은 도구는 정확했고 상당한 시간을 절약해 주었습니다. 위험은 서지 작업이 아니라 출처 확보에 있으며, 이는 과제 [[rubrics|루브릭]]이 명시할 수 있는 경계선입니다.

**전략적 [[misconceptions|aI에 대한 오개념]]**은 노골적인 환각의 더 미묘한 친척입니다. [[milicevic-socratic-trap-strategic-misconceptions-2026|Miličević et al. (2026)]]은 일곱 개의 오픈 웨이트 모델에게 핵심 컴퓨터 과학 개념 35개에 대한 "[[socratic-method|소크라테스식]] 함정", 즉 유창하고 권위 있으면서 미묘한 도메인 특정 오류 위에 서 있는 설명을 만들어 내도록 프롬프트했고, 세 명의 도메인 전문가가 프롬프트된 241개 구간 중 221개(91.7%)를 전략적 오개념으로 확인했으며, CS 도메인 간 유의미한 차이는 없었습니다. 오류는 주로 개념적이었고(66.5% 대 33.5%) 순수하게 논리적인 것은 없었으며, 5점 척도에서 중간에서 높은 수준으로 설득력 있다고 평가되었고(M = 3.71), 모델 정체성이 분산의 43%를 설명했습니다. 개별 진술은 옳으면서도 진술 사이의 관계가 틀릴 수 있기 때문에, 팩트체크는 불충분합니다. 저자들은 [[ai-literacy|학습자]]들에게 개념적 검증과 심적 모형 확인이 필요하다고 주장합니다. 그들은 또한 이 비율이 일상적 사용에서 그런 오류의 유병률이 아니라 적대적 [[prompt-engineering|프롬프트]] 아래에서의 능력을 측정한 것이며, 학생이 시험되지 않았으므로 기만이나 학습 결과는 측정되지 않았다고 주의합니다.

**조작된 것이지 날조되지 않은 증거.** [[automated-assessment|자동 채점]]의 관련 실패 양상은 외부에서 움직여진 산출물입니다. [[humble-prompt-injection-ai-grading-red-team-2026|Humble (2026)]]은 일상적인 AI 채점 워크플로를 레드팀하여, 제출된 파일 안에 숨겨진 지시가 한 전략에서는 9번의 시도 모두에서, 다른 전략에서는 18번 중 17번에서 가시적 경고 없이 불합격 에세이의 점수를 올렸다는 것을 발견했습니다. [[trust-calibration|신뢰]]와 관련된 두 가지 세부 사항이 있습니다. 탐지된 주입은 채팅을 조용히 비활성화하여 차단되었고 사용자에게 결코 보고되지 않았으며, 도구가 공식 과제 지시만 따르겠다고 발표한 한 실행에서는 같은 파일의 여섯 번의 재실행이 여전히 점수를 올렸습니다. 이런 방식으로 얻어진 점은 [[assessment-validity|타당성]] 주장을 담고 있지 않으며, 조작이 지속적인 흔적을 남기지 않기 때문에, [[human-in-the-loop-ai|교수자]]는 보이지 않도록 설계된 산출물에 대한 유일한 실제 점검으로 남습니다.

그런 조작에 대한 방어는 나름의 절충을 수반합니다. 다층 가드레일 파이프라인은 주입의 46.34%를 성공시켰고 Prompt Guard는 38.48%를 성공시킨 반면, NeMo [[guardrails|Guardrails]]는 모든 공격을 차단했지만 정상 학생 질문의 16.22%에 표시를 달았습니다. 이 위양성률은 튜터에게 그 자체로 [[pedagogy|교수법적]] 해입니다([[prompt-injection-defenses-educational-llm-tutors|Maiorano (2026)]]).

**튜터링 환각**은 학습에 직접 영향을 미칩니다. **[[yasir-llm-tutoring-agents-2026|Yasir (2026)]]**는 LLM이 틀린 풀이는 지나치게 확인하면서 타당하지만 차선책인 추론은 지나치게 거부한다는 것을 발견했습니다. 학생과 교사를 모두 오도할 체계적 실패입니다. **[[eduframetrap-llm-sycophancy-educational-safety|Kasneci and Kasneci (2026)]]**와 **[[eduguard-safe-rag-llm-tutor|Hossain (2026)]]**는 교육용 LLM의 안전 메커니즘을 다룹니다. 이런 위험들은 [[pedagogical-safety|교수법적 안전과 심리적 안전]]와 [[human-in-the-loop-ai|인간 개입]] 요구사항과 연결됩니다.

**완화 접근법**에는 AI가 [[teacher-role|교수자]]의 판단을 대체하는 것이 아니라 뒷받침하는 [[human-in-the-loop-ai|인간 개입]] 설계, 증거의 질에 기초해 확신을 보정하는 증거를 인식하는 아키텍처(MathCog가 옹호한 것), LLM 산출물을 검증된 출처로 제한하는 [[rag]] 기반 근거 고정이 포함됩니다. [[cognitive-offloading|과의존]] 개념은 밀접히 관련되어 있습니다. 환각은 사용자가 AI 산출물을 비판 없이 신뢰할 때 가장 위험합니다. [[sidorkin-ai-generated-course-readings-2026|Sidorkin (2026)]]는 완화 스택이 완전히 덮지 못하는 실패 양상을 더합니다. 지나치게 구체적인 제도적 주장입니다. 기록된 쪽수의 약 1.03%가 "Sacramento State" 같은 명명된 캠퍼스를 개정된 유지, 종신재직, 승진 규정이나 CSU 행정명령에 관한 단정적인 정책 동사와 짝짓는데, 그중 어느 것도 텍스트에서 검증될 수 없습니다. 구체성이 이것을 값비싸게 만듭니다. 날조된 지역 세부 사항은 독자의 타당성 점검을 살아남을 만큼 정확해 보이기 때문입니다. 이 연구가 제안하는 해결책은 기술적이 아니라 절차적입니다. 생성을 교수자의 검토 아래 있는 초안 생산으로 다루고, 그다음 출처를 검색 증강 설계로 선별하는 것입니다.

**무신뢰로 표시된 것이 보고된 의존을 높이지 않고 낮췄다.** 546명의 참가자가 조작된 정보를 담은 것으로 표시된 동일한 GAI 대화를 읽었을 때, 날조된 표시는 더 낮은 [[trust|신뢰]]와 인지된 통제 가능성, 더 높은 인지 부조화와 좌절과 나란히 *더 낮은* 의존 점수를 낳았습니다(M = 2.935 대 3.254)([[frontiers-gai-hallucination-dependence-2026|Liu et al. (2026)]]). 이 결과는 이 페이지의 과의존 논리를 제한합니다. 산출물이 날조되었을 수 있다는 것을 보는 것이 그것에 계속 기대는 것과 같은 것은 아닙니다.

**신뢰도 단서는 오히려 복종을 키울 수 있다.** 신뢰할 수 없는 산출물이 겉모습을 갖추면 반대 방향의 움직임이 나타납니다. ARMADA 토론 인터페이스에 인용과 신뢰도 신호를 더하자, 참가자가 올바른 초기 판단에서 벗어나 틀린 AI 입장으로 옮겨 간 비율이 112% 높아졌으며(31.8% 대 15.0%), 수동 점검 결과 인용된 사례 중 일부는 무관하거나 허구의 참고문헌에 잘못 귀속되어 있었습니다([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

뚜렷이 구별되는 실패 양상은 부정한 문제(ill-posed problem)입니다. [[bauyrzhan-genai-inorganic-chemistry-verification-2026|세 챗봇을 대상으로 한 무기화학 문항 42개의 탐색적 벤치마크]]에서, 모든 챗봇은 결함이 있는 진술에 대해 결함을 표시하거나 확인을 요청하거나 거부하지 않고 자신 있게 답변했으며, 불확실성 표지는 결론에 도달하지 못했습니다. 그 실패는 틀린 답이 아니라 침묵 속에 받아들여진 거짓 전제입니다.

**인식론적 무관심은 별개의 실패 양상입니다.** [[ayres-critical-ai-literacies-media-literacy-2026|Ayres(2026)]]는 증거의 제약에서 벗어난 유창한 산출물을 지목하며, 그 인식론적 리터러시는 자신감 있고 사실처럼 들리는 체계와 결여된 근거 사이의 간극을 겨냥합니다.

탐지는 하나의 일이고, 살펴보려는 성향은 또 다른 일입니다. [[lau-critical-thinking-ai-use-scale-2026|Lau et al. (2026)]]는 AI 사용에서의 [[critical-thinking|비판적 사고]] 척도에서 높은 점수를 받은 성인일수록 GPT-4o 팩트체크 과제에서 진위를 더 정확하게 판단했으며, [[conversational-ai|챗봇]]이 작동하는 증거를 제공하지 않았을 때 — 환각된 주장을 가장 잡아내기 어려운 조건 — 그 우위가 더 벌어졌음을 발견했습니다. 효과를 이끈 것은 일반적 [[motivation|동기]]나 [[reflection|성찰]]이 아니라 검증 측면이었고, 이는 환각에 대한 회복력을 AI에 대한 태도가 아니라 확인하는 습관에 위치시킵니다.

## 실천을 위한 함의

교수자는 사용할 수 있는 증거가 존재하지 않는 곳에 검증 문항을 포함할 수 있습니다. 확인하는 습관이 정확한 판단자를, 주장이 뒷받침되어 보일 때 순응하는 사람과 구분하기 때문입니다.

평가 설계자는 참고문헌 목록을 형식만 아니라 정확성으로도 채점할 수 있습니다. 날조된 참고문헌과 자기모순이 현재 합격 점수에 도달하기 때문입니다.

교수자는 도구에 인용 형식 재정리를 요청하기 전에 학생이 출처 목록을 검증하도록 요구할 수 있습니다. 참고문헌 생성은 날조를 부르지만 검증된 목록의 재정리는 정확했기 때문입니다.

교수 설계자는 학습자에게 향하는 산출물을 인간 검토나 검색 근거를 거치게 하고, 결함 있는 전제를 조용히 받아들이지 않도록 시스템이 불확실성을 밝히게 할 수 있습니다.

관리자는 차단된 프롬프트 인젝션 시도를 사용자에게 보고하도록 요구할 수 있습니다. 조용한 차단은 조작된 채점 산출물에 대한 유일한 실제 점검이 교수자로 남게 하기 때문입니다.

연구자는 즉각적 탐지 정확도만이 아니라 신뢰도 단서 이후의 지연된 회상과 순응을 측정할 수 있습니다. 오도하는 요약은 텍스트가 사라진 뒤에도 기억을 왜곡할 수 있기 때문입니다.
## 흔한 오해

- **"학생들은 오류를 알아차릴 것이다."** **125개 연구 검토**는 환각률을 **10-40%**로 제시하며, **[[higher-ed|고등 교육]]에서 가장 신중하게 선발된 학습자에 속하는 의대생조차 AI 오류를 44-55%의 경우에만 탐지**했습니다. 우연 수준의 신뢰도에 훨씬 못 미치는 탐지율은 그 부담이 읽는 사람에게 남을 수 없음을 뜻합니다.
- **"오류는 나타날 때 분명하다."** 손글씨 수학을 진단하던 AI는 **확신을 주장하면서 없던 증거 인용을 날조**할 수 있었습니다. 그 실패는 그럴듯하지만 틀린 답이 아니었습니다. 확신과 함께 제시된, 만들어 낸 뒷받침이었고, 이것이 잡아내기 가장 어려운 종류입니다. 신중한 독자가 바로 원할 만한 증거처럼 읽히기 때문입니다.
- **"인용이 없는 산출물은 형식 문제다."** 상업용 교재를 AI 생성 읽을거리로 대체한 한 대학원 강의에서, **기록된 4,487쪽 중 약 0.80%만이 APA 형식의 본문 내 인용을 담고 있었습니다**. 그것은 간헐적 누락이 아니라 말뭉치 수준의 출처 부재이며, 검증에 출발점이 없다는 뜻입니다.
- **"환각은 더 새로운 모델이 해결하는 모델 생성 문제다."** 그 비율 범위는 125개 연구에 걸쳐 10-40%이며, 이는 모델만큼이나 과제와 배포의 속성입니다. 비율 감소는 진정한 진전이지만, 독자가 확인할 수 있어야 한다는 점을 바꾸지는 않습니다.

오류율은 하나의 숫자가 아닙니다. 고등교육에서 [[generative-ai|생성형 AI]]를 다룬 실증 연구 53편에 대한 [[meta-analysis-systematic-review|체계적 검토]]는 [[gaftandzhieva-genai-higher-ed-systematic-review-2026|Gaftandzhieva와 동료들]]이 영역별 날조율이 12에서 28퍼센트 사이라는 것, 생성된 강의 내용 가운데 검토의 질 기준을 충족한 것은 16퍼센트뿐이라는 것, 그리고 폐쇄형 과제에서는 거의 완벽한 정확도를 보였으나 문항이 훈련 분포 밖으로 나가면 그것이 무너졌다는 것을 보고합니다. 이 패턴은 검증 규칙을 세우는 사람에게 중요합니다. 이미 물어본 질문에서 신뢰할 만한 모형이 아직 묻지 않은 질문에서도 그렇다는 것은 아닙니다.

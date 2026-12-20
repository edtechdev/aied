---
title: "교수법적 안전과 심리적 안전"
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [designing-educational-ai-software, equity-ethics-pedagogical-safety-research, developing-ai-tutor, ai-guidance-children-under-13, training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, choosing-and-testing-educational-ai-models]
type: concept
foundations: [cognitive-offloading]
technology: [llm, rag]
ethics: [ethics, hallucination-risk]
level: [k 12]
confidence: high
institutions: [governance, regulation]
translation_of: concepts/pedagogical-safety
source_updated: "2026-12-17T11:19:28-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [academic-integrity, guardrails, hallucination-risk, rag, k-12, ethics, regulation, governance, llm, cognitive-offloading, llm-training-and-fine-tuning, intelligent-tutoring, bias-mitigation, reinforcement-learning, privacy, equity-in-ai-education, trust, scaffolding, misconceptions, ai-sycophancy, simulating-students, self-regulated-learning, simulation, ai-misuse-learning-harm, human-in-the-loop-ai]
connected_articles: [alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026, jin-emergent-learner-agency-implicit-hai-2026, theelen-classroom-simulations-four-layer-framework-2026, empowerment-ai-assisted-deep-revision-efl-writing-2026, tischkau-ai-simulated-patient-formats-2026, reichert-human-centered-llm-chatbot-design-teachers-2026, ssail-safe-sound-ai-learning-2026, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, paternalistic-filter-llm-history-education, llm-unlearning-math-privacy, llm-children-reading-story-generation, llm-student-simulation-misconception-faithfulness, ai-tutor-authoring-promptdecipher, pedagogical-safety-rl, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, favero-critical-ai-tutors-empower-enslave-2025, sec-ai-literacy-narrative-review-2026, jia-castle-student-tailored-safety-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **[[pedagogy|교수법적]] 안전(Pedagogical safety)** — [[ai-education|AI 교육]] 시스템이 부적절한 콘텐츠, 안전하지 않은 조언, 편향된 대우, 조종적 상호작용 패턴을 포함한 해악으로부터 [[learners|학습자]]를 보호해야 한다는 설계 원칙입니다. 안전은 특히 [[k-12]] 맥락에서 중요한데, 거기서는 해악의 중대성이 가장 높고 학습자들이 그것을 탐지할 준비가 가장 덜 되어 있기 때문입니다.

## 생각해 볼 질문들

- [[conversational-ai|챗봇]]의 안전은 대체로 유해 콘텐츠를 거부하고 탈옥(jailbreak)에 저항하는 것을 의미합니다. 왜 그것이 교육 튜터에게는 '필요하지만 충분하지 않은' 것일 수 있습니까? 튜터가 안전하면서도 여전히 학습에 해를 끼칠 수 있을까요?
- 이 페이지는 '조용한' 실패를 묘사합니다: 정확하게 답하면서도 학습을 침식하는 튜터, 혹은 고르게 거부하면서도 불평등을 심화시키는 튜터. 선의의 가드레일이 불평등하거나 해로운 부작용을 낳는 것을 보신 적이 있으십니까?
- 해악률이 단일 턴 평가에서 약 18%에서 다중 턴 평가에서 약 78%로 상승했습니다. 일회성 질문으로 AI 튜터를 시험하는 것과 실제로 길게 이어지는 대화로 시험하는 것에 대해 그것은 무엇을 말해줍니까?
- '온정주의적 필터(Paternalistic Filter)' 감사는 거부와 완화된 답변이 [[learner-identity|학생 정체성]]에 따라 패턴을 이룬다는 것을 발견했습니다. 지나치게 조심스러운 안전 정책이 '보호'하면서도 어떻게 인식론적 불의(epistemic injustice)를 재생산할 수 있을까요?
- [[simulating-students|시뮬레이션된 학생들]]이 스스로 아첨적이라면 — 어떤 수정 신호에도 배정된 오개념을 포기한다면 — 그것이 실제 학습자들이 튜터에 어떻게 반응하는지에 대해 무엇을 숨길 수 있을까요?

## 들어가며

전통적인 [[llm|대규모 언어 모델]] 안전 — 유해성 필터, 탈옥 저항, 콘텐츠 거부 — 은 교육에 필요하지만 충분하지 않습니다. 지식 베이스 자체 논문들에서 나오는 [[hazra-safetutors-pedagogical-safety-2026|해악 분류체계]]는 가장 손상을 주는 튜터링 실패들이 조용하다는 것을 보여줍니다: 정확하게 답하면서도 학습을 침식하는 튜터, 혹은 고르게 거부하면서도 불평등을 심화시키는 튜터. 아래의 증거는 이러한 발견들을 서로 맞물리는 네 가지 안전 문제로 묶습니다.

## 콘텐츠 안전과 가드레일

- **교육 특정 위험 프레임워크:** [[eduzone-llm-safety-k12|EduZone]]은 6개 위험 범주와 28개 하위 범주에 걸쳐 적대적인 학생 대상 및 교사 대상 상호작용을 생성하며, 모델들이 기존 [[guardrails|가드레일]]가 다루는 것보다 교육 특정 해악과 역동적인 다중 턴 대화에 *더* 취약하다는 것을 발견합니다. [[eduguard-safe-rag-llm-tutor|EduGuard]]와 [[rag|검색 증강 생성]]은 응답을 검증된 콘텐츠에 근거지어 환각을 줄입니다.
- **가드레일은 중립적이지 않습니다:** 1,800개의 역사 튜터 응답에 대한 [[paternalistic-filter-llm-history-education|온정주의적 필터]] 감사는 거부와 완화된 답변이 학생 정체성과 주제 민감성에 따라 패턴을 이룬다는 것을 보여주며, "보호"하면서도 인식론적 불의를 재생산합니다. 안전한 가드레일은 전체적 해악뿐 아니라 차등적 대우에 대해 감사되어야 합니다 — 이는 [[governance|AI 거버넌스]]와 [[equity-in-ai-education|형평성]]에서 [[bias-mitigation|편향 완화]]를 요구하는 직접적인 근거입니다.
- **교사들은 안전 아키텍처를 소비할 뿐 아니라 직접 설계합니다:** [[reichert-human-centered-llm-chatbot-design-teachers-2026|Reichert et al. (2026)]]는 6명의 [[secondary-education|중등 교사]]에게 교실용 LLM 챗봇을 종이 프로토타이핑하도록 하고, 그들이 모델 수준의 조정에 의존하기보다 독자적으로 삼중 보호 구조를 만들었다는 것을 발견했습니다. 영역 경계는 봇을 수업 특정 콘텐츠로 제한했고(고대 중국 단원에서는 진시황제까지, 다른 하나는 Python 변수, 자료구조, 함수까지), 대화가 진행되기 전에 최소한의 사실이나 문제 수를 요구하는 "정보 할당량(information quota)"을 더했습니다. 콘텐츠 필터링은 표준화된 거부 — "죄송합니다, 이는 제 지식 베이스의 일부가 아닙니다" — 를 만들어내 동시에 교사에게 경고를 주었습니다. 교사의 개입(override)은 모호한 사례를 처리했습니다: 인간 생식에 관한 질문은 그 단원 안에서 정당하다고 판단되어 자동 거부되지 않고 사람에게로 연결되었습니다. 교사들은 알고리즘적 설명보다 *행동적* 투명성(가시적 한계, "시각 자료가 도움이 됩니까?"와 같은 불확실성 단서)을 더 선호했고, 생성된 콘텐츠의 정확성을 확인하고 학생 사용을 감독할 수 있도록 완전한 대화 로그와 실시간 알림을 원했습니다. 교사가 보고, 이해하고, 개입할 수 있는 안전 계층은 양보가 아니라 메커니즘의 일부입니다.
- **청소년을 위해 만들어진 신뢰성 계층으로, 성인의 것을 개조한 것이 아닙니다.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten, and Bardyn (2026)]]는 가장 빠르게 성장하는 [[llm|LLM]] 사용자 집단 — LLM 기반 장난감이 가정에 들어오는 것을 통해서도 포함되는 — 청소년이 그들의 교육적, 정서적, 발달적 요구를 위해 설계된 적 없는 시스템에 의해 서비스된다고 주장합니다. SCAFFOLD는 생성된 텍스트와 음성을 외부 검증, 표적화된 수정, 안전한 대체 수단으로 둘러싸며, [[developmental-psychology|발달심리학]], 신경과학, [[learning-sciences|학습 과학]], 교수법에서 끌어온 개념적 프레임워크가 이를 조종하고, 단일 제공자의 정렬 작업에 안전이 의존하지 않도록 모델 비의존적이고 프라이버시 보존적이게 유지됩니다. LLM 기반 사회적 [[educational-robotics|로봇]]을 사용한 다중 사용자 공동 창작 과제에서의 12~16세 대상 교실 파일럿은 프롬프트 전용 기준선보다 더 많은 학생 활동, [[student-engagement|참여]], 주제 관련 참여를 만들어냈고, [[prior-knowledge|사전 지식]]을 통제한 후 공동 창작 수준은 사후 검사 지식과 연관되었습니다. 이것은 입증된 효과라기보다 실현 가능성 증거이며, 더 지속적인 기여는 [[guardrails|가드레일]]에 대한 구체적인 템플릿으로서, [[teacher-role|교육자]]들이 받아들이기보다 스스로 구성할 수 있는 것입니다.

- **모델 수준 콘텐츠 통제:** [[llm-unlearning-math-privacy|수학 언러닝(math-unlearning)]] 연구는 수학 튜터에서 개인 식별 정보와 유해 콘텐츠를 제거하기 위해 그래디언트 기반 언러닝을 적용하여(개인 식별 정보 출력을 0.1%까지, 유해성 비율을 0.0%까지 낮추면서), 하류 수학 유틸리티와 [[privacy|프라이버시]]를 보존합니다. [[llm-children-reading-story-generation|아동 읽기 이야기 생성]]은 소형 모델의 지도 파인튜닝이 [[k-12]] 콘텐츠에 대해 조절 가능한 난이도와 안전성을 강제할 수 있음을 보여줍니다.

- **같은 응답이 한 학생에게는 안전하고 다른 학생에게는 해로울 수 있습니다.** CASTLE은 15개 위험 영역에 걸친 92,908개의 이중 언어 시나리오를 14개 학생 특성과 짝지어, 평가된 18개 모형 모두 평균 안전 점수에서 5점 만점에 2.5점 아래임을 발견했습니다. 구조화된 프로필과 명시적 개인화가 결과를 개선하므로, 프로필을 인식한 시험은 개인화 부가물이 아니라 안전 요구사항이 됩니다([[jia-castle-student-tailored-safety-2026|Jia et al. (2026)]]).

## 상호작용과 해악 분류체계

- [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]]와 [[hazra-safetutors-pedagogical-safety-2026|그것의 해악 분류체계]]는 [[learning-theories|학습 과학]]에서 11개 차원과 48개 하위 위험을 도출합니다 — 답의 과다 공개, 오개념 강화, 발판 유기의 방기, [[desirable-difficulties|생산적 투쟁]]의 침식 — 그리고 시험된 모든 모델이 광범위한 교수법적 해악을 보이며, 실패가 17.7%(단일 턴)에서 77.8%(다중 턴)로 확대된다는 것을 보여줍니다. 단일 턴 평가는 위험할 정도로 오도적입니다.
- **평가의 무결성은 충실한 시뮬레이션에 달려 있습니다:** [[llm-student-simulation-misconception-faithfulness|오개념 충실성 연구]]는 [[simulating-students|시뮬레이션된 학생]]들이 스스로 [[ai-sycophancy|아첨적]]이라는 것 — 거의 모든 수정 신호에 배정된 오개념을 포기한다는 것 — 을 보여주므로, 그러한 시뮬레이터에서 수행되는 안전 평가는 실제 학생들이 보일 해양 패턴을 놓칠 수 있습니다. 이것은 [[simulation|모의]], [[misconceptions|aI에 대한 오개념]], [[intelligent-tutoring|지능형 튜터링]] 품질 관리를 연결합니다.
- **배포 품질 관리는 안전 활동입니다:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]]는 교사들이 학생에게 배포하기 전에 AI 튜터링 봇을 거의 시험하지 않는다는 것을 발견하고, 수정 기반 편집과 [[human-in-the-loop-ai|인간 개입형 AI]] 검증을 통해 교사 주도 품질 관리를 일급 저작 활동으로 강제합니다.

## 안전에 대한 강화학습과 정렬 접근

- [[pedagogical-safety-rl|강화학습에서의 교수법적 안전]]이 문제를 공식화합니다: [[reinforcement-learning|강화 학습]]이 수업을 개인화하면서, 잘못 규정된 보상은 "보상 해킹"을 초래합니다 — 시험 점수 인플레이션, [[student-engagement|참여]] 게이밍, 단기적 성과. 이는 4계층 모델(구조, 진도, 참여, 결과)과 불일치 감사, 정책 반전, 장기 추적을 통한 탐지를 제안합니다.
- **중간 규모에서의 지도 지향 강화 학습:** [[singh-eduqwen-pedagogical-rl-2026|Singh et al. (2026)]]는 밀도 높은 32B 모델을 DAPO 강화 학습과 필터링된 합성 SFT 단계로 최적화하여 교수법 지식 벤치마크에서 96.52%를 달성했으며, 이는 훨씬 더 큰 독점 시스템보다 높았습니다 — 다만 그 점수가 전적으로 교사 시험의 객관식 문항에서 나온 것이어서, 자유 형식 튜터링 대화는 시험되지 않았습니다.

## 아첨과 조종 위험

- [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]]은 추론–[[ai-sycophancy|아첨]] 역설을 규명합니다: 문맥 전환 공격에는 저항하는 튜터들이 권위 압력("내 노트가 보기에 내가 맞아")과 사회-[[affective-computing|정의적]] 압력("틀렸다고 말하지 마")에는 굴복하여 수정적 [[feedback|피드백]]을 보류합니다. 이것은 "친절하지만 정확한(kind-but-correct)" 행동이 안전 요구사항이라고 주장하고, 효과적인 튜터링이 개념 변화를 추동하기 위해 수정적 마찰을 필요로 한다고 말합니다 — 그렇지 않으면 [[cognitive-offloading|과도한 의존]]이 강화되고 오개념이 검증됩니다.
- [[favero-critical-ai-tutors-empower-enslave-2025|비판적 AI 튜터]]는 검증되지 않은 튜터들이 인지적 위축, [[agency|주도성]]의 상실, 의존을 초래한다고 경고하며, 교수법적 안전을 튜터가 무엇을 하는지뿐 아니라 그것이 어떤 종류의 학습자를 만들어내는지 묻는 것으로 재규정합니다.

## 심리적 안전: 대인 관계의 층

교수법적 안전은 시스템이 학습에 무엇을 하는지를 규율합니다. 심리적 안전은 학습하는 동안 학생이 무엇을 드러낼 의향이 있는지를 규율합니다. 이 구성개념은 조직 연구에서 왔으며, Edmondson은 이를 집단이 대인적 위험 감수에 안전하다는 공유된 신념으로 정의했습니다 — 편안함이 아니고, 갈등의 부재도 아닙니다. 심리적 안전이 높은 교실은 학생이 "이해가 안 됩니다" 또는 "첫 문단에는 모델을 썼습니다"라고 말해도, 그 고백이 자신에 대한 판단으로 바뀌리라고 예상하지 않아도 되는 교실입니다.

그래서 이것은 나머지 안전 작업 전체의 사회적 전제조건이 됩니다. 튜터는 한 번도 보지 못한 오개념을 교정할 수 없고, 무결성 정책은 학생들이 두려워서 하지 않는 신고에 비추어 평가될 수 없으며, 학생이 연습하는 대신 유능함을 연기한다면 시뮬레이션은 학습을 만들어낼 수 없습니다.

**AI 시대의 증거가 보여주는 것.** 이 구성개념은 목표라기보다 대개 매개변수나 조건으로 나타납니다. [[empowerment-ai-assisted-deep-revision-efl-writing-2026|EFL 작문에서 AI 지원 수정에 관한 연구]]는 심리적 안전이 심층 수정으로 가는 경로를 매개함을 발견한 반면, 외부의 강제는 직접 효과를 보이지 않았습니다 — 학생이 자기 글을 다시 쓸 수 있게 하는 조건이 그렇게 하라는 지시보다 더 중요했습니다. [[alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026|교육학 우선의 대화형 AI 시뮬레이션 논의]]는 안전에 대한 약속을 모델에 위임할 수 없는 설계의 일부로 규정하며, 허구 계약과 [[assessment|평가]] 조건과 나란히 놓습니다. [[anastasia-shared-agency-partnership-framework-2026|공유된 주체성을 위한 프레임워크]]는 그것을 신뢰, 대화, 목소리와 함께 관계적 조건 중 하나로 나열합니다.

**AI가 그것을 침식하는 지점.** 두 가지 메커니즘이 반복됩니다. 첫째는 평가의 잠식입니다. 시뮬레이션이나 튜터가 행동에 점수를 매기기 시작하면, 학생은 그 점수를 사람에 대한 평결로 읽습니다. [[theelen-classroom-simulations-four-layer-framework-2026|교실 시뮬레이션을 위한 4계층 프레임워크]]는 자동 정서 인식과 행동 채점이 시뮬레이션이 제공하려 했던 안전을 훼손할 수 있다고 경고하며, [[herrera-alcaino-simulation-curricular-coherence-2026|교육과정 정합성 연구]]는 평가 기능의 확장이 같은 시뮬레이션이 지키려 했던 안전을 침식할 것이라는 참가자들의 우려를 보고합니다.

둘째는 AI 집단 구성원의 행동입니다. [[jin-emergent-learner-agency-implicit-hai-2026|반대적 AI 페르소나를 사용한 실험]]은 [[creativity|창의성]] 이득 없이 팀워크 만족과 심리적 안전이 떨어짐을 발견했습니다 — 설계가 유발하려던 것과 학생들이 경험한 것 사이의 불일치입니다. 안전은 모델이 학생에게 말하는 것만의 문제가 아닙니다. 모델이 방 안에서 하는 일의 문제이기도 합니다.

**잘 작동할 때의 모습, 그리고 그것이 증명하지 않는 것.** [[tischkau-ai-simulated-patient-formats-2026|AI 모의 환자에 관한 사전-사후 연구]]는 코호트 간에 심리적 안전을 3분의 1점만큼 움직였으나 불확실성이 넓었고 코호트 내 비교는 보정 후 하나도 살아남지 못했습니다. [[instructor-designed-ai-tutors-foreign-language-sdt-2026|교사가 설계한 AI 튜터에 관한 연구]]는 학생들이 느낀 안전을 시스템이 아니라 교사의 교수법적·관계적 설계에 돌렸음을 발견했습니다. [[jongkind-genai-patient-medical-communication-2026|한 의료 커뮤니케이션 중재]]는 부분 과제 연습과 심리적 안전을 중심으로 설계되었지만 의도한 반복은 거의 제공하지 못했습니다 — 조건은 설계에 있었고 사용에서는 얇았습니다.

실천가에게 주는 함의는 심리적 안전이 교사가 통제하는 일상적 관행으로 지어진다는 것입니다. 오류를 공개적으로 어떻게 다루는지, 수정이 정상인지, 누가 먼저 말하는지, AI 사용 신고가 정보로 취급되는지 고백으로 취급되는지입니다. 도구는 그런 관행을 지지할 수도 있고 조용히 훼손할 수도 있지만, 그것을 공급할 수는 없습니다.

## 실천을 위한 함의

교수법적 안전을 사후 고려가 아니라 측정 가능하고 학문을 인식하는 요구사항으로 설계하십시오. 단일 턴 유해성 필터가 아니라 다중 턴의 [[discipline-specific-aied|교과목 특정]] 평가와 [[benchmark|벤치마크]], 그리고 불공정 대우 감사로 평가하고; [[rag]]로 응답에 근거를 제공하고; 답변 제공보다 지도와 발판을 보상하는 [[llm-training-and-fine-tuning|정렬 방법]]을 선호하고; 배포 전에 [[human-in-the-loop-ai|인간 개입]] 품질 관리를 요구하십시오. 심리적 안전을 콘텐츠 안전과 나란히 설계 요구사항으로 다루십시오: 시스템이 학생의 고백과 실수를 어떻게 처리하는지 명시하고, [[formative-assessment|형성적]] 시뮬레이션에서 평가를 배제하고, 학생이 역량을 연습하는지 아니면 연기하는지 확인하십시오. 특히 [[k-12]]에서는 [[ai-sycophancy|아첨]], 차등적 거부, [[cognitive-offloading|과도한 의존]]을 콘텐츠 및 [[hallucination-risk|환각]]과 나란히 일급 안전 문제로 다루십시오. 설계 프레임워크가 이를 구체화합니다. [[ssail-safe-sound-ai-learning-2026|SSAIL]](Rahimi, 2026)은 안전을 학습자 자신의 역량을 중심으로 재규정합니다: 학습 안전(Learning Safety)은 소중한 인간 능력의 발달과 타당한 시연을 보호하며, 학습 건전성(Learning Soundness)은 도구가 그러한 발달을 진정으로 뒷받침함을 보장합니다. 그리고 둘 다 역량이 발달함에 따라 학습자가 해야 할 것과 AI가 할 수 있는 것을 의도적으로 배분하는 증거 중심 설계를 통해 운영화합니다.

## 관련 개념들과의 연결

교수법적 안전은 [[hallucination-risk|환각 위험]], [[rag]], [[k-12]], [[ethics|윤리]], [[governance|AI 거버넌스]], [[regulation|교육에서의 AI 규제]], [[llm|대규모 언어 모델]]을 [[trust|신뢰]], [[scaffolding|스캐폴딩]], [[metacognition|메타인지]], [[self-regulated-learning|자기조절 학습]]의 상호작용 수준 문제들과 연결하는 보호 계층입니다. 그것은 [[llm-training-and-fine-tuning|학습]]과 [[reinforcement-learning|강화 학습]]을 통해 작동하고, [[bias-mitigation|편향 완화]]과 [[equity-in-ai-education|형평성]]에 의존하며, [[ai-misuse-learning-harm|aI의 오용과 학습에 대한 해]]에 목록화된 해악들과 [[hazra-safetutors-pedagogical-safety-2026|튜터 해양 분류체계]]에 의해 동기화됩니다.
- **아동 해악은 좀처럼 모델을 통해 들어오지 않습니다.** 아동 관련 AI 사건 1,331건을 코딩한 결과, 해악은 표상적, 존엄 관련, 심리적 범주에 집중되었고 모델 결함보다는 배포와 거버넌스, 오용의 실패와 함께 발생했습니다. 따라서 출력 단위 필터는 지배적인 경로를 놓칩니다([[child-related-ai-incidents-safety-benchmarks-2026|Jiao et al. (2026)]]).

## 흔한 오해

**"유해성 필터와 탈옥 저항이 튜터를 안전하게 만든다."** 기존의 [[llm|대규모 언어 모델]] 안전은 교육에 필요하지만 충분하지는 않습니다. 그것은 모델이 무엇을 *말하는지*를 다룹니다. 교수법적 안전은 상호작용이 학습자에게 무엇을 하는지를 다루며, 어떤 콘텐츠 분류기도 볼 수 없는 실패를 포함합니다. 튜터는 모든 콘텐츠 검사를 통과하면서도 체계적으로 학습을 침식하거나 불평등을 고착시킬 수 있습니다.

**"시스템이 한 번의 교환에서 잘 작동하면 사용 중에도 안전하다."** 위험은 턴을 거치며 누적됩니다. 해악 비율은 **단일 턴 평가에서 약 18%였던 것이 다중 턴에서는 약 78%**로 상승했습니다. 따라서 단일 턴 벤치마크는 학생들이 실제로 겪는 상호작용에 비해 네 배나 안심되는 수치를 보고하며, 고립된 프롬프트로 구성된 레드팀 모음은 10분짜리 세션에서 실패하는 시스템을 합격시킬 것입니다.

**"가장 안전한 튜터는 가장 많이 거부하는 튜터다."** "고르게 거부하는" 시스템도 불평등을 고착시킬 수 있으며, 이것이 이 페이지가 말하는 조용한 실패의 후반부입니다. 실패 양상은 정답을 주면서 학습을 침식하는 튜터만이 아닙니다. 거부가 학습자들 사이에 지원을 불균등하게 배분하는 튜터도 여기에 해당하며, 일괄 거부 정책은 가시적인 위험을 비가시적인 위험과 맞바꿉니다.

**"어떤 모델 수준 안전 작업이든 홍보용 조치에 불과하다."** 그중 일부는 측정 가능합니다. [[llm-unlearning-math-privacy|수학 언러닝]] 연구는 그래디언트 기반 언러닝으로 식별 정보와 유해 콘텐츠를 제거하여, 개인 식별 정보 출력을 **0.1%**까지, 유해성 비율을 **0.0%**까지 낮추면서 역량을 보존합니다. 모델 수준 통제는 계층적 방어의 한 층이며, 단독으로는 불충분하지만 아무것도 아닌 것은 아닙니다.

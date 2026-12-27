---
title: 다중언어 학습
connected_resources: [mglearn]
created: "2026-08-19T09:55:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: concepts/multilingual-learning
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> AI 교육에서의 다중언어 학습은 교육 [[ai-technologies|기술]]과 LLM 기반 시스템이 언어, 방언, 저자원 언어 맥락 전반에 걸쳐 학습자들을 어떻게 지원하는지 — 그리고 AI 시스템이 주로 지배적 언어를 위해 만들어질 때의 언어적 배제 위험 — 을 다룹니다.

## 생각해 볼 질문들

- 대부분의 AI 모델은 영어 같은 고자원 언어로 주로 훈련됩니다. 만약 당신이 다른 언어로 생각하고, 공부하고, 평가받는다면, 도구가 영어로 '작동하는' 것처럼 보일 때조차 어떻게 체계적으로 불리해질 수 있을까요?
- 이 페이지는 AI의 미해결 단일언어 편향이 디지털 격차를 심화하고, 특히 남반구 전반에 걸쳐 형평성을 훼손한다고 경고합니다. AI 콘텐츠를 다른 언어로 단순히 번역하는 것 너머에 진정한 형평성은 무엇을 요구할까요?
- 자동화된 평가는 언어 편향을 보일 수 있어, 같은 추론에 대해서도 비원어민 화자에게 불리하게 작용합니다. AI 채점을 구현한다면, 한 언어에서의 정확성이 아니라 여러 언어에 걸친 공정성을 위해 무엇을 점검하시겠습니까?
- 이 페이지는 저자원 언어가 큐레이트된 코퍼스로 모델을 [[llm-training-and-fine-tuning|파인튜닝]]하여, 실제 하드웨어 제약 아래에서도 서비스될 수 있음을 보여줍니다. 효율성과 모델이 저자원 언어를 얼마나 충실하게 처리하는지 사이에 어떤 절충을 예상하시겠습니까?
- 다중언어 AI는 번역을 넘어 문화적으로 관련된 교수법 — 언어적으로 *그리고* 맥락적으로 적절한 콘텐츠 — 을 반영해야 합니다. 완벽하게 번역된 콘텐츠가 지역 맥락과 문화를 무시한다면 어떻게 학습자를 실패시킬 수 있을까요?

## 들어가며

다중언어 학습은 지배적인 언어가 아닌 언어로 공부하거나 생각하는 학습자들을 위한 교육을 다루며, AI 교육의 핵심 형평성 차원입니다: [[generative-ai|생성형 AI]]는 압도적으로 고자원 언어로 훈련되고 조정되어, 다른 모든 사람들을 체계적으로 불리하게 할 수 있습니다. 이 주제는 기술 작업(모델을 저자원 언어와 방언 코퍼스에 적응하기, 비지배 언어에서의 [[rag|검색]]), 교수법적 관심사([[culturally-relevant-pedagogy|지역에 기반한 교수]]), 구조적 형평성(누가 유용한 교육 AI에 전혀 접근할 수 있는지) — 을 아우르며, 이것은 [[digital-divide|디지털 격차]]와 [[equity-in-ai-education|형평성]]과 분리될 수 없게 만듭니다.

## 개요

다중언어 학습은 [[ai-education|AI 교육]]의 핵심 형평성 차원입니다. 생성형 AI와 [[llm|LLM]]은 압도적으로 고자원 언어로 훈련되고 조정되어, 다른 언어로 공부하거나 생각하는 학습자들을 체계적으로 불리하게 할 수 있습니다. 이 주제는 기술적 도전(모델을 저자원 언어, 방언 코퍼스, 비지배 언어에서의 [[rag|RAG]]에 적응하기), [[pedagogy|교수법적]] 관심사(문화적으로 관련되고 지역에 기반한 교수), 구조적 형평성(유용한 교육 AI에 접근하는 사람)을 아웁니다.

## 기술적 접근

- **저자원 언어를 위한 파인튜닝:** Nwogo et al. (2026)은 [[adaptive-learning|적응 학습]] 플랫폼 안에서 큐레이트된 나이지리아 피진(Nigerian Pidgin) 코퍼스로 지도 조정된 LLM을 [[multilingual-adaptive-learning-nigeria-2026|파인튜닝했고]], 양자화(4/5/8비트)가 의미 충실성과 계산 효율성 사이에서 갖는 절충을 체계적으로 분석하며, 저자원 언어가 실제 하드웨어 제약으로 서비스될 수 있음을 보여주었습니다. [[self-regulated-learning|자기조절 학습]]을 위한 [[bilingual-llm-lecture-companion-srl-2026|이중언어 LLM 강의 동반자]]도 참고하십시오.
- **코퍼스와 데이터 형평성:** 큐레이트된 코퍼스(예: 나이지리아 피진, [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]를 통한 인도 지식 체계)를 만드는 것은 학습자 자신의 언어로 모델 출력을 가능하게 하는 데 되풀이되는 전략입니다.
- **[[speech-and-voice-technologies|음성 우선]] 및 구술 맥락:** [[kutti-ai-voice-first-learning-companion|음성 우선 동반자]]와 [[structural-silence-underrepresented-language-ai-2026|구조적 침묵 분석]]은 텍스트 기반 AI가 저소외 언어 화자들에게 실패하는 맥락을 다룹니다.

## 형평성과 교수법

다중언어 AI는 번역을 넘어 [[culturally-relevant-pedagogy|문화적으로 관련된 교수법]] — 언어적으로 그리고 맥락적으로 적절한 콘텐츠를 생성하는 것 — 을 반영해야 합니다. [[llm-cultural-relevance-k12|K-12에서의 LLM 문화적 관련성]]과 [[scaffolding-critical-engagement-genai-minority-students|소수 학생들의 생성형 AI에 대한 비판적 참여]]에 대한 연구는 언어적, 문화적 정렬이 학생들이 실제로 혜택을 받는지를 규제한다는 것을 보여줍니다. 미해결된 채로 두면, AI의 단일언어 편향은 [[digital-divide|디지털 격차]]를 심화하고 [[global-south|남반구]] 전반에 걸쳐 [[equity-in-ai-education|형평성]]을 훼손합니다.

호주 [[higher-ed|대학]] 28곳의 교육 관련 AI 원칙을 감사한 결과, 28곳 가운데 어디도 비영어권 배경 학생을 다루지 않았습니다. 언어가 언급된 곳은 Edith Cowan의 허용된 사용과 Bond의 AI 번역 금지뿐이어서, 이 문제는 기관의 원칙이 아니라 개별 강좌에 맡겨져 있습니다([[gu-cultural-sensitivity-ai-principles-2026|Gu(2026)]]).

언어 간 넘나듦(translanguaging)은 생성형 [[conversational-ai|챗봇]]이 더한 편의성으로, 이전의 언어 도구에는 없던 것입니다. 24편 연구의 [[meta-analysis-systematic-review|체계적 검토]]에서 학습자들은 [[language-learning|목표 언어]]로 건너가기 위한 다리로서 자기 언어로 맥락화된 표현과 설명을 요청했고, 검토자들은 이 사용을 재포장된 것이 아니라 새로운 하위 편의성으로 분류합니다([[genai-chatbots-language-learning-affordances-review-2026|Lopez와 Arabadzhy(2026)]]).

도구 온보딩의 언어 비용은 측정 가능합니다: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari 등(2026)]]은 영어 학습자들이 비계가 제공된 [[agentic-ai|에이전트]] 제작 튜토리얼에서 원어민 화자보다 유의미하게 더 오랜 시간을 들인 반면, 개방형 설계 과제에서는 차이가 없음을 발견했습니다.

네 개 언어가 일상적으로 사용되는 곳에서도 영어가 지배적입니다. 퀴라소와 아루바의 학생 42명 중 3분의 2가 AI에 사용할 선호 언어로 영어를 꼽았고, 대화가 지역 주제로 옮겨갈 때 파피아멘투어 쪽으로 이동한 것은 GPT 세션뿐이었습니다([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush 등(2026)]]).

**지원되지 않는 언어는 프롬프트 문제가 아니라 구조적 벽입니다.** 남아프리카, 대만, 미국에 걸친 [[k-12|K-12]] [[teacher-role|교사]] 30명과의 면담에서, 여덟 명은 쓸 만한 세페디, 세소토, 아프리칸스어 산출물을 얻지 못했고, 대만의 한 교사는 두 지역 언어 중 어느 것도 전혀 얻지 못했습니다([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao 등 (2026)]]). 저자들은 모형의 기본 문화적 레퍼토리와 교실의 요구 사이의 격차를 **문화적 거리**라고 부르고, 교사가 들이는 노력과 그 노력이 쓸 만한 산출물을 낳는지로 등급을 매깁니다. 작은 수정은 낮은 거리를, 지속적인 재프롬프트는 중간 거리를, 그리고 결여된 언어, 디지털화되지 않은 지식, 콘텐츠 필터는 어떤 교사의 노력으로도 닫히지 않는 높은 거리를 표시합니다. 거리는 도구나 문화가 아니라 과제에 붙으므로, 같은 교사가 여러 수준에 놓였습니다.

## 평가 편향

다중언어 문제는 [[automated-assessment|자동화된 평가]]에도 영향을 미칩니다: [[ai-scoring-language-bias-physics|AI 채점은 언어 편향]]을 보일 수 있어(예: [[physics-education|물리]]에서), 비원어민 화자에게 불리하게 작용합니다. 평가 도구가 여러 언어에 걸쳐 공정한지를 보장하는 것은 [[assessment-validity|평가 타당도]]의 일부입니다.

LLM 기반 비교 판단은 편향이 모델이 아니라 인간 기준선을 따랐던 사례입니다: 3~6학년 정보성 [[writing-education|글쓰기]] 점수는 연구자 [[rubrics|루브릭]]과 수렴했고(r = .59~.73), 인간 채점과 유사한 다중언어 학습자에 대한 예측 편향 패턴을 보였으며, 더 큰 모델 역량이나 비용이 타당성을 개선했다는 증거는 없었습니다 ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed (2026)]]).

## 실천을 위한 함의

- **영어뿐 아니라 학습자 자신의 언어로 AI를 확장하십시오.** 영어 전용 도구를 강요하기보다 저자원 및 비지배 언어에 모델을 파인튜닝하거나 구성하십시오([[multilingual-adaptive-learning-nigeria-2026|나이지리아 피진 플랫폼]]); 가능하면 AI를 [[rag|RAG]]와 지역 코퍼스와 결합하십시오.
- **평가를 언어 편향으로부터 보호하십시오.** [[ai-scoring-language-bias-physics|AI 채점]]은 비원어민 화자에게 불리하게 작용할 수 있습니다 — [[assessment-validity|평가 타당도]]와 [[equity-in-ai-education|공정성]]을 보호하기 위해 언어를 인식하거나 인간이 중재하는 평가를 사용하십시오.
- **번역뿐 아니라 문화와 맥락을 반영하십시오.** 다중언어 AI는 번역을 넘어 [[culturally-relevant-pedagogy|문화적으로 관련된 교수법]]에 이르러야 합니다 — 언어적으로 그리고 맥락적으로 적절한 콘텐츠를 생성하십시오([[llm-cultural-relevance-k12|K-12 문화적 관련성]]).
- **AI를 다중언어 지원 구조와 결합하십시오.** 텍스트 기반 AI가 실패하는 곳에서 음성 우선 및 구술 방식을([[kutti-ai-voice-first-learning-companion|음성 우선 동반자]]) 사용하고, 이중언어 맥락에서 [[self-regulated-learning|자기조절]]을 지원하십시오([[bilingual-llm-lecture-companion-srl-2026|이중언어 강의 동반자]]).
- **디지털 격차를 주시하십시오.** AI의 단일언어 편향은 [[digital-divide|디지털 격차]]를 심화하고 [[global-south|글로벌 사우스]] 전반에 걸친 접근을 훼손합니다 — 도구 선택과 나란히 형평성 있는 인프라와 접근을 계획하십시오.
- **적응 노동은 교사에게 떠넘겨진다.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding & Liu (2026)]]는 영어 외의 언어를 가르치는 대학 교수들이 프롬프트를 조정하고, 모델의 언어를 교정하고, 내용을 문화적으로 재맥락화하고, 도구를 수시로 바꾸어 쓰는 것이 일상적임을 밝혔습니다. 그런 작업은 디지털 역량이 부족해서가 아니라 언어 위계에 의해 부과되는 것이며, 도구를 사용했는지만 헤아리는 도입 통계에서는 보이지 않습니다.

## 흔한 오해

- **"목표 언어가 첫날부터 지배적이어야 한다."** **24편 연구의 체계적 검토**에서 학습자들은 **목표 언어로 건너가는 다리로서 자기 언어로 맥락화된 표현과 설명**을 요청했고, 검토자들은 이 사용을 우회가 아니라 진정으로 새로운 하위 편의성으로 분류합니다. 모국어 지원은 회피가 아니라 [[scaffolding|비계]]로 기능했습니다.
- **"AI 언어 평가는 다중언어 작가에게 편향되어 있다."** 여기서 편향은 모델이 아니라 **인간 기준선**을 따랐습니다. **3~6학년 정보성 글쓰기**에 대한 LLM 기반 비교 판단은 **연구자 루브릭과 수렴했고(r = .59~.73)**, 인간 채점자가 보인 것과 같은 패턴을 보였습니다. 그것은 절대적 의미의 공정성 증거가 아니라, 모델이 이미 존재하는 왜곡 위에 새로운 왜곡을 더하지 않았다는 증거입니다.
- **"번역 품질의 출력이 유용한 부분이다."** 다리로 쓰는 사용은 대체가 아니라 설명적이고 상황적입니다. 학습자 자신의 산출을 대체하는 도구는 다리가 가능하게 하려던 연습을 제거합니다.

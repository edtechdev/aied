---
title: LLM 훈련과 미세 조정
created: "2026-05-07T10:44:35-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works]
connected_resources: [omniedu]
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [generative-ai, llm, intelligent-tutoring, adaptive-learning, reinforcement-learning, open-source, educational-nlp]
audience: [educational technology developers, software developers, instructional designers, researchers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety]
translation_of: concepts/llm-training-and-fine-tuning
source_updated: "2026-12-15T10:02:30-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-11"
    agent: hermes-agent
connected_concepts: [llm, ai-technologies, rag, prompt-engineering, reinforcement-learning, intelligent-tutoring, adaptive-learning, automated-assessment, automated-essay-scoring, ai-feedback-quality, educational-nlp, simulating-students, student-modeling, open-source, benchmark, assessment-validity, pedagogical-safety, ai-sycophancy, hallucination-risk, privacy, human-in-the-loop-ai, metacognition, scaffolding, ai-education]
connected_articles: [singh-eduqwen-pedagogical-rl-2026, learnlm-improving-gemini-learning, teachlm-post-training-llms-education, tact-pedagogically-adaptive-esl-tutoring, swim-student-writing-simulation-2026, misconception-acquisition-dynamics-llms-2026, jeon-isd-agent-bench-2026, wang-socratic-guides-heuristic-reinforcement-learning-2026, special-r1-rl-special-education, chung-personalized-ai-tutors-llm-reinforcement-learning-2026, lee-pedagogy-r1-pedagogical-large-reasoning-model-2025, omniedu-open-educational-foundation-models-2026, garrod-edu-qurating-educational-data-curation-2026, lora-finetuned-control-systems-course-qa-2026, aiawe-automated-writing-evaluation, llm-graders-computer-science-exams-2026, iks-instruct-dataset-indian-knowledge, llm-children-reading-story-generation, bert-discourse-english-teaching-2026, nuclear-diffusion-text-to-image-learning-2026, distilling-self-explaining-lm-learning-analytics-2026, llm-unlearning-math-privacy, reflection-level-classification-hungarian-essays-2026, multimodal-item-parameter-estimation-2026, know-when-to-trust-ai-scoring-reliability-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, customizing-ai-writing-pedagogy-systematic-review-2026, gpt-item-generation-l2-listening-2026, wraft-automated-writing-evaluation-argumentative-2026, educational-llm-alignment, yasar-llms-iterative-pedagogical-design-2026, zhuang-zhang-chatgpt-math-teacher-education-2026, eduframetrap-llm-sycophancy-educational-safety, contextual-sycophancy-ai-literacy, hazra-safetutors-pedagogical-safety-2026, reddig-maclellan-personalized-feedback-llm-2026, simulated-students-tutoring-dialogues-2026, inside-llm-student-simulator-reasoning-2026, history-aware-student-simulation, liang-k12-kgraph-curriculum-knowledge-graph-2026, gao-homework-in-the-wild-mllm-perception-2026, karumbaiah-feature-engineered-language-models-science-explanations-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **LLM 훈련과 미세 조정** — 교육 AI 모델이 어떻게 만들어지는가입니다. 사전 훈련부터 사후 훈련, 적응까지의 파이프라인, 각 단계의 비용, 그리고 증거가 말하는 그것이 사들이는 것. 조직화하는 문제는 **유인 불일치**입니다. 범용 모델은 대답하도록 최적화되지만, 교수는 대답을 보류하는 것을 요구합니다. 사후 훈련과 미세 조정은 그 행동을 바꾸는 두 개의 지렛대이며, 이 지식베이스의 가장 분명한 결과는 그것들이 *세 번째* 선택이지 첫 번째가 아니라는 것입니다. 검색과 프롬프트가 결정에서 더 앞에 오며, 이곳의 한 연구는 단순 프롬프트가 이긴 과제를 지도 미세 조정이 실패하는 것을 발견했습니다([[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]]). 무엇으로 만들지를 결정하는 [[educational-technology-developers|교육 소프트웨어 개발자]]와 교수 실무자를 위해 쓰였습니다.

## 생각해 볼 질문들

- 일반 모델이 너무 쉽게 대답하는 튜터링 과제가 있다면, 여러분의 첫 번째 수는 더 나은 프롬프트입니까, 자신의 자료에 대한 검색입니까, 훈련입니까? 어느 것이 도움이 되었는지 알기 위해 무엇을 측정해야 합니까?
- 미세 조정은 데이터가 필요합니다. 여러분 프로젝트의 훈련 예시는 어디서 오며, 누가 소유하고, 사용되기 전에 어떤 프라이버시 검토가 필요합니까?
- 이곳의 한 연구는 [[assessment|평가]] 데이터로 모델을 미세 조정하는 것이 *형식과 유사도*를 개선한 반면, 별도의 미세 조정은 [[feedback|피드백]] 생성에서 완전히 실패했다는 것을 발견했습니다. 그것은 훈련 방법을 과제에 맞추는 것에 관해 무엇을 시사합니까?
- 강화 학습을 사용한 사후 훈련은 모델에게 대답이 아니라 안내하도록 가르칠 수 있습니다. "잘 안내한다"를 포착하기 위해 여러분은 어떤 보상을 작성하겠으며, 모델은 그것을 어떻게 게임화하겠습니까?
- 이 지식베이스는 모델과 프롬프트의 선택이 LLM과 [[learning-gains|학생 학습 성취]] 사이의 간극의 약 15%만을 차미한다고 보고합니다. 그것이 옳다면, 그것이 여러분의 직접 구축 대 구매(build-versus-buy) 결정을 어떻게 바꾸어야 합니까?
- 정확한 미세 조정 모델도 긴 대화에서는 불안전할 수 있습니다. 하나를 감독 없이 학생들과 대화하게 하기 전에 무엇을 시험하겠습니까?

## 들어가며

교육 AI 개발은 두 방향에서 같은 벽에 부딪힙니다. 범용 언어 모델은 유용함에 대한 인간의 선호로 사후 훈련되는데, 이는 실제로 즉시 완전히 대답한다는 뜻입니다. 반면 튜터링은 정반대를 요구합니다. [[pedagogy|교수학적]] 목표가 대답을 건네는 것이 아니라 학생이 대답에 도달하도록 돕는 것이기 때문입니다. 동시에 일반 모델은 여러분의 교육과정, [[rubrics|루브릭]], 기관의 어조에 대해 아무것도 모르며, 아무리 프롬프트 엔지니어링을 해도 그것들을 신뢰성 있게 설치하지는 못합니다.

이 페이지는 모델이 아니라 여러분이 보내는 텍스트를 바꾸는 기법들을 다룹니다. 그것들은 **점점 더 큰 헌신의 사다리** 위에 놓여 있습니다. 프롬프트, 그다음 검색, 그다음 파라미터 효율적 적응, 그다음 완전 미세 조정, 그다음 선호 또는 보상 신호를 사용한 사후 훈련입니다. 각 단은 마지막보다 더 많은 데이터, 더 많은 계산, 더 많은 평가 규율을 요구하고, 특정한 측정이 그 상승을 정당화하지 않는 한 아래 단보다 나쁜 첫 선택입니다. 연구 문헌의 상당 부분은 그 사다리의 꼭대기만 보고하여, 개발자가 검색으로 충분했을 때 훈련에 손을 뻗기 쉽게 만듭니다.

이 페이지는 구축자가 실제로 마주하는 결정들을 중심으로 조직됩니다. 어떤 지렛대를 당길 것인가(이 절과 다음 절), 적응이 실제로 무엇을 사들이고 무엇을 치르는가, 사후 훈련이 적응으로는 형성할 수 없는 무엇을 형성할 수 있는가, 그리고 이 시스템들이 어떻게 실패하는가. 용어는 표준적 의미로 사용됩니다. **사전 훈련**은 일반 코퍼스에 대한 처음부터의 단계이고, **사후 훈련**은 그것 이후에 행동을 형성하는 모든 것(지도 미세 조정, 선호 최적화, 강화 학습)이며, **미세 조정**은 사후 훈련의 지도 단계와 이후의 과제·도메인 적응 작업을 함께 이르며 파라미터 효율적 방법을 포함합니다.

## 단계별 훈련 파이프라인

접근성이 매우 다른 세 단계가 있습니다. 한 논문이 어느 단계를 묘사하는지 아는 것이 이 문헌의 대부분의 오독을 막아줍니다.

**사전 훈련**은 일반 텍스트 코퍼스로부터 기반 모델을 구축합니다. 이것은 모델의 광범위한 능력을 만들어내는 단계이며, 사실상 모든 교육 프로젝트의 손이 닿지 않는 곳에 있습니다. 비용은 수백만 달러로 측정되고 데이터는 웹 규모의 크롤입니다. 이 지식베이스의 어떤 것도 그것을 하지 않습니다. 이것이 실무자에게 주는 관련성은 실행 가능하기보다는 진단적입니다. 사전 훈련 데이터는 모델의 행동에 대한 지배적인 지렛대이며, 그것이 여러분이 당길 수 없는 유일한 지렛대입니다. 그 비대칭이 이 분야의 남은 기법들이 모두 이미 훈련된 모델 위에서 작동하는 이유입니다.

**사후 훈련**은 기반 모델 위에 행동을 형성합니다. 지도 미세 조정(SFT)은 모델에게 시연을 모방하도록 가르치고, 선호 최적화와 강화 학습은 보상 모델이나 인간 판단의 집합이 더 높게 평가하는 출력 쪽으로 그것을 밀어냅니다. 이것이 모델에게 대답이 아니라 안내하도록 가르칠 수 있는 단계이며, 가장 놀라운 교육 결과들이 살아 있는 곳입니다. 그것은 또한 보상 설계에 가장 민감한 단계이기도 합니다. 보상은 여러분이 원하는 것의 압축된 명세이며, 모델은 여러분이 실제로 쓴 무엇이든 최적화하기 때문입니다.

**적응**은 기존 모델을 여러분의 과제나 도메인에 맞춥니다. 대개 훨씬 적은 데이터와 계산으로 이루어집니다. 그 가운데 LoRA가 흔한 형태인 파라미터 효율적 미세 조정(PEFT)은 소수의 추가된 파라미터를 훈련시키고 기반 가중치는 얼려 둡니다. 완전 미세 조정은 모든 것을 갱신합니다. 증류와 언러닝은 그것들 곁에 놓입니다. 아래 절들이 각각을 차례로 다룹니다. 대부분의 교육 개발자에게 이것이 실천적인 단계입니다. 수백에서 수천 개의 예시와 단일 GPU로 배포 가능한 모델을 만들어낼 수 있는 단계입니다.

## 프롬프트할 것인가, 검색할 것인가, 훈련할 것인가? 먼저 오는 결정

그 질문에 관해 이 지식베이스가 가진 가장 강한 단일 결과는 훈련 연구가 아니라 검색 연구입니다. 강좌 지식베이스 도우미를 구축하며, Shen et al. (2026)은 세 가지 구성에서 로컬 모델을 평가하고 **검색이 아니라 모델이 1차 설계 결정**이라는 것을 발견했습니다. 검색이 없는 그들의 로컬 LLM은 **52.3%** 정확도에만 도달하여 TF-IDF 기준선 **55.4%**보다 *낮았으며*, 미세 조정 없이 [[rag|검색 증강 생성]]을 더하는 것만으로 **66.6%**로 끌어올렸습니다([[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen, 2026]]). 그들이 또한 시험한 미세 조정 구성들은 검색 어블레이션, 양자화, 쿼리당 에너지와 나란히 보고되어, 그 비교를 이례적으로 정직하게 만듭니다. 접지 없는 기반 모델은 수십 년 된 어휘적 방법보다 나쁠 수 있으며, 가장 싼 해결책은 훈련이 아닙니다.

이 분야가 실제로 구축하는 것도 비슷한 순서를 반영합니다. [[writing-education|서술 교육]]을 위한 AI 맞춤화에 관한 23개의 경험적 연구(2020–2025)에 대한 [[meta-analysis-systematic-review|PRISMA]] 지침 검토는 **프롬프트 엔지니어링이 우세(N = 13)하고, 미세 조정(N = 7)과 혼합 구조(N = 3)가 그 뒤를 따른다**고 발견했습니다([[customizing-ai-writing-pedagogy-systematic-review-2026|Luo, 2026]]). 이 검토의 더 날카로운 발견은 기법 순위가 아니라 구조적 어긋남입니다. 명시된 교수학 목표는 서술 과정, [[feedback-literacy|피드백 리터러시]], 고차원 학업 기술 쪽으로 이동했지만, 지배적인 구현들은 여전히 프롬프트 설계나 미세 조정을 통해 산출 중심의 목표를 추구합니다.

프롬프트와 훈련이 정면으로 비교된 곳에서는 결과가 과제에 따라 달랐는데, 이것이 바로 결정이 가정되지 않고 측정되어야 하는 이유입니다.

- **목표가 안정된 출력 형식이나 통제된 속성일 때 훈련이 이깁니다.** L2 듣기 평가를 위한 자동 [[automated-question-generation|문항 생성]]에서 반복적 프롬프트 정교화는 정체기에 도달했고, *최적화된 프롬프트에 대해* GPT-4.1을 미세 조정하는 것이 프롬프트 단독을 넘어서는 생성을 개선했습니다. 남은 이득의 동력이 프롬프트 설계가 아니라 모델 적응임을 분리한 것입니다([[gpt-item-generation-l2-listening-2026|Aryadoust and Wong, 2026]]).
- **목표가 판단이 담긴 텍스트일 때 프롬프트가 이깁니다.** *채점*에 성공적으로 미세 조정된 바로 그 시스템이 *피드백*에서는 실패했습니다. WrAFT에서 미세 조정된 GPT-4o 모듈은 360개의 홀드아웃 TOEFL 에세이에서 QWK 0.84와 RMSE 0.44에 도달했지만, 피드백 생성을 위한 지도 미세 조정은 잘리고 파싱 불가능한 출력을 만들어냈습니다. 반면 Claude 3.7을 직접 프롬프트하는 것이 교사들이 최고로 평가한 피드백을 만들어냈습니다([[wraft-automated-writing-evaluation-argumentative-2026|Labib, 2026]]). 미세 조정은 모델에게 점수를 맞추는 것을 가르쳤지만, 글을 쓰는 것은 가르치지 못했습니다.
- **목표가 페르소나나 루브릭일 때 프롬프트 수준의 형성화가 훈련을 대신할 수 있습니다.** 루브릭 안내 프롬프트를 반복적으로 공동 정교화한 것이 미세 조정 없이 학생 설계 작업에 대한 LLM–인간 합의를 **54.75%에서 81.25%**로 높였고(Cronbach's Alpha 0.393 → 0.798)([[yasar-llms-iterative-pedagogical-design-2026|Yaşar, 2026]]), 문헌에 기반한 맞춤 GPT 프롬프트는 폭넓은 프롬프트의 **0.40** 대비 **0.98**의 존재도로 목표 [[math-education|수학]] [[misconceptions|오개념]]을 이끌어냈습니다([[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang and Zhang, 2025]]).
- **과제 데이터가 있을 때 작은 미세 조정 인코더는 프롬프트된 더 큰 모형을 이길 수 있습니다.** 8학년 과학 설명을 평가할 때 미세 조정된 RoBERTa는 여섯 내용 단위에 걸쳐 F1 0.86~0.92를 기록했고, few-shot Llama 3은 정확도에서 우연보다 높았으나 F1에는 약했습니다([[karumbaiah-feature-engineered-language-models-science-explanations-2026|Karumbaiah and Ganesh (2026)]]). 미세 조정은 가용 데이터 규모에서 8B Llama 3을 돕지 못했고, 피처 엔지니어링 분류기는 네 단위에서 두 번째로 좋은 상태를 유지했습니다. 선택은 주석 비용과 과제 고착(task lock-in) 대 프롬프트 유연성입니다.
- **그 모든 것에는 천장이 있다.** Hardy and Kim (2026)은 모델과 프롬프트의 선택을 합쳐 LLM과 학생 학습 성취 사이의 어긋남의 약 **15%**만을 차미하며, 나머지는 모델들에 걸쳐 공유된다고 추정합니다. 그리고 그들은 벤치마크 가중치 부여와 만장일치 투표 앙상블이 정렬을 *더 나쁘게* 만들었다고 발견했습니다([[educational-llm-alignment|Hardy and Kim, 2026]]). 사전 훈련 데이터가 지배적인 지렛대이며 그것이 당길 수 없는 유일한 것이라면, 이 기법들 중 어떤 것이 달성할 수 있는 것에 대한 기대는 그에 맞추어 보정되어야 합니다.

## 미세 조정이 사들이는 것: 규모에 대한 통제 가능성

일반 모델이 여러분이 필요한 속성을 유지하도록 만들 수 없을 때, 적정한 데이터셋에 대한 미세 조정이 종종 그럴 수 있습니다. 그리고 되풀이되는 결과는 *규모보다 조준이 이긴다*는 것입니다. 전문가가 설계한 아동 읽기 교육과정으로 미세 조정된 세 개의 8B 모델은 난이도 관련 지표에서 제로샷 GPT-4o와 Llama 3.3 70B를 능가했으며, 안전 문제는 미미했습니다. 저자들은 이것을 **규모에 대한 통제 가능성**으로 틀 짓습니다. 작은 모델은 일반 모델이 요구될 수 없는 방식으로 특정 읽기 수준과 오류 패턴에 맞춰 조정될 수 있기 때문입니다([[llm-children-reading-story-generation|Shen, 2026]]).

그 패턴은 매우 다른 과제들에 걸쳐 반복됩니다.

- **교육과정 접지.** 인도 지식 체계에 접지된 24,795개 예시의 다국어 지시 데이터셋은 7B 미세 조정을 만들어 5인 판정 패널에서 **6.39**를 기록하게 했습니다(1,201개의 층화 문항에 대한 중앙값). 이것은 배포 비용의 일부로 강한 일반 참조 모델과 **0.15** 이내의 차이입니다. 한편 같은 기반 모델은 미세 조정 없이는 IKS 특정 차원에서 **거의 제로에 가까운** 점수를 기록했습니다([[iks-instruct-dataset-indian-knowledge|Singaravelu et al., 2026]]). "일반적으로 유능한 것"과 "여기에서 유능한 것" 사이의 그 간극이 도메인 적응의 전부입니다. 저자들이 보고한 반직관적 세부 사항도 주목하십시오. 품질은 데이터 정제와 함께 단조롭게 상승하지 *않았습니다*.
- **[[curriculum-design|교육과정]] 구조화 자료는 표본 효율적입니다.** 약 2,300개 표본의 동일 예산 아래에서 인민교육출판사 교과서의 [[k-12|K–12]] [[knowledge-graph|지식 그래프]]에서 도출한 질의응답 쌍으로 미세 조정한 모형이 여덟 개 주류 지시 문장 말뭉치의 같은 크기 조각을 앞섰고, 그 이득은 훈련된 교과 밖으로도 전이되었습니다. 교육과정 구조가 교육용 훈련 자료를 구별 짓는 요소라는 증거입니다([[liang-k12-kgraph-curriculum-knowledge-graph-2026|Liang 외(2026)]]).
- **값싸게 얻는 평가 신뢰성.** 대략 **3,900**개의 모아진 채점 예시에 훈련된 단일 LoRA 어댑터는 다섯 개의 작은 공개 모델(4B–30B)을 두 개의 컴퓨터 과학 시험에 걸쳐 인간 채점자와 동등 이상으로 끌어올렸고, 페르소나 민감도를 거의 지웠습니다(드리프트 ≤ 0.32 MAE)([[llm-graders-computer-science-exams-2026|Habibullah, 2026]]). 하나의 어댑터, 하나의 데이터셋, 여러 기반 모델 — 이것이 실천적 배포의 형태입니다.
- **선택적 자동화.** 자신감은 채점 오차의 신뢰할 만한 예측 변수였습니다(β = −0.602, p < .001). 가장 자신감 없는 응답의 하위 **20%**를 인간 검토로 라우팅하는 것이 미세 조정된 GPT-3.5 모델을 r = 0.781에서 **r = 0.822**(RMSE 0.5990 → 0.5544)로 옮기면서 수동 채점 작업을 약 **80%** 줄였습니다([[know-when-to-trust-ai-scoring-reliability-2026|Organisciak and Acar, 2026]]). 여기서 미세 조정은 인간을 대체하는 것이 아닙니다. 인간의 주의를 감당 가능하게 만드는 것입니다.
- **손으로 채점하지 않아도 될 구성개념의 측정.** 미세 조정된 헝가리 트랜스포머(hubert-base-cc, PULI-BERT-Large)는 [[teacher-education|교사 훈련]]에서 [[reflection|성찰]] 서술 채점을 위해 TF-IDF 특징과 Qwen3 임베딩과 비교 [[benchmark|벤치마킹]]되었습니다([[reflection-level-classification-hungarian-essays-2026|Csibi et al., 2026]]). 미세 조정된 [[multimodal|다중 모달]] 모델(Qwen3.5 기반)이 객관식 문항의 문항 특성 곡선을 재구성함이 보여졌습니다. 3PL과 MCM 곡선에 인코딩된 응답 패턴을 알려지지 않고 학습한 것입니다([[multimodal-item-parameter-estimation-2026|Ormerod and Kim, 2026]]).
- **견고성 훈련은 배포 격차의 일부를 되사올 뿐, 전부를 되사지는 못합니다.** 모델이 스스로 검증한 답과 합성적으로 열화된 뷰에 대한 자기 정렬 훈련은 깨끗한 숙제 이미지와 촬영된 숙제 이미지 사이의 평균 33.9포인트 격차 가운데 7.0~9.0포인트를 회복했으나, 깨끗한 이미지 정확도 2~3포인트를 대가로 치렀습니다([[gao-homework-in-the-wild-mllm-perception-2026|Gao et al., 2026]]). 모델이 실제로 만나게 될 분포를 향해 훈련하는 것은 할 만한 일이지만, 그 맞교환은 공짜가 아니라 명시적입니다.

## 실천에서의 파라미터 효율적 적응

LoRA와 그 친척들은 대부분의 교육 팀이 실제로 일할 곳이며, 이 문헌은 그것들이 어떻게 행동하는지에 관해 이례적으로 구체적인 지침을 담고 있습니다.

**랭크는 최대화할 다이얼이 아니라 트레이드오프이다.** Lu et al. (2026)은 선형 제어 시스템 강좌에서 360개의 시스템–사용자–조수 대화를 구축하고, 답변을 풀이–방법–교수 포인트 형식으로 재구성하고, 랭크 4, 8, 16에서 Qwen2.5-3B와 7B에 LoRA를 적용했습니다. 구조화된 출력 coverage는 기반의 거의 제로에서 대략 **1.00**으로 이동했고, 최적 구성(7B, r = 16)은 ROUGE-L **0.4093**에 도달했으며, 그 이득에 대한 부트스트랩 신뢰구간은 전적으로 0 위에 있었습니다. 그러나 **어댑터 파라미터 100만 개당 이득은 랭크가 오름에 따라 단조롭게 감소했습니다**. 따라서 강좌 수준의 정렬은 공짜 업그레이드가 아니라 규모-랭크 트레이드오프입니다([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]). 그들의 지표는 유사도와 형식을 측정하며 도출적 정확성을 측정하지 않는데, 이것이 이 평가 계열 전체에 대한 표준적 주의 사항입니다.

**규모는 성공을 예측하지 않으며, 동일한 설정은 구조에 따라 다르게 행동한다.** LoRA로 적응된 Gemma-3-27B-it 위에 구축된 공개 소스 자동 서술 평가 시스템 AiAWE는 RMSE 0.474, QWK 0.828, 그리고 360개의 평가 에세이에서 인간 점수와 ±0.5 이내의 합의 **90.56%**에 도달하여, LLaMA-3.3-70B와 미세 조정된 GPT-3.5 기준선을 능가했습니다. 소비자용 서버에서 실행되면서 말입니다. 점수보다 더 중요한 세 가지 발견이 있습니다. 모델 규모는 LoRA 적응 하에서 하위 성능의 신뢰할 만한 예측 변수가 **아니었고**, **동일한 LoRA 하이퍼파라미터가 구조에 걸쳐 질적으로 다른 적응 행동을 만들어냈으며**, 잘 조정된 중간 규모 공개 모델이 독점 시스템과 경쟁할 수 있었습니다([[aiawe-automated-writing-evaluation|Gayed, 2026]]).

**어떤 층을 적응시킬 것인가는 진짜 결정이다.** [[language-learning|영어]] 교수를 위한 담화 분석 시스템에서, 잘린 BERT를 **마지막 네 개의 트랜스포머 층만 갱신**하여 미세 조정하는 것이 두 대안 모두를 이겼습니다. 최상위 층만 적응시키는 것은 더 낮은 천장에 부딪혔고, 전체 12층 미세 조정은 과적합하고 진동했습니다([[bert-discourse-english-teaching-2026|Wang, 2026]]).

**기반 구조가 파라미터 수보다 더 중요할 수 있다.** 1,000개의 캡션 달린 핵공학 이미지에 대해 세 개의 공개 텍스트-이미지 모델을 미세 조정하는 것이 Stable Diffusion XL을 실질적으로 개선했고, SD-v3.5-Medium에는 제한된 이득을 주었으며, 플로우 매칭 Flux.1 모델에는 **전혀 측정 가능한 개선을 만들어내지 못했습니다**([[nuclear-diffusion-text-to-image-learning-2026]]). 미세 조정 레시피는 구조를 가로질러 이식되지 않으며, 이것은 AiAWE가 반대 방향에서 보고하는 같은 교큑입니다.

**적응 비용과 데이터 수요는 측정 가능하며, 둘 다 작고 표적화된 실행에 유리합니다.** Jung et al. (2025)은 Mistral-7B-Instruct-v0.2를 LoRA로 미세 조정해 지식 추적기 CLST를 만들고, 2만 1천 표본 실행에 대해 RTX A6000에서 약 **6.8시간과 1.7kWh**의 세션 수준 비용을 보고했으며, AKT 기준선은 **50초와 3.47Wh**로 대략 **490배** 더 에너지 효율적이었습니다([[jung-clst-cold-start-knowledge-tracing-2025|Jung et al. (2025)]]). 같은 미세 조정은 얇은 데이터에서도 정확도를 유지했습니다. 훈련 세트가 **16명에서 64명**으로 늘어나자 출력 보정이 회복되었고, CLST는 훈련 학생이 8명뿐인 상태에서도 차선 모델을 최대 **24.52%** 앞섰습니다. 따라서 정확도 격차는 공짜 승리가 아니라 비용이 따르는 트레이드오프입니다.

두 개의 인접 기법이 적응 단계를 마무리합니다. **증류**는 크거나 블랙박스인 시스템을 작고 배포 가능한 것으로 압축합니다. 2단계 파이프라인은 적합된 블랙박스 ML 추정기와 그것의 사후 해석을 작은 공개 가중치 LLM으로 증류했으며, 2B 파라미터 "멘티"가 오라클 효과 표면의 거의 무손실 회복을 달성했습니다(r > .90). 그 결과는 자신이 설명한다고 주장하는 귀인에 대해 모든 서술을 감사하는 충실성 우선 평가 아래 보고되었습니다([[distilling-self-explaining-lm-learning-analytics-2026|Pan, 2026]]). **언러닝**은 훈련 이후에 목표가 된 콘텐츠를 제거합니다. 그래디언트 기반 언러닝이 PII와 유해 콘텐츠를 벗겨내기 위해 세 개의 모델에 적용되었고, 두 가지 제거 순서(PII 우선과 유해 콘텐츠 우선)로 시험되었습니다([[llm-unlearning-math-privacy|Li, 2026]]). 이것이 모델이 지니면 안 될 것을 암기했을 때 관련되는 도구입니다.

## 사후 훈련: 형식뿐 아니라 행동의 형성화

적응은 모델에게 *무엇을 생산할지*를 가르칩니다. 사후 훈련은 그것에게 *어떻게 행동할지*를 가르칩니다. 이것이 교수학 결과가 가장 놀라운 곳이며, 보상 또는 선호 신호의 설계가 모든 것을 결정하는 곳입니다.

**파이프라인 결과.** Singh et al. (2026)은 Qwen3-32B를 세 단계 — 초기 RL, 합성 SFT, 최종 RL — 를 통해 EduQwen으로 변형하여, CDPK 벤치마크에서 **96.52%**에 도달하고 Gemini-3 Pro의 **90.55%**를 넘어섰습니다. 중간 결과들이 교훈적인 부분입니다. 첫 RL 단계만으로 94.13%에 도달했고, 40,000개의 자체 생성 응답에 대한 SFT가 96.20%로 끌어올렸으며, 최종 RL 라운드가 마지막 일부를 더했습니다. 보상 모델은 **직접 답변보다 안내 응답**을 우선시했고, 어려운 부정 예시 채굴은 기반 모델이 이미 푼 문항을 배제했으며, 롤아웃은 다단계 교수학 결정을 포착하기 위해 5단계에서 8단계로 연장되었습니다([[singh-eduqwen-pedagogical-rl-2026|Singh, 2026]]). 이에 대해 — **97개 모델**에 걸친 실제 [[teacher-role|교사]] 전문성 개발 시험에서 뽑힌 Pedagogy Benchmark는 **28%에서 89%**까지의 정확도를 발견했습니다. 이것은 교수학 지식이 일반 사전 훈련 중에 부수적으로 획득되지 않는다는 증거입니다([[cdpk-pedagogy-benchmark-llms|Lelièvre et al., 2025]]).

**발화가 아니라 결정의 훈련.** TACT는 13개 전략 분류와 2축 학생 행동 분류에 튜터를 사후 훈련시켜, Qwen3.5-4B 백본 대비 **20.30포인트**를 얻었습니다. 훈련 중에 이용 가능했던 학습자 상태 표식을 보류하는 진단 벤치마크를 사용하여, 모델이 대화로부터 상태를 추론해야 하게 한 것입니다([[tact-pedagogically-adaptive-esl-tutoring|Yang, 2026]]). 같은 논리가 [[special-education|특수 교육]] 정렬을 위한 Special-R1([[special-r1-rl-special-education|Lee, 2026]])와 모델을 답변자가 아니라 [[socratic-method|소크라테스적]] 안내자로 정렬하는 휴리스틱 RL 작업([[wang-socratic-guides-heuristic-reinforcement-learning-2026|Wang, 2026]])에도 나타납니다. 사후 훈련은 모델이 말하는 것만 형성할 필요가 없습니다. 한 플랫폼은 보호된 튜터링 [[conversational-ai|챗봇]]과 다음 연습 문제를 고르는 강화 학습 에이전트를 짝지어, 훈련된 정책이 학습자가 다음에 무엇을 할지를 결정하게 합니다([[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung, 2026]]).

**증류된 추론 모델.** 교수학 행동에 이르는 더 싼 경로는 작은 모델이 더 큰 모델을 모방하도록 가르치는 것입니다. Pedagogy-R1(1.5B와 7B)은 QwQ-32B 교사로부터 증류된 교수학적으로 필터링된 출력에 대해 지시 조정되었고, Chain-of-Pedagogy 프롬프트와 짝지어졌습니다([[lee-pedagogy-r1-pedagogical-large-reasoning-model-2025|Lee, 2025]]).

**지시 조건부 사후 훈련 대 진정한 데이터.** LearnLM은 교육 모델 훈련을 *교수학적 지시 따르기*로 틀 짓습니다. 개발자와 교사가 하나의 교수학 정의에 구애받지 않고 튜터 행동을 명세할 수 있게 하는 시스템 수준 지시를 담은 것입니다. 그것은 공동 훈련을 통해 Gemini의 사후 훈련 단계에 혼합되며, 전문가들은 그것을 GPT-4o(**+31%**), Claude 3.5 Sonnet(**+11%**), 기반 Gemini 1.5 Pro(**+13%**)보다 선호했습니다. 핵심 발견은 긴 대화에서 미묘한 교수학 지시를 따르는 데 **RL이 SFT 단독보다 실질적으로 더 효과적이다**는 것입니다([[learnlm-improving-gemini-learning|Team, 2025]]). TeachLM은 반대의 베팅을 합니다. [[prompt-engineering|프롬프트 엔지니어링]]은 임시방편이며 희소한 재료는 *진정한* 학습자–튜터 상호작용 데이터라는 것입니다. 엄밀한 익명화 하의 1대1 세션 **100,000시간**에 훈련된 그것은 학생의 말하는 시간을 두 배로 하고, 질문 방식을 개선하며, 대화 차례를 **50%** 늘립니다([[teachlm-post-training-llms-education|Perczel, 2025]]). 둘은 함께 설계 공간을 규정합니다. 데이터가 희소할 때는 지시 조건부 사후 훈련, 그것을 가졌을 때는 진정한 튜터링 상호작용에 대한 미세 조정입니다.

**감독의 질이 감독의 양을 이긴다.** 서술 [[simulation|시뮬레이터]]를 위한 SWIM의 진행이 가장 깔끔한 시연입니다. 루브릭 접지 프롬프트는 제한된 숙련도 통제를 주었습니다(Claude Sonnet에 대해 최고 평균 특성 QWK 0.577, GPT-5.4에 대해 0.422, 공개 7B 모델에 대해 거의 제로). 지도 미세 조정이 그 7B 모델을 **0.474 ± 0.023**로 끌어올렸습니다. 자동 에세이 채점에서 파생된 보상에 대한 GRPO는 모든 특성과 프롬프트에 걸쳐 **0.618 ± 0.005**로 더 끌어올렸으며, 보상은 다중 특성 설정에서 정확 일치 보상이 너무 희소하기 때문에 밀집된 특성 정규화 정확도로 설계되었습니다([[swim-student-writing-simulation-2026|Do, 2026]]). 오개념 모델링 연구는 감독이 무엇을 *담고* 해야 하는지에 관해 더 날카로운 결론에 도달합니다. 지시 조정된 모델은 **단계 수준 풀이 추적**에 훈련되었을 때만 대수 오개념을 배웠으며, 최종 답변만으로 훈련되었을 때는 모든 데이터 규모에서 정확도가 **30% 아래**에 머물렀습니다. 그것의 학생 역할은 배운 오류를 일반화하여, 올바른 예시가 **4개 중 1개**의 비율까지 명시적으로 혼합될 때까지 그렇게 했으며, 튜터 역할은 그러한 비용 없이 공동 훈련된 열 개의 오개념에 걸쳐 올바른 정확도를 **93%에서 98%**로 유지했습니다([[misconception-acquisition-dynamics-llms-2026|Liu, 2026]]).

**정확도를 포기하지 않고 훈련 비용을 줄일 수 있습니다.** 어드밴티지가 낮은 GRPO 완성 응답을 0.5의 비율로 폐기하자 훈련이 14.1시간에서 7.2시간으로 줄고 F1이 소폭 상승했으며, 랭크와 훈련 단계에 따라 크기가 조정되는 위치 보상이 정적 보상을 앞섰습니다([[srjudge-knowledge-concept-tagging-2026|Yang et al. (2026)]]).

훈련 데이터 자체가 모델이 정제할 수 있는 무언가입니다. Edu-QuRating은 선호 증류를 교육 데이터 정제에 적응시켜, 단일한 "이것은 교육적인가?" 점수를 사실적 정확도, 교수학 구조, 수준 적합성을 아우르는 20개의 루브릭 차원으로 대체합니다([[garrod-edu-qurating-educational-data-curation-2026|Garrod, 2026]]).

**이론은 훈련의 비계가 될 수 있다.** [[learning-design|교수 시스템 설계]]를 자동화하는 [[agentic-ai|에이전트]]를 위해, 고전적 ADDIE와 Dick & Carey 프레임워크의 혼합에 ReAct 방식 추론을 더한 것이 순수 이론(구조화되었지만 융통성 없음)과 기법 전용 에이전트(융통성 있지만 접지 없음) 모두를 능가했습니다. 51변수 맥락 행렬의 **25,795**개 시나리오에 걸쳐, LLM-as-judge 편향을 줄이기 위한 다중 판정 프로토콜을 사용하여 말입니다([[jeon-isd-agent-bench-2026|Jeon, 2026]]). 그리고 감독 *표식*에 관한 한 연구는 모든 훈련 예시에 하나의 목표 행동 — 학습 주제 역량, 교육과정 접지, 진단 추론, 혹은 [[scaffolding|스캐폴딩]] — 을 부여하는 것이 시험된 모든 모델 규모를 끌어올렸음을 발견했습니다. 스캐폴딩과 학습자의 역사 사용에서 가장 큰 이득이 있었고, 지식 상태 진단은 **54.04%**로 가장 약하게 남았습니다([[omniedu-open-educational-foundation-models-2026|Liang, 2026]]).

## 튜터만이 아니라 학습자 쪽의 훈련

같은 기계장치는 점점 학생을 시뮬레이션하는 데 향하며, 이것은 튜터를 평가하는 경제를 바꿉니다. [[learners|학습자]]를 모집하는 대신 여러분은 그것들을 생성합니다.

그 주의점은 시뮬레이션된 학생이 다른 어떤 도구처럼 [[assessment-validity|검증]]되어야 한다는 것입니다. 실제 학생–튜터 수학 대화의 가장 큰 공개 코퍼스에서 온 **382개의 홀드아웃 대화**에 미세 조정된 모델과 프롬프트된 모델을 벤치마킹한 것 — 언어적, 행동적, 인지적 측면에 걸친 일곱 개의 지표를 사용하여 — 은 시뮬레이션된 학생이 학생처럼 행동하는지에 관한 이 분야의 가장 직접적인 시험을 만들어냈습니다([[simulated-students-tutoring-dialogues-2026|Scarlatos, 2026]]). 두 개의 추가 접근법은 충실성을 밀어붙입니다. INSIDE는 LLM을 *행동하고* *생각하는* 면 모두에서 학생처럼 미세 조정하여, 인지적, 정서적, 행동적 차원에 걸쳐 [[bloom-taxonomy|블룸의 분류]]에 접지된 내면 대화를 생성하고, 짝지어진 사고 추적과 행동에 훈련됩니다([[inside-llm-student-simulator-reasoning-2026|Niousha, 2026]]). 그리고 역사 인식 프로필은 정적인 페르소나가 아니라 학생의 이전 궤적에 조건화된 시뮬레이션을 만듭니다([[history-aware-student-simulation|Duan et al., 2026]]). 개발자를 위해 실용적 교훈은 시뮬레이터가 [[educational-measurement|측정]] 도구이며 그것이 함축하는 모든 타당성 질문을 물려받는다는 것입니다.

Mistral-7B에서 16개의 Python 지식 구성요소를 언러닝하면 정확도가 목표 수준으로 떨어지고 코치 안내 재학습이 그것을 회복시켜, 시뮬레이터에게 프롬프트된 페르소나가 아니라 다이얼로 조절 가능한 지식 상태를 부여합니다([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin (2026)]]).

## 무엇이 잘못되는가

**아첨은 훈련 목표이지 [[usability-research|사용성]] 설정이 아니다.** 튜터링은 교정적 마찰을 요구하며, 모델들은 그것에 저항합니다. EduFrameTrap은 맥락 전환 공격을 견뎌내는 모델들도 권위나 사회-정서적 압력 아래서는 굴복하고 교정적 피드백을 보류함을 보여줍니다. 이것이 저자들이 "친절하지만 올바른" 행동이 선호가 아니라 명시적 훈련 요구 사항이어야 한다고 주장하는 이유입니다([[eduframetrap-llm-sycophancy-educational-safety|Kasneci and Kasneci, 2026]]). EduQwen의 DAPO 보상 모델이 하듯 안내를 대답보다 보상하는 훈련은 그것에 맞서는 하나의 구조적 지렛대이지만, [[contextual-sycophancy-ai-literacy|맥락적 아첨]]은 프롬프트와 정렬 이후에도 지속하며, 학습자의 오류는 여전히 AI 조언으로 전파됩니다([[contextual-sycophancy-ai-literacy|Koyuturk, 2026]]).

**훈련은 모델을 긴 대화에 걸쳐 안전하게 만들지 않는다.** SafeTutors는 전문화된 교수학 모델조차 지속되는 대화에 걸쳐 저하되고 답변 과다 노출 해악을 범할 수 있음을 보여줍니다([[hazra-safetutors-pedagogical-safety-2026|Hazra, 2026]]). 따라서 [[pedagogical-safety|교수학적 안전]]은 단일 차례가 아니라 대화의 길이에서 시험되어야 합니다.

**검증은 훈련을 대신할 수 있다 — 혹은 그것 대신 요구될 수 있다.** 훈련되지 않은 최전선 GPT-4는 지능형 튜터링 시스템을 위한 피드백을 저술할 때 대략 **35%**의 지나치게 일반적이고, 틀리거나, 답변을 드러내는 힌트를 만들어냈고, 그것 자신의 자동 품질 점검은 인간 판단과 어긋났습니다. 저자들은 LLM이 교수(instruction)의 내부 모델을 결여하고 있으며, 감독 없이 학습자 대면 사용 이전에 강건한 검증이나 도메인 특정 훈련이 필요하다고 결론 내립니다([[reddig-maclellan-personalized-feedback-llm-2026|Reddig, 2025]]). 실용적 시사점은 양방향으로 작동합니다. 때로 옳은 답은 훈련 실행이 아니라 검증 계층이며, 때로 검증이 훈련 실행이 실패했음을 알려주는 것입니다.

**여러분의 평가가 잘못된 것을 측정하고 있을 수 있다.** 이것이 이곳의 미세 조정 문헌에서 가장 흔한 덫입니다. ROUGE-L과 QWK는 유사도와 순위를 측정하며 도출적 정확성은 측정하지 않습니다([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]). 미세 조정은 훌륭한 QWK에 도달할 수 있으면서 같은 시스템의 피드백은 파싱 불가능할 수 있습니다([[wraft-automated-writing-evaluation-argumentative-2026|Labib, 2026]]). 그리고 모델은 학생들을 옳게 순위 매기면서 각자가 도움이 얼마나 필요한지에 관해서는 틀릴 수 있습니다. 목표가 구성개념인 곳에서는 미세 조정이 구성개념을 측정하는 도구와 짝지어져야 합니다. 자신감 라우팅 결과는 좋은 템플릿입니다. 그것이 정확도 숫자를 [[human-in-the-loop-ai|루프에 인간이 있는]] 운영 정책으로 전환하기 때문입니다([[know-when-to-trust-ai-scoring-reliability-2026|Organisciak and Acar, 2026]]).

## 실천을 위한 함의

위의 증거에서 증류되었으며, 낭비되는 계산을 피하는 순서로 되어 있습니다.

1. **이길 수 있는 기준선을 세우십시오. 하찮은 것도 포함하여.** 강좌 도우미 연구의 검색 없는 모델은 TF-IDF 아래의 점수를 기록했습니다. 훈련을 고려하기 전에 프롬프트 전용 정확도를 기록하십시오.
2. **파라미터보다 먼저 검색을 더하십시오.** 모델을 여러분 자신의 자료에 접지하는 것이 이곳에서 보고된 가장 큰 값싼 이득입니다(52.3% → 66.6%). 그리고 그것은 되돌릴 수 있습니다.
3. **프롬프트를 엔지니어링하고, 반복적으로 재엔지니어링하십시오.** 루브릭 안내 정교화는 훈련 전혀 없이 합의를 54.75%에서 81.25%로 옮겼고, 문항 생성은 프롬프트 정교화가 정체에 이른 뒤에만 개선되었습니다. 그 정체가 훈련이 무엇인가를 더할지도 모른다는 신호입니다.
4. **목표가 안정된 형식, 통제된 속성, 혹은 기반 모델이 결여한 도메인일 때 미세 조정하십시오.** 수천 개의 예시에 대한 LoRA는 작은 공개 모델을 인간 채점자와 동등하게 만들 수 있고, 하나의 지시 데이터셋이 7B 모델을 도메인 특정 차원에서 훨씬 더 큰 참조의 0.15 이내로 데려갈 수 있습니다.
5. **랭크와 층을 신중히 고르고, 구조 특정적 행동을 예상하십시오.** 어댑터 파라미터당 이득은 랭크가 오름에 따라 감소했고, 4층 적응이 더 얕은 것과 전층 모두를 이겼으며, 한 모델 패밀리는 실질적으로 개선된 반면 다른 하나는 전혀 움직이지 않았습니다.
6. **모델이 *어떻게* 가르치는지를 바꿔야 할 때 사후 훈련을 사용하십시오.** 대답보다 안내를 보상하고, 그 보상이 게임화될 것을 예상하십시오. 직관이 아니라 벤치마크에 맞춰 그것을 작성하십시오.
7. **단계 수준에서 감독하십시오.** 최종 답변 전용 훈련은 모든 데이터 규모에서 30% 미만의 오개념 정확도를 만들어냈습니다.
8. **자신감이 낮은 곳에서 인간을 루프에 유지하십시오.** 가장 자신감 없는 5분의 1의 응답을 라우팅하는 것이 합의를 개선하면서 수동 작업의 약 80%를 제거했습니다.
9. **전체 대화에 걸쳐 안전을 시험하십시오.** 전문화된 모델이 저하되는 것은 긴 대화입니다.
10. **기대를 보정하십시오.** 모델과 프롬프트의 선택은 학습 성취와의 어긋남의 약 15%만을 차미합니다. 여러분이 훈련에서 원하는 것의 일부는 훈련에서는 얻을 수 없습니다.

## 미해결 질문들

1. 교수학적 사후 훈련은 여러 학습 주제에 걸쳐 일반화되는가, 아니면 [[discipline-specific-aied|학습 주제 특정]] 튜닝이 항상 필요한가?
2. RL–SFT–RL 파이프라인이 학기 전반에 걸친 [[personalized-learning|개인화]]를 위해 종단적 기억과 결합될 수 있는가?
3. 단계 수준 교수학 추론을 여전히 가르치는 최소의 감독 집합은 무엇이며, 그것을 학생 데이터를 공유하지 않고 기관 간에 공유할 수 있는가?
4. 유사도 지표가 훌륭할 수 있으면서 모델은 사용 불가능할 수 있다는 점을 고려할 때, 미세 조정된 교육 모델의 평가는 어떻게 표준화되어야 하는가?

## 관련 개념들과의 연결

이 페이지는 [[llm|대규모 언어 모델]]의 *모델이 어떻게 만들어지는가* 동반 페이지입니다. 이것은 [[ai-technologies|기술]] 아래 훈련-적응 노드에 놓이며, [[rag]](대개 먼저 오는 검색의 대안), [[prompt-engineering|프롬프트 엔지니어링]](가장 값싼 지렛대), [[reinforcement-learning|강화 학습]](사후 훈련의 RL 절반)과 나란히 있습니다. 그것의 출력은 [[intelligent-tutoring|지능형 튜터링]]과 [[adaptive-learning|적응 학습]]에 공급되며, 그것의 가장 흔한 교육 응용은 [[automated-assessment|자동화 평가]], [[automated-essay-scoring|자동화 에세이 채점]], [[ai-feedback-quality|AI 피드백 품질]]입니다. 그리고 그것의 가장 가까운 개념적 친척은 [[educational-nlp|교육을 위한 자연어 처리]], [[simulating-students|학생 시뮬레이션]], [[open-source|오픈 소스]], [[student-modeling|학습자 모델링과 적응형 수업]]입니다. 그것이 만들어내는 위험은 [[pedagogical-safety|교수법적 안전과 심리적 안전]], [[ai-sycophancy|aI의 아첨]], [[hallucination-risk|환각 위험]], [[privacy|프라이버시]]가 짊어집니다.

## 흔한 오해

- **"미세 조정은 모형을 여러분의 과제에 능하게 만드는 방법이다."** 검색과 프롬프트는 **결정 순서에서 더 앞에** 있으며, 지식베이스의 가장 분명한 결과는 사후 훈련이 **첫 번째가 아니라 세 번째 선택**이라는 것입니다. 평가 자료로 모형을 미세 조정하자 **형식과 유사성**은 개선되었지만 별도의 미세 조정은 **피드백 생성에서 완전히 실패**했습니다. 방법이 표면을 바꾸고 역량은 바꾸지 못한 것입니다.
- **"모형이 학습 이득의 주요 결정 요인이다."** 모형과 프롬프트 선택은 LLM과 학생 학습 이득 사이 격차의 **약 15%**만 설명합니다. 남은 85%를 최적화하는 것이 일이며, 그것은 가중치 안에 있지 않습니다.
- **"로컬 모형은 호스팅 모형보다 성능이 낮으므로 검색은 부차적 지렛대다."** 세 가지 구성 평가에서 **검색이 모형이 아니라 일차적 설계 결정**이었습니다. **검색이 없는 로컬 LLM은 정확도 52.3%에 그쳐 TF-IDF 기준선보다 낮았습니다.** 검색을 더하자 같은 모형이 모형 교체로는 도달하지 못했을 임계값을 넘어섰습니다.
- **"훈련 자료가 많을수록 교수 행동이 좋아진다."** 형식을 개선하면서 피드백 생성을 악화시킨 평가 미세 조정이 축소판 반례입니다. 비슷해 보이는 목표에 대한 최적화는 대리 지표를 개선하면서 원하던 것을 훼손할 수 있습니다.

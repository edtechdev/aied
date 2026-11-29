---
title: "개방형 교육"
created: "2026-10-28T20:30:00-04:00"
updated: "2026-11-29T13:43:28-05:00"
type: concept
technology: [open-source, generative-ai]
pedagogy: [active-learning, collaborative-learning]
foundations: [curriculum-design]
institutions: [educational-policy-ai, governance]
ethics: [equity-in-ai-education]
audience: [instructors, administrators, policymakers, curriculum designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [okstate-ai-oer-case-studies-doers-2026]
translation_of: concepts/open-education
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-28"
    agent: hermes-agent
connected_concepts: [open-source, legal-issues-and-risks, regulation, generative-ai, educational-policy-ai, governance, equity-in-ai-education, curriculum-design, active-learning, collaborative-learning, authentic-assessment, sustainability, global-south, ai-literacy, digital-divide, accessibility, change-management]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, powell-chatbot-enhanced-oer-composition-2026, jordan-faculty-ai-oer-creation-2025, tlili-double-edged-sword-oer-generative-ai-2026, atenas-oer-digital-public-goods-2026, deimann-rethinking-openness-ai-2026, clinton-lisell-open-pedagogy-ai-tools-2026, duan-open-educational-practices-evolution-2026, guo-teachers-ai-literacy-open-education-practices-2026, rodes-paragarino-oer-generative-ai-framework-2026, gonzalez-miy-active-learning-mentoring-ai-oer-2026, ryu-developing-ai-literacy-oer-2026, ahmadfard-interactive-oer-review-2026, patino-ai-international-cooperation-open-education-2026, peng-personalized-recommendation-oer-2026, panda-editorial-digital-transformation-open-education-2026]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

> **개방형 교육** — 공개적으로 라이선스된 콘텐츠로 가르치는 운동이자 실천이며, 학생을 그 콘텐츠의 소비자가 아니라 생산자로 대우하는 교수법입니다. 그 두 가지 산출물은 개방형 교육 자원과 개방형 교육학적 과제이고, 재사용을 합법으로 만드는 것은 라이선스이며, 그 주장은 비용을 낮추는 동시에 저자의 범위를 넓힌다는 것입니다. [[generative-ai|생성 AI]]는 이제 이 세 가지 모두를 압박합니다. 콘텐츠를 만드는 비용을 붕괴시키고, 리믹스된 자원의 저자가 누구인지를 흐리며, 기관에게는 자신들이 재정을 대도록 요구받았던 공유지에 대한 값싼 대안을 제공합니다.

## 생각해 볼 질문들

- 모델이 몇 분 만에 한 코스 단원의 초안을 쓸 수 있다면, 개방형 콘텐츠가 짊어지는 라이선스와 저작자 표시의 흔적, 그리고 검토 절차를 여전히 정당화하는 것은 무엇입니까?
- 한 자원은 라이선스상 개방형이면서 실천상 폐쇄적일 수 있습니다. 파일은 내려받을 수 있지만 그것을 둘러싼 코스는 학생에게 없는 실험실이나 언어, 또는 연결을 전제로 합니다. 채택을 보고할 때 여러분이 재는 것은 어느 쪽 개방성입니까?
- 개방형 교육학은 학생에게 자기 작업을 공개하라고 요구합니다. 생성 도구로 학생이 만든 것의 소유자는 누구이며, 그 공개에 동의하는 사람은 누구이고, 그것이 틀렸을 때 비용을 지는 사람은 누구입니까?
- [[teacher-role|교사]]의 [[ai-literacy|AI 리터러시]]는 개방형 [[pedagogy|교수 실천]]을 예측하지만, 그 관계는 기관의 지원이 높아질수록 약해집니다. 지원은 언제나 도움이 된다는 전제 위에 세워진 연수 프로그램에게 이 반전은 무엇을 뜻합니까?
- AI가 생성한 텍스트에 저작권이 인정되지 않는다면, 기계가 쓴 교과서는 자동으로 개방형입니까? 그리고 그것은 OER에 대한 공적 재원의 근거를 어떻게 바꿉니까?

## 들어가며

개방형 교육은 [[open-source|오픈 소스]]가 아니며, 이 혼동은 양쪽 모두에 손실을 입힙니다. 오픈 소스는 **개발자가 배포하고 라이선스하는 산출물**, 주로 코드와 모델 가중치, 데이터셋에 관한 것으로, 시스템을 라이선스하고 감사하며 수정하고 다시 배포할 수 있게 하는 것입니다. 개방형 교육은 **교사가 무엇을 과제로 내고 학생이 무엇을 산출하는지**에 관한 것이며, 그 라이선스는 두 번째 기관이 허가를 구하지 않고 자원을 대체하고 번역하고 리믹스하고 교정할 수 있게 하려고 존재합니다. 둘은 법적 장치(교육에서는 크리에이티브 커먼즈(Creative Commons), 코드에서는 관대한 소프트웨어 라이선스)와 생산 모델(자원봉사자와 보조금으로 운영되는 공동체)을 공유하고, 이제는 공통의 적대자인 생성 AI를 공유합니다. 인공물을 거의 무료로 만들어 내는 그 능력이 양쪽의 경제적 근거를 흔들기 때문입니다.

둘은 결정적인 지점에서 다릅니다. 오픈 소스 배포는 그 시스템을 다시 세우고 들여다볼 수 있는지로 평가됩니다. 개방형 자원은 다른 학생, 다른 언어, 다른 예산을 가진 교사가 실제로 쓸 수 있는지로 평가됩니다. 이것은 기술적 주장이 아니라 교수법적 주장이며, 개방형 교육이 라이선스 논거와 나란히 언제나 실천 논거를 함께 지녀 온 이유이기도 합니다. [[deimann-rethinking-openness-ai-2026|Deimann and Lukács (2026)]]는 이 점을 가장 날카롭게 정식화합니다. 25년에 걸친 개방성 옹호 이후에도 교육의 한가운데에 있는 제도적 체제는 손대지 않은 채 남았는데, 운동이 선언과 틈새 프로젝트에 집중했기 때문입니다.

따라서 이 지식베이스의 AI 시대 문헌은 자원, 실천, 그리고 생성이 거의 무료가 되었을 때 둘 중 무엇이 살아남는가라는 세 가지를 동시에 다룹니다. 자원에 관해서는 누가 만들고 누가 라이선스하며 AI가 쓴 것도 그것에 해당하는가가 문제입니다. 실천에 관해서는 개방형 교육학이 학생에게 무엇을 요구하며 그것이 측정 가능한 무엇인가를 가르치는가가 문제입니다.

## 개방성이 실제로 포괄하는 것

개방형 교육 자원이란 재사용과 개정, 리믹스, 재배포를 허용하는 라이선스 아래 공개된 콘텐츠입니다. 이 분야의 나머지 모든 것은 그 허가와, 허가한 자에게 표시해야 하는 의무의 하류에 있습니다. [[gonzalez-miy-active-learning-mentoring-ai-oer-2026|González Miy (2026)]]는 작은 프로젝트에서 그 의무가 어떤 모습인지를 보여 줍니다. 2주 동안 온라인으로 작업한 참가자 11명이 6쪽짜리 사이트와 [[conversational-ai|챗봇]], 매뉴얼, 그리고 5개의 영상 튜토리얼을 만들어 CC BY-NC-SA로 공개했고, 그 결과물 묶음은 투명성에서는 높은 점수를 받았지만 라이선스와 재현성, 적응성, 접근성에서는 중간 점수에 머물렀습니다. 이름에서는 개방형, 사용에서는 부분적 개방형입니다.

라이선스 문헌이 세밀한 것은 실패가 세밀하기 때문입니다. [[ryu-developing-ai-literacy-oer-2026|Ryu (2026)]]는 16편의 핵심 논문과 17편의 확장 논문, 36건의 표적 참고문헌으로 구성된 목적 표집 코퍼스에서 공개 라이선스된 AI 리터러시 자료를 검토하기 위한 일곱 원칙의 [[rubrics|루브릭]]을 구축합니다. [[atenas-oer-digital-public-goods-2026|Atenas, Farrow, Caldwell, Costello and Havemann (2026)]]는 거버넌스의 단위를 자원에서 그것을 담는 인프라로 옮겨야 한다고 주장합니다. 유지되는 플랫폼이 없는 개별 파일들의 공유지는 공유지가 아니라 분절의 문제이기 때문입니다.

## 생성 비용의 붕괴와 디지털 공공재로의 전환

코스 제작은 변화가 이미 측정되는 영역입니다. [[mooc-to-maic|MAIC]]는 [[online-teaching-and-learning|MOOC]] 제작이 코스당 대략 \$25,000과 60시간에서 [[llm|LLM]] 기반 [[agentic-ai|다중 에이전트]] 생성으로 \$2 미만과 30분으로 붕괴했다고 보고합니다. 제작 비용이 0에 가까워진다면 OER이 돈을 아낀다는 논거는 힘을 잃고, 남는 것은 라이선스의 자유와 검증 가능성, 품질 보증입니다.

[[tlili-double-edged-sword-oer-generative-ai-2026|Tlili, Farrow, Bozkurt, Amiel, Wiley and Downes (2026)]]는 그 전환을 다섯 가지 질문 틀을 중심으로 정리하고 불편한 법적 해석에 도달합니다. 미국 저작권청은 프롬프트만으로는 저작자성이 충분하지 않다고 보기 때문에, 순수하게 AI가 생성한 자원은 퍼블릭 도메인에 떨어져 엄격히 읽으면 기본적으로 개방형에 해당할 수 있습니다. 그들이 반대 방향의 실패를 부르는 말은 오픈워싱(openwashing)으로, 산출물이 개방형으로 제시되지만 그 훈련 데이터나 파이프라인, 또는 라이선스는 그렇지 않은 경우입니다. 저작자성의 문제는 라이선스의 문제이기 전에 법의 문제이며, [[legal-issues-and-risks|법과 저작권의 측면]]은 소유권만큼이나 부정행위를 통해서도 드러납니다.

이 문헌에서 정책적 대응은 분류를 다시 하는 것입니다. Atenas와 동료들은 OER을 디지털 공공재로 다루자고 제안하며, 그렇게 하면 처방이 콘텐츠를 더 생산하는 데서 공적으로 거버넌스되는 비영리 인프라를 세우는 데로 옮겨 갑니다. 그들은 그 인프라를 ROAM-X 원칙과 FAIR 데이터 표준에 비추어 측정하고, 이미 20억 건이 넘는 공개 라이선스 저작물과 303개의 인터넷 보편성 지표를 갖춘 상황을 그립니다. 그것은 콘텐츠 생산에 20년을 쓴 운동의 변호 가능한 방향 전환입니다.

개방성에 대한 제도적 논거는 자율성 위에서도 제기됩니다. [[panda-editorial-digital-transformation-open-education-2026|Panda (2026)]]는 논설에서 개방형·유연 학습의 디지털 전환이 기술 도입이 아니라 교수법적 전환이며, 기술은 지역 맥락에서 적절한 교수법과 정합할 때에만 신뢰를 얻는다고 주장합니다. [[rodes-paragarino-oer-generative-ai-framework-2026|Rodés-Paragarino and Atenas (2026)]]는 그것을 OER과 생성 AI의 책임 있는 통합을 위한 일곱 기둥의 틀로 바꿉니다. 그 틀은 문헌 분석에 전문가 검증을 더하고, 2025년 12월 빌바오에서 참가자 81명과 함께한 참여형 워크숍을 거쳐 구축되었습니다.

## 개방형 교육학과 실천으로의 전환

개방형 교육학은 학생을 소비자에서 기여자로 옮깁니다. 과제는 공개되고 라이선스되고 재사용 가능한 무엇인가를 산출합니다. [[clinton-lisell-open-pedagogy-ai-tools-2026|Clinton-Lisell (2026)]]은 이 생각에 대한 이 분야에서 가장 깔끔한 검증을 제공합니다. [[early-childhood-elementary-ai-education|아동 발달]] 입문 코스의 두 분반이 같은 교과서를 갱신했고, 그중 한 분반은 생성 AI 도구를 사용했습니다. 113건의 과제에 걸쳐 두 분반의 학생 모두 [[information-and-media-literacy|정보 리터러시]] 기술이 늘었다고 보고했으며, 그 증가는 두 분반 사이에 통계적으로 구별되지 않았습니다. 시점의 효과가 F(1, 84) = 47.30, p < 0.001, partial η2 = 0.36인 반면, 시점과 분반의 상호작용은 F(1, 84) = 0.04, p = 0.85였습니다. AI 분반은 더 많은 작업을 완료했고 점수는 약간 낮아, 180점 만점에 174.73 대 173.86이었습니다.

실천에는 그 자체의 성숙도 문헌이 있습니다. [[duan-open-educational-practices-evolution-2026|Duan (2026)]]은 540건의 레코드를 [[meta-analysis-systematic-review|PRISMA]] 2020에 따라 개방형 교육 실천의 14개 모델로 선별하고 세 차원에서 비교한 뒤, 생성 AI는 확립된 모델을 대체하는 것이 아니라 그 아래에 놓인다는 결론에 이르렀습니다. 이 논거는 [[tpack|TPACK]]에 견주어 위치 지어집니다. [[ahmadfard-interactive-oer-review-2026|Ahmadfard (2026)]]는 1970년부터 이어지는 구조적 검토에서 상호작용성에 관해 비슷한 결론에 도달합니다. 상호작용적 기능은 입증된 효과라기보다 설계의 논거이며, 그가 보고하는 가장 강한 효과 크기는 OER에서 측정된 것이 아니라 앞선 [[physics-education|물리 교육]] 연구에서 빌려 온 것입니다.

두 연구는 실천의 층이 얼마나 빨리 거버넌스의 층이 되는지를 더 보여 줍니다. [[patino-ai-international-cooperation-open-education-2026|Patiño, Martínez-Pérez, Ramírez-Montoya and Miranda (2026)]]는 13개국에서 10개 팀, 110명이 참여한 UNESCO와 ICDE의 레지던시를 기록하지만, 그들의 설문 기반은 54개 기관의 응답 72건이며 응답률이 제시되지 않아, UN 2030 의제를 겨냥한 로드맵을 뒷받침하기에는 얇습니다. 그리고 [[guo-teachers-ai-literacy-open-education-practices-2026|Guo, Lu and Gao (2026)]]는 중국 30개 성의 교사 512명을 대상으로 AI 리터러시가 개방형 교수 실천으로 옮겨 가는지를 조사하여, 혁신적 행동을 거치는 간접 경로가 기관 지원이 낮을 때 0.218이고 지원이 높을 때는 유의하지 않은 0.042로 떨어짐을 발견했습니다.

라이선스 문제는 개방형 실천과 [[generative-ai|생성 AI]]가 이 분야에서 충돌하는 지점입니다. [[jordan-faculty-ai-oer-creation-2025|Jordan 외(2025)]]는 8주 코호트에서 교수 7명에게 보수를 지급하고 ChatGPT로 개방형 자료를 만들게 했는데, 프로그램 자신의 산출물이 크리에이티브 커먼즈 라이선스를 달 수 없다는 것을 발견했습니다. 모형이 생성한 텍스트는 라이선스가 붙어야 할 저작자성 없이 퍼블릭 도메인에 들어가기 때문입니다. 이들은 라이선스된 층위를 모형 생성 층위와 분리하자고 주장합니다. 두 번째 접근은 모형을 강좌 안에 둡니다. [[powell-chatbot-enhanced-oer-composition-2026|Powell 외(2026)]]는 하나의 개방형 교과서와 그 강좌 문서로 글쓰기 어시스턴트를 훈련시켜, 어시스턴트가 자원을 대체하기보다 확장하게 했고, [[beznosko-local-ai-rag-physics-oer-2026|Beznosko 외(2026)]]는 같은 움직임을 로컬 하드웨어에서 보여 줍니다. 교수자 자료에서 퀴즈를 생성하면서 아무것도 벤더에게 보내지 않는 것입니다.

## 형평성, 지속가능성, 그리고 글로벌 사우스

개방형 콘텐츠에 대한 [[equity-in-ai-education|형평성]] 논거는 가장 오래된 것입니다. 가격이 없는 자원은 가격 때문에 배제될 수 없습니다. 그것은 동시에 가장 쉽게 주장되고 가장 드물게 검증되는 논거이기도 합니다. AI 시대의 판본은 더 조심스럽습니다. Atenas와 동료들은 OER을 소외된 공동체와 데이터 수집에의 실질적 참여를 위한 지렛대로 자리매김하면서도, 생성된 자원에 대한 과도한 의존이 인간의 [[creativity|창의성]]과 판단을 평가절하할 위험이 있다고 경고합니다. Tlili와 동료들은 생성이 그 지렛대를 약화시키는 기제를 지목합니다. 번역 오류, 훈련 데이터의 편향, 그리고 생성된 콘텐츠가 다음 모델을 훈련할 코퍼스로 다시 흘러 들어가는 [[hallucination-risk|환각]]의 순환입니다.

지속가능성은 두 번, 재원으로 그리고 에너지로 등장합니다. 디지털 공공재 논거는 본질적으로 지속가능성 논거입니다. 보조금으로 만든 파일들의 분절된 공유지는 그 보조금보다 오래 살지 못하지만, 공적으로 거버넌스되는 인프라는 그럴 수 있기 때문입니다. 환경 논거는 더 넓은 개방성 문헌과 이 지식베이스의 [[sustainability|지속가능성]] 개념에 나타나며, 그곳에서 모델 추론 비용의 보고는 뒤늦은 덧붙임이 아니라 개방형 실천의 의무로 다루어집니다.

[[global-south|글로벌 사우스]] 차원은 증거가 가장 얇아지는 곳입니다. 이 배치의 비서구 사례는 실재하지만 적습니다. 라틴아메리카의 협력 레지던시, 중국의 개방형 대학 교사들, 그리고 참여의 전제 조건으로서의 인프라라는 구도입니다. 개방성이 능력을 자동으로 재분배한다는 주장은 이 연구들로 뒷받침되지 않으며, 그중 몇 편은 그렇게 말합니다.

## 글쓰기와 추천 시스템이 논거와 만나는 곳

이 배치의 두 논문은 정책이 아니라 생산 시스템에 관한 것입니다. [[peng-personalized-recommendation-oer-2026|Peng (2026)]]은 OER을 위한 하이브리드 심층 추천기를 개발하고 2,400건의 상호작용 기록에서 93.6%의 정확도, 92.5%의 정밀도, 91.0%의 재현율, 90.2의 F1 점수를 보고합니다. 그 논문 자신의 비교표는 BERT4Rec 기준선이 동일한 재현율로 F1 90.8임을 보여 주며, 데이터셋 절은 사용자 수와 항목 수, 희소도를 자리표시자로 남겨 둡니다. 모델링에 관한 주장은 소박하고, 그 양상은 낯익습니다. 강한 기준선에 대한 개선은 표제보다 작습니다.

두 번째는 생성적 시스템이 개방형이면서 그 콘텐츠는 폐쇄적일 수 있다는 환기입니다. OATutor는 MIT 코드베이스를 CC BY OpenStax 대수 교재와 짝지으며, 그것은 코드와 콘텐츠의 라이선스가 설계에 의해 호환되게 유지되어야 함을 뜻합니다. 이 단일한 기술적 의무가 오픈 소스와 개방형 교육의 관계를 가장 또렷하게 실천의 형태로 보여 줍니다. 대상은 다르고 법적 장치는 같으며, 호환성의 제약은 둘을 함께 조립하는 사람에게 떨어집니다.

## 흔한 오해

**"개방형 교육과 오픈 소스는 같은 개방성이다."** 둘은 라이선스 장치와 생산 모델을 공유하지만 서로 바꿔 쓸 수 있는 것이 아닙니다. 오픈 소스는 세울 수 있고 들여다볼 수 있는 시스템에 관한 주장입니다. 개방형 교육은 쓸 수 있고 적응할 수 있는 교수 자원에 관한 주장입니다. 한 학교는 폐쇄된 교과서 위에서 오픈 소스 소프트웨어만으로 돌아갈 수 있고, 많은 학교가 그렇게 합니다.

**"개방형이란 학생에게 무료라는 뜻이고, 그것이 이익의 전부다."** 비용은 측정 가능한 절반입니다. 나머지 절반은 허가입니다. 개정해도 되는 자원은 두 번째 기관이 고치고 번역하고 현지화할 수 있는 자원입니다. 이 배치의 연구들은 적응보다 완료와 만족을 훨씬 자주 보고하며, 적응에 관한 주장이 대체로 검증되지 않은 채 남는 이유도 거기에 있습니다.

**"AI가 콘텐츠를 너무 싸게 만들기 때문에 OER은 구식이 되었다."** 반대의 독법이 가능하고 더 잘 뒷받침됩니다. 생성이 거의 무료라면 희소한 재화는 라이선스와 저작자 표시의 흔적, 검토 절차, 그리고 유지되는 플랫폼이 됩니다. 이 문헌이 생산이 아니라 거버넌스와 인프라로 수렴하는 까닭입니다.

**"개방형 과제에 AI 도구를 더하면 학습이 개선된다."** 여기 있는 유일한 준실험적 검증은 두 집단 모두에서 지각된 기술 성장을 발견했고 두 집단 사이에 탐지 가능한 차이는 없었으며, AI 분반에서는 완료율이 더 높고 점수는 약간 낮았습니다. AI는 학생이 무엇을 산출하는지를 바꾸었고, 학생이 배웠다고 보고하는 내용은 바꾸지 않았습니다.

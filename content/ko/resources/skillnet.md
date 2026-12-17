---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "주제나 업로드한 문서를 수업, 연습 문제, 출처에 근거한 튜터, OpenUI로 즉석에서 생성되는 인터페이스로 바꾸는 오픈 소스 셀프 호스팅 코스 빌더."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**SkillNet**은 ANFAIA 프로젝트의 [[open-source|오픈 소스]] 적응 학습 코스 시스템으로, Apache 2.0으로 공개되었고 Docker로 자체 인프라에서 실행됩니다. 주제를 주거나 PDF, DOCX, Markdown, TXT 자료를 업로드하면 수업과 연습 문제가 있는 코스를 만들고, 등록된 출처를 검색해 출처 정보를 반환하는 튜터를 배치하며, 등록, 시도, 숙달을 기록합니다. 사이트는 이 릴스를 개발 중이라고 표시합니다.

## 이것으로 할 수 있는 것

구별되는 부분은 인터페이스입니다. SkillNet은 모델이 내보내는 인터페이스 마크업을 위한 간결한 스트리밍 우선 형식인 OpenUI Lang을 가진 생성형 UI 프레임워크 [OpenUI](https://github.com/thesysdev/openui)로 각 학습 경험을 구성합니다. 컴포넌트 라이브러리가 프롬프트 지시문으로 바뀌고, 렌더러가 토큰이 도착하는 대로 결과를 그립니다. SkillNet은 실제 패키지인 `@openuidev/react-lang@0.2.9`와 `@openuidev/lang-core@0.2.10`을 정확한 버전으로 고정하고, 빌드 단계에서 자체 프런트엔드 컴포넌트 카탈로그로 프롬프트를 생성하며, 반환된 방언을 스스로 등록한 컴포넌트 위에 렌더링합니다. 적응 문서는 반응형 계층을 꺼 둡니다. 도구 제공자도, 액션도, 모델로 되돌아가는 상태 업데이트도 없으므로 인터페이스는 학습자마다 달라지지만 서로 대화하지는 않습니다. 학습 컴포넌트는 교육용으로 만들어진 React 컴포넌트 라이브러리인 Didact의 고정된 하위 집합에서 옵니다. 제공자가 구성되면 팟캐스트, 인포그래픽, 슬라이드 덱, 내레이션 동영상도 생성하며, REST API와 선택적 A2A 및 MCP 어댑터로 다른 도구가 이를 구동할 수 있습니다.

## 누구를 위한 것인가

API를 호출하는 대신 전체 스택을 검사하고 직접 호스팅하려는 [[adaptive-learning|적응 학습]] 팀, 빈 모델에서 시작하기보다 자기 자료를 업로드하려는 강사와 코스 설계자, 그리고 [[generative-ai|생성형 UI]]를 작동하는 패턴으로 관심 있는 개발자에게 맞습니다. 이것은 모델이 생성한 텍스트가 아니라 모델이 생성한 인터페이스를 렌더링하는 공개된 학습 제품이기 때문입니다. 사이트가 교실과 개인 학습과 함께 나열하는 조직 온보딩에도 적합합니다.

## 참고사항과 유의점

셀프 호스팅이 접근 모델입니다. 소프트웨어는 무료이지만 모델 추론 비용은 OpenAI 호환 제공자나 로컬 모델을 통해 직접 부담합니다. OpenUI는 통합자들 스스로 깨질 것으로 예상하는 0.2.x API에 있으므로 SkillNet은 정확한 버전을 고정하고 드리프트 테스트를 유지합니다. 반응형 계층이 꺼져 있다는 것은 [[personalized-learning|개인화]]에 실질적인 한계입니다. 시스템은 학습자가 보는 인터페이스를 바꿀 수 있지만, 그 안에서 행동하게 하고 그 결과를 되돌려 받지는 못합니다. 사이트 자체의 설명에 따르면 상호작용 경험을 잘 생성하는 일은 여전히 비싸고 느리며, 초기 사례는 일반적 역량이라기보다 시연입니다.

## 연결된 개념

- [[generative-ai|생성형 AI]]
- [[adaptive-learning|적응 학습]]
- [[personalized-learning|개인화 학습]]
- [[open-source|오픈 소스]]

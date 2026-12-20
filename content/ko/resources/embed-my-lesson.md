---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "ChatGPT, Claude, Grok을 위한 오픈소스 앱 겸 커넥터로, 설명한 수업을 55가지 콘텐츠 유형 가운데 하나인 재생 가능한 H5P 활동으로 바꿔 채팅 응답 안에 담고 Moodle이나 WordPress용 .h5p 파일을 돌려줍니다."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**EmbedMy Lesson**은 H5P 저작을 AI 채팅 안으로 옮깁니다. 퀴즈, 상호작용형 영상, 분기 시나리오를 설명하면 응답에 그 자리에서 재생되는 활동이 담기고, Moodle, WordPress 또는 다른 H5P 사이트에 넣을 `.h5p` 파일도 함께 제공됩니다. ChatGPT, Claude, Grok용 커넥터로 동작하며, 사용자 지정 커넥터를 받는 채팅에서 쓸 주소는 `https://mcp.embed-my.org/mcp`입니다.

## 이것으로 할 수 있는 것

**H5P를 설치하지 않고 [[formative-assessment|확인]]을 만듭니다.** H5P 활동은 보통 그것을 저작할 H5P 사이트가 필요합니다. 여기서는 활동을 채팅이 쓰고 브라우저에서 구축하므로, 다섯 문항 퀴즈, 단어 끌어다 놓기 과제, 대화 카드 묶음, 상호작용형 책이 호스팅할 것 없이 응답에 담겨 옵니다. 앱은 55가지 H5P 콘텐츠 유형을 알고 있으며, 이름으로 요청하거나 설명에서 하나를 고릅니다.

**자기 자료를 활동으로 바꿉니다.** 출발점은 주제, 붙여 넣은 텍스트, PDF, YouTube나 Vimeo 영상이 될 수 있습니다. 영상의 경우 채팅은 영상을 보지 않습니다. 길이와 내용을 사용자가 말하면 채팅이 질문을 배치하고, 사용자는 활동을 끝까지 재생해 확인합니다.

**결과를 다른 곳으로 가져갑니다.** 각 카드는 표준 `.h5p` 패키지를 내려받을 수 있어, 채팅에서 만든 결과물을 기관 자체의 [[learning-design|수업 설계]]와 LMS로 전달할 수 있습니다.

**요청하며 반복합니다.** "두 번째 질문을 더 쉽게 해 줘"라고 하면 편집기 세션이 아니라 바뀐 활동이 담긴 새 카드가 나옵니다.

## 누구를 위한 것인가

H5P식 상호작용을 원하지만 서버도, 플러그인 설치도, 배워야 할 H5P 편집기도 원하지 않는 교사와 수업 설계자에게 맞습니다. 이미 [[generative-ai|생성형 AI]]를 수업 자료에 쓰면서 결과를 텍스트 더미가 아닌 옮길 수 있는 형식으로 받고 싶은 사람에게도 적합합니다. 커넥터를 받는 채팅 앱이 유일한 전제 조건이며, 그 구독이 실제 비용입니다.

## 참고사항과 유의점

무료이고 MIT 라이선스이며 계정이 필요 없습니다. 사이트는 파일이 기기에 남고 서버는 아무것도 보관하지 않는다고 밝히며 자세한 내용은 개인정보 보호 페이지에 있습니다. 효율성 주장 — 활동의 약 70%를 브라우저 빌드가 작성하며, 같은 수업을 그대로 요청했을 때의 5,680 토큰에 비해 1,730 토큰이 든다 — 은 프로젝트 자체의 [[llm|모델]] 출력 측정으로, 벤치마크보다 방향으로 유용합니다. 생성된 질문은 채팅의 것이므로 모든 활동은 학습자가 만나기 전에 확인해야 합니다. 패키지는 현재 H5P 라이브러리로 만들어지며 Moodle 4.5.11, 5.0.7, 5.1.4 이상 또는 WordPress H5P 플러그인 1.17 이상이 필요합니다. 이 사이트는 H5P Group과 제휴하지 않았습니다.

## 연결된 개념

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]

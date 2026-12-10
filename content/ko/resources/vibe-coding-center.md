---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "AI 코딩 어시스턴트로 정적 교육 웹사이트를 만드는 교육자를 위한 현장 안내서입니다. 설계, 보안, 학생 프라이버시, 수리를 위한 네 개의 Markdown 지시 파일과 에이전트가 바로 쓸 수 있는 스킬 라이브러리, 내려받을 수 있는 묶음을 제공합니다."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**The Vibe-Coding Center**는 Miguel Guhlin이 만든 무료 현장 안내서로, [[teacher-role|교사]]가 AI 코딩 어시스턴트와 함께 작은 정적 교육 사이트(출구 티켓, 퀴즈, 학급 포트폴리오)를 [[vibe-coding|바이브 코딩]]하되 노출된 API 키나 학생 데이터를 함께 내보내지 않도록 안내합니다.

## 이것으로 할 수 있는 것

안내는 네 개의 지시 파일에 담겨 있습니다: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, 그리고 계속 깨지는 프로젝트를 안정시키기 위한 네 번째 안내서 Vibe-Code Rescue입니다. 무엇을 누구를 위해 만드는지 적은 `PROJECT_BRIEF.md`를 채운 상태에서 이 파일들을 프로젝트 루트에 내려받고, 어시스턴트에게 네 개를 모두 읽고 적용하라고 요청하십시오. 안내서는 파일이 있다는 것과 활성화되는 것이 다르다고 분명히 밝히므로, 요청에서 파일 이름을 지목해야 합니다. 읽기 쉬운 안내서가 각 파일을 설명하며, “공유하기 전 네 가지 점검” 둘러보기도 포함합니다: 학생 데이터를 덜 수집하고, 노출된 API 키를 점검하고, 도구의 설계를 학습 과제에 맞추고, 수정을 신뢰하기 전에 버그를 재현하고 고치는 것입니다.

안내서 옆에는 학습, 글쓰기, 증거, 앱 개발 워크플로를 다루는 재사용 가능한 스킬 25개의 라이브러리가 있습니다. 각 스킬은 설정 프롬프트와 사용 프롬프트가 딸린 Markdown으로 제공되며, 완성된 앱을 주는 대신 암시하는 개념 스케치와 히어로 일러스트도 있습니다. 각 스킬은 프로젝트 안에서 에이전트 스킬로 만들 수도 있습니다. 전체 묶음에는 대표 안내서 네 개, 안내서 자체를 포함한 에이전트용 스킬 파일 29개, SecureVCC 참조 및 출처 파일, AGENTS.md와 CLAUDE.md 각각의 포인터 예시, 히어로 아트와 두 가지 시각 설명, 그리고 리소스 검토와 재빌드 스크립트가 있는 사이트 소스가 들어 있습니다. 내려받기 옆에는 SHA-256 매니페스트가 함께 제공되며, 읽는 데는 계정이 필요 없습니다.

동반 [EduSynth Hub 예시](https://mguhlin.github.io/funquiz/examples.html) 페이지는 결과를 스크린샷이 아니라 작동하는 정적 도구로 보여 줍니다. 선택한 SOLO Taxonomy 수준에서 질문을 쓰는 출구 티켓 생성기, GitHub Pages 위의 단일 HTML 파일인 학생 포트폴리오, 검색 가능한 전문성 개발 자료 라이브러리이며, 모두 LMS 로그인 없이 클라이언트 측에서 실행됩니다.

## 누구를 위한 것인가

원하는 도구를 말로 설명할 수 있고 어시스턴트가 만들어 낸 것을 확인할 의향이 있는 [[k-12|K-12]] 및 [[higher-ed|고등교육]]의 교사와 [[learning-design|교수 설계자]]입니다. 누구든 학생용 도구를 공개하기 전에 하나의 공유 점검표를 두고 싶은 학과, 그리고 비판이 아니라 만들기를 통해 [[ai-literacy|AI 리터러시]]를 가르치는 교수자에게도 맞습니다.

## 참고사항과 유의점

이 센터는 안내이지 준수 제품이 아닙니다. 교육 안내서는 엔지니어링 보호 장치를 법률 검토와 학교 승인에서 분리하므로, 엔지니어링 검토가 그 둘 중 어느 것도 대체하지 않습니다. 보안 안내서는 숨겨진 버튼이나 작동하는 로그인, 깨끗한 스캐너 보고서를 개인정보가 보호된다는 증거로 삼지 말고 소스 증거와 안전한 합성 테스트를 요구합니다. 공개된 HTML 페이지를 다시 빌드하려면 Python과 `requirements.txt`에 나열된 의존성이 필요하며, 이는 방문자 의존성이 아니라 빌드 의존성입니다. 저장소는 MIT 라이선스이고, 제3자 아트워크와 링크된 프로젝트는 `CREDITS.md`에 문서화된 자체 조건을 유지합니다. 사이트는 디자인 개선을 Damir Sokolovsky의 unslop에 CC BY 4.0으로 표기합니다.

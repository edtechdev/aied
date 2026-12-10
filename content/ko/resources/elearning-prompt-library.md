---
title: "eLearning 프롬프트 라이브러리 및 ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyer의 교수 설계 저장소 두 곳: 적용하는 학습 이론을 하나씩 태그한 복사-붙여넣기용 AI 프롬프트 22개를 담은 프롬프트 라이브러리와, 성과 목표와 SOP를 JSON 프롬프트로 바꾸고 모델의 응답을 고정된 접근성 셸에 렌더링하는 브라우저 전용 빌더 ActionMap Prompt Studio."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**eLearning 프롬프트 라이브러리**는 Sunil Iyer의 GitHub 저장소로, 교수 설계자, eLearning 개발자, L&D 프로젝트 관리자를 위해 작성된 [[prompt-engineering|AI 프롬프트]]를 모아 두었습니다. 프롬프트 파일 22개가 일곱 개의 범주 폴더에 나뉘어 있습니다. [[learning-design|교수 설계]], 콘텐츠 개발, Articulate Storyline과 Rise, 평가, 프로젝트 관리, QA 및 검토, AI 미디어입니다. 각 파일은 대괄호로 표시한 자리표시자가 있는 복사-붙여넣기 블록이며, 각각 적용하는 [[learning-theories|학습 이론]]을 밝히고 있습니다. 딸린 참고 문서에는 여섯 계열의 이론 60개가 정리되어 있습니다. 저자의 주장은 일반적인 프롬프트는 가르침처럼 보이면서도 사람들이 어떻게 배우는지에 근거하지 않은 콘텐츠를 만든다는 것, 그리고 모든 프롬프트에 이름 붙은 이론을 태그하는 것이 이 묶음을 쓸 만하게 만든다는 것입니다.

**ActionMap Prompt Studio**는 같은 저자의 브라우저 전용 동반 도구로, [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio)에 있습니다. 성과 목표와 원본 절차를 받아 같은 60개 이론 집합에서 주 이론과 부 이론을 고르고, 출력을 JSON으로 제한한 마스터 프롬프트를 조립합니다. 프롬프트는 손으로 Gemini, Claude, [[generative-ai|ChatGPT]]에 복사되고, 응답은 다시 붙여넣어지며, 고정된 코스 셸이 그것을 하나의 자체 완결형 `.html` 파일로 렌더링합니다. 서버에서 도는 것은 없고 API 키도 필요 없습니다.

## 이 도구로 할 수 있는 것

라이브러리는 도구가 아니라 제작 과업별로 정리되어 있습니다. 교수 설계 프롬프트는 [[bloom-taxonomy|Bloom 택소노미]]에 따른 격차 분석, 인지 부하 감사, SME 메모를 수업 계획으로 전환, 이론 선택, Gagné의 9개 사태 모듈 설계, 행동 매핑, UDL 접근성 감사를 다룹니다. 콘텐츠 프롬프트는 스토리보드 골격, 내레이션 대본, ARCS 동기 검토를 만듭니다. Storyline과 Rise 프롬프트는 트리거 논리, Rise 블록 순서, HTML5 상호작용 사양을 다루고, 평가 프롬프트는 분기 시나리오, 문항 은행, Kirkpatrick 평가 계획을 다룹니다. 프로젝트 관리 프롬프트 2개와 QA 프롬프트 2개가 묶음을 마무리합니다.

프롬프트는 도구에 종속되지 않으며, README는 Claude, ChatGPT, Gemini에서 실행된다고 적고 있습니다. 기여 안내는 각 저자에게 반복 팁을 담은 짧은 "Notes" 3~5개를 요청합니다.

스튜디오는 같은 이론 집합을 3단계 제작 경로로 바꿉니다. 목표와 SOP를 입력하면 결정 엔진이 이론을 고르고 개정 Bloom 동사 규칙과 8학년 수준의 가독성 상한을 프롬프트에 심습니다. 그 프롬프트를 모델에 복사하고 JSON을 다시 붙여넣습니다. 레이아웃은 셸이 제공하므로 마크업을 서투르게 쓰는 모델도 페이지를 깨뜨릴 수 없습니다.

저장소에는 원본 문서 하나, 즉 피싱 대응 SOP에서 만든 내보내기 두 개가 들어 있습니다. 뒤집기 카드와 정답/오답 채점이 있는 수동적 학습 페이지, 그리고 위장한 임원 이메일로 시작해 타임라인에 결과를 보여 주는 행동 매핑 시뮬레이션입니다. 이 짝이 저자 주장을 가장 분명히 보여 주는 사례이며, 독립적 검증이 아니라 저자 자신의 비교입니다.

출력은 단일 HTML 파일이며, README에 따르면 웹 호스팅, Rise 360 임베드, SCORM 래핑에 적합합니다.

## 누구를 위한 것인가

빈 프롬프트 상자 대신 이론이 태그된 출발점을 원하는 교수 설계자와 교육 기술 개발자, Articulate Rise나 Storyline 강좌를 만드는 L&D 팀을 위한 것입니다. 어떤 이론이 프로젝트에 맞는지 이미 알고 프롬프트 골격을 원하는 사람에게 적합합니다. 성인과 [[professional-training|직장 학습]]을 겨냥한 전문 제작용 묶음이며, 학생을 위한 교실 도구가 아닙니다.

스튜디오는 같은 사람이 산출물이 문서가 아니라 시나리오가 되는 다음 단계에 맞습니다. 원본 절차를 요구하므로 가르치는 도구이기 전에 직장이나 컴플라이언스 도구입니다.

## 참고 사항 및 주의점

- **개수가 서로 다릅니다.** 라이브러리 README 배지와 범주 표 모두 23개라고 하지만, 저장소에는 Markdown 프롬프트 파일이 22개 있고 자체 색인 표도 22에서 멈춥니다.
- **이론 태그는 저자 스스로의 대응입니다.** 프롬프트가 명시한 이론을 실제로 적용한다고 검증하는 것은 없습니다. "증거 기반"과 "제작 준비 완료"는 저자의 주장이며, 각 출력은 강좌에 넣기 전에 여전히 주제 내용 확인이 필요합니다. 스튜디오의 60개 이론 라이브러리도 같은 미검증 대응입니다.
- **접근성은 주장이지 감사가 아닙니다.** 스튜디오의 셸은 고정되어 있고 WCAG 2.1 AA를 준수한다고 설명되지만, 제3자 확인은 보고되지 않았습니다. 모델이 쓴 페이지보다 나은 출발점으로 보되 준수 기록으로 보지는 마십시오.
- **데모 비교는 저자의 것입니다.** SOP 하나에서 나온 내보내기 두 개는 수동적 페이지와 행동 매핑 시뮬레이션을 나란히 보여 줍니다. 두 번째가 더 많이 가르치는지는 측정되지 않았습니다.
- **라이선스가 둘 사이에 다릅니다.** 프롬프트 라이브러리는 MIT 라이선스로, 출처 표기를 조건으로 자유롭게 복제·각색할 수 있습니다. 스튜디오 저장소는 라이선스를 밝히지 않아 코드를 읽을 수는 있지만 재사용 허락은 없습니다.
- **아주 새롭고 검증되지 않았습니다.** 라이브러리는 기여자 1명, 스타 2개이며 2026년 11월 15일에 만들어졌습니다. 스튜디오는 2026년 11월 26일에 만들어졌고 커밋 8개, 스타 2개입니다. 둘 다 공개된 릴리스가 없습니다. 채택 수치는 2026년 11월 28일 기준으로 읽은 값입니다.
- **모델 의존적입니다.** 스튜디오의 출력 품질은 모델이 돌려주는 JSON에 달려 있습니다. 잘못된 응답과 부적절한 이론 선택 모두 그대로 셸에 들어갑니다.

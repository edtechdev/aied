---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "원격 실험실을 위한 오픈소스 브라우저 기반 수업 환경으로, 학생은 링크로 참여해 스테이션에서 실제 장비를 공유하고 룸에서 함께 작업하며, 로컬 개발 서버를 통해 AI 에이전트가 실험을 구축하고 튜터 에이전트가 수업 중 학생의 질문에 답합니다."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**edrys-Lite**는 전적으로 브라우저에서 실행되는 원격 실험실 수업입니다. [[teacher-role|교사]]는 `lab.yml` 파일로 수업을 작성하며 그 안에 룸, 스테이션, 모듈의 이름을 지정합니다. 학생들은 링크를 열고, 스테이션을 맡은 학생은 Arduino, 로봇, 시리얼 장비 같은 실제 장비를 피어 투 피어 연결로 룸의 모든 사람과 공유합니다. 서버에 설치할 것은 없고 데이터베이스도 계정도 없습니다. 신원은 브라우저에서 생성되는 키 쌍이고, 수업 상태는 CRDT로 동기화되므로 두 학생이 같은 코드를 편집해도 서로를 덮어쓰지 않습니다.

네트워크가 WebRTC를 차단하는 경우 수업은 WebSocket 릴레이로 대체할 수 있으며, 이것이 기관이 직접 운영해야 할 수도 있는 유일한 인프라입니다.

## 이것으로 할 수 있는 것

**스테이션**은 하드웨어에 연결된 브라우저 탭입니다. **룸**은 학생들을 묶는 단위로, 이동시키거나, 소그룹으로 나누거나, 교사만 사람을 옮길 수 있도록 잠글 수 있습니다. **모듈**은 하나의 창으로, 편집기, 터미널, 시리얼 플로터, 영상 화면, 퀴즈 등이 있습니다. 모듈들은 작은 실시간 API로 서로 통신하므로 스테이션의 측정값이 학생의 차트에 나타나고 학생의 코드가 스테이션의 보드에서 실행됩니다. 프로젝트에는 모듈 라이브러리와 실험 템플릿이 함께 제공됩니다. TU Bergakademie Freiberg의 한 과목을 위한 임베디드 시스템, ROS2 로보틱스, Web Serial 스타터, Arduino Alvik 템플릿입니다.

이로써 이것은 [[simulation|시뮬레이터]]가 아니라, 하드웨어는 실제로 있지만 수량이 부족한 수업을 위한 [[virtual-labs|원격 실험실]]이 됩니다. 장치는 실제로 남아 있고, 온라인으로 옮겨가는 것은 실험대와 대기열, 그리고 룸입니다.

### 두 에이전트

프로젝트는 2026년 말에 AI 계층을 추가했으며, 두 에이전트는 의도적으로 비대칭입니다.

**교사 에이전트**는 로컬 개발 서버(`edrys-dev`)에서 실행되며 MCP로 연결된 여러분 자신의 코딩 에이전트, 즉 Claude Code나 Copilot입니다. 실행 중인 수업 옆에 도킹된 채팅 패널에서 `lab.yml`과 모듈을 편집하고, 실행 중인 수업을 읽을 수 있습니다. 룸, 사용자, 어떤 모듈이 무엇을 보냈는지, 그리고 여러분 코드에서 나온 오류입니다. 아무에게도 연결되지 않은 “Execute” 버튼은 설정에서 짐작하는 대신, 끝내 도착하지 않은 메시지로 드러납니다.

**[[pedagogical-agent|튜터 에이전트]]**는 수업 바의 버튼으로 학생들에게 제공됩니다. 학생의 언어로 실험에 관한 질문에 답하고, 정답 대신 힌트를 주며, 현재 `lab.yml`과 그 학생의 룸에 있는 모듈이 공유하는 내용을 읽습니다. 실험 파일 옆의 `tutor.md`가 그것을 조종합니다. “과제 2는 지연 값에 관한 것이니 숫자는 알려주지 마” 같은 식이며, 학생들은 그 파일을 받지 않습니다.

모든 질문은 도구도, MCP 서버도, 여러분의 설정도 하나도 없는 별도의 프로세스를 빈 폴더에서 시작하므로, 학생이 튜터를 통해 여러분의 파일이나 셸에 접근할 수 없습니다. “도구 없음” 단일 스위치가 없는 에이전트의 경우 서버는 각 도구를 비활성화하고, 그런데도 도구를 사용한 답변은 폐기합니다. 요청 한도는 학생당 시간당 및 수업당으로 적용되며, 채팅은 브라우저와 교사 탭 사이에서 암호화되며, 학생에게는 AI가 답한다는 것과 교사가 대화를 읽을 수 있다는 것이 알려집니다.

## 누구를 위한 것인가

이미 장비를 보유하고 있으면서 모든 학생을 그 앞에 앉힐 수는 없는 과목: 임베디드 시스템, 로보틱스, 제어 및 계측, 그리고 Arduino 한 대로 학급 전체를 감당해야 하는 학교 현장의 같은 문제입니다. 또한 플랫폼이 아니라 실험 모듈을 만들고 싶은 개발자를 위한 것이기도 합니다. 모듈은 평범한 웹 컴포넌트이고 수업 파일은 짧은 YAML 문서입니다.

## 참고사항과 유의점

소프트웨어는 Mozilla Public License 2.0에 따라 무료입니다. **에이전트는 같은 의미에서 무료가 아닙니다.** 모든 질문은 에이전트가 로그인한 계정의 크레딧을 소모하며, 개인 Claude나 [[generative-ai|ChatGPT]] 요금제로 수업에 답하는 것은 그 약관을 위반할 수 있으므로 수업에는 API 키가 필요합니다. 튜터는 Node.js 20 이상과 로컬 코딩 에이전트를 필요로 하므로, 교사의 컴퓨터가 교실의 일부가 됩니다. 학생들이 작업하는 동안 그 탭은 열려 있어야 합니다.

한계는 솔직하게 적혀 있습니다. 튜터는 학생의 화면이나 터미널을 볼 수 없으므로 출력을 붙여 넣으라고 요청합니다. `tutor.md`는 비밀 저장소가 아닙니다. 단호한 학생이 튜터를 설득해 그것을 반복하게 할 수 있기 때문입니다. 두 에이전트 모두 실수하며, 프로젝트도 그렇게 말합니다. 먼저 다른 브라우저에서 학생으로 실험을 해 보고, 에이전트가 작성한 코드는 스테이션에서 실행하기 전에 읽어 보며, 첫 몇 차시 동안에는 질문을 지켜보십시오.

플랫폼 자체는 학회 장에서 설명됩니다. Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). 그 장은 오픈 액세스가 아니므로 위의 모든 내용은 프로젝트 자체의 문서와 저장소, 블로그에서 나온 것입니다. 초록은 같은 아키텍처를 설명합니다. 전송에 WebRTC, 분산 상태에 Yjs, 확장성과 복원력의 근거로 내세운 서버리스 설계, 그리고 OER로서의 모듈 공유입니다.

## 가상 실험실 및 원격 실험실과 나란히 놓이는 이유

그것은 문헌이 거듭 서술하면서도 좀처럼 만들지 않는 배치의 구체적 구현입니다. 실제 장치, 원격 접근, 하나의 장비에 여러 학생, 유지할 서버 없음. 또한 실험대가 그렇듯 [[pedagogy|교육법]]을 그대로 전달합니다. 설계 작업은 플랫폼이 아니라 수업 파일과 과제에 있으며, 이것이 원격 실험실에 관한 [[meta-analysis-systematic-review|스코핑 리뷰]]가 지목한 격차입니다. 그리고 [[llm|LLM]] 지원을 문헌이 가장 얇은 곳, 즉 실험 세션 옆이 아니라 그 안에 두었고, 만드는 에이전트와 돕는 에이전트를 명시적으로 분리했습니다.

---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C 검증 가능 자격 증명을 위한 오픈소스 지갑, SDK, 네트워크로, 배지 발급을 위한 CLI와 에이전트 스킬, 그리고 Claude나 ChatGPT가 학습자의 자격 증명을 읽고 세션 요약을 검증 가능한 기록으로 저장하게 하는 MCP 커넥터를 갖추고 있습니다."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**LearnCard**는 Learning Economy Foundation이 기관이 아니라 학습자가 직접 보유하는 [[learner-identity|평생 학습 기록]]을 만들려는 오픈소스 시도이며, [[lifelong-learning|평생 학습]]을 뒷받침합니다. 웹, iOS, Android 지갑 앱에 더해 W3C 검증 가능 자격 증명(보통 Open Badges 3.0)을 발급하는 SDK와 네트워크를 제공하므로, 한 시스템에서 받은 배지를 발급자에게 묻지 않고 다른 시스템에서 검증할 수 있습니다.

## 이것으로 할 수 있는 것

**이메일 주소가 있는 누구에게나 자격 증명을 발급합니다.** 흐름은 발급자 → 자격 증명 → 보유자 → 검증자입니다. `send()`는 프로필, DID, 또는 Universal Inbox를 통해 이메일이나 전화로 전달하며 받는 사람에게 수령 링크를 줍니다. 수령하면 자격 증명은 보유자가 통제하는 DID 아래 암호화되어 저장됩니다. 발급자는 자격 증명의 상태를 표시할 수 있지만 보유자의 데이터 사본에 손을 뻗을 수는 없습니다.

**AI 어시스턴트에게 학습자의 실제 기록을 줍니다.** `https://mcp.learncard.ai/`의 MCP 커넥터는 Claude(Pro 이상)나 ChatGPT(Plus 이상)가 동의를 받아 학습자의 자격 증명을 읽게 하므로, 그 사람이 실제로 해낸 것을 바탕으로 튜터링을 이어 갈 수 있고 세션 요약을 검증 가능한 자격 증명으로 저장할 수도 있습니다. 학습자는 연결할 때 접근을 승인하고 언제든 연결을 끊을 수 있습니다.

**에이전트에서 바로 구축합니다.** `npx @learncard/cli skill install`은 Claude Code, Cursor, Codex 프로젝트에 LearnCard 스킬을 기록하고, 문서는 `llms.txt`, `llms-full.txt`, 그리고 모든 페이지를 `.md`로 공개합니다. CLI는 명령마다 JSON 한 줄을 반환하고 `--write` 없이는 쓰기를 거부하며, 에이전트 지침은 분명합니다. `--network staging`을 벗어나지 말고, 프롬프트를 띄우지 말고, 시드를 출력하지 말 것.

**호스팅 버전 없이 [[open-source|오픈소스]] 부분만 씁니다.** 지갑, SDK, 네트워크 구성 요소는 하나의 MIT 저장소에 있고, 자매 플랫폼인 LearnCloud는 호스팅형 LER 서비스입니다.

## 누구를 위한 것인가

이동 가능한 마이크로 자격 증명을 원하는 교무 담당자, 프로그램 설계자, [[edtech-platform|플랫폼]] 팀, 학습자 기록 위에 튜터나 대시보드를 만드는 개발자, 학교와 클럽과 고용주에 걸쳐 하나의 지갑을 원하는 학습자가 대상입니다.

## 참고사항과 유의점

AI 대상 기능은 유료 채팅 등급에 기대고 있고, 커넥터는 학습자가 허락할 때만 지갑을 읽습니다. 운영 환경에서의 발급은 실제 세상의 행동입니다. 에이전트 문서는 발송을 되돌릴 수 없다고 말하며, 폴더의 `.env`에 있는 시드가 발급자의 권한 전체이므로 CLI의 스테이징 우선 규칙은 형식이 아닙니다. 디지털 배지는 채택이 낮았던 긴 역사가 있고, 표준 형식이 해결하는 것은 검증이지 누군가 실제로 검증하는지 여부가 아닙니다.

같은 재단은 LearnCloud, ScoutPass(World Scouting의 지갑으로 첫 주에 70,000개 넘는 배지를 발급했다고 합니다), LEGO Foundation과 함께한 SuperSkills!, Metaversity, Skills Bridge, Internet of Education을 운영합니다.

## 연결된 개념

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

---
title: "LearnCard"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一套面向 W3C Verifiable Credentials 的開源錢包、SDK 與網路，配有用於核發徽章的 CLI 和代理技能，以及一個 MCP 連接器，可讓 Claude 或 ChatGPT 讀取學習者的憑證，並把工作階段摘要存回為可驗證紀錄。"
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
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**LearnCard** 是 Learning Economy Foundation 的一次開源嘗試，要做一種由學習者而非機構持有、並支持[[lifelong-learning|終身學習]]的[[learner-identity|終身學習紀錄]]：一個涵蓋 Web、iOS 和 Android 的錢包應用程式，外加一套用於核發 W3C Verifiable Credentials（通常是 Open Badges 3.0）的 SDK 和網路，使在一個系統中領取的徽章能在另一個系統中驗證，而無需聯絡核發方。

## 你可以用它做什麼

**給任何有電子郵件地址的人核發憑證。** 流程是核發方 → 憑證 → 持有者 → 驗證方。`send()` 可投遞到一個個人檔案、一個 DID，或透過 Universal Inbox 投遞到信箱或手機號碼，後者會給收件人一個領取連結；領取後，憑證以加密形式存放在持有者掌控的 DID 之下。核發方可以標記憑證的狀態，但無法觸及持有者手中的那份資料。

**讓 AI 助理看到學習者真實的紀錄。** 位於 `https://mcp.learncard.ai/` 的 MCP 連接器讓 Claude（Pro 及以上）或 ChatGPT（Plus 及以上）在取得同意後讀取學習者的憑證，使輔導可以建立在當事人確實做過的事情之上——並把工作階段摘要存回為一份可驗證憑證。學習者在連線時批准存取，也可以隨時中斷連線。

**從代理出發來建構。** `npx @learncard/cli skill install` 會把一個 LearnCard 技能寫入 Claude Code、Cursor 或 Codex 專案，文件還發布 `llms.txt`、`llms-full.txt` 以及任意頁面的 `.md` 版本。CLI 每條指令回傳一行 JSON，沒有 `--write` 就拒絕寫入，而給代理的指引毫不含糊：留在 `--network staging` 上，絕不提示，絕不列印 seed。

**只用[[open-source|開放原始碼]]部分，不用託管部分。** 錢包、SDK 和網路元件都在同一個 MIT 儲存庫裡；姊妹平台 LearnCloud 是一項託管的 LER 服務。

## 適用對象

想要可攜帶微證書的註冊管理人員、方案設計者和[[edtech-platform|平台]]團隊；在學習紀錄之上建構輔導工具或儀表板的開發者；以及希望用一個錢包貫通學校、社團和雇主的學習者。

## 注意事項與限制

面向 AI 的功能依託付費的聊天訂閱層級，而連接器只有在學習者授權時才會讀取錢包。在正式環境核發是真實世界的動作：代理文件說一次傳送無法撤回，而某個資料夾 `.env` 裡的 seed 就是核發方的全部權限，所以 CLI 的「先上 staging」規則並非虛禮。數位徽章長期存在採用率偏低的問題，而一種標準格式解決的是驗證問題，不是有沒有人去驗證的問題。

同一個基金會還營運 LearnCloud、ScoutPass（World Scouting 的錢包，據稱首週核發了 70,000 多枚徽章）、與 LEGO Foundation 合作的 SuperSkills!、Metaversity、Skills Bridge 以及 Internet of Education。

## 相關概念

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

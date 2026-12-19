---
title: "Education Agent Skills"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一套包含 165 項有證據依據的代理技能庫，涵蓋教學法、學習科學、課程與評量，並打包供 Claude、Codex 與 Hermes 使用。"
url: https://github.com/GarethManning/education-agent-skills
author: "Gareth Manning"
author_url: https://www.garethmanning.com/
resource_type: [agent skill, collection of tools]
access: [free]
license: "CC BY-SA 4.0"
last_verified: "2026-09-23"
foundations: [learning-design, ai-literacy]
pedagogy: [active-learning, online-teaching-and-learning]
technology: [open-source]
audience: [instructors, administrators, instructional designers]
level: [k 12, higher ed]
confidence: high
connected_resources: [claw-ed]
translation_of: "resources/education-agent-skills"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [learning-design, ai-literacy, active-learning, online-teaching-and-learning, open-source, educational-development]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Education Agent Skills** 是一套包含 165 項代理技能的函式庫，對象是教師、學校領導者與打造教育工具的人。這些技能分為二十個領域，涵蓋教學法、學習科學、[[curriculum-design|課程]]、評量與再生成，每一項都是為了被[[agentic-ai|代理]]載入而寫，而不是當成文件閱讀。

## 你可以用它做什麼

技能可安裝到 Claude Code、Codex 與 Hermes，方式可以是外掛，也可以是複製資料夾，因此同一套函式庫能在多種代理介面上運作。一個託管的 MCP 伺服器把整個集合以工具的形式開放給無法在本機安裝技能的代理；儲存庫同時提供登錄檔與預先建置的打包檔，讓伺服器在部署時不必逐一讀取個別檔案就能供應這個集合。

本專案的特色主張在於其證據基礎：技能會引用所依據的證據，而儲存庫自身的歷史顯示這項紀律是被實際執行而非口頭宣稱，其中包含一次已合併的修正，移除了一項沒有依據的歸屬，並改正了某篇被引用研究中一項受測防護措施的描述。

## 注意事項與限制

教育技能、文件與課程材料以 CC BY-SA 4.0 授權，因此可自由重複使用與改作，但衍生作品必須採用相同授權。若要部署，有兩個操作細節要注意。託管的 MCP 端點需要權杖，並非對所有人開放；而且由於伺服器供應的是已提交的快照而不是 SKILL.md 檔案，若你新增技能卻沒有重新建置並提交打包檔，即使重新部署也不會出現在線上伺服器。這套函式庫由教育工作者暨課程設計者 Gareth Manning 建置，授權條款特別適用於教育內容。

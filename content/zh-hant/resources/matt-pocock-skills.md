---
title: "真正工程師的技能"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/matt-pocock-skills"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "Matt Pocock 的開源代理技能集合，由小而可組合的技能組成，包括一個跨工作階段的教學技能、一個不斷追問的技能，以及如何撰寫代理能遵循的文件的指引。"
url: https://github.com/mattpocock/skills
source_code: https://github.com/mattpocock/skills
author: "Matt Pocock"
author_url: https://github.com/mattpocock
resource_type: [agent skill, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, human-ai-collaboration, teacher-ai-competency]
pedagogy: [self-directed-learning, metacognition, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
audience: [instructors, learners, software developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [clarity, education-agent-skills]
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
connected_concepts: [socratic-method, self-directed-learning, metacognition, prompt-engineering, generative-ai, pedagogical-agent, ai-literacy, human-ai-collaboration, open-source, teacher-ai-competency]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Skills for Real Engineers** 是 Matt Pocock 發布的代理技能目錄：一組小型、可組合的指令檔案，可安裝到 Claude Code、Codex 或其他代理之中，寫法是供人自行改寫，而不是整包照用。這個集合多數技能是為軟體工作而寫，但有幾個其實是教學工具，是為了教學與提問而打造，而非為了程式碼。

最清楚的例子是 `teach`，它跨越多個工作階段運作，並把工作目錄當成有狀態的教學工作區，因此學習者的進度與未解問題會延續到下一次對話，而不是每次重來。`grill-me` 及其底層的 `grilling` 基本操作，會針對一個計畫不斷追問使用者，直到每個分支都有結論；這是把[[socratic-method|蘇格拉底式提問]]當成可重複使用的程序，而不是一種對話氣氛。`wait-what` 會在訊息沒有被接住時立刻回應，用平白的語言補上缺少的脈絡重新說明一次——任何教師看過一次沒講通的解釋，都認得這個動作。`writing-for-agents` 談的是如何寫出[[agentic-ai|代理]]能遵循的文件，這如今就是為[[pedagogical-agent|AI]]課程教材寫指令的實務形式。`to-questionnaire` 把一個決策轉成問卷，交給能回答的人；`handoff` 把一段對話壓縮成另一代理可以接續的文件；`wizard` 則為只有真人才能執行的步驟產生互動式導引。如果你要的只是教學迴圈本身，而不是一個供改寫的目錄，Jane Street 發布了一個單一用途的 [`socratic-tutor` 技能](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md)，它會執行診斷、把每項子技能標在 0-5 級、安排間隔複習，並以評量收尾，沒有工程框架，也會避免對只想快快得到答案的學習者猛出考題。

## 採用前須知

全部以 MIT 授權[[open-source|開放原始碼]]，可自由取用作在地[[ai-literacy|AI 素養]]或[[self-directed-learning|自主學習]]的起點。採用規模很大且變化快速：2026 年 9 月查核時約有 270,000 顆星與 23,000 次分支，最近一次提交是 2026 年 9 月 18 日。但要注意範圍。這些技能假設的是[[human-ai-collaboration|工程師]]的工作情境，並分成工程、生產力、已棄用與進行中幾類，所以有些條目明確尚未完成或已退役，而 README 同時也是電子報的訂閱入口。請把教學與提問類技能視為可移轉的部分，並預期在使用任何一項之前都得先改寫。

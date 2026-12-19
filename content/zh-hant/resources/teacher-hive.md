---
title: "Teacher Hive"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/teacher-hive"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "Tony Vincent 打造、可免費使用的託管平台，教師在此發布 AI 生成的課堂網頁應用，以連結或 QR 碼分享，並瀏覽數百款由其他教師製作的應用。"
url: https://teacherhive.app/
author: "Tony Vincent"
author_url: https://teacherhive.app/about
resource_type: [app gallery, collection of tools]
access: [freemium]
last_verified: "2026-11-10"
foundations: [teacher-ai-competency]
technology: [generative-ai]
audience: [instructors, instructional designers]
discipline: [teacher education]
level: [k 12]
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
connected_concepts: [teacher-ai-competency, generative-ai, vibe-coding, ai-literacy, professional-training]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Teacher Hive** 是一個供教師製作的課堂應用託管與分享平台，由 Tony Vincent 打造。它的前提是：課堂 AI 的難處已不再是讓模型寫出一款小型應用，而是找到一個能在學校網路上執行、又讓學生容易打開的地方。教師貼上或上傳 ChatGPT、Claude 或 Gemini 產生的單一 HTML 檔案，Teacher Hive 就會以簡短的公開連結提供它，並附上圖示與 QR 碼。瀏覽、收藏、追蹤與發布都免費；付費的 Pro 方案則提高儲存空間與應用數量上限。

## 你可以用它做什麼

**瀏覽**已發布的應用，依合集分類（大腦休息、語文、數學、自然、社會、教師工具），然後**發布**應用：貼上 HTML，加上名稱、描述、圖示與 AI 使用標註。每個應用都有一個資訊頁，含啟動按鈕與 QR 顯示，開啟時不帶品牌，也不需要學生登入。選用的 **Superpowers** 擴充層會加上已儲存的回應、AI 呼叫、電子郵件與檔案儲存，依方案計量。若只是單一應用、不需要藝廊，有兩個免費替代方案可用拖放完成：[Cloudflare Drop](https://www.cloudflare.com/drop/) 可把資料夾、zip 或單一 HTML 檔發布到 workers.dev 網址，不需帳號，但部署須在 60 分鐘內認領；[Netlify Drop](https://app.netlify.com/drop) 則在免費方案下把同樣的內容發布成公開連結。

## 適用對象

主要對象是用過[[generative-ai|生成式 AI]]打造小型工具、需要一個可靠地方託管的 K–12 教師；這個平台是為[[vibe-coding|氛圍編程]]而設計，不是為開發者設計。教學設計師與師資培育者可以把這些合集當作範例，也可以用來以低風險的方式培養[[teacher-ai-competency|教師 AI 能力]]。

## 注意事項與限制

Member 與 Builder 免費（Builder：50 個應用、50 MB）；Pro 為每月 \$10 或每年 \$60，可容納 500 個應用。取用模式為 freemium（免費增值）。

隱私是較強的主張，但它把責任轉移到教師身上。Teacher Hive 不建立學生帳號、不向學生索取個人資訊，也不在已發布的應用內執行任何[[learning-analytics|分析]]或廣告腳本。由於應用是透過連結公開，條款要求教師自行負責，確保其應用不蒐集姓名、電子郵件、學號或位置。無障礙涵蓋範圍（WCAG 2.2 AA）只適用於 Teacher Hive 自己的頁面，不包括教師製作的應用，那些並未經過測試。網站未載明[[open-source|開放原始碼]]授權，運作時間與資料保留也未獲保證。

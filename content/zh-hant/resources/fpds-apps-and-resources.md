---
title: "FPDS 應用程式與資源"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/fpds-apps-and-resources"
source_updated: "2026-12-17T17:48:32-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "希爾斯伯勒學院教師專業發展服務處的公開資源頁，把該單位的 AI 設計教練、Canvas 課程與無障礙指南集中在一處。"
url: https://fpdshc.github.io/apps/
source_code: https://github.com/fpdshc/apps
author: "Faculty Professional Development Services at Hillsborough College"
resource_type: [collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-10-24"
foundations: [learning-design, educational-development, ai-literacy]
pedagogy: [online-teaching-and-learning]
technology: [generative-ai, open-source]
ethics: [accessibility, universal-design-for-learning]
assessment: [academic-integrity]
audience: [instructors, faculty developers, instructional designers]
level: [higher ed]
confidence: high
connected_resources: [eduprompts, gemini-notebook, liascript, vibe-coding-center]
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
connected_concepts: [academic-integrity, learning-design, generative-ai, accessibility, educational-development, online-teaching-and-learning, ai-literacy]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**FPDS 應用程式與資源**（FPDS Apps and Resources）是希爾斯伯勒學院（Hillsborough College）教師專業發展服務處建置與彙整的教學工具公開入口。二十個項目分屬 AI、無障礙、教學與學科專屬應用程式四個標題之下，每一個都會直接開啟該工具本身。

## 你可以用它做什麼

AI 專區收錄 AI 時代作業設計教練（AI-Era Assignment Design Coach），它另有 Gemini 筆記本、Playlab 版本與非 AI 版學習單三種形式，並把作業看成平衡與否的問題，而不是「防 AI」的問題；AI 素養設計教練把[[ai-literacy|AI 素養]]調整成適合某門課程的樣子；學業習慣教練（Academic Habits Coach）供學生使用；一門裝載現成 AI 素養教材的 Canvas 課程；一趟自訂進度的 AI 寵物動物園（AI Petting Zoo）導覽；以及本知識庫。無障礙部分以該辦公室自製的 Canvas 檢核表為首：它先問你手邊的素材是哪一種，再逐項走過頁面、圖片、文件、投影片、PDF、影片與連結，最後做一次整門課程的總檢查；旁邊是學院那本談[[universal-design-for-learning|數位無障礙]]的 Pressbooks 書，以及一個會撰寫替代文字的 Gemini Gem。教學部分彙集了 AI 教學教練，把阻礙學生學習成功的因素與基於證據的策略配對起來；Equitable Teaching Audit Gemini skill，它源自一份 Reimagining UDL Gemini 筆記本，會詢問教材、學生、步調、LMS 與 AI 取用情況，再提出具體的調整；Online Module Designer Gemini skill，以逆向設計與基於證據的實務，從目標與評量到 Canvas 活動規劃一個線上模組；一門[[online-teaching-and-learning|Canvas 教學]]手冊課程、一套可複製到自己課程的起始工具包、一門附有現成 Canvas 項目的實證策略課程，以及一份線上教學檢核表。第四個標題「學科專屬應用程式」（Discipline-specific apps）收錄與特定課程相關的瀏覽器工具：Make Learning Yours，供大學成功課程使用的私人反思活動；Clinical Leadership Competency Framework 自我評估；Family Futures 社會學模擬；以及季節性的 Holiday Window 節慶問候。這個入口本身就是一個靜態、以 vibe coding 方式做出的網站——正是 [Vibe-Coding Center](/aied/resources/vibe-coding-center/) 為自行建站的教師所記錄的模式：GitHub Pages 上的純 HTML、CSS 與 JavaScript，沒有伺服器，而且是一個採 MIT 授權、任何系所都能複製的儲存庫。

## 適用對象

希爾斯伯勒學院的教師與[[educational-development|教學發展]]人員，以及其他院校中想找一個實例的教師：一個由靜態頁面構成、可以整份複製而不必從頭重做的系所層級教學發展網站。

## 說明與注意事項

瀏覽不需要帳號，它連結的 Canvas 課程與檢核表都是公開的。Playlab 教練、Gemini Gem 與 Gemini skill，以及 Gemini 筆記本則是第三方服務，確實需要帳號。卡片是從 `apps.json` 渲染出來的，因此完整清單需要 JavaScript，而在停用腳本時，備援清單只列出二十項中的十二項；短網址 `tinyurl.com/fpdapps` 與頁首的 QR 碼可在手機上開啟。儲存庫是以 MIT 授權的軟體，但它連結的指南各自有其授權，其中那本 Pressbooks 書採非商業性 Creative Commons 授權。這個頁面沒有發布時程，所以內容會在無預警的情況下變動。

---
title: 人文教育
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/humanities-education"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
type: concept
foundations: [ai-literacy, critical-thinking, philosophy-of-ai-in-education]
technology: [generative-ai]
discipline: [humanities education]
level: [higher ed]
confidence: high
connected_concepts: [discipline-specific-aied, social-sciences-education, arts-and-media-education, music-education, higher-ed, critical-thinking, ai-literacy, agency, philosophy-of-ai-in-education, history-education]
connected_articles: [voicu-ai-interpretive-cognition-ssh-2026, capodieci-humanities-hil-2026, paternalistic-filter-llm-history-education, dumancic-tool-to-method-ai-literacy-history-2026, incipit-axiom-grounded-scaffolding-literary-creation-2026, villanueva-ai-vulnerability-assessment-audit-2026, corbin-essay-time-genai-2026, ai-digital-transformation-liberal-arts-lingnan-2026, genai-values-education-affordances-risks-2026, liu-argumentative-work-visible-genai-assessment-2026, stornaiuolo-humanities-genai-integrity-framework-2026, masat-anchored-text-owned-student-policy-2026, henry-education-beyond-computer-science-humanities-2026, aliyah-ai-islamic-religious-education-junior-high-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **人文教育** —— 歷史、哲學、文學、語言、古典學與宗教研究的教學，這些學科的對象是詮釋而非程序。[[generative-ai|生成式 AI]] 在此的重要性，與其說在於它是內容的家教，不如說在於它是知識論的中介者：它能瞬間產出一個看似合理的解讀，這使作者身分、來源判斷與讀者的位置成為一門課程必須守住的事物。這個群集位於[[discipline-specific-aied|學科中的 AI]] 之下，與研究人群整體的[[social-sciences-education|社會科學教育]]相鄰，也與學習體現於製成品的[[arts-and-media-education|藝術與媒體教育]]和[[music-education|音樂教育]]相鄰。相關文獻集中在[[higher-ed|高等教育]]與單一課程研究。

## 值得思考的問題

- 如果模型能在幾秒內提供一份稱職的文本解讀，這門課教的究竟是什麼——解讀本身，還是判斷該信任哪一種解讀的能力？
- Voicu 區分 AI 依賴型、AI 強化型與 AI 批判型的詮釋。你的學生落在哪裡，而什麼能把他們推向批判的那一端？
- 一項稽核發現，藝術與人文學科單位有 58.6% 的評量題項對生成式 AI 高度暴露。你的哪些[[assessment|評量]]能在那樣的暴露下存活，而哪些之所以暴露，是因為形式而不是因為學科內容？
- 當一門歷史課限制模型可以對某個史料說什麼，這項限制保護的是什麼——學生的判斷，還是[[teacher-role|教師]]的結論？

## 引言

人文學科是詮釋人類文化的一群學科：歷史、哲學、文學、語言、古典學與宗教研究。它們的標誌性[[pedagogy|教學法]]是研討課，標誌性評量則是用文字為論點辯護。這使它們成為課綱中，生成式 AI 的核心能力（流暢而看似合理的文字）最直接落在被評分之物上的那一部分。

閱讀這些證據時，有兩條界線很重要。第一是藝術：[[arts-and-media-education|藝術與媒體教育]]與[[music-education|音樂教育]]涵蓋的學科，其學習體現於製成品，那裡的論辯關乎技藝與展演，而不是詮釋。第二是社會科學：[[social-sciences-education|社會科學教育]]涵蓋政治、經濟、管理與環境研究，其研究對象是人群整體，方法通常是[[quantitative-research|量化]]的。人文學科與兩者都不共享同一種方法，而以下的研究專門關於文本與歷史的詮釋。

[[philosophy-of-ai-in-education|教育中 AI 的哲學]] 提供了這個群集論辯時所用的詞彙：知識論權威、作者身分，以及什麼才算站得住腳的文本解讀。

## AI 如何改變詮釋工作

- **詮釋被外化。** [[voicu-ai-interpretive-cognition-ssh-2026|Voicu（2026）]] 把生成式 AI 描述為知識論的中介者，它透過詮釋認知的外化、作者身分的混雜化與知識論能動性的分散，重新配置意義建構、作者身分與學習者的[[agency|能動性]]。他提出的回應是發展性的：朝 AI 批判型詮釋去教，而不是禁用工具。
- **來源彙整轉移到代理身上。** [[capodieci-humanities-hil-2026|Capodieci et al. (2026)]] 記錄人文學科學生使用[[agentic-ai|代理式 AI]] 來彙整來源並草擬，這使評量的問題從「文字是否由 AI 生成」轉向「這份詮釋能否歸屬於該學生」。
- **歷史教學可以過濾模型。** [[paternalistic-filter-llm-history-education|歷史教育中 LLM 的研究]] 檢視 AI 如何形塑歷史推理與史料詮釋，包括透過過濾機制保護學生，使其不接觸教師會反駁的主張。[[dumancic-tool-to-method-ai-literacy-history-2026|Dumančić（2026）]] 則以問卷與主題分析構成的個案研究，追索從「教工具」到「教方法」的相鄰轉向。
- **文學創作可以被鷹架，而不是被取代。** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] 是一套立基於[[knowledge-graph|知識圖譜]]與[[llm|LLM]]、用於文學創作的扎根式[[scaffolding|鷹架]]系統，而它的設計難題正是這個學科的難題：在模型提供結構的同時，把學生的發明留在迴路裡。
- **這個問題的一般版本是任務形式。** 在一項 148 份文本的模擬中，備忘錄與修訂辯護在論證可見度上得分 3.16 與 3.10，立場論文則為 2.63，因為形式本身要求說明來源或回應反對意見（[[liu-argumentative-work-visible-genai-assessment-2026|Liu & Liu（2026）]]）。

關於人文學科自身的問題，最清楚的架構來自[[stornaiuolo-humanities-genai-integrity-framework-2026|Stornaiuolo 與 Elkins]]，他們主張[[academic-integrity|學術誠信]]與[[critical-ai-literacy|批判性數位素養]]是同一個教育問題，而不是「規則問題加上技能問題」。他們用以連結兩者的構念是[[evaluative-judgment|評價判斷]]：學生判斷一份詮釋品質的能力，而這既是誠信與素養都要求的東西，也是[[ai-detection|偵測]]無法提供的東西。由於論文、摘要與評論既是人文學科的評量工具，也是模型最強的產出，他們因此結論道：這個學科是在核心處遇上 AI，而評量必須要求展現出來的判斷，而不是把舊文類管得更緊。

## 部門證據顯示什麼

人文學科評量的暴露程度是被測量出來的，而不是被假設的。[[villanueva-ai-vulnerability-assessment-audit-2026|Villanueva（2026）]] 稽核了澳洲八大名校共 15,587 筆藝術與人文學科單位紀錄，發現 2026 年的評量題項有 58.6% 對[[generative-ai|生成式 AI]] 高度暴露。以分數加權後，帶回家的論文與研究報告占了這份暴露的 71.4%，可見暴露集中於單一成品，而不是散布在整個課綱之中。

[[corbin-essay-time-genai-2026|Corbin et al. (2026)]] 把這個主張收窄：受評的論文早已緊縮成「命題與證據」的報告，因此生成式 AI 所模擬的是一種報告文類，而不是論文式的思考。兩項研究合起來看，說的是：脆弱的成品，正是那個思考已成套路的成品。

機構策略也有紀錄。[[ai-digital-transformation-liberal-arts-lingnan-2026|Qin（2026）]] 描述嶺南大學如何在數位時代把自己重新定位為研究密集型博雅大學，為[[undergraduate-education|大學部學生]]規定必修的生成式 AI 素養，並開設一門必修的大一課程，涵蓋潛在空間、擴散模型、[[prompt-engineering|提示]]、[[llm-training-and-fine-tuning|微調]]、偏誤與錯誤資訊。其論點是：這項轉變是智識上的，而不是技術本位的。

## 對實務的意涵

- **評的是詮釋，不是文字。** 依循前述的形式效應，設計讓可見工作落在來源選擇、提出反對與修訂上的任務。
- **把 AI 當作知識論的中介者。** 用 [[voicu-ai-interpretive-cognition-ssh-2026|Voicu 的]]三條軌跡作為診斷工具，並以批判的那一端為目標。
- **追問那道過濾。** 當模型被限制不得提出有爭議的主張，就把這項限制本身當成研究對象。
- **用詮釋的詞彙陳述學習成果。** 人文學科中的[[ai-literacy|AI 素養]]，是在論證中定位讀者位置的能力，而不是給提示的能力；而[[critical-thinking|批判性思考]]正是這種使用理應培養的能力。

## 常見誤解

**「人文學科是課綱中對 AI 暴露最少的部分。」** 暴露程度已被測得為受稽核評量題項的 58.6%，且集中在論文與報告（[[villanueva-ai-vulnerability-assessment-audit-2026|Villanueva, 2026]]）。

**「人文教育中的 AI 只是技術本位的增補。」** 嶺南的案例把這項改變視為智識上的，並把數位流暢度放進博雅教育之內，而不是放在它旁邊。

**「價值教育可以當成內容交給模型。」** [[genai-values-education-affordances-risks-2026|Chen（2026）]] 把價值教育重新框定為一種關係性實踐，具備三項條件——可回應性、示範性與呼告——並把 GenAI 的每一項可供性都讀成在替換一段關係：模擬的視角替換了可能受到傷害的[[stakeholders|利害關係人]]。

**「人文學科面對的評量問題和別人一樣。」** 成品不同：一個關於文本意義的主張，要對抗反向解讀來辯護，它並不是研究發現的報告，也不會因為模型會寫報告就變成報告。

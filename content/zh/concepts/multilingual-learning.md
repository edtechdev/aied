---
connected_resources: [mglearn]
title: 多语言学习
created: "2026-08-19T09:55:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: concepts/multilingual-learning
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> AI 教育中的多语言学习，关乎教育[[ai-technologies|技术]]和基于 LLM 的系统如何支持跨语言、跨方言和低资源语言情境的学习者——以及当 AI 系统主要为优势语言而建时语言排斥的风险。

## 值得思考的问题

- 多数 AI 模型主要在英语等高资源语言上训练。如果你用另一种语言思考、学习或被评价，这会如何系统性地使你处于不利——即便这个工具在英语里"看起来能用"？
- 真正的公平需要什么，而不只是把 AI 内容翻译成另一种语言？
- 自动评价可能表现出语言偏见，即便对同样的推理也惩罚非母语者。如果你在实施 AI 评分，你会检查什么来确保它跨语言公平，而不只是在一门语言里准确？
- 低资源语言可以通过在精心策展的语料上[[llm-training-and-fine-tuning|微调]]模型来服务，即便在现实的硬件约束之下。你预期在效率与模型处理低资源语言的忠实度之间会有什么权衡？
- 多语言 AI 必须超越翻译，体现文化相关的教学法——在语言上*和*语境上都恰当的内容。一份翻译得完美无缺却无视本地语境和文化的内容，怎么仍可能辜负一个学习者？

## 引言

多语言学习关乎用优势语言之外的语言学习或思考的学习者的教育，它是教育中 AI 的一个核心公平维度：[[generative-ai|生成式 AI]]压倒性地在高资源语言上训练和调优，这可以系统性地使其他所有人处于不利。这一主题横跨技术工作（把模型适配到低资源语言和方言语料、非优势语言的[[rag|检索]]）、教学关切（[[culturally-relevant-pedagogy|本地扎根的教学]]）和结构性公平（究竟谁能获得有用的教育 AI）——这使它无法与[[digital-divide|数字鸿沟]]和[[equity-in-ai-education|公平]]分割。

## 概览

多语言学习是[[ai-education|教育中的 AI]]的核心公平维度。生成式 AI 和[[llm|LLM]]压倒性地在高资源语言上训练和调优，这可能系统性地使以其他语言学习或思考的学习者处于不利。这一主题横跨技术挑战（把模型适配到低资源语言、方言语料、非优势语言的[[rag|RAG]]）、[[pedagogy|教学]]关切（文化相关、本地扎根的教学）和结构性公平（究竟谁获得有用的教育 AI）。

## 技术路径

- **为低资源语言微调：**Nwogo 等（2026）在一个[[adaptive-learning|自适应学习]]平台内，[[multilingual-adaptive-learning-nigeria-2026|在一个精心策展的尼日利亚皮钦语语料上微调了一个指令微调的 LLM]]，并系统地分析了量化（4/5/8 位）在语义保真度与计算效率之间的权衡——显示低资源语言可以在现实硬件约束下被服务。另见用于[[self-regulated-learning|自我调节学习]]的[[bilingual-llm-lecture-companion-srl-2026|双语 LLM 讲义伴侣]]。
- **语料与数据公平：**构建精心策展的语料（如尼日利亚皮钦语、经[[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]的印度知识体系）是让模型能用学习者自己的语言输出的一个反复出现的策略。
- **[[speech-and-voice-technologies|语音优先]]与口头语境：**[[kutti-ai-voice-first-learning-companion|语音优先伴侣]]和[[structural-silence-underrepresented-language-ai-2026|结构性沉默分析]]针对的是基于文本的 AI 令代表性不足语言的使用者失败的那些语境。

## 公平与教学法

多语言 AI 必须超越翻译，体现[[culturally-relevant-pedagogy|文化相关教学法]]——生成在语言上和语境上都恰当的内容。对[[llm-cultural-relevance-k12|K-12 中 LLM 文化相关性]]和[[scaffolding-critical-engagement-genai-minority-students|少数族裔学生批判性地参与 GenAI]]的研究显示，语言和文化上的对齐塑造着学生是否真正受益。若不加处理，AI 中的单语偏见会加深[[digital-divide|数字鸿沟]]并损害泛[[global-south|南半球]]的[[equity-in-ai-education|公平]]。

一项对澳大利亚 28 所[[higher-ed|大学]]教育相关 AI 原则的审计发现，28 所中没有任何一所涉及非英语背景的学生。唯一提到语言的地方，是 Edith Cowan 允许使用，以及 Bond 禁止 AI 翻译，这把问题留给了各门课程，而不是机构层面的原则（[[gu-cultural-sensitivity-ai-principles-2026|Gu，2026]]）。

语码转换（translanguaging）是生成式[[conversational-ai|聊天机器人]]新增的、此前的语言工具并不具备的可供性。在一项对 24 项研究的[[meta-analysis-systematic-review|系统综述]]中，学习者会用自己的语言要求语境化的短语与解释，以此作为进入[[language-learning|目标语]]的桥梁：综述者把这种用法归类为一种新的子可供性，而非对既有可供性的重新包装（[[genai-chatbots-language-learning-affordances-review-2026|Lopez 与 Arabadzhy（2026）]]）。

工具上手过程中的语言成本是可以测量的：[[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari 等（2026）]]发现，英语学习者在有脚手架的[[agentic-ai|智能体]]搭建教程上花费的时间显著长于母语者，而开放式的设计任务则没有差异。

即便四种语言在日常中并用，英语仍占主导。在库拉索和阿鲁巴的 42 名学生中，三分之二把英语列为使用 AI 的首选语言，只有 GPT 会话在谈话转向本地时才朝帕皮阿门托语切换（[[bush-quadrilingual-code-switching-conversational-ai-2026|Bush 等（2026）]]）。

**不受支持的语言是一堵结构性高墙，而不是提示词问题。** 在对南非、台湾与美国 30 名 [[k-12|K-12]] [[teacher-role|教师]]的访谈中，有八人无法得到可用的塞佩迪语、塞索托语或南非荷兰语输出，一位台湾教师则两种本地语言都无法获得（[[xiao-k12-teachers-genai-cultural-distance-2026|Xiao 等（2026）]]）。作者把模型默认文化储备与课堂需求之间的缺口称为**文化距离**，并以教师所投入的努力、以及这一努力是否产出可用结果来分级。小幅编辑标记低距离，持续重新提示标记中等距离，而语言缺失、知识未被数字化与内容过滤标记高距离——任何教师努力都无法弥合。距离附着于任务，而不是附着于工具或文化，因此同一位教师会同时处在多个层级上。

## 评价偏见

多语言关切也影响[[automated-assessment|自动评价]]：[[ai-scoring-language-bias-physics|AI 评分可能表现出语言偏见]]（如在[[physics-education|物理]]中），惩罚非母语者。确保评价工具跨语言公平，是[[assessment-validity|评估效度]]的一部分。

基于 LLM 的比较判断是一个偏见追随人类基线而非模型的例子：3–6 年级信息类[[writing-education|写作]]的分数与研究者[[rubrics|量规]]趋同（r = .59–.73），并显示对多语言学习者类似人类评分的预测性偏见模式，且没有证据表明更强的模型能力或更高的成本改善了效度（[[llm-comparative-judgment-writing-screening-2026|Mercer & Reed（2026）]]）。

## 对实践的启示

- **把 AI 延伸到学习者自己的语言，不只是英语。**为低资源和非优势语言微调或配置模型（[[multilingual-adaptive-learning-nigeria-2026|尼日利亚皮钦语平台]]），而不是强迫使用纯英语工具；尽可能把 AI 与[[rag|RAG]]和本地语料搭配。
- **提防评价中的语言偏见。**[[ai-scoring-language-bias-physics|AI 评分]]可能惩罚非母语者——用语言觉知或人工审校的评价来保护[[assessment-validity|评估效度]]和[[equity-in-ai-education|公平]]。
- **反映文化与语境，而不只是翻译。**多语言 AI 必须超越翻译，走向[[culturally-relevant-pedagogy|文化相关教学法]]——生成在语言上和语境上都恰当的内容（[[llm-cultural-relevance-k12|K-12 文化相关性]]）。
- **把 AI 与多语言支持结构配对。**在基于文本的 AI 失败处使用语音优先和口头模式（[[kutti-ai-voice-first-learning-companion|语音优先伴侣]]），并在双语语境中支持[[self-regulated-learning|自我调节]]（[[bilingual-llm-lecture-companion-srl-2026|双语讲义伴侣]]）。
- **留意数字鸿沟。**AI 中的单语偏见会加深[[digital-divide|数字鸿沟]]并损害泛[[global-south|全球南方]]的获取——在工具选择之外，还要规划公平的基础设施与获取。

- **适应的劳动落在教师身上。**[[wang-lote-teachers-generative-ai-engagement-2026|Wang、Ding 与 Liu（2026）]]发现，教授英语之外语言的大学教师会例行地调整提示、纠正模型的语言、在文化上重新语境化内容并更换工具。这项工作是由语言等级强加的，而不是由薄弱的数字能力造成的；在只统计工具是否被使用的采用统计中，它是不可见的。

## 常见误解

- **“目标语应当从第一天起就占主导。”** 在一项 **24 项研究的系统综述**中，学习者会**用自己的语言要求语境化的短语与解释，以此作为进入目标语的桥梁**，综述者把这种用法归类为一种真正新的子可供性，而非一种变通。母语支持起的是[[scaffolding|脚手架]]作用，而不是回避。
- **“AI 语言评估对多语言写作者有偏见。”** 在这里，偏见追随的是**人类基线而非模型**：对 **3 至 6 年级信息类写作**的基于 LLM 的比较判断与研究者的量规趋同（r = .59-.73），并显示出与人类评分者相同的模式。这并非绝对意义上的公平证据，而是模型没有在既有扭曲之上引入新扭曲的证据。
- **“翻译质量式的输出才是有用的部分。”** 桥梁式用法是解释性的、情境化的，而不是替代性的。一个取代学习者自身产出的工具，移除了桥梁本应促成的练习。

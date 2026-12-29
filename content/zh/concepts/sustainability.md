---
title: 可持续性
created: "2026-08-28T14:40:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_podcasts: [learnification-trap]
connected_videos: [critiques-of-ai-in-education]
type: concept
foundations: [ai-education]
technology: [generative-ai]
ethics: [ethics, sustainability]
discipline: [teacher education]
level: [higher ed, k 12]
confidence: high
institutions: [educational-policy-ai, governance]
translation_of: concepts/sustainability
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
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
connected_concepts: [ethics, governance, ai-education, higher-ed, k-12, teacher-education, teacher-role, learning-design, engineering-education, critical-thinking, cognitive-offloading, agency, open-source, critiques-of-ai-in-education]
connected_resources: [learn-with-ai]
connected_articles: [lim-ai-wearables-environmental-empathy-2024, gillette-partnership-ethics-genai-higher-education-2026, daniel-ai-sustainability-scoping-review-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, llm-environmental-impact-student-usage-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, komodromos-generative-ai-pedagogical-sustainability-2026, de-koning-greening-genai-higher-education-2026, alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026, pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026, dewa-thinking-acting-rationally-hcai-sustainability-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **可持续性** — 两种关切的交汇：AI 如何被用于教育中的可持续性成果（AI 服务于可持续性，包括可持续发展教育与绿色教育），以及如何使 AI 本身可持续（可持续 AI，减少教育中 AI 系统的环境、伦理与社会足迹）。作为 AI 的使用者与开发者，教育机构必须在推进环境与社会目标的同时，确保负责任、合乎伦理地使用 AI。

## 值得思考的问题

- 本页区分两条路径："AI 服务于可持续性"（用 AI 推进可持续性成果）与"可持续 AI"（减少 AI 自身的环境与伦理足迹）。你能想到一种 AI 工具，在推进一个目标的同时却损害另一个目标吗？
- 训练与运行[[llm|大型语言模型]]会带来真实的碳足迹与水足迹。当一个机构一面宣扬可持续性价值，一面部署高能耗的 AI，会产生什么张力——又该由谁来权衡？
- 在读下去之前，你会如何定义"可持续教育"？本页把它视为一个以价值为基础、以人为本的事业，与把教育当作实现可持续性的工具有所不同——两者的区别在哪里？
- 如果教育被期望培养[[learners|学习者]]的"可持续性意识"，AI 可能在其中扮演什么角色——课程中的 AI 整合会不会一边讲授可持续性，一边用它自己的足迹悄悄否定了这堂课？
- 一所教育机构在 AI 使用上真正做到"可持续"意味着什么？在它的各项决定（采购、部署、教学）中，你认为哪些最要紧？

## 引言

AIED 中的可持续性横跨三种相互重叠的框定：**可持续教育**（以价值为基础、以人为本的教育事业）、**教育中的可持续性**（把教育当作实现可持续性的工具）以及**可持续发展教育**（ESD，全球政策议程，尤其是 [[k-12|可持续发展目标 4]]）。AI 与这三者的交集各不相同——本领域区分两条核心路径：**AI 服务于可持续性**（把 AI 当作实现可持续性成果的工具）与**可持续 AI**（减少 AI 自身的环境与伦理足迹）。

环境这条路径存在一个有文献记录的缺口：[[gillette-partnership-ethics-genai-higher-education-2026|Gillette 等（2026）]]报告，在研究现场的那所大学，[[generative-ai|生成式人工智能]]的环境后果并未出现在其[[educational-policy-ai|政策文件]]中；他们并主张，遗漏这些后果的机构指引无法回应教师与学生所持的关切。

## 两部分分类体系

知识库的覆盖范围以 [[daniel-ai-sustainability-scoping-review-2026|Daniel 等（2026）]]为锚，把该领域组织成两条相互关联却彼此不同的路径：

- **AI 服务于可持续性** — 用 AI 推进可持续性成果。在教育中，这包括用于能源管理的 AI、气候监测、绿色校园计划，以及培养学习者可持续性意识的 AI 整合课程（例如面向可持续 [[engineering-education|工程教育]]的 AI-SEE 框架）。它以可持续发展教育的全球议程为基础。
- **可持续 AI** — 减少 AI 本身的直接环境与伦理影响。这涵盖大型语言模型的碳足迹与水足迹、高能效与本地部署，以及确保 AI 在教育中的使用本身负责任且可持续所需的伦理与治理框架。

## 在教育中用 AI 服务于可持续性

越来越多的文献把 AI 当作服务于[[environmental-education|可持续性教育]]与成果的工具：

- **培养可持续性意识的 AI 整合课程。** [[liu-ai-sustainable-engineering-education-2026|Liu 等（2026）]]提出 AI-SEE 框架（智能驱动、绿色赋能、责任引领、实践融合），把 AI 整合进 [[curriculum-design|课程]]，作为认知 [[scaffolding|支架]]与系统性可持续性分析的资源。在一个 144 名工科学生的案例中，它增强了可持续性意识，并在个人、学术、职业与社会层面产生了行为上的 [[student-engagement|参与]]，还带来了课堂之外的社会扩散。
- **AI 与绿色及可持续教育。** [[talebzadeh-ai-green-education-2026|Talebzadeh（2026）]]发现，在可持续发展教学法约束下，AI 辅助的 [[learning-design|教学设计]]改善了教师工作流与 [[pedagogy|教学法]]设计。[[riandi-teacher-ai-green-energy-education-2026|Riandi 等（2026）]]发现，教师对 AI 在科学/绿色能源中的实际使用，以及他们参与开发与 ESD 对齐的材料——比抽象的 AI 知识或态度更能预测他们把 AI 整合进 [[k-12|绿色能源教育]]的能力。
- **可持续性作为以价值为基础的事业。** [[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami 与 Atallah（2026）]]论证，AI 对可持续教育的贡献是有条件的、由治理中介的：只有当采纳服从于明确的教育价值与以人为本的目的，而非服从于技术化与商品化时，它才支持可持续性。这把可持续性与 [[ethics|伦理]] 及 [[critical-pedagogy|批判教育学]] 联系起来。

情感路径的证据比这一框定所暗示的要薄弱。在一项小型演示中，经过生成式填充的受污染景观图像所引发的皮肤电唤醒约为真实照片的两倍，而[[empathy|共情]]与守护意识并未被测量（[[lim-ai-wearables-environmental-empathy-2024|Lim 等，2024]]）。

## 使 AI 本身可持续

第二条路径关注 AI 自身在教育场景中的足迹：

- **大型模型的环境影响。** [[llm-environmental-impact-student-usage-2026|对 LLM 使用的研究]]记录了大型语言模型的碳足迹与水足迹；考虑到大学生中的高采纳率，这一影响相当可观。这是可持续 AI 的直接环境维度。
- **高能效与本地部署。** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen 等（2026）]]证明，AI 知识库助手可以在消费级硬件上配合 [[open-education|开放教育资源]]运行，降低教育中 AI 的环境与成本足迹——一个具体的可持续 AI 设计模式。
- **伦理与治理框架。** 可持续 AI 不只是环境问题：它还需要 [[governance|AI 治理]] 与 [[ethics|伦理]] 框架来确保透明、问责、[[human-in-the-loop-ai|人类监督]]与 [[equity-in-ai-education|公平]]的获取——正如 [[daniel-ai-sustainability-scoping-review-2026|Daniel 等（2026）]]指出的，这恰恰是当前大学应用中常常缺失的。

## 可持续学习作为教学目标

一条相关的脉络把可持续性不只框定为环境或机构关切，而是框定为学习本身的一种属性。关于这一重构服务于特定利益的更广泛论证，汇集在[[critiques-of-ai-in-education|AI 教育批判]]之下。[[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu 等（2026）]]论证，AI 辅助学习有认知外包、脱离真实情境的风险，并提出（E3-HOT）框架以实现**可持续学习**——能够持续、能够迁移、始终与真实问题相连的学习，而不是被 [[cognitive-offloading|认知外包]] 短路的学习。这把可持续性与 [[agency|学习者自主性]] 和 [[critical-thinking|批判性思维]] 联系起来。

- **一种把守的框架。**[[komodromos-generative-ai-pedagogical-sustainability-2026|Komodromos（2026）]]把教学可持续性定义为由经济、社会、环境与制度条件所产生的持久学习价值，且这些条件可以维持；然后让这种价值成为一道不可补偿的关卡，而不是五根支柱之一。

## 与其他概念的关联

可持续性与教育中的 AI 位于 [[ethics|伦理]]、[[governance|AI 治理]]、[[ai-education|AI 教育]] 以及环境/能源科学的交叉点上。它借助 [[teacher-education|教师教育]] 与 [[teacher-role|教师角色]] 进行能力建设，借助 [[learning-design|学习设计]] 进行教学，并通过"可持续学习"这一透镜，连接到知识库对 [[cognitive-offloading|认知外包]] 和 [[critical-thinking|批判性思维]] 的处理。由于两条路径都是横向的，可持续性是一条基础主题，贯穿 [[higher-ed|高等教育]]、K-12 和职业情境。

## 实践指引

管理者可以在 AI 政策与每一项采购申请中要求碳与水数据，因为遗漏这些数据的指引，会让师生已经看到的那种张力得不到回应。

教师教育者可以围绕用 AI 制作一份可持续性教学资源来组织工作坊，而不是围绕 AI 概念。对教师而言，对技术的把握对绿色能源教学的重要性，低于他们实际参与制作对齐材料的程度。

教师发展者可以在任何 AI 辅助课程设计中加入一道筛查步骤，检查生成的任务是拓宽了可持续性思考，还是回收了教科书惯常的例子。除非评审者介入，模型会继承其源材料的优先项。

教师可以给班级一个在校园或系统问题上使用 AI 的任务，要求学生对照真实约束核查其输出，使工具服务于可持续性内容，而不是成为课程本身。

管理者可以为日常助手选择在普通机器上、使用开放许可材料的本地部署。同一安排同时降低能耗与开支，并把学生数据留在本地。

## 常见误解

- **“抽象的 AI 知识能预测教师教授可持续性的能力。”**[[talebzadeh-ai-green-education-2026|Talebzadeh（2026）]]发现，教师在科学与绿色能源情境中的**AI 实际使用**以及他们**参与开发与 ESD 对齐的材料**，比**抽象的 AI 知识或态度**更能预测这种能力。了解 AI 与能够用 AI 建构是两回事，而实践路径预测得更多。
- **“在可持续性教学法下的 AI 辅助教学设计会产生可持续性教学法。”**同一项研究发现，可持续发展教学法下的 AI 辅助[[learning-design|教学设计]]以特定方式**约束**了设计，而非扩展它。一个用常规材料训练的模型会复制常规框架，除非设计工作对此加以纠正。
- **“可持续性是一个话题，而不是横向主题。”**由于两条路径都横跨各个层级，可持续性出现在[[higher-ed|高等教育]]、K-12 与职业情境中，这意味着它是一条基础主题，必须在每个学科内部处理，而不是作为一个独立科目来教授。

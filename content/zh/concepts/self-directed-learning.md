---
connected_resources: [matt-pocock-skills]
title: 自我导向学习（Self-Directed Learning）
created: "2026-08-20T06:35:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [agency]
pedagogy: [lifelong-learning, motivation, self-efficacy, self-regulated-learning]
technology: [generative-ai]
level: [higher ed, adult learning]
confidence: high
translation_of: concepts/self-directed-learning
source_updated: "2026-12-16T17:44:59-05:00"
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [self-regulated-learning, agency, self-efficacy, motivation, metacognition, cognitive-offloading, ai-misuse-learning-harm, ai-literacy, adult-learning, lifelong-learning, higher-ed]
connected_articles: [scherer-self-directed-genai-use-secondary-2026, genai-thoughtless-use-self-directed-learning-2026, ai-lifelong-learning-policy, self-directed-growth-generative-ai-learning-analytics, genai-educational-outcomes-meta-analysis, andragogy-cognitive-delegation-genai-2026, kim-ai-andragogy-2026, an-goel-self-directed-modeling-2026, llm-goal-selection-self-directed-learning-2026, ma-ai-medical-education-lmic-2026, wang-genai-self-directed-learning-hci-2026, lee-craft-scaffolding-self-directed-learning-2026, pereira-genai-adoption-heis-curriculum-pedagogical-practice-2026, alakabawy-genai-self-directed-learning-design-thinking-2026, eyal-self-regulated-self-determined-learning-2026, newfield-ethical-equitable-heutagogy-integrating-support-2026, broza-high-low-heutagogy-orientations-mathematics-2026, magwa-scaffolding-tool-self-directed-learning-2026, achuthan-learner-autonomy-meta-analysis-self-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **自我导向学习（SDL）** — [[learners|学习者]]主动担起责任，诊断自身学习需求、设定目标、识别资源、选择并实施策略、评估结果的过程，往往在有限的外部结构下进行。在 AI 时代，SDL 既是一个关键结果（AI 使用是支持还是侵蚀学习者主导自身学习的能力？），也是一种脆弱性（生成式 AI 的便利会损害 SDL 所依赖的自主性和[[self-efficacy|自我效能]]）。

## 值得思考的问题

- 自我导向学习意味着在有限的外部结构下诊断自身需求、设定目标和评估结果。在阅读之前，你在主导自身学习上实际有多自如——有没有一个 AI 工具曾让你*更不*能做到，而你没注意到？
- SDL 既是一个期望的结果，也是一种脆弱性：生成式 AI 的便利会侵蚀 SDL 所需的自主性和自我效能。为什么一个给你即时答案的工具会让你*更难*在日后主导自己的学习？
- 研究发现，不加思考地使用 GenAI——不加[[critical-thinking|批判性评估]]就采纳输出——既直接损害 SDL，也通过侵蚀自我效能和动机损害它。你能回想起一次未经评估就接受了 AI 答案吗？如果有，那让你付出了什么代价？
- SDL 与自我调节学习（SRL）密切相关但有别：SRL 关注学习当下的[[regulation|教育中的人工智能监管]]调节，而 SDL 关注跨时间的总体责任。在你自己的实践中，"管理这个任务"与"主导我自己的学习"之间的界线在哪里？
- 不加思考的 AI 使用带来的伤害对一些学生的动机打击更大，对另一些人的自我效能打击更大。如果这些心理资源的侵蚀在学习者间不均衡，AI 便利会让谁损失最大，这提出了什么[[equity-in-ai-education|公平]]关切？
- 在阅读之前设定一个目标：说出一个你目前基本靠自己追求的学习目标，以及 AI 工具帮助你朝它前进的一种方式和悄悄把主导权从你这里拿走的一种方式。

## 引言

自我导向学习是[[self-regulated-learning|自我调节学习（SRL）]]的近邻，而不是同义词。SRL 强调学习当下的认知、动机和行为调节（计划、监控、控制、反思），而 SDL 强调学习者对跨时间、通常在非正式或自选情境中自身学习方向与管理的总体责任。SDL 是[[adult-learning|成人学习]]和[[lifelong-learning|终身学习]]的基础，也是远程与[[online-teaching-and-learning|在线教育]]的显要理论——那里学习者必须在没有排定课堂时间的情况下维持自主性。SDL 也日益*可被实证研究*：通过分析 315 名在 VERA 中构建了 822 个模型的在线学习者的点击流，[[an-goel-self-directed-modeling-2026|An、Hammock 与 Goel（2025）]]识别出自我导向的三种行为特征——观察、建构和探索。他们还发现学习者从动手建构向更完整、假设驱动的探索推进，而观察贯穿所有阶段，表明学习者在非结构化在线任务中行使自主的程度与种类，可以仅从追踪数据中区分出来。

## 生成式 AI 如何重塑自我导向学习

研究记录了 GenAI 与 SDL 关系的两面。

- **AI 可以支持 SDL。** [[ai-lifelong-learning-policy|AI 与终身学习]]和[[self-directed-growth-generative-ai-learning-analytics|GenAI + 学习分析下的自我导向成长]]表明，AI 工具能以强化学习者自主性的方式[[scaffolding|支架]]独立探究、提供按需资源、个性化学习路径。关于生成式 AI 教育结果的[[genai-educational-outcomes-meta-analysis|元分析证据]]和[[conversational-ai-informal-learning|非正式学习中的对话式 AI]]提示，当 AI 被用作由学习者主导的资源时，有积极潜力。
- **教师中介的支架可以组织 SDL，却无法保证它。** Lee 等人（2026）在针对新加坡六名中学教师的为期一年的定性多案例研究中开发了 CRAFT（[[lee-craft-scaffolding-self-directed-learning-2026|Lee 等人（2026）]]）。它的五个阶段——Content、Response、AI and peers、Fusion 与 reflecT——组织了目标设定、想法生成与反馈，但若没有刻意的教师中介，元认知与反思仍然欠发展。
- **学习者想要思考伙伴，而非神谕。** 受访的成人学习者希望 AI 提示[[reflection|反思]]并进行验证，而非提供答案，并希望把[[recommender-systems-and-learning-paths|学习路径]]的控制权留给他们，而非替他们规定（[[kim-ai-andragogy-2026|Kim 等（2026）]]）。

- **委托目标选择与支持目标选择不是一回事。** 本页把设定目标视为学习者的核心行动，而基准证据表明模型的做法不同。面对 175 名人类，GPT-5、Claude Sonnet 4.5 与 Qwen3 32B 在 0.93、0.93 与 0.94 的试验中重新选择了先前的目标，而人类为 0.54 ± 0.18。目标熵为 0.12 到 0.20，人类为 1.67 ± 0.14，思维链与人格提示都没有缩小这一差距。一个提议下一步学什么的系统，复现的是比它所代表的学习者更窄的搜索（[[llm-goal-selection-self-directed-learning-2026|Molinaro 等，2026]]）。

- **不加思考的使用损害 SDL。** [[genai-thoughtless-use-self-directed-learning-2026|Zhao 与 Gu（2026）]]表明，**不加思考地使用 GenAI**——不加批判性评估就采纳 AI 输出——直接并经由[[self-efficacy|自我效能]]和[[motivation|动机]]的侵蚀显著损害[[undergraduate-education|本科生]]的 SDL（模型解释了 75.3% 的 SDL 方差；TUGA β = −0.42）。对动机的负面影响对男生更强，对自我效能的负面影响对女生更强。这连接到知识库记录的更广泛[[cognitive-offloading|过度依赖]]风险。

- **回答与核验之间的成本差距，被视为那种漂移背后的机制。** Wang（2026）论证，界面让获取答案几乎免费，而核验始终保持昂贵，并把这一差异命名为互动成本不对称 —— 在同一任务内比较时间、操作与主观努力（[[wang-genai-self-directed-learning-hci-2026|Wang（2026）]]）。该论文是一项涵盖 31 份来源的叙述性综述，本身没有数据，并提出三项可证伪的命题：预期核验成本越高，未经核验的采纳越多；界面内建的出处查找能改善日后无人工智能辅助的表现；[[assessment|评估]]规则调节这一选择。对本页而言，其后果是侵蚀位于界面与评分规则之中，而不只在于学习者是否愿意核验。

- **通用工具充当自我导向的学习辅助。** 在一项关于低收入与中等收入国家[[medical-education|医学教育]]中 AI 的[[meta-analysis-systematic-review|范围综述]]里，中低收入与中高收入环境的学习者把 ChatGPT、Google Bard 与 Perplexity 用于自我导向学习、病例情境分析、题目生成、语言任务与教育性沟通（[[ma-ai-medical-education-lmic-2026|Ma 等人（2026）]]）。低收入环境的学习者则转而使用 Snapchat AI 等易获取的对话工具来完成作业、备考与学术写作。

- **大规模的无引导使用。** 在 136 所德国[[k-12|中学]]的 4,062 名学生中，任务完成型与学习导向型的 GenAI 使用在一个学年内都有上升（d = 0.35 与 0.33），只有 5% 的学生从未使用这些工具。较低的先前成绩预测了六个学科中更多的后续使用，但两种使用形式都没有预测后来的成绩（[[scherer-self-directed-genai-use-secondary-2026|Scherer 等（2026）]]）。

- **认知卸载与委托。** [[andragogy-cognitive-delegation-genai-2026|成人学与认知委托]]和[[learning-by-chatting-genai-impact|与 GenAI 聊天中学习]]考察学习者如何以绕过 SDL 所需的费力加工的方式把认知工作委托给 AI——这是原本支持自主的工具的一种失败模式。[[critical-thinking-genai-scaffolding|用 GenAI 支架批判性思维]]和[[test-driven-ai-assisted-learning|测试驱动的 AI 辅助学习]]建模了更具生产性的设计。

## 实践中的 SDL—SRL 区分

因为 SDL 强调学习者发起的方向，保护它的干预聚焦于保全[[agency|学习者自主性]]和自我效能，而非仅仅调节逐刻行为。"不加思考的 AI 使用侵蚀动机和自我效能"这一证据——即 SDL 所依赖的心理资源——提示，促进[[ai-literacy|负责任的 AI 使用]]不只是诚信问题，而是一个发展问题：保护学生主导自身学习的能力。

## AI 提取支架支持研究性学习的研究

- **AI 提取作为研究性学习的支架。** An 及其同事（2026）设计了一个 AI 驱动的信息提取系统，把研究出版物转化为结构化、可追踪的数据集，以支持[[stem-education|STEM]]中本科论文的完成，定位为一个**认知支架**，让人能检视证据—主张关系，同时降低底层数据处理需求。在一项 20 名学生、跨 80 份文档的[[mixed-methods-research|混合方法]]试点中，学生提取了超过 90% 的目标参数，[[self-report-measures|自报]]文献综述时间下降约 65%，识别影响变量的能力上升 50%——支持这样的想法：[[generative-ai|AI]]可以把[[cognitive-load-theory|认知负荷]]重新平衡到更高阶、自我导向的研究性推理上，而非例行的摘要。

## 实践启示

**对教师**

- 区分你正在发展的是什么：会话内的调节，还是跨时间的所有权。它们需要不同的设计，改善其中一个并不产生另一个。
- 保护构成自我导向的那些决定（学什么、如何判断进展、何时改变路线），即便 AI 可以代做。把它们委派出去就取消了练习。
- 在使用之外教授评估，因为不加思考地采纳输出，正是已被记录的、GenAI 削弱 SDL 的机制。

**对开发者**

- 让学习者的决定可见且可修改，而不是默认替他们设定。一个总是提供方向的系统，提供的是方向本身，来代替正在被发展的能力。
- 设置反思检查点，让学习者陈述自己的目标与证据，使方向仍然属于他们。

**对研究者**

- 报告一项干预针对的是哪个构念；SDL 与 SRL 的结果不应互换使用。

## 常见误解

**"自我导向学习与自我调节学习是同一个构念。"** 它们在不同时间尺度上运作：SRL 关乎学习在当下的调节，而 SDL 关乎跨时间的总体责任，即选择学什么、设定目标并在数月间把握方向。一项改善逐刻调节的干预不必产出自我导向的学习者，而一个学生可以在整个项目中是自我导向的，却在单次会话内调节得很差。

**"AI 让自我导向学习更容易，因为它提供结构。"** 它也可能取消这项技能的练习。[[genai-thoughtless-use-self-directed-learning-2026|Zhao 与 Gu（2026）]]表明，**不加思考地使用 GenAI（不加批判性评估就采纳输出）显著削弱 SDL**。导向自己的学习，是靠做出那些 GenAI 如今可以替你做出的决定来练习的，因此一个总是提供方向的助手，提供的是方向本身，来代替这项能力。

**"不使用 AI 说明缺乏可及性。"** 在不使用它的学生中，陈述的理由常常是一个积极的教育选择，即想自己做这份工作，而不是某种障碍。把不使用读作缺陷，误述了一个在 [[student-experience|学生体验]]证据中有理由的立场。

**"自我导向意味着独自工作。"** 它意味着拥有方向，而这可以在一个支持度很高的环境中行使。区分性特征是谁设定并调整目标，而不是是否有帮助可得。

---
title: 混合方法研究
created: "2026-08-24T02:10:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
translation_of: concepts/mixed-methods-research
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **混合方法研究（Mixed-methods research）** — 在单一研究中有意结合[[quantitative-research|定量]]与定性两条脉络的设计与实践，使它们的优势互补、弱点互抵。在[[ai-education|教育中的人工智能]]中，混合方法设计被广泛使用，因为 AI 的效应既可测量（[[learning-gains|学习增益]]、[[student-engagement|参与]]）又富含意义（[[trust|信任]]、[[agency|能动性]]、身份）—— 而单靠一份调查或一次访谈都无法同时捕捉两者。

## 值得思考的问题

- 假设一份调查显示学生对一个 AI 工具满意度高，但考试成绩没有提高。哪个数字是“对”的？本页主张，结合定量与[[qualitative-research|定性]]脉络能让彼此解释对方 —— 一次访谈如何能解释数字单独不能解释的东西？
- 一种常见观点认为，数字是客观的、访谈是轶事的，所以定量证据更优越。本页却把两者视为互补 —— 数字带来广度与精确，词语带来深度与意义。一个缺乏情境的数字何时比一次访谈更具误导性？
- 有一种设计模式（序贯解释式）先收集定量数据，再用访谈来解释出人意料的结果。你能想到一个教育结果，它在数值上令人困惑，直到定性叙述揭示了机制？
- 三角互证是核心价值：当独立脉络收敛时，信心上升，而当它们分歧时，这一差异本身便是有信息量的。你可曾有过关于同一事物的两个证据来源相互矛盾 —— 你从冲突中学到了什么？
- 混合方法能同时捕捉效应（多少学习增益）与意义（信任、身份、能动性）—— 这些是单靠一次调查或一次访谈都无法捕捉的。如果你要研究一个 AI 工具是否帮助学生，你会把哪些定量与定性问题配对，以什么顺序？

## 引言

混合方法设计把定量方法的广度、精确与因果力，与定性方法的深度、情境与意义整合起来。其价值主张是**三角互证**：当独立脉络收敛于同一结论时，信心增加；当它们分歧时，这一差异本身便是有信息量的。

在 394 项 [[generative-ai|GenAI]] 高等教育研究中，混合方法是最常见的研究设计（213 项，54%），其后是定量（109，28%）与定性（72，18%）研究（[[mapping-genai-higher-ed-scoping-review|Lin 等（2026）]]）。

## 常见设计模式

- **序贯解释式（QUAN → qual）。**先收集定量数据，再用定性数据解释或情境化出人意料或显著的定量发现。[[genai-over-reliance-learning-2026|一项关于 GenAI 与可持续学习的混合方法研究]]把三波调查与教育者访谈配对，以解释从增强到过度依赖的定量模式。

- **序贯探索式（QUAL → quan）。**定性工作建构理论、生成假设，或为随后作定量检验的工具设计提供依据。[[becker-chatgpt-typology-physics-2026|一项 ChatGPT 采纳的定性分类学]]产出了可为后续调查设计提供依据的类别。

- **带测量不变性的探索式序贯。****[[trust-calibration-genai-collaborative-regulation-2026|Bu 与 Li（2026）]]**编码访谈以识别该模型的四个维度，据此建构一份 22 条目的工具，然后在 642 个分析样本上检验其跨性别与学科领域的配置、度量与标量不变性 —— 展示了一条定性脉络如何喂入一份[[self-report-measures|调查工具]]，以及一个不变性检验如何确认构念在群体间行为一致。

- **收敛/并行式。**定量与定性脉络同时运行、在分析中整合。[[t2i-competence-paradox-2026|胜任力悖论研究]]并行使用教师焦点小组、学生调查与后续访谈；[[fouad-bentley-trust-utility-gap-physics-2026|信任–效用差距研究]]结合关于[[physics-education|物理]]专业学生 AI 采纳的调查与访谈证据。

- **由机器生成的定量脉络。** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang 等（2026）]]在收敛式设计下从参与者的访谈转录生成 BREQ 定量脉络，这是一条不只依赖人力的整合路径。[[llm|LLM]] 与人类的相关从中等至高（ρ = .5 至 .73），条目、个体与测验层面的 RMSE 量化了与人类作答的距离，而负向表述的第 6、7、11 题标出了最清晰的三角互证回报，指出访谈证据与调查证据在哪里分歧。

## 混合方法在研究中的体现

- **解释机制。**[[same-ai-different-pathways|Shen (2026)]]结合脉络以拆解 AI 中介学习在学科–机构情境中的机制，那里单看定量差异是不透明的。

- **以经验补充结果数据。**[[hazra-safetutors-pedagogical-safety-2026|AI 导学安全]]把定量伤害指标与关于[[pedagogy|教学]]伤害的定性叙述配对；[[t2i-competence-paradox-2026|Liu (2026)]]把定量调查结果与关于身份协商的定性叙述配对。

- **整合而不合并。****[[wang-reflective-ai-use-engagement-programming-2026|Wang 与 Zhao（2026）]]**协调一份调查（N = 131）、对 66 篇批判性参与文本的人工编码，以及来自不同样本、从不合并的编程日志（N = 1,423），把无 AI 痕迹分支赋予一个边界检验角色而非确证角色。每条脉络被赋予一个独特的推断任务，而非并排报告。

- **设计与评价。**[[genai-feedback-design-multisite-experiment|一项关于 GenAI 反馈设计的多站点实验]]把实验结果测量与来自学习者的定性反馈结合，把定量效应估计与设计指引整合起来。

- **大型试验内部的过程证据。****[[mata-sustaining-ai-enabled-student-support-2026|Mata 等（2026）]]**把对管理者的系统观察与讨论，与一项横跨八个学期、8,708 名学生、功效足以检测 0.05 个标准差效应的四年随机评价配对，使同一研究既解释了维持一个[[conversational-ai|聊天机器人]]项目的组织条件，又报告了关于 GPA 与坚持性的紧致有界零结果。

- **一条脉络也可能失去它原本要做的比较。** 在三所校园的一项配对调查中，34 名教职员与 234 或 235 名学生回答了十个平行条目，随后 33 名教职员与 121 名学生的自由文本被合并进一次主题分析。评分可以按角色比较；叙述却不能。两者之间的分歧——教职员对检测器的评分高于学生，而两个角色的开放文本都不认可它们——被留作无法解释。整合要求[[qualitative-research|定性脉络]]承载定量脉络所比较的分组变量（[[roe-genai-future-feedback-student-staff-perspectives-2024|Roe 等，2024]]）。

- **对一项政策现象作三角互证。**一项对 EdTech 中学生隐私推迟的研究，把十二次半结构化访谈与一份由两名编码者按评分者间信度（平均 Cohen's κ = 0.781）打分的 48 平台文件审计配对，用访谈解释[[privacy|隐私]]为何被推迟、用审计显示推迟所产生的披露模式。这是一种收敛式设计，任一脉络单独都无法支撑该主张（[[edtech-privacy-deferral-2026|Nair 与 Greenstadt，2026]]）。

## 优势与局限

- **优势：**三角互证提高信心；定量的广度加定性的深度；能解释意外结果、贯通机制与量级；同时产出效应与意义；非常适合复杂、有情境的 AI 教育现象。

- **局限：**复杂、资源密集、方法上要求高；若脉络只是并排报告而非真正融合，整合可能流于浅表；仍继承各脉络的弱点（例如调查中的自陈偏差、访谈中的研究者依赖）；要求在两条方法论传统上都具备熟练度。

- **一项限界推断的聚类限制。****[[human-ai-collaboration-academic-writing-2026|Alshehri 等（2026）]]**指派两个完整班级（n = 31，n = 22），因此只有两个聚类时，所报告的 t 检验忽略了类内嵌套，而多层模型不可估计，使显著性检验对该设计能支撑的东西过于乐观。

- **工具选择可以反转一条计算脉络。**VADER 与一个微调后的 RoBERTa 对同一篇帖子给出了相反的情感价（VADER 下为 0.9413 的强正面，RoBERTa 下为 −0.9209），因此一个语料库的定量解读可以取决于使用哪个分类器（[[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola 等，2026]]）。

## 与更广的方法图景的关系

混合方法居于[[quantitative-research|定量]]与[[qualitative-research|定性]]传统之间，借鉴两者的优势，同时增加了有意整合的设计纪律。它是对“AI 教育现象既有效应又富含意义”这一认识的方法论回应 —— 而该领域在广度与深度结合时前进最快（参见[[research-methods-aied|AIED 研究方法]]）。它连接到[[educational-measurement|教育测量]]（定量工具）、[[theory-development-aied|AIED 理论发展]]（定性理论建构）与[[ai-ed-evaluation|AIED 评价]]（整合结果与经验证据）。

## 实践启示

研究者可以在数据收集前说明整合点，而不是并排报告两条脉络。把一条脉络读作另一条的证明，会把配对变成重复。

研究者在比较角色时可以把分组变量保留在定性脉络之内。当自由文本跨越教职员与学生合并时，评分的分歧无法被解释。

项目负责人在样本不同时可以要求每条脉络有独特的推断任务。如果一条脉络充当边界检验而另一条解释机制，调查、编码文本与平台日志可以在不合并的情况下协调。

管理员可以为整合时间编列预算，并期待对两种传统的熟练度。整合是设计中昂贵的一部分，而浅薄的并排报告是常见的失败。

研究者可以报告聚类数量以及任何计算脉络背后的分类器。两个完整班级会使显著性检验过于乐观，而两个情感模型对同一帖子赋予了相反效价。

决策者可以在依据群体比较行动之前，询问测量工具是否检验过跨群体的测量不变性。一个由访谈主题构建的量表，可以检查它是否在任何地方都测量同一构念。

## 常见误解

- **"混合方法是 AI 教育研究里的冷门选择。"** 在 **394 项 GenAI 高等教育研究**中，混合方法是**最常见的研究设计（213 项，54%）**，其后是定量（109 项，28%）与定性（72 项，18%）。本领域的主导设计并不是其方法论辩论所假定的那一个。
- **"观察与访谈证据可以承载关于系统的断言。"** 把系统观察与[[administrator|管理者]]访谈，对照一项**跨八个学期、8,708 名学生、效力足以检出 0.05 个标准差效应的四年随机评估**，显示出定性脉络单独做不到的事：可靠地检出一个很小的效应。混合方法并不是把效力在脉络之间转移的办法。
- **"三角互证就是两个弱方法合成一个强主张。"** 配对的价值在于每条脉络回答的是不同的问题。一个把两者都跑了、随后把定性发现当作定量发现的确认来报告的设计，并没有三角互证，它只是重述。
- **趋合可以是一条准入规则，而不是一段叙述。** [[liu-auditable-assessment-preservice-2026|Liu（2026）]]只有在某一项重设计优先事项出现于五个独立来源中的至少两个、且出现于一个面向实施的来源时，才把它计入，因此单凭感知无法让它获得晋升。

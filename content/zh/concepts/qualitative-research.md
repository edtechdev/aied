---
title: 质性研究
created: "2026-08-24T02:00:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
research_method: [interviews, case study]
confidence: high
methods: [qualitative-research, research-methods-aied]
translation_of: concepts/qualitative-research
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [research-methods-aied, mixed-methods-research, quantitative-research, theory-development-aied, ai-assisted-educational-research, educational-measurement, educational-nlp, ai-ed-evaluation, equity-in-ai-education, trust, agency, cognitive-offloading, self-report-measures]
connected_articles: [chain-behind-claim-warrantability-2026, liu-tool-tutor-crutch-programming-2026, trio-ethnography-llm-programming-education, absent-cognitive-baseline-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, genai-teacher-feedback-comparison, hazra-safetutors-pedagogical-safety-2026, zha-ai-literacy-biology-case-study, becker-chatgpt-typology-physics-2026, scaffolding-critical-engagement-genai-minority-students, human-vs-llm-ordered-coding, agreement-not-quality-llm-coding-verification, same-ai-different-pathways, drummond-genai-business-schools-framework-2026, favero-critical-ai-tutors-empower-enslave-2025, genai-runaway-object-math-higher-ed, khlaif-assistive-genai-visually-impaired-2026, wu-efl-emotional-dynamics-genai-writing-2026, braune-game-changer-qualitative-artificial-intelligence-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **质性研究（qualitative research）** — 研究人们如何*体验、解释并赋予现象意义*的一族实证方法，通常通过语言、观察与制品而非数字进行。在 [[ai-education|AI 教育]]中，质性方法揭示学生与教师实际如何体验 [[generative-ai|AI 工具]]——那些标准化测量所错过的意义、张力、伤害与机制。因为教育中的 AI 变化迅速，且其效应常由情境、感知以及 [[trust|信任]] 与 [[agency|学习者自主性]] 这类有争议的构念中介，质性工作与 [[quantitative-research|定量]]设计并置不可或缺（见 [[research-methods-aied|教育人工智能的研究方法]]）。

## 值得思考的问题

- 一份调查告诉你 40% 的学生不信任一个 [[intelligent-tutoring|AI 导师]]；一个焦点小组告诉你*为什么*。哪个数字让你觉得更可行动，而"为什么"补充了什么百分比无法给出的东西？
- 质性发现在统计上通常不可推广，然而它们常常是"概念上可推广的"——机制与动态会转移到别处。阅读之前，"一项发现在概念上而非统计上可推广"意味着什么？
- 有一点告诫值得留意：当人的共识不是真值时，人–LLM 编码的*一致性*与编码的*质量*不是一回事。你曾把"两位审阅者一致同意"当作某事正确的证明吗？一致性何时是真理的信号，何时只是共享的错误？
- 如果 AI 现在能协助规模化地做质性编码，这是威胁到使质性研究有价值的那种解释深度，还是仅仅自动化了它的苦工？你会如何判定一项具体研究中发生的是哪一种？
- 质性工作把代表性不足的声音——少数族裔学生、持怀疑的非使用者——置于中心，而大规模调查常错过这些。想一条你听过的关于教育中 AI 的主张。头条数字大概没有捕获到谁的体验？
- 选一个你在意的有争议构念——信任、能动性或伤害。阅读之前，勾画你会如何用语言与观察而非数字来研究它，并记下这样做你会失去什么。

## 引言

质性研究不是单一方法，而是一族按*研究什么*与*证据如何收集与分析*组织起来的方法。把它们联合起来的，是对意义建构、情境与深度的强调，优先于广度与因果控制。质性发现在统计意义上通常**不**可推广，但它们常常是*概念上可推广的*——揭示那些转移到其他情境的机制、类别与动态。质性工作在研究 AI 接受、信任、伤害、[[teacher-role|教学]]实践与学习过程方面都很突出。

## 主要质性路径

### 主题分析
主题分析在质性数据中识别、编码并解释模式（"主题"）——通常是访谈或焦点小组的记录稿、开放式问卷回答或文件。它是本领域质性研究中使用最广的路径。访谈与开放式回答本身就是 [[self-report-measures|自我报告数据]]，所以它们共享关于"能就行为主张什么"的限度——见那一页，了解自我报告证据在何处强、在何处失效。[[fouad-bentley-trust-utility-gap-physics-2026|一项关于物理中信任–效用落差的研究]]用学生访谈数据的主题分析，浮现出 [[discipline-specific-aied|学科特定]]的怀疑与采纳偏好；[[genai-teacher-feedback-comparison|一项 GenAI 与教师反馈的比较]]分析学生对有用性与可信度的感知；[[ai-adult-learning-guidelines-dis2026|成人 AI 学习指南]]从对专家与学习者输入的主题编码中推导设计原则。[[ai-changing-teaching-workflows|AI 如何改变教学工作流]]依赖对教育者叙述的主题分析。

编码可靠性可以做成一项持续的程序，而非一次性检查。[[preservice-teachers-noticing-ai-simulations-2026|Galiç et al.（2026）]]以 Krippendorff's α = .803 编码 304 条注意陈述，在五个重叠案例上监控一致性（合并 κ = 0.937），并在恢复前每当一致性低于 0.85 的重新校准阈值就重新编码有争议的陈述；随后被编码的陈述进入一项[[network-analysis|认识网络分析]]，它建模哪些维度共现，而非一份扁平的主题清单。

[[ober-prompt-engineering-interview-transcripts-2026|Ober 等人（2026）]]展示了一种混合变体：主题建模为主题分析搭脚手架，LLM 生成的标签又反过来喂养编码簿的精炼。在六场、共 13 名教师的焦点小组中，这条由人驱动的流水线从一份包含六个初步扎根理论主题的版本 1 编码簿，推进到精炼后的版本 2——新增了一个"教学"类别，把整体技能与子技能的优先级分开，并使社会与情境维度显性化。ChatGPT-4o 与 Copilot 两种 GPT-4 实现为数据衍生的主题打标签，差异很小——在沟通类 H 簇上有 33.3%（21 个中的 7 个）标签相同，在数字素养类上有 43.8%（16 个中的 7 个）相同——人工复核未发现[[hallucination-risk|幻觉]]。

### 扎根理论
扎根理论*从数据*建构理论，而非检验一个先验框架，用迭代编码（开放 → 主轴 → 选择性）直到理论饱和。它非常适合为涌现中的教育–AI 现象建构新理论。[[liu-tool-tutor-crutch-programming-2026|Liu et al.]]发展了*工具、导师还是拐杖*的扎根理论——学生在 [[cs-education|编程教育]]中如何对 AI 做认知 [[scaffolding|脚手架]]或卸载的三模式类型学——直接对 [[cognitive-offloading|认知外包]] 做理论化。[[favero-critical-ai-tutors-empower-enslave-2025|一项关于批判性 AI 导师的扎根理论研究]]考察这类导师是赋权还是奴役[[learners|学习者]]。[[genai-feedback-design-multisite-experiment|以人为本的 GenAI 反馈设计]]在一项多地点研究中使用扎根分析。关于这类扎根理论如何喂养本领域的理论建构，另见 [[theory-development-aied|教育人工智能中的理论发展]]。

### 现象学与现象图析
现象学路径研究一个现象的*活生生的经验*——与 AI 一起学习是什么感觉——而现象图析研究人们体验与理解一个现象的*质性上不同的方式*（产出"描述范畴"）。[[absent-cognitive-baseline-2026|《缺失的认知基线》]]借助学生在 AI 下[[self-assessment|自我评估]]的活生生经验，理论化一个结构性缺口；[[metacognitively-discordant-completion-genai-2026|一项现象学研究]]捕捉那种在明知不理解的情况下与 AI 一起完成工作的体验；[[genai-runaway-object-math-higher-ed|一项社会文化的、解释性的研究]]分析 GenAI 如何在 [[math-education|数学]]学术实践中变成一匹"失控的野马"。

### 话语分析
话语分析考察语言使用如何建构意义、身份与权力。在这一文献中，它运行在两种不同的材料上。第一种是机构文本。[[yarwood-assessment-policy-power-cda-2026|Yarwood（2026）]]以 Fairclough 的三个维度解读五所英国[[higher-ed|大学]]的[[assessment|评估]]政策，发现效率、监视、标准化与牧领权力在做框定工作；[[mcinnes-salvaging-constructive-alignment-genai-2026|McInnes 等人（2026）]]以同样的方式解读 14 份建设性对齐指引文件。

第二种是言谈。[[dewitt-conflicted-student-generative-ai-2026|Dewitt 等人（2026）]]记录了学生在使用这些工具的同时，如何在修辞上维持一种作者身份感，而 [[mills-genai-misconceptions-middle-school-2026|Mills 与 Morrison（2026）]]把反身性主题分析与一种 Fairclough 式的解读配对，考察学生如何谈论生成式 AI 能做什么。

第三种材料对该领域来说是新的：机器生成的语料。[[nspa-neuro-symbolic-pedagogical-alignment-2026|NSPA]]让一个模型评判长段的课堂话语，而[[scaffolding-critical-engagement-genai-minority-students|一项关于少数族裔预科学生的研究]]分析 [[prompt-engineering|提示工程]] 任务中的协作话语。规模是收益，代价则是辩护依据。

[[genai-higher-ed-agency-responsibility-discourse-2026|Poudyal（2026）]]展示了话语编码如何被渲染为可数规则从而可审计。在 366 篇摘要与 91,405 个 token 上，一处关联只有当某个行为者位于某个谓词之前、中间隔着不超过六个词时才算成立，名词邻近被排除，于是"[[governance|AI governance]]"永远不作为"AI 在治理"的证据——这是一种基于规则的近似，而非依存句法分析，其局限由设计本身声明。这一权衡正是 [[educational-nlp|教育NLP]] 为话语工作提供的东西：以规模与可检验性，取代研究者通过沉浸于数据而获得的阅读。

### 观察与民族志
观察研究在情境中观看行为；民族志把这一点延伸为对一个场景持续、沉浸式的研究，研究者常以参与式观察者身份在场。[[trio-ethnography-llm-programming-education|一项三人民族志]]追踪 LLM 支持的编程教育中学生的解释如何演化；[[zha-ai-literacy-biology-case-study|一项课堂案例研究]]观察 [[ai-literacy|AI 素养]] 在 [[biology-education|生物]]中的整合。观察方法捕捉*实际*行为（学习者拿 AI 做什么），而非被报告的行为——补充了那些主导态度的 [[educational-measurement|定量测量]]的自我报告调查。

### 案例研究
案例研究是对一个有界个案（一门课、一所机构、单个学习者）用多种数据源所做的深入调查。[[drummond-genai-business-schools-framework-2026|一项商学院案例研究]]生成一个由学生知情的 GenAI 教与学框架；[[zha-ai-literacy-biology-case-study|一项生物案例研究]]记录 AI 素养的整合。案例研究以深度换广度，强于理论生成与可迁移洞见，而非推广。[[khlaif-assistive-genai-visually-impaired-2026|Khlaif et al.（2026）]]提供了对三所巴勒斯坦大学 21 名视障[[undergraduate-education|本科生]]的质性案例研究，用半结构化访谈的主题分析展示 GenAI 如何充当 [[assistive-technology|辅助技术]]以支持 [[inclusive-learning|融合学习]]——这是案例研究浮现出定量测量所错过之机制（个性化适配、教师增强、教育平权）的一个例子。

- 被选择的变异不是被发现的变异：三名英语作为外语的学习者，从 241 名被调查学生中按不同的熟练度、性别与 GenAI 使用史选出，在三个任务中走出截然不同的情绪轨迹，然而最大变异案例无法估计任何轨迹有多常见（[[wu-efl-emotional-dynamics-genai-writing-2026|Wu、Yang 与 Lin（2026）]]）。

[[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan（2026）]]为一位教师和八名学生把视频、告警系统自身日志与刺激–回忆访谈做三角互证，显示一个情感信号只有通过教师的回应才获得意义。由一位作者所做的两阶段事件编码，没有独立编码也没有经过验证的情感检测，标志着单人编码案例分析所能支撑的限度。

### 访谈与焦点小组
半结构化**访谈**与**焦点小组**是上述所有路径中最主要的数据收集工具。它们引出丰富、带情境的叙述。质性证据在很大程度上建立在访谈（例如 [[genai-expertise-pathways-sysadmin|专长路径]]）与焦点小组（例如 [[t2i-competence-paradox-2026|文生图能力悖论]]、[[ai-adult-learning-guidelines-dis2026|Reddig 等人（2026）]]）之上。质量取决于谨慎的问题设计、为变异而做的抽样，以及严谨的分析。

Dyer 及其同事与 22 名年轻人开展了 12 场思辨性参与式工作坊，外加四场一对一环节，把工具放到他们面前去测试、拆解与重新想象，而不是询问他们过去用[[conversational-ai|聊天机器人]]做过什么。拼贴画、标语牌与小志承担了大部分引出工作，而在额外支持需求学校举行的场次遵循一套为极少言语的参与者构建的协同设计协议。分析是后质性的，寻求分歧、离群时刻与数据的"辉光"，而非穷尽式编码，作者既不声称一项信度统计量，也不声称饱和。这与上述标准是一种不同的辩护依据：其目标是更尖锐的分歧，而不是一个可迁移的机制（[[dyer-young-people-generative-ai-learning-spaces-2026|Dyer 等人，2026]]）。

## 质性研究在 AI 教育中如何出现

- **机制与过程。**质性工作揭示 AI *为何*帮助或伤害。[[same-ai-different-pathways|Shen (2026)]] 用质性脉络拆解跨情境的 AI-[[sociocultural-learning|中介学习]]机制
- **信任、能动性与身份。**有争议的、主观的构念往往最好做质性研究。[[t2i-competence-paradox-2026|Liu (2026)]] 浮现出艺术与设计学生如何协商轻松、风险与创作身份；[[genai-runaway-object-math-higher-ed|Bakogianni (2026)]] 捕捉 AI 在重塑学术身份与实践中的角色。
- **公平与代表性不足的声音。**质性工作把大规模调查常排除的视角置于中心——[[scaffolding-critical-engagement-genai-minority-students|少数族裔学生]]、[[becker-chatgpt-typology-physics-2026|持怀疑的非使用者]]。这连接到 [[equity-in-ai-education|公平性]]。
- **类型学与分类学建构。** [[becker-chatgpt-typology-physics-2026|一份 ChatGPT 采纳的质性类型学]]区分实用型使用者与怀疑型非使用者——这些类别为后续调查工具的设计提供信息。
- **跨文件的可比编码。** [[genai-governance-australian-higher-ed-2026|Poudyal（2026）]]把 15 个固定情境应用于 20 所大学的公开政策，得出 300 项可比分类，并报告一位独立的第二位编码者只匹配了其中 57.3%（κ = 0.395）——使编码方案的脆弱性可见，而非让一致性保持未言明。

## AI 与质性分析

近期一个独特的发展是用 [[llm|LLM]] 协助质性编码。证据是告诫性的：[[human-vs-llm-ordered-coding|Misiejuk 等人（2026）]]显示 LLM 与人的编码分歧，误差在时间分析中级联放大；[[agreement-not-quality-llm-coding-verification|Agreement Is Not Quality]] 显示，当人的共识不是真值时，人–LLM 编码的*一致性*不等于编码的*质量*。LLM 辅助编码可以规模化并加速质性分析，但其产出需要对照 [[human-in-the-loop-ai|人的判断]]来验证——这是质性研究与 [[educational-nlp|教育NLP]] 和 [[ai-ed-evaluation|人工智能教育评价]] 的一个重要交点。

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith 等人（2026）]]报告了首批正面的、量化的单一 LLM 编码结果：在四个模型、五个零样本提示与 8,040 行数据上，人与模型在"列举"判断上的相关为 r = .75。当模型判断某个定义是否正确时，一致性降至 r = .56，估计的每构念误差从 .11 升至 .27，偏差则从"列举"的 0.027 升到"正确定义"的 0.254。驱动与人类编码者对应关系的是模型身份，而非提示的精细化——在这个界定良好的二元任务中，只要模型选得好，零样本提示就能达到高一致性。

**流畅产出问题与可辩护性（warrantability）。** [[chain-behind-claim-warrantability-2026|Holster（2026）]]锐化了为何准确与披露对 AI 辅助的质性工作是不充分的标准。因为 LLM 能在几分钟内把大型文档集重组成流畅的主题、引语与流行度主张，它们可以隐藏产出它们的分析路径——而人们倾向于把易于处理、流畅的产出评为更真实。Holster 提议把**可辩护性**作为准确与披露的补充：一项 AI 辅助的解释，当"从源数据到主张"的路径保持*可检视、可争议、可修订*时，就是可辩护的。其建设性机制是**语义透镜**（对一个文档集跨抽象层级的有记录的重组）以及一套相对主张的**可辩护性制品**库——源链接的主题表、透镜栈与证据之流——被设计进工具中，使流畅的分析也产出一条可回溯的路径记录。这把本领域的审计轨迹传统延伸到生成式时代，并给审阅者一些具体的、除最终解释之外可以争议的东西。
- **在 [[agentic-ai|多智能体]] LLM 编码中，可靠性不是准确率。**一个文献驱动的流水线，由两个 AI 编码者独立编码、辩论并调和分歧，在每个数据集与每个标签上都产出高于 Cohen's kappa 0.85 的编码者间一致性，而判据 F1 从 0.31 到 0.89（均值 0.68，SD 0.16）——两者都错的智能体之间高度一致。更长的编码册（t = -11.702）与更相似的片段（t = -9.249）降低了初始准确率，而讨论轮数与准确率正相关（t = 7.997），被正确解决的冲突与协作模式则与准确率负相关（t = -9.720 与 -8.420），所以收敛是正确性的弱代理。其实际含义是：AI 辅助编码需要对照人类参考做清单层面的裁定，而非以智能体间一致性作为质量信号。([[llm-qualitative-coding-consensus-2026|Kim and Mitchell, 2026]])

一个微调过的 BERT 分类器成为首个达到人类编码者间信度的自动编码者：[[ye-fine-tuned-bert-coding-comparison-gpt4-2026|Ye 等人（2026）]]在样本外双编码数据集（N = 134）上报告与人类编码者的 Cohen's Kappa 为 0.85，而两位人类编码者之间为 0.83。BERT 还达到准确率 0.93、精确率 0.92、召回率 0.98 与 F1 0.95，并泛化到另一个研究团队的论文，Kappa 为 0.86（n = 150）。作者把这一结果与一套"训练–验证–应用–再训练"的工作流配对，保留一个双编码的人工样本作为常设的信度检查。

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano 等人（2026）]]显示，GPT-4o 仅凭其预训练知识就能生成有理论根基的编码簿，覆盖 Zimmerman 的循环三阶段与 Winne 和 Hadwin 四阶段中的三个。可用性仍由人的精炼决定：两位人类编码者合并了重叠的提议，例如"计划"与"目标设定"、"监控"与"评价"，最终的[[self-regulated-learning|自我调节学习]]编码簿定为 11 个构念，且没有编造的示例。这项工作流是协作而非委托：模型提议，人来合并与重命名。

## 实践启示

研究者可以在编码开始前设定一个重新校准阈值，并在一致性低于它时重新编码有争议的项目，这把信度变成一项持续的程序，而不是一个最终数字。

研究者可以对照人工编码参考来裁定 AI 编码，而不是接受模型之间的一致性，因为两个 AI 编码者可能在高出常规阈值之上达成一致，却都错了。

研究者可以保留一个双人编码的人工子集，作为分类器部署后重新验证的参考检查。

研究者在提出主张时可以发布带来源链接的主题表与透镜堆栈，因为流畅的 AI 输出会掩盖分析路径，而读者无法质疑无法追溯的东西。

研究者可以用 LLM 提议候选编码簿标签，并保留人工编码者来合并与重命名它们，因为最终编码簿的可用性是由那种精炼而非仅由模型决定的。

研究者可以报告新数据在哪里停止产生新编码，而不是引用参与者人数作为充分性的证据，因为饱和是分析的一种属性。

## 优势与局限

- **优势：**深刻的生态与概念洞见；浮现意料之外的现象、风险与机制；对理论建构至关重要（见 [[theory-development-aied|教育人工智能中的理论发展]]）；捕捉意义、情境与有争议的构念；把代表性不足的视角置于中心；强于研究标准化测量尚未跟上的快变现象。
- **局限：**统计推广性有限；解释性且依赖研究者（可靠性关切）；样本小；对因果主张的支撑较弱；发现难以跨研究综合；耗时费力。

定性与定量方法是互补而非对手——见 [[research-methods-aied|教育人工智能的研究方法]] 了解它们如何对比与三角互证，以及 [[mixed-methods-research|混合方法]] 了解把两者结合起来的设计。

## 常见误解

**“质性发现因为样本小，所以不可推广。”** 它们通常不是*统计上*可推广的，却常常是*概念上*可推广的：它们识别的机制与动态会转移到其他场景，即便频率不会。一个解释了学生为何不信任辅导者的焦点小组，产出了一项调查无法产出的机制；以缺少置信区间为由丢弃它，丢掉的正是可以转移的那一部分。

**“AI 现在能做质性分析，所以该方法可规模化。”** 它规模化的是编码，而不是解释。当这件事行之有效时，是因为编码任务先被变得可比：一项研究把 **15 个固定情境**应用于 **20 所大学**的公开政策，得出 **300 项可比分类**，这是结构化工具的设计，而不是开放的解释性设计。质性工作的洞见在于类别建构，而那正是模型继承而非生产的东西。

**“饱和是参与者数量的属性。”** 它是分析的属性：当新数据不再产生新编码时你就停止。两项样本量相同的研究，可能同样远离饱和；这就是为什么把参与者数量当作充分性证据的报告，并未证明任何关于覆盖面的东西。

**“定量与质性发现相互竞争。”** 它们回答不同的问题：调查告诉你多少学生不信任一个辅导者，访谈告诉你为什么。把它们当作对同一事物的对立叙述，会产生综述部分不断复制的虚假选择。

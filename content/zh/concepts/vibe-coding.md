---
connected_resources: [vibes-diy, vibe-coding-center, agentic-builds, vibe-coded-classroom-examples]
title: "氛围编程"
created: "2026-09-08T01:30:00-04:00"
type: concept
foundations: [agentic-ai, ai-literacy, computational-thinking, human-ai-collaboration, teacher-role]
technology: [generative-ai, llm, prompt-engineering]
audience: [instructors, curriculum designers, researchers, software developers]
level: [higher ed, k 12]
confidence: high
discipline: [cs education, writing education]
connected_concepts: [generative-ai, llm, prompt-engineering, cs-education, computational-thinking, writing-education, agentic-ai, human-ai-collaboration, ai-literacy, teacher-role, cognitive-offloading]
connected_articles: [vibe-coding-writing-cs-achievement-2026, gaide-vibe-coding-k12-teachers, vibe-coding-programming-process-visualizer, caee-vibe-coding-simulation-development-engineering-education-2026, prompt-problems-nl-programming-mistakes, reshaping-cs-education-genai, zimmer-ai-intrapreneurship-faculty-innovation-2026, vibe-coding-design-diversity-2026, ho-invariant-core-faculty-development-2027, lin-teacher-vibe-coding-uncertainty-2026, parlant-teachers-as-makers-genai-2026, code-to-learn-genai-artifact-construction-2026, tian-vibe-coding-scoping-review-2026, motin-ai-tools-software-engineering-2026]
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/vibe-coding"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **氛围编程** — 通过迭代式地向[[llm|大语言模型]]发出提示、并依据由此产生的行为作出判断来构建软件，而不直接阅读或编辑底层源代码。这一工作流由 Andrej Karpathy 在 2025 年推广，其要旨是"忘记代码的存在"，它是自然语言编程与终端用户开发（在本知识库中，这两种框架如今被当作同义词）的 LLM 原生实现——在这种实现里，散文成为首要的编程界面。

## 值得思考的问题

- Karpathy 最初的框架说你应当"忘记代码的存在"。在往下读之前先自问：看不见代码是一项特性（它降低了门槛），还是一种风险（你无法验证或修复你看不见的东西）？答案对谁应当被允许做氛围编程意味着什么？
- 关于谁能在氛围编程中成功的研究发现，即便用户从不碰代码，传统的[[cs-education|计算机科学学业成就]]仍然预测成功。如果这让你意外，CS 训练可能在培养什么散文无法捕捉的隐性技能？
- 同一研究发现，写作能力预测氛围编程表现，很大程度上*是因为*它产出更高质量的提示。如果提示真的是瓶颈，正确的补救是[[prompt-engineering|教人们更好地提示]]——还是重新设计工具，使它们更少地依赖散文能力？
- 氛围编程常被颂扬为让"任何人"都能成为开发者。但如果写作技能和 CS 知识都塑造结果，氛围编程是拓宽了构建软件的准入，还是仅仅把技能门槛从代码搬到了散文？
- 一些开发者区分"纯"氛围编程（从不读代码）与 AI 辅助编程（你审阅并编辑模型写的东西）。你认为真正的学习——相对于[[cognitive-offloading|过度依赖]]——更可能发生在哪里，为什么？

## 引言

氛围编程描述了一种由 LLM 集成开发平台（Replit、Lovable、Cursor 等）所启发的交互风格：用户用自然语言描述一个程序，模型生成一个可工作的系统，用户基于观察到的行为迭代，而不是通过编辑源码来迭代。这一术语由 OpenAI 联合创始人 Andrej Karpathy 在 2025 年 2 月提出，用以捕捉对模型的依赖达到"代码"从意识中淡出这一程度的体验。氛围编程处在本知识库已经追踪的数条线索的交汇处——它是应用于[[cs-education|编程]]的[[generative-ai|生成式 AI]]，是[[prompt-engineering|提示驱动]]工作的一种极端形式，是[[human-ai-collaboration|人机协作]]的一个具体实例，也是[[teacher-role|非程序员]]与终端用户构建自己软件（终端用户开发）迄今最清晰的一条路径。

它也有很深的根。用日常语言编程的想法远早于 LLM——从 COBOL 立志成为"一套面向非专业程序员的英语编程系统"，经 Donald Knuth 的文学化编程，到对以受限英语子集进行自然语言编程的研究。只有到了 LLM，把真正对话式、欠明确的指令映射为可运行代码才变得可行。氛围编程是其中的一个特定变体：用户刻意不检查或编辑生成的源码，完全依赖迭代提示与行为评估。

## 界定构念："纯"氛围编程与代码可见的氛围编程

氛围编程的定义仍在变动之中。有些人宽泛地用这个词指任何 AI 引导的编程；另一些人坚持它严格指"用一个不审阅其所写代码的 LLM 构建软件"。Google Cloud 区分了"纯"无代码版本（与 Karpathy 的定义一致）和一个用户理解并精修生成代码的版本。这一区分对[[research-methods-aied|研究]]很要紧：对氛围编程熟练度的对照研究需要一个界定清晰的构念。CHI 2026 那项氛围编程熟练度预测因素研究刻意瞄准"纯"无代码变体——参与者不能查看或编辑生成的源码，因此测得的表现反映的是仅通过散文与观察到的输出来指定、精修和调试行为的能力（见[[vibe-coding-writing-cs-achievement-2026|Thorgeirsson 等人]]）。

## 谁在氛围编程中成功：证据

一项预注册的横断面研究（N = 100 名高等院校学生）提供了关于哪些技能预测氛围编程成功的第一份受控的、参与者层面的证据。[[writing-education|书面沟通熟练度]]（r = .29）与计算机科学成就（r = .39）都显著预测了在经专家审定的、面向 GUI 的氛围编程任务上的表现，而 CS 成就在控制了一般领域认知技能后仍然显著（偏 r = .281）。在联合模型中，CS 成就贡献的独立方差约为写作技能的两倍，但两者都增加了独立的预测价值。关键在于，人工评定的提示质量中介了写作→表现的关联，这给出了回应过程的证据：清晰的散文是通过产出更好的提示来起作用的。由于环境隐藏了源代码，CS 知识只能间接地起作用（通过问题分解、算法思维和控制流的心智模型）——因此作者论证，他们的 CS 估计值是用户也可以直接编辑代码的 AI 辅助编程情形的一个*下界*（[[vibe-coding-writing-cs-achievement-2026|Thorgeirsson 等人（2026）]]）。

一项由 Tian（2026）进行的 PRISMA 指导的范围综述综合了 37 项研究，发现证据基础新近而狭窄：只有 13 项使用了氛围编程一词，33 项出现在 2025 或 2026 年，24 项涉及本科生（[[tian-vibe-coding-scoping-review-2026|Tian，2026]]）。学生通常依赖面向调试的提示、常见情形测试和短促的编辑—运行循环，而探索性的、规格丰富的与评价性的互动则与更强的表现相关；该综述呼吁提供规划提示、自适应脚手架、双模式作业与过程可见的评估。

## 氛围编程作为终端用户开发与教师工具

氛围编程的一个重大承诺是，它让非程序员——包括[[teacher-role|教师]]和领域专家——构建自己的软件，这是 LLM 时代的终端用户开发。一项[[gaide-vibe-coding-k12-teachers|GAIDE 框架研究]]显示，[[k-12|K-12]] 教师（非程序员）在为期八周的研讨会上用氛围编程创建了 AI 驱动的学习工具，提升了他们的[[ai-literacy|AI 素养]]，并展示了"做中学"作为一种专业发展模式。在[[higher-ed|高等教育]]中，一位教师在数天内通过氛围编程快速构建了一个[[vibe-coding-programming-process-visualizer|由 IDE 活动日志生成的编程过程可视化器]]，使学生的编程过程对教学和[[academic-integrity|学术诚信]]审查可见。这些案例把氛围编程定位为不仅是一种[[learners|学习者]]技能，而是一种[[educational-development|重塑谁能创造教育技术]]的创作能力。

一项比较性的有声思维研究请 15 名职前教师、13 名在职教师和 10 名编程专家在 30 分钟内构建一个教育类网页应用，随后追踪每个群体如何管理不确定性（[[lin-teacher-vibe-coding-uncertainty-2026|Lin 与 Zou，2026]]）。三个群体都循环经历了问题框定、开发和验证，但他们降低不确定性的方式不同，其制品也因此出现分化。

- **在职教师把他们已经熟悉的常规自动化了。** 每周阅读检查和平板作业都是熟悉的问题，所以他们的制品大多取代了既有的做法：13 人中有 8 人属于替代。

- **教师自制的工件可以是课程本身，而不只是课程的工具。** 一篇立场论文记录了五个用 AI 构建的[[open-source|开源]]浏览器工件，分别用于哲学、法律、物理和数学，并主张：证明理解的是预测加上解释——而不只是操作（[[parlant-teachers-as-makers-genai-2026|Parlant（2026）]]）。

- **职前教师通过教学原则来框定问题。** 他们的项目更常构建出新的东西，15 个案例中有 9 个属于增强、1 个属于重新定义。

- **专家以结构化的方式工作，而不是靠更用力地提示。** 他们进行范围狭窄的能力探测，向模型提出澄清性问题，把制品分解为可测试的模块，并把检查自动化。

这些工作流程之所以出现分化，是因为每个群体带来了不同的知识基础，而不是因为某个群体缺乏技能。因此，教师培养应当整合[[pedagogy|教学的]]、情境的和技术性的专业知识，而不是只训练提示技能。

干预是一项为期六个月的[[sociocultural-learning|实践共同体]]，而不是工具；参与者是八名[[primary-education|小学]]教师——五名最早加入的创始成员，以及三名应同伴邀请而加入的成员。作者所描述的变化是身份而非技术，从策展者变为创造者，而可见的进展掩盖了大量返工：一位教师把她的应用修复了一百多次，而它看上去毫无变化（[[noh-curators-creators-vibe-coding-cop-2026|Noh（2026）]]）。

**创作是一项评估动作，而不只是一个准入故事。** [[ho-invariant-core-faculty-development-2027|Ho（2026）]]由此引出推论：如果制品不再能证明它原本要引出的思考，[[assessment|评估]]就必须捕捉过程，而过程证据需要有限的人手无法提供的持续观察。教师自建的工具可以承载购买来的产品不会承载的教学决策、[[scaffolding|脚手架]]与鼓励，这把设计判断还给了正在评判学习的教师。

## 设计同质化：有准入而无多样性

氛围编程的终端用户开发承诺是关于谁能构建，而不是关于构建出什么。在一门课程的部署中，73 名学生在同一个氛围编程平台上为不同企业构建网站，产出了大约十几种不同的设计，而所感受到的作者身份并不与测得的原创性对应（[[vibe-coding-design-diversity-2026|Boussioux 等人（2026）]]）。降低构建的门槛可能会使产出标准化——这是准入承诺没有标价的一项成本。

## 学习、能动性与过度依赖的风险

氛围编程重新打开了关于当 AI 自动化了实现时学到什么的核心问题。由于用户不读代码，他们必须信任模型的行为——这使得氛围编程成为[[agency|学习者自主性]]与[[cognitive-offloading|过度依赖]]之间张力的一个高风险案例，这种张力贯穿于 AI 辅助编程之中。课程正在回应，从教实现转向教如何指挥、验证和审计 AI 生成的产物（见[[reshaping-cs-education-genai|重塑本科 CS 教育]]与[[agentic-ai|智能体软件工程]]）。氛围编程也改变了学习者的认识论位置：成功更少依赖于写代码，而更多依赖于精确地表达意图并对照目标评估行为，这些能力更接近[[computational-thinking|计算思维]]与结构化写作，而不是传统的语法掌握。

当学习目标是[[physics-education|物理]]时，什么才算学生的作业？在一篇概念性预印本中，[[code-to-learn-genai-artifact-construction-2026|Gousopoulos]] 提出，[[secondary-education|高中]]阶段的学生应指定一个模型中的各项关系，把代码生成委派出去，并对照领域知识检验结果。教师可以评定一个预测、学生所选的检验，以及他们对一处不一致的解释。这是否发展出可迁移的理解，仍未经过检验。

第二个限制出现在构建过程本身：移除编码门槛可能让诊断负担原封不动。两项工程案例研究中，一位教师在几小时内用自然语言提示 Gemini，构建了电池热管理系统和三个 ARQ 协议的可工作网页[[simulation|模拟]]（[[caee-vibe-coding-simulation-development-engineering-education-2026|Tarasak 等人（2026）]]）。随后一个重复分组错误在反复提示下仍然存活，其中包括一条陈述了所需行为的提示。只有当教师从协议行为推理到超时间隔不足时才被修好，而该参数从未在界面中暴露。两项模拟对学习的影响都没有被测量，因此该叙述确立的是可行性，而非有效性。

## 与相关概念的联系

氛围编程与[[prompt-engineering|提示工程]]（提示质量是散文驱动开发的机制）、[[cs-education|计算机科学教育]]（作为该技术使用最多、争论最多的领域）、[[computational-thinking|计算思维]]（即使没有代码访问也预测成功的心智建模）。同一家族还包括[[writing-education|写作]]（写作成为一种编程技能）与[[agentic-ai|智能体式 AI]]（指挥一个模型生成产物而非手工构建）。它也与[[ai-literacy|AI 素养]]和[[teacher-role|教师角色]]相交，因为构建自己工具的能力改变了教师和学习者能做的事。最后，它提出了与 AI 代码生成在整个计算机教育中所提出的完全相同类型的[[academic-integrity|学术诚信]]与考评问题。

本知识库中的一项教师层面案例研究提供了组织层。[[zimmer-ai-intrapreneurship-faculty-innovation-2026|Zimmer（2026）]]描述了*AI 内部创业*——教育者自己构建工具而不是等待机构采购——包括一位不写代码的作者用 Claude Code 为一个含 321 条课程链接的检查器构建工具。决定性的使能因素是组织性的而非技术性的：工作自由度、奖励和时间的可得性，其中时间被描述为在学术场景中最为明显地处于赤字，并被晋升与终身教职制度削弱。安全仍是清醒的告诫：一个能工作的原型并不等于一个经过审查的原型，而课堂部署还会加上学生数据与一个 LMS 连接。

## 将氛围编程付诸实践

**面向教师与教师教育者**

- 明确讲解纯粹氛围编程与代码可见的氛围编程之别，凡涉及学生数据的项目都要求后者。这一区分是可教的习惯，不是[[philosophy-of-ai-in-education|哲学]]上的讲究。
- 在氛围编程工作之外保留一条真正的编程线索，因为 CS 成就贡献了约两倍的独特预测方差。把自然语言规格当作完全的替代品，等于丢弃了更强的预测因子。
- 让学生对产物做行为评估，并查阅他们要部署的任何东西的源码。阅读生成的代码是一项审查技能，对会写提示的学生并不自动具备。

**面向开发者与管理者**

- 任何氛围编程出来的工具在接触学生记录之前都要跑一次安全审查，这与 55% 安全代码的发现一致。
- 为同质化留出预算：如果几位同事用同样的默认值氛围编程同类的工具，就预期输出相似，并计划好差异化如何被有意地实现。
- 对需要长期维护的工具优先采用代码可见的流程，把纯粹氛围编程留给一次性的原型。

**面向研究者**

- 报告结果时一并报告氛围编程的条件（纯粹还是代码可见），并使用经专家审定、面向 GUI 的任务而不是[[self-report-measures|自报]]成功，使结果可跨研究比较。
- 如果要检验准入论证，测量产物的多样性，而不只是产物数量或构建者数量。

## 常见误解

**“氛围编程降低了技能门槛，所以它主要是写得好的问题。”** 书面沟通能力有帮助，但不足以单独承担结果。在一项预注册的横断面研究（N = 100 名高等教育学生）中，[[writing-education|书面沟通能力]]（r = .29）与计算机科学成就（r = .39）都显著预测了在专家审核、面向 GUI 的氛围编程任务上的表现，而在联合模型中，CS 成就贡献的**独特方差约为写作能力的两倍**，同时两者都保留了独立的预测价值。门槛是移动了，而不是消失了，其中一部分仍然是技术性的。

**“既然现在人人都能构建软件，被构建出来的东西就会更多样。”** 接入与多样性是两个不同的结果，接入甚至可能压缩后者。本语料中关于设计同质化的证据描述的正是这一模式：更广泛的构建者人群使用同样的模型、同样的组件惯例与同样的提示默认值，倾向于收敛的设计。让创作权民主化，并不会自动让产物多样化。

**“‘纯粹的’氛围编程才是这个词的意思，所以这一区分不重要。”** 它对评估与安全都重要。本页区分纯粹的氛围编程，即使用者有意不检查、不编辑生成的源码，完全依赖迭代提示与行为评估，与可见代码的工作，即使用者会阅读产出的内容。它们是错误画像不同的两种活动，对其中一种的研究不能为关于另一种的主张背书。

**“如果应用能跑起来，生成的代码就没问题。”** 能跑是一个很弱的测试。Veracode 2025 年的分析发现只有 55% 的 AI 生成代码是安全的，因此氛围编程出来的课堂工具在处理学生数据或连接任何值得保护的系统之前仍需要一次审查。行为评估只确认使用者碰巧走到的那些路径，对没走到的路径什么也没说。

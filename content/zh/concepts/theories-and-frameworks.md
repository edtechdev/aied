---
title: 理论与框架
created: "2026-09-19T05:40:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
translation_of: concepts/theories-and-frameworks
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **理论与框架** —— AI 教育研究实际使用的解释性与组织性结构的工作清单。理论解释学习为何发生（[[learning-theories|学习理论]]、[[self-determination-theory|自我决定理论]]、[[sociocultural-learning|社会文化学习]]、[[activity-theory-aied|活动理论]]）；框架组织设计、教学与采纳决策（[[tpack|技术教学内容知识（TPACK）]]、[[samr-model|SAMR]]、[[technology-acceptance-model|技术接受模型]]、[[icap-framework|ICAP]]、[[universal-design-for-learning|通用学习设计]]）；模型使关于学习的论断可检验、可计算（[[item-response-theory|项目反应理论]]、[[assessment-validity|评估效度]]、[[knowledge-tracing|知识追踪]]）。用这份清单来找出一项研究所依赖的透镜，或为你自己的工作选一个。

## 值得思考的问题

- 理论预测当某物改变时会发生什么；框架告诉你该关注什么。当一项研究挂着某个框架的名号报告了增益，却没有做出任何可能失败的预测时，究竟学到了什么？
- [[tpack|TPACK]]、[[samr-model|SAMR]]、[[universal-design-for-learning|UDL]]、[[technology-acceptance-model|采纳模型]]与[[icap-framework|ICAP]]都早于[[llm|大语言模型]]。当工具能自行写作、解释和适应时，它们的哪些部分依然成立，你如何分辨？
- 下列理论中有几个是过去几年内专为 AI 提出的。要让其中一个被证伪，需要什么，有人尝试过吗？
- 采纳常被报告为沿阶段的推进。如果一位同事报告说他们的课程今年"从替代走到了重定义"，在相信之前你会要求什么独立证据？
- 这个领域大量应用的是借来的理论，而非检验理论。挑一个你依赖的发现：它能被重新表述为对[[self-determination-theory|某个理论]]的检验吗，那需要什么测量？

## 引言

每一个 AI 辅导系统、[[feedback|反馈]]系统与仪表盘都嵌有关于人如何学习的假设，无论设计者是否声明。这份清单收集这些假设所出自的理论、框架与模型，大致按当前研究文献依赖它们的程度排序，并简要说明各自的长处。这三个标签之间的区别是真实但次要的，其要点放在文末概括，而不当作主题。实践上重要的是一个论断依赖哪个透镜，以及那个透镜能否支撑这个论断。

## 文献所应用的学习理论

这些解释机制：它们点出承担工作的那些部分，并预测当这些部分改变时会发生什么。在 AI 文献中，它们大多从心理学和[[learning-sciences|学习科学]]借来，被用作围绕一件新工具的解释框架。

- **[[learning-theories|学习理论（总括）]]** —— 整个家族，包括[[behaviorism|行为主义]]与[[constructivist|建构主义]]这两个经典极点，以及"名义上建构主义、实践上行为主义"这一在 AI 实现中反复出现的差距。联结主义与[[cognitive-load-theory|认知负荷理论]]也在此覆盖。
- **[[constructivist|建构主义]]** —— 学习即主动建构知识。它支撑了[[project-based-learning|项目式]]工作、对话式[[intelligent-tutoring|AI 辅导]]，以及"操练—反馈系统违背了自己声明的教学法"这一批评。
- **[[sociocultural-learning|社会文化理论]]** —— 学习由工具与社会互动中介，这正是 AI 被理论化为一种中介性造物、而非单纯辅助的原因。
- **[[mindset|思维模式]] 与 [[belonging|归属感]]** —— 两种关于自我的信念，用来解释坚持性：能力是否被视为可发展的，以及学生是否被算作其知识正被提供的那一群体的成员。两者都不是工具的属性，因此无论使用什么技术，二者都适用。
- **[[activity-theory-aied|活动理论]]** —— 把整个活动系统（含矛盾）作为分析单位。在面向教师的 AI 研究中常见，因为有趣的发现通常是工具、规则与共同体之间的张力。
- **[[situated-learning|情境学习]]**与**[[embodied-learning|具身学习]]** —— 学习与情境及身体相连，是对把 AI 当作纯语言媒介的反向制衡。
- **[[distributed-cognition|分布式认知]]** —— 思考散布在人与造物之间，这使 AI 辅助被框定为认知劳动的再分配，而非替代。
- **[[community-of-inquiry|探究共同体]]** —— 使在线体验得以运作的社会、认知与教学三种存在；既是关于体验的理论，也是设计框架。
- **[[self-determination-theory|自我决定理论]]** —— 自主、胜任与关联作为动机前提。当 AI 使用提升了参与却未提升学习时，常被拿出来作为解释。
- **[[cognitive-psychology|认知主义]]** —— 信息加工、工作记忆，以及"学到了的感觉"与实际学习之间的分歧。
- **社会知觉理论（温暖与胜任）** —— 从社会认知与服务机器人研究中引入，它框定用户如何评判一个[[agentic-ai|人工智能智能体]]的可信度：感知到的胜任直接预测 ChatGPT 反馈的可信度，而温暖只经由类人[[empathy|共情]]起作用（SEM，230 名学生；[[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等人（2026）]]）。
- **第四类可供性被提出，但未被检验。**把 24 项研究对照一套三部分的可供性方案编码后，综述者发现参与、安全与自我效能并不契合技术的、[[pedagogy|教学]]的或社会的类别，于是提出了植根于班杜拉交互决定论的情感可供性（[[genai-chatbots-language-learning-affordances-review-2026|Lopez 与 Arabadzhy（2026）]]）。

## 关于学习者与学习过程的模型

- **[[self-regulated-learning|自我调节学习]]** —— 对自身学习进行计划、监控与评价。这是追问 AI 支持是否触及关键阶段、还是只触及执行阶段的主力构念。
- **[[metacognition|元认知]]** —— 对自己思考的思考；当 AI 被指责替学生思考时，最常被点名的构念。
- **[[motivation|动机]]** —— [[learners|学习者]]为何投入，也是把 AI 研究中的参与与学习区分开的构念。
- **[[self-efficacy|自我效能]]** —— 对自身能力的信念，区别于胜任，且常作为 AI 使用与结果之间的中介。
- **[[agency|能动性]]** —— 谁在主导工作：该领域"控制对自主"张力背后的构念，也是最新理论中委派式能动性机制背后的构念。
- **[[desirable-difficulties|有益的困难]]**、**[[retrieval-spacing-interleaving|提取、间隔与交错]]**与**[[refutation-text|驳论文本]]** —— 使摩擦具有教学价值的发现，应用于"AI 应当做多少"的决策。
- **[[transfer-of-learning|学习迁移]]** —— 支持撤除后能力是否仍在；最新理论把它当作区分学习与辅助的标准，而非众多结果之一。

## 教学、整合与采纳框架

- **[[tpack|TPACK]]** —— 融合技术、教学法与学科内容的教师知识；面向教师的 AI 研究的默认框架。
- **[[bloom-taxonomy|Bloom 分类学]]** —— 关于任务认知需求的共同词汇，既用于给题目编码，也用于排列题目；在 AI 教育中，它已变得既是一个测量问题，也是一个设计问题。
- **[[technology-acceptance-model|采纳模型]]** —— 意向作为感知有用性与易用性的函数。用得极广，以至于该领域依赖意向而非行为已成为一项常设批评。 [[theory-of-planned-behavior|计划行为理论]]正是这一家族的另一半：它保留了采纳模型所舍弃的社会期待，并解释了单凭感知有用性无法解释的意向—行为落差。
- **期望确认模型（ECM）** —— 满意度作为先前期望被确认的结果，其结果变量是持续使用而非初次采纳。在一项有 24 名[[undergraduate-education|本科生]]、为期一学期的社会学方法试点中，87% 的人认为 Copilot 良好或优秀，91% 会推荐它，但只有 57% 打算继续使用（[[wells-genai-research-assistant-sociology-2026|Wells，2026]]）。这个落差正是该模型的要点：满意的用户仍可能不再回来，因此满意度与持续使用需要分开测量。
- **[[icap-framework|ICAP]]** —— 把参与排序为被动、主动、建构、互动；对追问一次[[student-ai-interaction|AI 互动]]实际提供哪种模式很有用。
- **[[samr-model|SAMR]]** —— 从替代到重定义。作为成熟度故事很流行，作为测量工具则很弱。
- **[[universal-design-for-learning|通用学习设计]]**、**[[inclusive-learning|包容性学习]]**与**[[accessibility|无障碍]]** —— 关于谁被服务的设计框架，也是残障与[[equity-in-ai-education|公平]]工作中最常被引用的框架。
- **[[learning-design|学习设计]]**、**[[curriculum-design|课程设计]]**与**[[design-thinking|设计思维]]** —— 在选择任何工具之前，任务、序列与项目如何被结构化。
- **[[change-management|变革管理]]** —— 一个系统是否会被采用，这通常是一个机构问题而非教学法问题。

## 测量与计算模型

- **[[item-response-theory|项目反应理论]]** —— 题目与能力估计，也是使一份测验的数字可解释的模型。
- **[[educational-measurement|教育测量]]** —— 工具景观，包括专为[[ai-literacy|AI 素养]]构建的测量。
- **[[assessment-validity|效度]]** —— 一个工具是否测量了它声称测量之物，这决定一个被报告的结果能否支撑附着其上的理论论断。
- **[[self-report-measures|自陈测量]]** —— 这一文献中占主导地位也最脆弱的证据来源；上述若干构念在自陈与表现之间的巨大分歧是已知的。
- **[[knowledge-tracing|知识追踪]]**与**[[student-modeling|学生建模]]** —— 从交互数据随时间估计学习者的状态。
- **[[cognitive-diagnosis|认知诊断]]** —— 把表现归因到具体技能成分，是与诊断性教学对应的建模。
- **[[benchmark|基准]]**、**[[ai-ed-evaluation|AI 教育评价]]**与**[[psychometrically-aware-ai|AI 设计中的心理测量自觉]]** —— 系统与干预如何被评分、比较与审计。
- **[[design-based-research|基于设计的研究]]** —— 从被设计的干预中生成理论、而非事先检验理论的方法。

## 专为 AI 时代提出的理论

有四项提议在建构理论而非借用理论。它们是文章页面而非概念节点，因为每一项都是单一的论证：

- **[[generativism-learning-theory|生成主义]]** —— 一种新学习理论，论证随着[[generative-ai|生成式 AI]]扩散，经典四分法显示出显著的概念局限。
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|认识论共同能动性]]** —— 关于学习者与 AI 系统如何共同产出知识与理解的模型。
- **[[absent-cognitive-baseline-2026|缺席的认知基线]]** —— 理论化为何 AI 原住民学生在 AI 抬高表现时会高估自己的学习。
- **[[yan-agentivism-learning-theory-ai-2026|智能体主义]]** —— 一种中程理论，命名四种机制（委派式能动性、认识论监控与验证、重构性内化、支持减量下的迁移），并陈述六个可检验命题。

## 区分这三个标签

这些词在文献中被用得松散，其差别值得一段话，而不是一整页：

- **理论解释一个机制**，并预测当其部分改变时会发生什么。它会失败，这正是检验理论的研究能报告效应量的原因。
- **框架进行组织或规定。** 它点出应关注的成分，通常不预测量级，也无法被证伪。
- **模型是一种形式化表示**，最常见的是关于测量或关于学习者状态的表示。它可以被拟合、被比较、并以框架做不到的方式被证明为错。
- **标签彼此重叠。** [[community-of-inquiry|探究共同体]]既是理论也是设计框架；[[activity-theory-aied|活动理论]]既是解释性的也是分析性的。把标签当作关于一个来源声称什么的线索，而非归档类别。

## 相关层面

两个相邻页面刻意谈的是别的事。[[philosophy-of-ai-in-education|Philosophy of AI in education]]（AI 教育的哲学）提规范性与概念性问题——教育是*为了什么*、机器能否教书——不预测效应量；一项研究可以在哲学上天真而在理论上健全，或反之。[[theory-development-aied|Theory development]]（理论发展）是建构、借用与修订理论的元活动，包括"大量[[ai-education|AIED]]工作应用既有理论而非检验理论"这一常设批评。收集框架是一项编目工作；理论发展关乎产出与修订它们。[[learning-environments-as-systems|作为系统的学习环境]]是第三个邻页。它不是关于学习的理论，也不预测效应量，而是关于分析单元的一种立场：学习环境是一个各部分相互作用的多层系统，因此一项研究测量的层次是一项理论决定，而不是抽样上的便利。

## 实践启示

- **教师**从问题出发可以倒推：如果学习者不投入，[[icap-framework|ICAP]]与[[self-determination-theory|SDT]]点出不同的原因、建议不同的解法；如果问题是要不要采纳某个工具，[[technology-acceptance-model|采纳模型]]与[[samr-model|SAMR]]问的是不同的事。
- **学习设计者**从设计框架中获益最多——[[universal-design-for-learning|UDL]]、[[learning-design|学习设计]]与[[scaffolding|脚手架]]——再配上一个预测"支架撤除时会发生什么"的理论。
- **研究者**应当说明一项研究声称对应哪个节点，以及设计能否真正检验它；测量模型（[[item-response-theory|IRT]]、[[assessment-validity|评估效度]]、[[self-report-measures|自我报告测量]]）决定一个被报告的结果能否支撑该论断。
- **管理者**遇到这些框架时是采纳与变革问题，其中阶段模型常被当作成熟度故事而非工具来用。

## 框架做不到的事

框架不是证据。它们通常从 LLM 之前的语境中借来，由应用者本地化，可以充当品牌，而阶段模型会招致打勾式的采纳——报告的是沿级别的移动而非学习。凡依托框架的论断，都应结合[[limitations-in-aied-research|该领域贯穿性的局限]]、测量了结果的那个工具的[[assessment-validity|效度]]，以及[[self-report-measures|自陈]]的已知限度来读。

**框架不会自己转化为任务。** [[dawson-owl-assessment-frameworks-tasks-ai-2026|Dawson 等（2026）]]依据澳大利亚国家 AI 评估框架，对 33 个[[higher-ed|大学]][[assessment|评估]]设计进行了编码，发现当要求与熟悉的任务常规相匹配时，对齐才汇聚起来；当可迁移的术语需要本地解释或项目权限时，对齐则几乎消失。他们呼吁的是经过操作的转化，而不是更严格的定义。

机制—理论的一致性仍可能是决定性的：一项对 55 项 AI 支持的[[game-based-learning|游戏化学习]]研究的主题综述发现，有效性取决于 AI 机制是否落实了它本应服务的教学法，而非算法复杂度（[[ai-game-based-learning-systematic-review-2026|Kaşarcı 与 Yurt（2026）]]）。

一项批判性整合综述把教育框架吸纳 AI 的方式归为五种模式：应用、情境化具体化、构念扩展、关系重构与 AI 特定的综合（[[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas 与 Kotsis]]）。主张越激进，支撑越单薄。前两种依赖示范与重新定义，扩展依赖量表开发与专家共识，而后两种仅依赖论证。

## 常见误解

**"把借来的理论套用到一件 AI 工具上，就是在运用理论。"** 本领域的大量工作是应用借来的理论，而非检验它，区别在于该框架是否做出了一个可能失败的预测。当一项研究在某个框架的名号下报告增益，却未承诺任何可证伪的预测时，关于该框架什么也没有学到：一个与目录中每种理论都相符的结果，不支持其中任何一种。

**"一个框架的价值在于它能否很好地描述你已经建成的系统。"** 那是事后贴标签。一套能容纳任何设计的分类法没有区分力，这正是描述性框架应当以其排除了什么来评判的原因。评估的问题不是"我的系统符合它吗"，而是"这个框架会说哪种系统是错的"。

**"学习理论、学习者模型与采纳框架是可以互换的透镜。"** 它们回答不同的问题：学习如何发生、学习者的状态是什么、一种实践为何扩散，其证据类型也相应不同。选错层次会产出一项用正确变量去对上错误预测的研究，读起来像零结果，实则是范畴错误。

**"框架越多，领域越成熟。"** 特为 AI 时代造出来的框架积累的速度快于被检验的速度，而没有证伪的积累是症状而非进步。成熟表现为相互竞争的预测被解决，而不是词汇的增长。

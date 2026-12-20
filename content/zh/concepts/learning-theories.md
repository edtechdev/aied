---
title: 学习理论
created: "2026-08-16T03:36:31-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [learning-design]
pedagogy: [behaviorism, learning-theories, metacognition, self-regulated-learning]
technology: [generative-ai]
level: [higher ed]
confidence: high
connected_faqs: [research-gaps-aied]
translation_of: concepts/learning-theories
source_updated: "2026-12-16T03:20:22-05:00"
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
connected_concepts: [behaviorism, cognitive-psychology, constructivist, metacognition, distributed-cognition, self-regulated-learning, self-determination-theory, self-efficacy, motivation, sociocultural-learning, scaffolding, transfer-of-learning, learning-gains, desirable-difficulties, active-learning, experiential-learning, collaborative-learning, embodied-learning, cognitive-offloading, learning-design, learning-sciences, philosophy-of-ai-in-education, ai-education, pedagogy]
connected_articles: [yan-agentivism-learning-theory-ai-2026, deceptive-overgeneralization-adaptive-learning-2026, airis-hybrid-human-ai-cognition-2026, voicu-ai-interpretive-cognition-ssh-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, self-directed-growth-generative-ai-learning-analytics, generativism-learning-theory, ai-vocational-education-training-review, genai-educational-outcomes-meta-analysis, elsayed-pedagogical-symbiosis-posthuman-learner, videla-embodied-ai-education-choreography, generative-ai-mediational-agent-sociocultural-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, rachatasumrit-example-problem-ratio-2026, saranya-pedagogical-practices-genai-learning-theories-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **学习理论**——解释学习如何发生的框架家族，也是与理论相关之观念的总括概念。在[[ai-education|人工智能教育]]中，学习理论既塑造人工智能系统的设计方式（它们所体现的教学法），也塑造这个领域如何解读人工智能是否"起作用"：同一个工具，在[[constructivist|建构主义]]建构主义假设下可以是支架，在[[behaviorism|行为主义]]行为主义假设下可以是强化引擎，在[[cognitive-load-theory|认知负荷理论]]下可以是认知负荷隐患。

## 值得思考的问题

- 想一想你用过或见过的一款人工智能辅导系统或自适应系统。它对人们如何学习做了什么假设——它奖励正确答案（行为主义）、建构理解（建构主义），还是管理心理努力（认知负荷）？它的制造者是否说出过这些假设？
- 整个领域贯穿着一个反复出现的缺口：话语上倡导建构主义，而人工智能的实现默认了操练–反馈的机制。你在哪里见过一个工具宣称支持深度学习，实际却只是强化表层反应？
- 同一个人工智能工具，在一种理论下看起来是成功，在另一种理论下是失败——虚高的作业分数，在行为主义下被读作学习，在建构主义下却被读作未能建立持久理解。评判学生是否真的学到了，哪一种透镜更公平？
- 因为每个人工智能辅导系统都嵌着一套理论——无论其设计者是否明言——"它起作用吗？"可能是错误的问题。考虑到一个教育人工智能可能体现的理论，更好的问题是什么？
- 生成式人工智能正促使教育者考虑新的理论——例如把学习当作人与人工智能之间迭代的共同建构，或把人工智能当作贯穿一生的认知伙伴。人工智能的兴起真的需要新的学习理论吗，还是现有的理论仍然够用？
- 学习增益的[[educational-measurement|测量]]本身是"负载理论的"：建立在一种理论上的工具，可能捕捉不到另一种理论所预测的增益。两位理论立场不同的研究者，会如何看着同一份数据，对某个人工智能工具是否奏效得出相反的结论？

## 引言

学习理论是人工智能教育背后教学假设的总括概念。它们处于该领域的核心，因为每个人工智能辅导系统、自适应系统和反馈工具都嵌着关于人如何学习的假设，无论设计者是否明言。每种理论都有自己的文献，而它们合在一起构成评估人工智能设计与效果的概念透镜。检验这些框架的研究领域则另有归属：[[learning-sciences|学习科学]]通过实验、课堂试验与[[design-based-research|设计型研究]]实证地研究学习，并把理论当作有待确认或证伪的东西，而理论文献陈述的是框架本身。单数的"learning science"指的就是这条理论线索。

## 学习理论的全景

若干学习理论家族在人工智能教育研究中反复出现，各有其概念：

- **经典学习理论。**[[behaviorism|行为主义]]（学习即通过强化与操练练习产生的可观察行为改变）与[[constructivist|建构主义]]（学习即主动的知识建构）是在人工智能研究中出现最频繁的两个极点。该领域频繁呈现"名义上是建构主义、实践上是行为主义"的缺口：话语倡导建构，而人工智能实现默认了操练–反馈的机制。（[[ai-vocational-education-training-review|Deutscher 等，2026]]）[[cognitive-psychology|认知主义]]是第三个经典极点——学习即内部心理表征的改变——也是对人工智能教育（AIED）标志性贡献（[[knowledge-tracing|知识追踪]]、[[cognitive-diagnosis|认知诊断]]、[[student-modeling|学习者建模与自适应教学]]、[[intelligent-tutoring|智能辅导]]）负有最大责任的理论。
- **社会文化与发展理论。**[[sociocultural-learning|社会文化学习]]主张学习与发展经由社会参与产生，并由文化工具与更有知识的他人中介——横跨[[sociocultural-learning|最近发展区]]、[[scaffolding|脚手架]]、学徒制、实践共同体与[[distributed-cognition|分布式认知]]。在人工智能时代，[[generative-ai|生成式人工智能]]日益被框定为一个*中介代理*（mediational agent），它既中介活动，又对互动生成依情境而变的贡献。（[[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等，2026]]）
- **认知与认知架构。**[[cognitive-psychology|认知心理学 / 认知主义]]是这一家族的总括：认知负荷理论（工作记忆的限度如何塑造教学）、双过程理论（快速直觉对缓慢审慎的加工）与[[metacognition|元认知]]（监控并调节自己的学习）解释了人工智能工具所启用或绕过的*内部*机制。
- **动机与自主性。**[[self-determination-theory|自我决定理论]]（自主、胜任、关联）、[[self-efficacy|自我效能]]（对自己能力的信心）、[[self-regulated-learning|自我调节学习]]（目标设定、监控与调整）与[[motivation|动机]]解释了[[learners|学习者]]为何以某种方式与人工智能投入。
- **学习情境与活动。**[[experiential-learning|体验式学习]]、[[active-learning|主动学习]]、[[project-based-learning|基于项目的学习（Project-Based learning）]]、[[collaborative-learning|协作学习]]、[[transfer-of-learning|学习迁移]]、[[desirable-difficulties|可取的困难]]与[[embodied-learning|具身学习]]描述了产生持久学习的那类活动与情境。

一项 2026 年对 163 项生成式人工智能研究的系统综述把文献映射到五种理论传统，发现建构主义与联结主义设计占主导，行为主义的强化设计则大体局限于小学阶段的自适应平台（[[saranya-pedagogical-practices-genai-learning-theories-2026|Saranya 与 Saravanan，2026]]）。其综述者是从研究所描述的做法中推断每一项研究的理论的，因为原始研究很少点明所用理论——这本身就是关于该领域如何报告理论的一项发现。

一旦智能体开始在不被要求的情况下行动，理论缺口就进一步扩大。[[raman-agentic-ai-design-logic-evidence-theory-2026|Raman 等人（2026）]]编码了 170 篇[[agentic-ai|智能体式人工智能]]教育论文，发现 153 篇（90.0%）不涉及任何学习理论，6 篇（3.5%）指名一种理论，164 篇（96.5%）除浅层提及之外没有任何整合。核心框架几乎缺席：[[cognitive-load-theory|认知负荷]]只在一篇论文中出现，而图式理论与[[sociocultural-learning|社会文化理论]]一篇都没有——尽管这三者都直接关乎一个智能体应如何安排节奏、组织结构并中介教学。该综述提出支架预期、自主性负荷与分布式自主，作为把既有框架扩展到会主动发起行动的智能体之上的构念。

## 学习理论与学习增益

学习理论最终由其结果来评价，而[[learning-gains|学习增益]]正是理论遇上证据之处。每种理论对*什么算作*学习、以及如何测量它，都有不同的预测：行为主义预测在操练–反馈任务上的可观察表现增益；建构主义预测可迁移到新问题的更深理解；社会文化理论预测参与与中介式[[problem-solving|问题解决]]上的增益；而认知负荷理论预测只有教学尊重工作记忆限度时才有增益。因此，测量选择决定了评价能够确认哪一种理论的预测。在人工智能时代，人工智能辅助的表现与无辅助[[learning-gains|学习增益]]之间的显著分歧（参见[[generative-ai-reduced-study-time-math|Rismanchian 等（2026）]]、[[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg 等（2026）*]]）可以通过这一透镜来读：行为主义的读法把虚高的作业分数视为成功，而聚焦持久理解的建构主义读法，把同样的证据视为学习的失败。

**汇总证据是正面的，而它测量的构念比各理论更窄。** 一项对 53 项研究的 PRISMA [[meta-analysis-systematic-review|元分析]]给出 GenAI 辅助在学业成就上 g = 0.40、在[[critical-thinking|高阶思维]]上 0.72、在[[writing-education|写作]]上 0.76、在动机上 0.81，其中 GenAI 反馈是最大的机制，g = 1.27（[[genai-educational-outcomes-meta-analysis|Dong（2026）]]）。这些都是纳入研究所选用的工具上的增益，因此它们了结了行为主义或认知主义意义上"它有效"的问题，却让建构主义关于持久、可迁移理解的预测仍未被检验。国家子组也出现分歧，从中国的 g = 0.71 到土耳其不显著的 g = 0.01，因此汇总估计是一个要在本地检验的平均值，而不是工具本身的属性。

## 学习理论为何对人工智能教育重要

学习理论之所以重要，有三个理由：

- **它们预测人工智能的效果。**一个人工智能工具改善还是损害学习，取决于它激活了哪一种机制。一个直接给出答案的辅导系统，在建构主义透镜下有害（它绕过了建构），在行为主义下是中性的（它强化），并引发认知负荷上的担忧（它卸载而非建构）。[[cognitive-offloading|认知卸载]]与[[cognitive-offloading|过度依赖]]捕捉了这件事的风险一侧。
- **它们暴露了理论–实践的缺口。**实证工作反复发现，人工智能实现所体现的理论与话语所宣称的不同——最显著的是建构主义的言辞配上行为主义的操练–练习机制。（[[ai-vocational-education-training-review|Deutscher 等，2026]]）因此评价人工智能，需要问一个系统实际体现了*哪一种*理论，而不只是它是否"起作用"。
- **它们正在被积极地重思。**生成式人工智能正[[prompt-engineering|促使]]教育者重审经典理论是否够用。[[generativism-learning-theory|生成论（Generativism）]]提出，人工智能时代的学习日益经由人类学习者与人工智能系统之间的迭代共同建构而发生，是对经典四种（行为主义、认知主义、建构主义、联结主义）的扩展而非取代。（[[generativism-learning-theory|Li 等，2026]]）

## 近期人工智能教育工作提出的新理论方向

近期的理论工作朝几个方向扩展了经典线索，每一个都把人–人工智能关系重新置于中心，而不是把人工智能当作中性工具：

- **人–人工智能共同[[regulation|教育中的人工智能监管]]。**一个发展性框架把人工智能定位为**认知伙伴**而非外部工具，它在整个一生中共同调节思维、学习与自我控制。（[[ai-cognitive-partner-co-regulation-learning|S (2026)]]）它借助[[executive-function|执行功能]]、[[metacognition|元认知]]、分布式认知与社会文化发展，赋予人工智能四种角色——支架、元认知支持、外部记忆 / [[cognitive-offloading|认知外包]]系统与决策伙伴——该框架从童年中期往后最为相关。
- **集合认知（Ensemble Cognition）。**一个[[philosophy-of-ai-in-education|哲学]]框架把思维重新概念化为从人与人工代理之间的动态互动中涌现，而非只居于个体心智之中。（[[ensemble-cognition-philosophy-ai-education|Jho 等，2026]]）它挑战"意识范式"（自主性、意识与稳定性的假设），并阐明五个特征——分布式能动性、动态中心性、认知编排、多表征整合与依情境切换——同时把人工智能的**功能能动性**与道德责任区分开来。
- **[[self-directed-learning|自主]]成长 / A2PL。**[[self-directed-learning|自主学习]]的一个扩展，把生成式人工智能与[[learning-analytics|学习分析]]结合起来培养**自主成长**，并通过"学习者潜力模型"（Aspire to Potentials for Learners，A2PL）付诸操作。（[[self-directed-growth-generative-ai-learning-analytics|Mao，2025]]）它把学习者的抱负（人本主义）、复杂思维（建构主义）与[[self-assessment|自我评估]]（实用主义）重构成单一胜任力，把 GAI 定位为非规定性的协作支架，而非内容提供者。
- **欺骗性过度泛化。**[[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 与 Stamper（2026）]]扩展了 ACT-R / 知识–学习–教学（Knowledge-Learning-Instruction）传统，理论化了"观察到的正确性掩盖不完全的条件性理解"发生在何时。学习者编译出一个过度泛化的产生式规则，遗漏了某条应用约束，却仍然表现正确——这种失败模式，自适应掌握系统、乃至传统教学，都可能错过，除非它们检验*何时应当克制*某个行动。
- **可执行的 KLI 理论。**[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 与 Carvalho（2025）]]把知识–学习–教学框架扎根于一个可执行的计算模型（带 ACT-R 式记忆机制的学徒学习者框架），它复现了人类数据中的一个交叉交互：纯练习有助于逐字事实记忆（通过延迟遗忘），而范例整合练习有助于可泛化技能的归纳。由于 KLI 把常量（事实）知识系于记忆过程、把变量（技能）知识系于归纳，其结果是一个被预测的内容–处理交互，而非"测试与范例建议"之间的矛盾——而该模型只在有记忆机制在场时才成功，这证明了练习与范例扮演着各不相同、互补的角色。
- **具身性作为对人工智能范式的本体论挑战。**[[videla-embodied-ai-education-choreography|Videla、Penny 与 Ross（2026）]]论证，一道本体论的鸿沟把具身的、生成（enactive）的认知与人工智能所体现的表征性语汇分离开来，因此人工智能应当被移出认识中心的位置，而非被当作中性工具对待。

## 理论之间如何关联

学习理论不被当作抽象哲学，而是每一个都扎根于使用它的"人工智能教育"研究之中。[[constructivist|建构主义]]与[[behaviorism|行为主义]]页面记录了人工智能设计如何体现（或背叛）每一种理论；认知负荷理论、[[self-regulated-learning|自我调节学习]]、[[metacognition|元认知]]与[[transfer-of-learning|学习迁移]]把理论连接到具体的人工智能机制与结果。这镜像了其他总括领域（如[[feedback|反馈]]与[[assessment|评估]]）的处理方式——一个由相互作用的概念构成的连贯系统，而非彼此孤立的页面。边界值得点明：[[learning-environments-as-systems|作为系统的学习环境]]并不是一种学习理论。它不对学习者内部发生什么作出主张；它把环境当作一个多层级系统，并追问干预与测量应如何安置于其中。

## 学习理论与"关于人工智能的教育"

学习理论也作为内容出现在[[ai-literacy|人工智能素养]]课程中：学习者研究行为主义、认知主义、建构主义与联结主义，以理解他们所使用工具背后的[[pedagogy|教学]]假设。（[[generativism-learning-theory|Li 等，2026]]）教这条线索，使学生（和教育者）获得批判某个人工智能产品为何如此建构的语汇——以及它的机制是否服务于眼前的学习目标。

- **中介代理。**Warschauer、Tate 与 Ritchie（2026）论证，生成式人工智能打破了社会文化中"中介手段"与"社会互动"的区分，提出*中介代理*——一个既中介行动、又生成依情境而变且不承担问责之贡献的系统，占据工具与社会伙伴之间的混合空间。这产生五种以人为本的参与习惯：人类认知的优先性、有目的的[[student-engagement|投入]]、监督性能动性、认识上的警觉与反思性自我调节。（[[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等，2026]]）

## 为人工智能时代提出的理论

与经典家族并列，还有一批理论专门论述"与人工智能系统一起学习"，它们承载着旧理论未加展开的设计意涵。[[yan-agentivism-learning-theory-ai-2026|能动主义（Agentivism，Yan 与 Gašević，2026）]]是一个中层例子。它把学习定义为人类能力的持久增长，而非任务的顺利完成，并命名了四种机制：被委托的能动性、认识上的监控与验证、重构性内化，以及在支持减少时的迁移。它还陈述了六个可检验的命题，其中之一是：那种保留了学习者对问题框定、标准设定与论证之责任的人工智能支持，比直接交付答案的支持产生更强的学习。

[[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed（2026）]]的**教学共生（Pedagogical Symbiosis）**提出了一个更强的本体论主张：学习者是一个*后人类*实体，其认知是混合的而非工具辅助的，由四条原则组织：认知卸载与增强、认识上的共同建构、元认知共生与动态身份形成；它以一份共生作品集[[rubrics|量规]]和一种"认知编舞者"[[teacher-role|教师角色]]付诸操作；它明确未被检验。

## 实践启示

**对于教师**

- 按你需要理论做的事来选择理论：解释学习如何发生、描述学习者状态，或解释某种实践为何传播。用错层次，是把正确的变量对照错误的预测来测量。
- 明确陈述结果测量所承诺的理论，因为被夸大的作业分数在行为主义下读作成功，在建构主义下从同一份数据读作失败。
- 当一个框架无法预测不同配置之间的差异时，它无法在你的场景中被检验，也帮不了你决策。

**对于开发者**

- 公布你的系统所体现的理论，以及能证伪它的预测；没有可证伪差异的“以建构主义为基础”，是没有内容的主张。

**对于研究者**

- 为理论之间的裁定而设计，而不是为框架的积累而设计。成熟表现为相互竞争的预测被解决，而不是词汇量的增长。

## 常见误解

**“有一种学习理论是正确的，因此理论选择只是品味问题。”** 各理论对什么算证据提出了不同主张，因此同一份数据可以支持相反的结论。最清楚的例子：被夸大的作业分数，在**行为主义**下读作学习，在**建构主义**下读作未能建立持久理解。于是理论选择决定了某项干预是否成功，这使它成为测量决策，而非风格偏好。

**“支持深度学习的工具在任何框架下都会看起来像深度学习。”** 它会在一套框架下看起来像成功，在另一套下像失败，如上所述。这也是为什么该领域的结果测量需要针对一个明确陈述的理论来论证，而不是像中性物一样借用。

**“理论越多，领域就被理解得越好。”** 没有裁定的积累是进步的反面。为 AI 时代提出的理论，增殖快于它们被检验的速度；成熟的标志是相互竞争的预测被解决，这需要能区分它们的设计，而不是能容纳它们的目录。

**“关于 AI 的教育与教育中的 AI，在理论上是同一件事。”** 它们取材于不同的脉络：一个问学习者如何把 AI 理解为一门学科，另一个问 AI 如何改变学习发生的方式。把两者混同，会产生混淆两个不同证据基础的文献综述，对两者都报告不出连贯的图景。

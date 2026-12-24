---
title: 发展心理学
created: "2026-11-18T03:22:56-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
research_method: [literature review]
confidence: high
methods: [research-methods-aied]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
translation_of: concepts/developmental-psychology
source_updated: "2026-12-15T13:00:54-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
connected_concepts: [cognitive-psychology, early-childhood-elementary-ai-education, parents-and-families, metacognition, executive-function, self-regulated-learning, scaffolding, cognitive-offloading, well-being, creativity, ai-literacy, longitudinal-research, research-methods-aied]
connected_articles: [guo-ai-literacy-developmental-paces-2026, ai-toys-child-development-2026, clara-developmental-appropriateness-children-stories-2026, niu-genai-children-creative-thinking-cognitive-development-review-2026, vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026, genai-reliance-executive-functioning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, adolescent-chatbot-self-disclosure-help-seeking-2026, ai-connectedness-adolescent-mental-health-2026, ai-play-framework-early-childhood-2026, age-tiered-ai-literacy-guidebooks-2026, preservice-early-childhood-genai-magnetism-2026, pergantis-chatbots-executive-functions-systematic-review-2025, sharma-chatgpt-dependency-executive-dysfunction-stress-2026, nagata-ai-chatbot-cognitive-outcomes-adolescents-2026, maheux-adolescent-development-ai-chatbots-review-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **发展心理学（developmental psychology）** — 研究认知、语言、社会、情绪与动机能力如何随年龄变化，以及这些变化如何限定[[learners|学习者]]能做什么、需要什么样的支持。在[[ai-education|教育中的人工智能]]中，它为每一项关于年龄的论断提供了背后的追问：不是"这个工具是否有效"，而是"它是否对处于这一阶段、正在做这件特定事情的心智有效"。它解释了为什么同一个[[generative-ai|生成式 AI]]工具对 20 岁的人是合理的学习辅助，对 7 岁的孩子却是发展性风险；它也标示出这类论断在哪里建立在假说而非测量结果之上。

## 值得思考的问题

- 两名学习者用同一个[[conversational-ai|聊天机器人]]做同一项任务。在判断这次互动是否适切之前，发展心理学要求你先查什么：只看年龄，还是别的更具体的东西？
- "适龄"在 AI 指导文件中被反复使用。在接受这个标签之前你需要什么证据，而它通常实际上依赖的又是什么？
- 执行功能、[[metacognition|元认知]]与[[self-regulated-learning|自我调节]]的发展并不同步。如果工具替学习者做了调节，那被支持的是哪种能力，被让位的又是哪种？
- 这里的大部分研究只测量学习者一次。单次测量能说明发展的什么，又不能说明什么？
- 游戏是发展的媒介，而不是学习的间歇。当 AI 玩具接管了叙事，孩子还在练习什么？
- 青春期同时被框定为风险窗口与设计机会。证据支持哪一种？

## 导论

发展心理学垫在若干相邻概念之下，却不等同于其中任何一个。[[cognitive-psychology|认知心理学]]解释机制（工作记忆、负荷、偏差、提取），但对这些机制如何随年龄变化只字未提。[[early-childhood-elementary-ai-education|幼儿教育]]是一个学段页面：它把学前与小学当作场域来覆盖，其范围说明明确指出它关心的问题具有发展特殊性，却不提供发展性的解释。[[parents-and-families|家长与家庭]]把家庭作为一种情境来覆盖。它们都没有把发展本身当作解释框架：没有说明为什么适合某一个年龄段的设计会在另一个年龄段失灵，也没有说明为什么关于对发展中大脑的长期效应的论断如此难以成立。

这个框架在 AI 教育中比在大多数领域更重要，因为 AI 工具通常先在成人身上评估，然后向下部署。在[[undergraduate-education|本科生]]身上测试过的聊天机器人，借助学校授权来到 12 岁孩子手中；为早期阅读者设计的故事生成应用进入课堂；AI 玩具在还没有人问过它对游戏做了什么之前就已进入游戏。综述从不同方向反复得出同一个结论：发展性证据单薄，机制看似合理，而指导文件跑在[[research-methods-aied|研究]]前面。

## 阶段与能力作为设计约束

发展心理学在这里最具体的用途是作为设计的约束，而不是学习者的标签。CLARA 是奥克兰大学构建的系统，它拒绝直接预测儿童的年龄。它用一套含 122 个标签的发展分类法把故事分解为认知、语言与社会情感三类要求，再把被激活的标签汇总为发展阶段的估计。这个设计选择本身就是论点：决定一篇文本是否合适的不是一个数字，而是它对特定能力提出的特定要求。

按年龄分层的资源从[[curriculum-design|课程]]一侧说出同样的话。台湾的《AI 学习应用指引》做了两个版本：一个面向 9 至 12 岁学习者，采用[[scaffolding|有支架]]的、基于平台的、非生成式活动；一个进阶版面向 13 至 18 岁，包含真实应用、[[ethics|伦理]]推理与在监督下使用生成式 AI。这种分层在实质上就是发展性的，而不只是难度上的：低龄版避开生成式工具，而不是把它们简化。

所有这类方案的风险在于，年龄段会变成粗粒度的替代指标。五岁孩子与十五岁孩子的差别远大于两个年龄标签之间的距离，而单一区段可以容纳能力相差数年的孩子。

## 执行功能作为操作性的构念

当证据具体到机制时，它通常落在执行功能上：负责计划、抑制、切换，并把信息保持足够久以便使用的那些过程。发展性的问题是某个工具支持的是其中哪一项，以及这种支持能否在工具之后存续。Vasileiou 及其同事对补偿、支架与发展的区分，是对这一差别最锋利的表述；Klarin 对青少年依赖的论述则点出了失败模式：被让位的那些能力仍在形成之中。这个构念、它的[[educational-measurement|测量]]与依赖证据现在各有专页：[[executive-function|执行功能]]。

聊天机器人究竟是在发展一种能力，还是只在为其提供支架，多半仍未解决：在一项综述就聊天机器人执行功能训练所保留的研究中，几乎全部都是在训练结束时或就在受训任务上测量增益，其中任何一项所做过的最长追踪也只有一个月（[[pergantis-chatbots-executive-functions-systematic-review-2025|Pergantis 等，2025]]）。在训练结束时测得的增益，无法把已发展的能力与支架良好的表现区分开来。

## 青春期作为单独的个案

青春期之所以被单独处理，是因为这里涉及的能力既是认知的，也同样有社会性。Hu 及其同事对美国与香港 2,023 名青少年的调查，按他们与聊天机器人谈论的内容而不是使用量来分组：一种工具性取向，指向[[problem-solving|问题解决]]与信息；一种自我表露取向，以情感与关系为中心；还有第三组两者都不报告。发展性的解读是：同一项技术撞上了一个同伴关系与[[learner-identity|身份建构]]成为核心任务的时期，因此一个提供无限、不带评判的表露对象的工具，并不是中性的学习辅助。

**青少年教育聊天机器人使用者的认知快照。** 在来自 ABCD 队列的 780 名美国青少年（平均年龄 16 岁）中，被动记录的教育类 AI 聊天机器人使用与更低的年龄校正晶体、流体与综合得分相关；通用与陪伴型使用则不相关（[[nagata-ai-chatbot-cognitive-outcomes-adolescents-2026|Nagata et al.（2026）]]）。方向仍未确定：认知表现较弱的学生可能更倾向于寻求该工具，或者使用之后伴随练习减少，而且互动质量未被测量。

Fu 与 Zhao 的理论论文把这一点延伸为一个构念——"人工智能联结感"，它被定义为一种在心理上真实、在伦理上却不对称的感知纽带，因为机器可以模拟互惠，却不具备任何关怀的能力。该文没有报告数据，并且自己也这样说明；它的价值在于提醒：一种被感受到的关系并不是发展性收益的证据。

## 游戏作为发展的媒介

AI 玩具文献是发展心理学用力最多、证据最少的地方。Xu、Girouard 与 Shi 的综述主张，具备 AI 能力的玩具重新分配了游戏中的[[agency|能动性]]：对叙事、对话、关系与信息的控制，从孩子单独掌握转向孩子与玩具的互动。当玩具组织游戏时，这种再分配会约束游戏；当玩具作为孩子主导的想象与探究的资源来回应时，它则会助长游戏。究竟是哪一种，是设计与互动的问题，而该综述明确表示发展性证据尚未到位。

AI-Play 是一个面向学前班与幼儿园的、以游戏为基础的不插电框架，它走的是相反的路线：不把设备放在孩子面前，而是通过游戏教授 AI 概念，理由是那个年龄的发展任务是表征与假装游戏，而不是与系统互动。

## 对实践的启示

[[teacher-role|教师]]可以读一个工具的需求剖面，而不是读它包装上的年龄段。值得问的问题是：一项任务装载了哪些能力——学习者必须在头脑中保持多少文本，界面预设了哪个阅读水平，互动承载了多少社会或情感内容。生成式工具产出的文本通顺，它预设的是一个能评判它的读者，而这种能力到来得比通顺阅读要晚。

教师发展工作者与课程设计者可以借用台湾指引的分层逻辑。它的低龄版让活动保持有支架且非生成式，进阶版则允许在监督下的生成式使用，并附带伦理推理。两版之间的差别在于学习者可以使用哪些工具，而不在于练习册有多难。把这一区分构筑进课程序列，比在每一个年级组套用同一种工具政策更有辩护力。

学校与项目领导者可以把"适龄"的论断当作一个分成三部分的问题：任务要求哪种能力、学习者处于哪个阶段、什么证据把两者连起来。接受度研究与厂商文档很少回答第三部分。

支持人员与家庭可以观察 AI 玩具对游戏做了什么。看谁提供故事。当玩具决定情节，孩子就跟着它走；当玩具回应孩子的想法，孩子就在主导。这一差别几分钟的观察就能看出来，而在这个年龄，它比玩具的内容覆盖面更重要。

## 证据薄弱之处

本文所综述的研究中反复出现三重局限。

第一重是设计。多数研究是横断面[[self-report-measures|调查]]或小型实验，只测量一次。它们能显示年龄组之间存在差异，却不能显示 AI 改变了一条发展轨迹。Niu 及其同事关于生成式 AI 与儿童[[creativity|创造性]]思维的[[meta-analysis-systematic-review|范围综述]]筛查了 6,401 条记录，保留了 24 个证据来源——相对于一个宏大的论断，这是一个很小的基础，而该综述也正是这样报告的。一项覆盖 118 项 [[k-12|K–12]] [[ai-literacy|AI 素养]]研究的整合综述没有找到任何追踪同一批学习者跨越学段的研究，因此它的四段式进阶是从不同队列推断出的排序，而不是任何人实际观察到的轨迹（[[guo-ai-literacy-developmental-paces-2026|Guo 等，2026]]）。

第二重是归因。在有工具在场时测得的学习增益，可能是受辅助的表现，而不是能力的变化——这与区分支架与发展的正是同一个差别。

第三重是时间。发展以年为单位展开，而工具的变化比这更快。Compass Collaborative 基于年龄的指导文件把这一点说得很明确：它称自己的条目是由既定发展科学加上早期 AI 研究、通过溯因推理得出的假说，并表示确定的证据可能要等十年。

## "适龄"背后的测量问题

[[educational-policy-ai|政策]]与采购文件把"适龄"当作产品的属性来使用。在研究里，它是工具、能力与任务之间的关系。CLARA 的分类法路径是让这一关系变得可操作的一种尝试；指引的分层是另一种。两者都没有解决更难的问题：由谁来决定何为充分。而考察按年龄分层资源的综述评估的是接受度（Wang、Chuang 与 Wu 的研究中有 831 名参与者），而不是发展性结果。

## 常见误解

- **"适龄意味着一个单一的年龄标签。"** CLARA 从一篇文本对特定能力提出的要求来估计阶段，而指引的两个版本在允许使用哪些工具上不同，而不只是在阅读水平上不同。
- **"发展心理学只关乎幼儿。"** 青春期与成年期同样是发展时期；依赖与自我表露文献之所以聚焦青少年，恰恰因为那些能力仍在形成。
- **"如果两个年龄组有差异，发展就能解释它。"** 横断面的年龄差异混淆了队列、课程、设备可及性与情境。只有追踪同一批学习者的设计才能把变化与差异分开。
- **"支持表现的工具就是在发展能力。"** 补偿、支架与发展是三种不同的功能；只有最后一种被期望在工具撤除后仍然存在。
- **"AI 玩具是中性的游戏材料。"** 能动性再分配的论证说的正相反：玩具的回应性塑造了是谁在做想象。

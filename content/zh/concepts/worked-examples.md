---
title: "解题示例"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_faqs: [when-should-an-ai-tutor-help]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
created: "2026-11-28T18:50:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: concepts/worked-examples
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **解题示例** —— [[learners|学习者]]先研究、再独立尝试同类问题的那种完全或部分解答的问题。其教学主张是：新手把工作记忆花在把题目陈述转化为解题路径上，而一个示例展示这条路径，于是努力用于理解它，而不是用于寻找它。这一主张主要适用于尚不具备相关[[prior-knowledge|先备知识]]的学习者，也主要适用于技能而非事实，这就是为什么解题示例作为一项被安排的脚手架，比作为教学的默认配置更有效。

## 值得思考的问题

- 当你在黑板上演示一个解法时，学生在那段时间里应该在做什么？如果你说不出这项活动是什么，他们学到的是什么？
- 解题示例帮助新手，却可能伤害已有先备知识的学生。在你做出选择之前，你如何知道某个学生属于哪一组？
- 一个解题示例移除了让[[problem-solving|问题解决]]变得费力的那种搜寻。这种移除何时有帮助，何时又拿走了学习？
- 学生常常更喜欢静态示例而非交互版本。这一偏好告诉你，他们把它用来做什么？
- 如果[[intelligent-tutoring|AI 导师]]能按需生成示例，是什么阻止它成为对每一次挣扎的默认回答？

## 引言

解题示例处在辅助与教学的交界处。在经典论述中，一个解法被拆成步骤，学习者研究这些步骤，目的是归纳出连接它们的规则。另一种选择是无指导的练习，学习者自己去寻找方法——对某些任务富有成效，对另一些则令人沮丧。

这一区分在 AI 支持的教学中比在教科书里更重要，因为导师可以在任何时刻为任何问题生成示例。这种可得性把一项被设计的脚手架变成了环境性的脚手架，而两者之间的差别正是学习结果被决定之处。

## 它们为何有效，以及对谁有效

机制关乎[[cognitive-psychology|注意]]。当学习者没有相关先备知识时，题目陈述加一张白纸会把注意消耗在程序选择上，留给理解结构的就很少了。示例提供了结构，于是同样的注意可以投入每一步为何成立。

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf 关于 GenAI 支持的实验]]清晰地显示了这一边界。支持降低了外在负荷，并最显著地提高了低专长学习者的无支持表现，而详细的指导对他们有帮助。对高专长学习者，同样的高指导却提高了外在负荷并降低了得分，因为指导已变成需要加工的材料，而不是可以借用的结构。这就是专长反转效应，也是任何想要在一个群体中统一示例的人最重要的一条告诫。

[[naim-bypass-offload-scaffold-llm-learning-2026|一项关于 LLM 中绕过、外包与脚手架路径的研究]]把同样的调节定位在先备知识上：同一份支持对一名学生是[[scaffolding|脚手架]]，对另一名则是绕过。[[llm-adaptive-programming-error-explanations-2026|关于编程中自适应错误解释的研究]]把设计后果明确化，把专长反转当作调整指导量的理由，而不是事先选定一个水平。

## 决定一个示例是否有用的那些告诫

**知识的类型决定比例。** [[rachatasumrit-example-problem-ratio-2026|一项操纵示例与问题配比的实验]]发现最优配比取决于内容：研究示例支持可迁移的技能学习，而练习测验支持逐字的事实学习，没有任何单一的示例与问题比例能同时适合两者。一门只定下一种安排的课程，是在为一种知识优化而忽视另一种。

**传递格式买到的是[[usability-research|可用性]]，不是学习。** [[hahn-ai-worked-examples-physics-undergraduate-2026|一项对静态解题示例、AI 脚本化解题示例与会话式智能示例的比较]]发现每种条件都有改善，而它们之间在学习上没有可靠差异。在四周后的追踪中，静态条件好于脚本条件，而获得自由选择的学生绝大多数使用了静态材料。会话版本在可用性上得分更高。因此，一个 AI 外壳必须在参与度或可得性上为自己辩护，而不是在学习上。

**示例可能挤走产生理解的努力。** 解题示例与[[desirable-difficulties|可取的困难]]同属一族，但指向相反：它刻意移除一种困难。[[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|关于数学中知觉脚手架的研究]]在实践中显示了这一张力：让题目变得可读的支持，也可能让它太容易思考。问题不在于是否搭脚手架，而在于脚手架把哪一种加工留给了学生。

**自适应安排优于固定配给。** [[adaptive-scaffolding-cognitive-engagement-its|一项比较自适应策略的智能辅导研究]]发现两种自适应策略都优于非[[adaptive-learning|自适应]]教学，而[[reinforcement-learning|强化学习]]策略在其大多数分配中选择引导式示例，却仍然优于固定序列。[[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]]从[[help-seeking|求助行为（Help-Seeking）]]一侧得出同样的结论：只在笼统问题上触发的自适应时机，避免了变成专长反转问题。OATutor在一个[[open-source|开源]]导师中显示了同样的原则：示例引导的练习是被排序的，而不是随处提供。

**解题示例不能替代对学习者自己尝试的反馈。** 示例文献关乎最初的获得。一旦学生在产出作品，问题就转向[[feedback|反馈]]对他们这次尝试说了什么，而一个正确解法的示例回答的是另一个问题。

## 与 AI 一起使用示例，而不过度搭脚手架

AI 支持课程中的实践风险在于，示例会成为对任何困难的第一反应。[[ai-particle-physics-education-redesign-2026|一次粒子物理课程重构]]把示例嵌入一个由先备准备、解题示例、反馈与巩固组成的序列，这正是证据所支持的模式：示例置于练习之前，并随胜任力增长而撤除。

两条设计规则由上列研究得出。第一，把示例绑定到所学的知识上——技能用示例，事实用练习与提取。第二，把撤除做成一条可见的规则，而不是一次判断，这样不再需要示例的学生不会继续收到它。

更难的一条规则关乎时机。尚未尝试过的学生不知道在示例中该看什么，而已经进行过生产性挣扎的学生则准备好去看结构。把示例放在一次尝试之后——即使是一次不成功的尝试——保住了示例本要照亮的[[desirable-difficulties|生产性挣扎]]。

获得一个[[generative-ai|生成式求解器]]，与呈现一个静态示例是不同的设计问题。[[chiappe-productive-cognitive-latency-2026|Chiappe、Ortega González 与 Dans Álvarez de Sotomayor（2026）]]提出*生产性认知延迟*：在系统解决问题之前，一项具有形成性价值的操作仍必须由学习者完成的受调节的间隔。他们命名的悖论正是支配示例使用的同一种不对称：知识更多的学习者能更好地评估辅助，因此未受调节的可得性会扩大它本应缩小的差距。他们的规则是，这一间隔应被设计，而不是交给一个固定的延迟。

## 实践启示

- **把示例放在练习之前，而不是代替练习。** 研究一个已解案例，然后独立尝试一个类似的，再作比较。学习正是在比较中被巩固的。
- **让示例匹配先备知识。** 具备相关背景的学生收益更少，甚至可能退步；让他们先尝试，把示例当作参考来查阅。
- **程序用示例，事实用练习。** 一门课程通行的单一示例与问题比例，对其一半内容都将是错的。
- **不要指望 AI 递送的示例教得更多。** 它可能更可用、更可得；学习方面的证据并未显示它优于一个制作良好的静态示例。
- **把挣扎保留在演示之前。** 在任何尝试之前给出的示例，移除了让随后的解释变得有意义的搜寻。

## 常见误解

- **“更多解题示例意味着更多支持。”** 超过学习者已具备结构的那一点之后，示例增加的是需要加工的材料，而不是可以借用的结构，而专长更高的学生用它会表现更差。
- **“会话式示例一定比印刷示例教得更多。”** 在比较中变动的是可用性与偏好，学习没有变化，而学生在有选择时选了静态版本。
- **“解题示例与生产性挣扎是对立的，所以只能选一个。”** 它们是有序的：挣扎让示例变得可读，示例让下一次挣扎富有成效。
- **“示例是安全的默认选项，因为它不会伤害任何人。”** 它会，对已经具备该知识的学习者会；它也可能悄悄取代事实所需的[[retrieval-spacing-interleaving|提取练习]]。

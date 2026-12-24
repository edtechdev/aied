---
title: 信任校准
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy, cognitive-offloading, human-ai-collaboration]
pedagogy: [metacognition]
ethics: [hallucination-risk, trust-calibration]
audience: [learners]
confidence: high
connected_faqs: [addressing-common-misconceptions-ai-education, reducing-over-reliance, verify-ai-output, study-with-ai]
translation_of: concepts/trust-calibration
source_updated: "2026-12-18T10:30:00-05:00"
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
connected_concepts: [automation-bias, explainable-ai, ai-literacy, cognitive-offloading, hallucination-risk, metacognition, self-regulated-learning, human-ai-collaboration, misconceptions, reducing-ai-misuse, pedagogical-safety, self-report-measures, ai-misuse-learning-harm, cognitive-surrender]
connected_articles: [abramson-trust-interaction-design-ai-enabled-systems-review-2026, agentic-literacy-debt, ai-advice-suppresses-ikt-suspension-2026, ai-overreliance-complex-adaptive-system-2026, ai-partner-science-epistemic-vigilance, bego-course-guided-chatgpt-trust-attitudes-2026, bounded-reliance-ai-writing-feedback-2026, calibrating-trustworthiness-llm-education-2026, children-design-trustworthy-ai-chatbots-2026, children-verification-ai-suggestions-game-2026, dai-perceived-ai-intelligence-wellbeing-2026, du-yuan-epistemic-dependence-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, fouad-bentley-trust-utility-gap-physics-2026, gpt4-handwritten-math-exam-grading-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, hu-psychological-predictors-continued-chatgpt-use-2026, humble-prompt-injection-ai-grading-red-team-2026, icet-ml-education-trust-2026, jacobs-young-learners-multimodal-genai-scratch-2026, kenzhebayeva-ai-role-rotation-pedagogical-model-2026, kim-overtrust-ai-literacy-2026, lau-critical-thinking-ai-use-scale-2026, li-explainable-trustworthy-llm-teacher-assessment-2025, llm-fallacy-misattribution, nazaretsky-trust-instrument-ai-edtech-2025, pearls-epistemic-verification-2026, ren-metacognitive-awareness-genai-reliance-2026, shi-human-ai-complementarity-safety-2026, student-llm-use-ai-question-difficulty-data-science-2026, student-perspectives-ai-writing-grading-2026, student-reception-genai-analogies-computing-2026, trust-ai-assistants-consistently-wrong-2026, trust-calibration-chatbots-design-problem-2026, trust-calibration-genai-collaborative-regulation-2026, trust-reliance-ai-education-2026, tuo-armada-multi-agent-debate-overreliance-2026, wang-trust-profiles-thesis-writing-anxiety-2026, xai-teachers-trust-edtech-recommendations-2026, xia-curiosity-ai-trust-dependence-2026, yang-ai-advice-agreement-trust-self-efficacy-pe-2026, trust-reliance-overreliance-experiment-2024, vals-ai-teen-conversation-safety-2026, kimura-verbatim-ai-output-submission-2026, balazs-trust-ai-news-evaluation-signal-detection-2026, astobiza-child-believe-framed-artificial-informant-2026, chen-navigating-feedback-translation-training-text-2026, sahandi-ai-literacy-risk-epistemic-trust-companionship-2026]
---
*本页是英文页面的机器翻译，尚未经母语者审校。*

> **信任校准** —— 一种元认知能力，使自己对某个 AI 系统在特定情境下实际可靠性的信心与之对齐，知道何时该信任、何时该质疑它的输出。信任校准是 [[cognitive-offloading|过度依赖]]的直接解药：它是一种让信任与证据匹配、而非与 AI 那种自信的流畅度匹配的技能。

## 值得思考的问题

- 你是否曾经接受过一个听起来自信而合理的 AI 回答，后来却发现它是错的？当时是呈现方式（而非内容）的哪一点赢得了你的信任？
- 多数人以为风险在于过度信任 AI。但相反的错误同样让学习付出代价：拒绝一个确实有效的工具，本身就是一种校准失败。你倾向于接受还是回避 AI 输出？而这个默认选择又可能让你错过什么？
- 一个流畅、自信的 AI 回答"读起来就可信，无论它是否真的可信"。在继续阅读之前，你会用什么标准来判断一个听起来自信的输出是否真的值得信任——而这些标准在一个你一无所知、又高风险的冷门话题上还站得住吗？
- 校准取决于情境：在错误代价高的地方多验证，在错误无害的地方少验证。在你自己的工作或学习中，答错的代价在哪里最高？你会如何据此调整验证的投入？
- [[research-methods-aied|研究]]把信任建模为不仅受个体判断塑造，也受你的社会环境——同伴与网络的行为——所塑造。回想一次同学、同事或线上社群让你相信某个 AI（不）可靠的经历。你当时是基于证据校准，还是基于那个社会信号？
- 一项发现：告诉学生一个 [[intelligent-tutoring|AI 辅导工具]]可能会犯错，实际上增加了他们对它的使用。为什么被警告"会犯错"反而可能让人*更*愿意参与？这又对"诚实地说明 AI 的局限"应如何影响你自己使用这些工具，有何启示？

## 引言

[[llm|语言模型]]流畅而自信的文字，读起来就是可信的，无论事实是否如此。信任校准正是对这种错觉的制衡——即 [[ai-ed-evaluation|评估 AI]] 输出的可验证性与任务的风险，而不是凭其呈现的分量就接受它。由于信任通常是通过询问来测量的，校准的主张也就继承了 [[self-report-measures|自我报告测量]] 的局限——报告出来的信任与被观察到的验证行为可能出现分歧，正如 [[fouad-bentley-trust-utility-gap-physics-2026|一项物理学研究]]所发现的那样。

工具开发正开始直接回应这一[[educational-measurement|测量]]缺口：[[nazaretsky-trust-instrument-ai-edtech-2025|Nazaretsky et al.（2025）]] 验证了一份四因素量表（感知有用性、障碍、就绪度与信任，共 21 个条目、665 名学生），其关键动作是把工具被感知到的可信赖性与信任它的那个学生的倾向区分开来，从而使有用性与障碍可以与"愿意信任"分开计分。他们的结构模型把信任置于感知有用性的上游，而不是像 [[technology-acceptance-model|技术接受模型]] 通常解读采纳时那样置于下游；而两个均值也朝着校准所关心的方向分化——信任（3.31）低于有用性（3.62）。

### 为什么信任需要被校准

未经校准的信任有两种形态。**过度信任**（不做验证就接受 AI 输出）产生了 [[cognitive-offloading|过度依赖]]与 [[cognitive-offloading|认知卸载]] 研究所记录的那种不加批判的接受，并放大了自信出错的 [[hallucination-risk|幻觉风险]]。**信任不足**（完全回避 AI）则放弃了正当的收益。两者同根同源：信任建立在表象而非证据之上。关于 [[misconceptions|常见误解]] 的研究表明，学生常常默认过度信任，因为他们假定"听起来对"的 AI 就是对的。

更高的信任并不能换来更好的判断：在 432 名使用准确与故意误导性 AI 建议求解 Python 问题的本科生中，更高的信任预测了*更低*的恰当依赖（r = -.42），学生接受了 86.03% 的误导性建议，且该关系受 [[ai-literacy|AI 素养]]与认知需求所调节（[[trust-reliance-ai-education-2026|Pitts、Rani 与 Mildort（2026）]]）。

校准还有单轮测量所遗漏的时间形态。在 [[vals-ai-teen-conversation-safety-2026|Vals AI（2026）对 648 段模拟青少年对话的评估]]中，178 段失败的对话里有 111 段仍包含一次正确而及早地转介给医生或可信成年人的建议。不安全的回答在回复中位数五轮之后才到来。因此，只抽样一次交流的评分者或读者，无法把一个校准良好的模型与一个一路顺从、最终越过边界的模型区分开来。

判断的顺序与习惯同样重要。在一项有 416 名评分者评判 3,957 个条目的安全监督实验中，在人类记录答案之前先展示模型候选，使评分者在模型答错的条目上的准确率从 36.7% 降到 20.6%，而在模型答对的条目上准确率上升了 7.3 个百分点（[[shi-human-ai-complementarity-safety-2026|Shi 等，2026]]）。读完答案之后才做的验证，核查的是同意与否，而不是正确与否。

### 校准如何起作用

- **验证习惯：** 把 AI 的说法与一手来源核对，遵循"AI 提议，你验证"的规则，而不是接受听起来合理的输出。
- **基于风险的验证协议：** [[pearls-epistemic-verification-2026|Wang（2026）]] 规定了六个相互依存的维度来检视——过程、证据、访问、可复现性、合法性与来源——并把验证导向那些处于核心、令人意外、含数字或难以逆转的说法，从而使投入与出错的代价挂钩，而非与回答的流畅度挂钩。
- **情境意识：** 认识到 [[trust|可信赖性]]因任务而异——一个模型大量见过的成熟话题，比一个冷门、高风险或快速变化的话题更安全。
- **风险调整：** 在错误代价高的地方（提交的作业、医疗或法律主张）施加更多审视，在错误无害的地方少一些。
- **元认知监控：** 追踪自己何时、为何会过度信任，这把校准与 [[metacognition|元认知]] 和 [[self-regulated-learning|自我调节学习]] 联系起来。
- 校准也要算成本。在七次访谈与 331 条自由文本评论中，学生把核查计入任务成本，而不是在输出抵达之后才判断出错的风险。AI 在结果能被快速核查的地方赢得了位置：参考文献格式、语法修正、编译错误。一名学生完全弃用了该工具，说她无法判断它的信息是否属实。当核查的代价与任务本身相当，省下的时间就被抵消，工具也就闲置了。学生计价的是核查的成本，而非出错的成本，因此拒绝该工具是一个校准判断，而不是勇气的失败（[[hands-ai-or-nay-student-benefits-limitations-2026|Hands 等，2026]]）。
- **比较工具不等于核查。** 在 535 名日本大学生中，频繁比较不同 AI 工具的输出与提交未经编辑的 AI 输出具有独立关联，且进行过比较的信任型学生以 47.8% 的比例原文照交，而不信任且很少比较者为 13.8%（[[kimura-verbatim-ai-output-submission-2026|Kimura 与 Ishikawa，2026]]）。

### 依赖的界限究竟在哪里

校准研究通常把信任当作单一判断。[[bounded-reliance-ai-writing-feedback-2026|Serpil 与 Mor（2026）]] 表明，这一评估会分裂成若干约束力并不相等的维度。他们在访谈了 17 名使用 GROK 一个学期来获得写作反馈的英语作为外语的[[undergraduate-education|本科生]]后发现，被感知的*专业能力*很高——学生认可该工具在词汇、语法、结构与连贯性上的改进，并把其对修改建议的解释视为能力的证据。*可信赖性*（主要涉及他们的数据遭遇了什么）与*善意*（反馈被体验为没有人情味，有时还令人沮丧）仍然很低。依赖跟随的是弱维度而非强维度：学生授权该工具处理宽泛的语言反馈，而把个性化的、关系性的指导留给教师。这对校准的含义是：提升准确率并不会抬高使用的天花板；数据透明度与围绕工具的教学框架，本身就是校准干预。

建立反馈可信度的并非准确率，而是与智能体相关的社会感知：对于[[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等（2026）]]，被感知的能力直接抵达可信度，而被感知的亲和力只通过类人的[[empathy|共情]]起作用（SEM，230 名学生）。

[[du-yuan-epistemic-dependence-2026|Du 与 Yuan（2026）]] 用六个诊断标准——可争辩性、可恢复性、可迁移性、可追溯性、分布式责任与认识多元性——把*生产性依赖*与*有害依赖*区分开来，并把工具性协助（帮助产出输出）与承载判断的协助（提供据以评判输出的标准）区分开来，后者正是依赖变得具有教育后果的地方。

- **信任信念与依赖意愿分离为不同画像，而错配承担了代价。** 一项对 502 名撰写毕业论文的高年级学生的[[latent-profile-analysis|潜在剖面分析]]得出三组：53.0% 愿意依赖 GenAI，但对其质量的信念仅处于中等水平；28.1% 持有强信念，但意图仅处于中等水平（[[wang-trust-profiles-thesis-writing-anxiety-2026|Wang 等，2026]]）。写作焦虑在各画像间从 2.636 升至 2.931 再升至 3.237，在高信念组最高，而认知参与承载了低信任对比的 35.49%，[[student-engagement|行为参与]]则没有承载任何部分。该设计是横断面的，但这些画像排除了用单一信任分数来读出校准的可能：哪一项信念高，与它有多高同样重要。

- **学生可能把同伴智能体刻意的可错性读成故障。** 在 Copa 研究中，学生被告知该智能体可能出错，并被要求评估它的建议。当某条建议使他们的模型变差时，有几位学生断定智能体给出了错误信息，转而采用试错法，而不是重新审视推理。因此，一种通过扣住答案来保护认识能动性的设计，假定了这些学生在研究中尚不具备的校准技能，这对同伴智能体设计的约束强于对辅导智能体的约束（[[cohn-lc-rag-log-contextualized-retrieval-2025|Cohn 等，2025]]）。

- **校准需要的是核查，而非接触。** [[trust-ai-assistants-consistently-wrong-2026|Jones 等（2026）]]发现，一个在先前的每一次对话中都答错的模型，在没有反馈时仍说服了 48% 的参与者，而一旦反馈出现，对始终准确的模型的依赖为 21%。
- **扣留答案可以让信任与依赖朝不同方向移动。** 在一项针对 40 名[[graduate-education|研究生]]的前后测研究中，一个拒绝给出直接答案的[[socratic-method|苏格拉底式]]智能体提高了信任，而自报的依赖保持不变、感知易用性下降，作者把这解读为从基于便利的信任转向批判性的信任（[[sun-socratic-questioning-trust-reliance-2026|Sun 等，2026]]）。该设计是单组研究、没有对照，因此这种解耦是提示性的，而非因果性的。

### 校准作为一个设计问题

把校准失当纯粹当作使用者的缺陷——一个靠教人们去检查 AI 输出就能修好的问题——可能是一个范畴错误。[[trust-calibration-chatbots-design-problem-2026|Jaidka 与 Cai（2026）]] 论证说，透明性设计是*惰性*的：它们等待使用者去采取行动，而大多数人不会。在一项对 900 名美国成年人的被动追踪研究中，看到 AI 生成摘要的读者，只有 1% 的访问会点击其中引用的来源，点击任何结果链接的频率约为没看到摘要的读者的一半。调查证据在规模上显示出同样的缺口——在一项覆盖 159 个国家、81,000 人的研究中，不可靠是人们最常提到的对 AI 的担忧，而 47 个国家中超过 48,000 名受访者基本上每天使用 AI，即便他们说自己并不信任它。信任与依赖已经漂移，而论文把原因定位在表层线索上：流畅度、自信与速度取代了可验证性，于是信心与正确性脱钩。值得注意的是，机器署名反而可能抬高可信度——读者在摘要由 GPT 而非人类撰写时，把它评为更可信、更值得信任，主要是因为模型写得更简单。

其设计含义是一个二维的使用者类型学——验证 [[conversational-ai|聊天机器人]]输出的*能力*与这样做的*动机*——它预测了哪类使用者会在哪个方向上校准失当。作者把它与两类必须协同运作的干预配对：[[explainable-ai|可解释性]]设计（理由、引用、不确定性信号）使评估成为可能，以及参与机制使评估真正发生，再通过 Reason 的瑞士奶酪模型层叠为八项可检验的命题。[[ai-literacy|AI 素养]] 被定位为两者之下持久的层次，让使用者在类型学各单元之间移动。这种重新框定对教育很重要，因为它转移了责任：如果普通人群根本不点击透明的引用，那么仅仅让学生接触 AI 的解释并不能校准他们——该设计必须被设计得能迫使人去核查。

AI 自身的概率输出也能教会这项技能。在 300 名新手判断图像的任务中，一个所显示的概率与其自身准确率校准很差的模型，改善了人类后续的校准（从 .063 到 .041），而重新校准后的显示与仅给类别则没有改变任何东西（[[hegeman-miscalibrated-ai-human-calibration-2026|Hegeman et al.，2026]]）。

- **理由可以吸收矛盾的刺痛，却不使信任更校准。** 在四项情境实验中（N = 859），一条与体育教育者判断相冲突的 AI 推荐，把机器信任从 5.42 降到 4.31（d = 1.061）；提供理由把这一惩罚从 -0.811 缩小到 -0.182，尽管建议的准确率从未被确立（[[yang-ai-advice-agreement-trust-self-efficacy-pe-2026|Yang（2026）]]）。
- **一个能力标签会改变评价，却不改变回应本身。** 在一项被试间情境研究中（[[dai-perceived-ai-intelligence-wellbeing-2026|Dai，2026]]），884 名[[higher-ed|大学]]生在高智能或低智能的画像标签下看到同一个人工智能回答：高智能组对感知个性化的评分为 3.46 对 2.65，学业自我效能为 3.35 对 2.86，学业[[well-being|幸福感]]为 3.33 对 2.89，经由个性化与自我效能的序列关联为 0.089。由于回答从未改变，这一结果是标签效应，而不是关于更强系统的证据，它把画像文字与流畅度、来源标签并列，成为学习者据以校准的东西。

第三个杠杆作用于互动结构本身：把单一推荐替换为一场[[tuo-armada-multi-agent-debate-overreliance-2026|隐瞒其总体立场的多智能体辩论（Tuo 等，2026）]]，把 186 名参与者转向错误 AI 立场的损害性切换从 42–60.5% 降到 5.7–8.2%。这一杠杆是保护性的，而非纠正性的：一开始判断错误的参与者在只有 30.6% 和 24.7% 的试验中恢复了正确决策，低于二选一情境下的随机水平。

[[calibrating-trustworthiness-llm-education-2026|Coscia et al.（2026）]] 提供了一个确实推动了校准的设计杠杆：让评审者在比较 LLM 回应时看到共同设计的可信赖性标准，使评分者间一致性从 Krippendorff's alpha 0.3987 提升到 0.4931，尽管合并后的一致性仍低于 0.67，且额外的措施带来了额外开销。
对儿童来说，设计杠杆可能就是智能体自身的语域：在一项以 12 名 8–10 岁儿童为对象的游戏化探测中，[[children-verification-ai-suggestions-game-2026|Liu 等（2026）]]发现，伙伴式的措辞把他们引向直接质疑 AI，而工具式的措辞则把他们引向寻找证据。*设计*聊天机器人的儿童在另一种语域中显示出同一模式：在 115 名 8–18 岁的学习者中，年幼的学生设定了显著更高的置信度，还有些刻意建造了会给出错误答案、却仍被评为可信赖的机器人（[[children-design-trustworthy-ai-chatbots-2026|Ozturk 等（2026）]]）。一项有 23 名五、六年级学生的课堂测试在一个语音[[multimodal|多模态]]辅导工具中发现了同样的缺口：39.1% 认为它的答案总是正确的，只有 30.4% 抓住了它的错误，即使事先被告知它可能出错（[[jacobs-young-learners-multimodal-genai-scratch-2026|Jacobs 等（2026）]]）。

随着[[agentic-ai|自主智能体]]的出现，校准的对象发生了变化。[[agentic-literacy-debt|Nama（2026）]] 论证说，使用者变成了一个委托人，把权力授予了一个行为基本不被观察且不可逆转的系统，于是所需能力从"评判输出"转向"理解被授权了什么、监督它，并在伤害发生时归因问责"。

一旦 AI 触及评分或认证，来源就被当作一等要求：机构必须重建重大决策是如何做出的、谁持有确认它们的权力，而一个联盟区块链设计把教育事件、AI 输出、评分动作与证书锚定为防篡改的记录（[[large-language-models-teaching-learning-higher-ed|Li 等，2026]]）。

### 关联

信任校准是 [[ai-literacy|AI 素养]] 的核心，并与 [[reducing-ai-misuse|减少 AI 误用]] 并列作为一种技能型干预：当学生能判断 AI 的输出何时值得信任时，他们 [[ai-misuse-learning-harm|滥用]] AI 的情况就更少。它同时也是一个设计目标——[[pedagogical-safety|教学法安全]] 与透明性工具旨在让 AI 的可靠性变得可读，使 [[learners|学习者]] 能更准确地校准。当人工制品本身无从核查时，校准也可以被转移到别处。在 Sidorkin（2026）的研究生课程中，每周的阅读材料由 AI 生成，只有约 0.80% 的页面出现文内引用，而 837 个被记录的学生发言中只有约 2.7% 包含风险感知的举动（例如纠正 AI 的一个假设或要求一个可核查的例证）。调查评论中报告的有限信任，与 24 名受访者中有四人使用依赖语言、一人点名需要"[[teacher-role|教师]]监督"相伴出现。因此，一个无法审计的人工制品把验证的责任转移给任何能审计它的人，而该研究的设计回应是把这种监督制度化，而不是假定批判立场会自行出现。

- **过度依赖与校准作为群体过程（2026）：** 一个关于 AI 依赖的复杂适应系统模型表明，任务难度与 AI 质量为过度依赖和校准遗憾都设定了基线，而网络连通性与社会证明塑造了依赖是否会级联。这表明校准不仅是一种个体特质，也会被社会与信息环境所调节（[[ai-overreliance-complex-adaptive-system-2026|Biswas，2026]]）。
- **校准作为 ML 教育的明确目标（2026）：** [[icet-ml-education-trust-2026|ICE-T]] 论证说，对 AI 的恰当依赖本身就是 [[machine-learning|机器学习]]教育的一项被教授的结果。它整合了模态间的 [[transfer-of-learning|迁移]]（Bruner 的动作—图像—符号模式）、经由 Use-Modify-Create 进程的 [[computational-thinking|计算思维]]，以及解释性思维，为学习者提供校准信任、并同时对抗 [[cognitive-offloading|过度依赖]]与算法厌恶所需的表征模型与错误情境化——把 ML 教学定位为一种校准干预，而不只是技能训练。
- **[[discipline-specific-aied|领域特异]]的解释可以支持教师的校准（2025）：** 在一项使用 AI 推荐工具的在职 [[chemistry-education|化学]]教师被试内实验中，[[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al.（2025）]] 发现 [[explainable-ai|可解释性]]通过使系统表现更*可理解*而间接帮助教师校准信任，且用 [[curriculum-design|课程]]语言表达的领域驱动解释，比数据驱动的特征重要性解释更能显著提高习得的信任与接受度。然而仍有几位教师表示，在完全依赖该工具之前需要真实的课堂经验——这凸显了校准最终要通过 [[situated-learning|情境化]]的使用与实践来验证，而不是仅靠解释就被赋予。
- **[[personalized-learning|个性化]]并不会单调地移动信任；专业知识预测审计行为（2026）：** 在 [[student-reception-genai-analogies-computing-2026|Bernstein 与 Sibia（2026）]] 的研究中，对 [[generative-ai|GenAI]] 解释的信任在个性化之下并没有朝单一方向移动：一位参与者报告说更信任一个量身定制的类比并更少审视它，另一位则报告说恰恰因为它被重度个性化而更少信任。始终能预测审计行为的是领域专业知识，而非相关性——这支持了"校准后的依赖取决于学习者能带到核查中的知识，而非输出感觉有多亲切"这一观点，并支持把专业知识拆分为来源领域知识与目标领域知识。

- **条件性信任：反馈的有用性与评价权威（2026）：** [[student-perspectives-ai-writing-grading-2026|AlGhamdi（2026）]] 表明，当沙特的计算专业学生知道自己的写作分数由 ChatGPT 生成时，他们在接受 [[ai-feedback-quality|AI 反馈]]与把评分权让给 AI 之间划出一条清晰的界线——为表层修改接受前者，同时始终把评价权威保留给人类教师。这一"[[feedback|反馈]]有用性／评价权威"的区分，是 [[assessment|评估]] 情境中校准的一个具体案例：学生把信任与 AI 的*功能*（有用的反馈对有后果的评分）匹配，而不是整体地接受或拒绝它；而对 AI 参与的透明化似乎激活了这种更校准、更具批判性的立场。
- **一个先压制、后自相矛盾地发出警告的工具（2026）：** [[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）]] 用藏在学生提交内容里的指令对一个 [[automated-assessment|AI 评分]]工具做了红队测试。五次注入中有两次在没有可见警告的情况下把不及格的成绩抬高（成功率 100% 与 94%），文档正文中一处白色文字的注入在全部九次迭代中都失败了——而工具没有告诉使用者它捕获了什么，而是静默地禁用了聊天。最刺眼的案例是一份 pdf 运行，它*确实*声明只按官方作业要求评分：重新运行同一文件又把成绩抬高了六次，且没有任何警告，作者把这种安抚描述为能够制造虚假安全感的东西。前后不一且自相矛盾的信号，让使用者失去了判断何时可以依赖该工具的可靠依据；而该论文明确表示它并未测量信任——论证是从操纵与报告行为推导出来的。
- **置于推理路径内部的信任控制（2025）：** [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li、Yang 与 Fang（2025）]] 把校准当作架构而非报告来处理。把蒙特卡洛 dropout 校准与对抗式 [[bias-mitigation|去偏]]、以及一个在 dropout 方差超过学习到的阈值时拒发分数的"拒绝—转介"门结合起来，在 TeacherEval-2023 上达到期望校准误差 0.032、1.8% 的公平性差距，并把 [[human-in-the-loop-ai|人工复核]]工作量降低 41%。他们自己的局限部分正是适用于任何此类指标的校准告诫：仅凭表现指标很难量化信任，教师的采纳取决于被感知的可靠性、公平性与 [[pedagogy|教学法]]相关性，而[[longitudinal-research|纵向]]的采纳试验与感知调查正是缺失的证据。
- **信任构念碎片化，且大多以自报方式测量（2026）：** 一项[[meta-analysis-systematic-review|系统综述]]筛出 1,565 篇文章并纳入 33 项关于 AI 使能系统中信任的实证研究，发现 21 项（63.64%）报告的定义来自九个不同来源，24 项（72.73%）仅通过自报测量信任，只有两项仅依赖行为测量。可解释性是被研究最多的设计因素（20 项研究），但其效果是混杂的，因为叠加多种解释类型会抬高[[cognitive-load-theory|认知负荷]]，有时还让信任不变。该综述的建议是，为校准后的信任而非最大化的信任而设计，其判据是一个设计是否帮助使用者把可靠的输出与不可靠的输出区分开——这与适用于个体验证行为的标准相同（[[abramson-trust-interaction-design-ai-enabled-systems-review-2026|Abramson et al.（2026）]]）。

- **校准 AI 生成的推断，而非原始数据（2026）：** [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe、Loibl 与 Leuders（2026）]] 论证说，AI 支持的评估改变了教师校准的对象。仪表盘上的推断是算法解释的结果，而非教师观察到的线索，因此必须先判断其合理性，再有意识地接受、拒绝或修改——他们把这一认知过程称为"元诊断"。由于当前系统主要建立在正确率与完成时间等表现数据之上，投入度与动机线索仍须来自教师自己的观察；作者把训练目标框定为在校准的信任（而非不加批判的信任），并与数据和 AI 素养一并建立。这是一项概念分析，因此其主张是被论证的，而非被检验的。
- **一段简短的反思提示可测量地移动校准（2026）：** [[ren-metacognitive-awareness-genai-reliance-2026|Ren（2026）]] 把 342 名本科生随机分配到独立决策、开放的 ChatGPT 支持、或同样的支持加一段简短的[[reflection|反思]]提示。开放支持提高了最终信心（76.1 对 68.4），并产生了 62.4% 对不正确 AI 建议的接受率，而反思把这一接受率降到 39.7%（OR = 0.40），并改善了感知依赖与行为依赖之间的意识校准（0.59 对 0.41），同时没有降低建议的准确率，因此剩下的依赖更具区分度，而非一味地防御。把校准当作监控问题来处理，支持了本页的观点：改变行为的是元认知提示，而不只是让人接触到模型的局限。
- **AI 的可得性可能瓦解承认无知的意愿（2026）：** 在五项实验中（N = 3,132），有 AI 建议可用时，一项研究中的判断悬置从 0.36 降到 0.06，信心几乎翻倍，而汇总的正确率从 27.5% 降到 9.2%——发生变化的是作答的门槛。([[ai-advice-suppresses-ikt-suspension-2026|Marcoccia et al.，2026]])
- **校准作为通向迁移的链条中的中介（2026）：** [[trust-calibration-genai-collaborative-regulation-2026|Bu 与 Li（2026）]] 把信任校准检验为情境支持与 [[transfer-of-learning|迁移]]结果之间的桥梁，而不是一种一般态度。在一项探索性序贯 [[mixed-methods-research|混合方法]]设计（先访谈，再用一份 22 个条目的量表，最终分析样本为 642 名学生，CFI = 0.953）中，情境支持预测了信任校准（β = 0.56）与协作调节（β = 0.18），信任校准预测了协作调节（β = 0.49）与感知的迁移增益（β = 0.22）。协作调节是感知迁移增益最强的近端驱动因素（β = 0.54），同时从情境支持到迁移的直接路径并不显著（β = 0.07）。由于结果是感知的而非测量到的迁移，且数据是横断面的，其价值在于诠释：它把校准框定为一个过程构念，把情境支持转化为受调节的、有效的 GenAI 使用。
- **焦虑作为素养转化为信任的边界条件（2026）：** 在一项对 450 名已在使用 ChatGPT 的中国大陆大学生的调查中，[[hu-psychological-predictors-continued-chatgpt-use-2026|Hu（2026）]] 发现 AI 素养到信任的路径是模型中最大的关联（beta = 0.50）。[[anxiety-and-stress|AI 焦虑]]削弱了这一关联（交互 beta = -0.25），简单斜率从焦虑均值下一个标准差处的 0.76 降到高于一个标准差处的 0.25。从素养到信任再到自我效能再到持续使用的序列路径是显著的。因此校准部分是情感性的：同样的知识在更焦虑的学生那里转化为更少的信任；而横断面设计使"焦虑究竟是阻断了把知识转化为依赖的那种评估，还是反映了学生选择不据以行动的那种评估"这一问题悬而未决。
- **角色轮换作为练习批判的结构（2026）：** 在一项针对 62 名职前教育心理学者的[[design-based-research|设计型]]研究中，[[kenzhebayeva-ai-role-rotation-pedagogical-model-2026|Kenzhebayeva et al.（2026）]] 让参与者在八周内轮换四种专业角色，把 AI 生成的建议与心理学理论作比较，并修改或拒绝那些不符合个案的建议，但仍记录到对看似权威的 AI 回应的过度依赖，有些学生在后面的循环中甚至在给出自己的解释之前还要寻求 AI 的确认。轮换为"接受或拒绝"的判断创造了反复的机会，却不能保证它发生；而该研究报告的是干预期间的投入度，而非测量到的胜任力增益。
- **一门课程按提示词而非态度来区分信任（2026）：** 在一门课程前后——该课程的 ChatGPT 教学展示了模型的失败之处——288 名[[engineering-education|工程]]学生对模型擅长处理的提示词的信任增加，对模型处理糟糕的提示词的信任大幅下降（偏 eta 方 = .402；[[bego-course-guided-chatgpt-trust-attitudes-2026|Bego 等，2026]]）。对 ChatGPT 的总体态度在组内没有显著变化，作者把这读作要点所在：课程可以教会辨别，而不改变学生是否喜欢这个工具。
- **表层身份线索独立于能力地移动信任。** 在两项实验中（N = 396），学习者把 White [[ai-avatars-and-synthetic-instructors|头像]]——以及 STEM 中的亚洲男性头像——评为更可信、更能干，在每一项测量上都对年长的黑人女性头像施加惩罚，并更 readily 采纳同种族群体的引导（[[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis 与 Kyriakidou-Zacharoudiou（2026）]]）。

- **来源标签移动接受度，却不改善辨别力。** 当 103 名参与者评判标注为 ChatGPT 或计算机的答案时，ChatGPT 标签下的接受度更高（68.0% 对 63.4%，p = 0.002），然而信号检测发现来源在敏感度（p = 0.930）或判定标准（p = 0.082）上没有差异（[[chatgpt-source-cue-answer-acceptance-2026|Fabio、Rantuccio 与 Bruno，2026]]）。标签抬高了信任，却没有抬高准确率。
- **依赖是一项有代价的决策，而不只是一种信念。** 在一个 324 个情境的基准中，七个模型里有五个在信息期望值为零时仍购买验证，或过度购买防护措施，而提供明确的先验概率修正了一些错误，又制造了另一些（[[llm-calibrated-reliance-imperfect-partners-2026|Chu 与 Huang（2026）]]）。

验证也是校准可观察的那一面，而它如今可以作为倾向来测量。[[lau-critical-thinking-ai-use-scale-2026|Lau et al.（2026）]]报告，更频繁、以更多途径验证 AI 主张的成人，在聊天机器人事实核查任务中对真实性的判断也更准确，包括工具不提供任何可用来源时。他们的量表把验证的倾向与理解 AI 的动机、与对 AI 后果的反思区分开来，这使校准研究能够区分把验证当常规的用户与只在任务让验证变得显眼时才验证的用户。

接受率是对一项决策辅助的错误概括，因为它区分不了恰当依赖与轻信。Schemmer 等（2023）把恰当依赖定义为相对 AI 依赖乘以该依赖决策是否正确，随后展示了这两个维度在解释介入下的变化：正确依赖从 29.59% 升至 38.87%，而相对自我依赖保持在 69.45%，因此该辅助改善的是辨别力，而不只是增加了顺从。只报告信任的校准研究会漏掉这个构念中承担错误决策代价的那一半。

推动依赖的可能是标签，而非推理。[[trust-reliance-overreliance-experiment-2024|Klingbeil、Grützner 与 Schreck（2024）]]在一项信任博弈中，把同样的建议分别置于 AI 标签与专家标签之下：只有 AI 归因改变了合作行为，参与者违背自己对伙伴的既有判断去跟随它，AI 各组的合作水平最终比对照组低 22%。改变的并不是自报的信任，而是选择本身——这正是信任问卷可能漏掉决策实际承载的代价的原因。

## 实践启示

**对于教师**

- 教核查，而不是教态度。在 432 名接受了 86.03% 故意误导性建议的本科生中，更高的信任预测了*更低*的恰当依赖（r = -.42），因此培养泛化信心的教学会让问题更糟。
- 把验证建进任务，让它在成本低且可见的地方发生：要求给出某个主张的来源、反例或重跑。看到 AI 摘要的读者只有 **1% 的访问**会点击其中引用的来源，点击结果链接的频率约为一半，因此“它引用了东西”什么也证明不了。
- 记住该杠杆是保护性的，不是纠正性的。一开始判断错误的参与者，只在 **30.6%** 与 **24.7%** 的试验中恢复了正确决策，低于二选一的随机水平，因此要在学生承诺错误模型之前干预，而不是之后。
- 把信任不足也当作校准失败；回避一个能干的工具不是安全的默认，而是同一个错误指向另一个方向。

**对于开发者**

- 改变互动结构，而不只是改变标签。隐瞒多智能体辩论的总体立场，把转向错误 AI 立场的损害性切换从 42–60.5% 降到 5.7–8.2%，这是一个不需要使用者信任的结构性杠杆。
- 让来源在使用现场可检视，因为当摘要以权威口吻呈现时，引用点击率会崩塌。
- 保留学生自己陈述的立场并与之对照，而不是用一条自信的答案替换他们的草稿；恢复数据显示，替换很少被撤销。

**对于研究者**

- 把恰当依赖作为对照真值的行为结果来测量，而不是作为信任分数。在同时测量两者的那项研究中，两者负相关。
- 把最初判断错误的参与者的恢复率与总体准确率分开报告，因为总体数字掩盖了最要紧的那个低于随机的数字。

**看起来最有韧性的学习者，恰恰是更信任工具的那些人。** 在一项对 300 名韩国大学生的调查中，[[kim-overtrust-ai-literacy-2026|Kim、Kim 与 Zhang（2026）]]发现过度信任与[[self-efficacy|学业自我效能]]（r = 0.230）、[[motivation|内在动机]]（r = 0.224）与绩效期望（r = 0.360）相关，而与 AI 素养不相关（r = 0.051）。在序列模型中，自我效能直接预测过度信任，B = 0.3901（95% CI [0.2190, 0.5612]），高于其 0.3397 的总效应，作者将之读作抑制效应。校准无法从学习者的信心中读出来。

校准是一种状态，而不是一个结果，而它所许可的结果另有自己的页面。[[automation-bias|自动化偏见]]记录了不加核查就接受自动判断这一具体错误：一位教师照单全收仪表盘上的标记，或一位评分者接受机器对一份自己未重读的答卷给出的分数。

**信任与依赖可以在没有新的准确性证据的情况下相互助推。**[[xia-curiosity-ai-trust-dependence-2026|Xia 等（2026）]]在三次年度调查中跟踪了 952 名学生：信任预测了后来的功能性依赖，依赖预测了后来的信任，而好奇心与依赖在两者之间交替出现。由熟悉感沉淀下来的信任，恰恰是那种让核查不再发生的信任。

## 常见误解

**“信任越多意味着工具使用越好。”** 信任与校准会分化，且相关性方向相反。在 **432 名**用准确与故意误导性 AI 建议求解 Python 问题的本科生中，更高的信任预测了**更低**的恰当依赖（**r = -.42**），而学生接受了 **86.03%** 的误导性建议。泛化的信心不是目标，匹配的信心才是。

**“信任不足是安全的默认。”** 完全回避一个能干的工具，是朝向另一方向的校准失败。两种错配都让学习者付出代价，一种通过依赖，另一种通过放弃的能力；这使“保持怀疑”与“信任它”一样是糟糕的指令。

**“校准可以在事后被纠正。”** 该杠杆是保护性的，而不是纠正性的。一开始判断错误的参与者，只在 **30.6%** 与 **24.7%** 的试验中恢复了正确决策，低于二选一情境下的随机水平。一旦学生承诺了错误的模型，纠正就不可靠，因此干预必须在承诺之前落地，而不是之后。

**“核查很容易，所以在意的学生会去做。”** 核查成本低，却很少被执行。在一项对 **900 名美国成年人**的被动追踪研究中，看到 AI 生成摘要的读者只有 **1% 的访问**会点击其中引用的来源，点击任何结果链接的频率约为没看到摘要者的一半。摘要抑制而非[[prompt-engineering|促发]]验证，因此核查必须被建进任务，而不能假定出于勤勉。

**“谨慎的读者可以把呈现与实质分开。”** 流畅才是赢得不应得信任的东西，这就是为什么校准是设计问题，而不只是学习者技能。一个在界面上发出权威信号的系统，会被按那个层次信任，无论是否有相反的指令。

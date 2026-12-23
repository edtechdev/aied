---
title: 提示工程
created: "2026-07-28T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer]
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [generative-ai, llm, prompt-engineering]
audience: [learners]
level: [higher ed]
confidence: high
connected_resources: [eduprompts, matt-pocock-skills, pedagogical-promptbook, writing-rhetoric-studies-in-the-loop, elearning-prompt-library]
translation_of: concepts/prompt-engineering
source_updated: "2026-12-18T06:13:28-05:00"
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
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, vibe-coding, guardrails, scaffolding, ai-literacy, agentic-ai, metacognition, curriculum-design, cognitive-offloading, writing-education, k-12, generative-ai, learning-design, cs-education, higher-ed, ai-technologies]
connected_articles: [ali-grip-goal-responsive-prompting-2026, li-who-benefits-llms-prompt-engineering-equity-2026, lei-fan-genai-prompting-strategies-2026, wang-teacher-student-centered-agents-physics-2026, gpt-item-generation-l2-listening-2026, llm-interaction-depth-task-quality-recall-2026, ye-arpg-real-time-coaching-llm-prompting-2026, dierickx-taxonomy-llm-tasks-critical-ai-literacy-journalism-2026, prompt-privilege-equitable-ai-access-2026, principal-trait-analysis-human-ai-skills-2026, llms-text-linguistics-teaching-2026, idea-framework-metacognitive-genai-2026, lin-llm-interactive-lesson-generation, aaai2026-prompting-literacy-k12, ase-26-agentic-software-engineering-curriculum, choi-anchor-aes-prompting-2025, guided-llm-scaffolding-independent-learning, learning-to-prompt-adaptive-tutoring, misiejuk-cognitive-offloading-prompting-2026, tracing-genai-literacy-interaction-patterns, unesco-ai-guidelines-chemical-education-2026, isaza-chatgpt-engineering-prompting-2026, student-ai-conversations-cognitive-engagement-2026, yasar-llms-iterative-pedagogical-design-2026, luo-tahir-chatgpt-steam-lesson-planning-2026, miles-prompt-literacy-human-centered-genai-framework-2026, teacher-ai-literacy-prompt-feedback-quality-2026, llm-feedback-focus-adaptivity-student-writing-2026, middle-school-genai-steam-interactions-2026, ecd-prompts-automated-essay-scoring-2026, fang-human-ai-collaboration-patterns-instructional-design-2026, han-prompt-literacy-ai-dependence-design-2026, gold-genai-curriculum-design-preservice-2026, kumar-picprompt-game-prompt-engineering-k12-2026, rakhmetov-prompt-literacy-cs-teachers-2026, aribe-vibe-coding-computing-education-2026, korakakis-ai-prompt-architect-pro-2026, shehzad-prompt-mediated-curriculum-development-2026, gibreel-prompt-engineering-competence-knowledge-management-2026, cui-automated-coding-communication-data-large-2026, connell-pensky-genai-learning-modules-experiment-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **提示工程（prompt engineering）**——设计与精炼输入给大语言模型的信息、以获得所需输出的实践。在教育中，提示工程承担双重角色：作为一种学习者技能（学生必须学会有效地提示），以及作为一种系统设计杠杆（开发者精心设计提示，塑造[[intelligent-tutoring|人工智能辅导]]的行为）。

## 值得思考的问题

- 你最近很可能往某款人工智能工具里输入过提示。现在想想这一点：你的措辞方式并非中立的——它可能透露了你如何规划、如何思考、如何分配努力。你自己的提示习惯，可能说明你是怎样解决问题的？
- 一项研究发现，表达请求更有技巧的用户，系统地获得比以同样意图但表达欠佳的用户更好的输出。如果你承认"提示特权"是真实存在的，那么把人工智能的公平获取问题，最好通过[[teacher-role|教]]每个人更好地提示来解决，还是通过重新设计系统、使这种技能不再被要求来解决——两者各有什么取舍？
- 提示是一种要记住的"诀窍"，还是一种真正的智力技能？一条[[research-methods-aied|研究]]路线把它当作学科内的专业判断（新闻学、法学、[[medical-education|医学]]）；另一条把它当作人工智能素养的核心。哪一种观点与你自己的经验——究竟是什么把好提示与坏提示区分开来——相符？
- 设计良好的提示可以为学生的思考搭支架，而使用不当的提示会鼓励认知卸载。你能回想起某个人工智能答案替你思考的时刻吗？提示中的什么——或你的意图中的什么——导致了那件事？它本来可以被设计成相反的吗？
- 提示既是一种学习者技能，也是一种系统设计杠杆：现在有些辅导系统会自动为用户路由并选择提示。当提示从用户移向系统，学生失去了什么——又得到了什么？
- 在读之前设一个小目标：在学完提示工程之后，决定一种具体的方式，改变你写作提示的方式，以及你会核查什么结果来判断它奏效了。

## 引言

提示工程是教育中有效使用[[generative-ai|生成式人工智能]]的核心。与传统的编程界面不同，大语言模型响应自然语言——但这些回应的质量、准确性与[[pedagogy|教学]]价值，很大程度上取决于提示设计。研究表明，提示并非中性的行为：它反映学生如何思考、如何规划、如何分配认知努力。[[miles-prompt-literacy-human-centered-genai-framework-2026|Miles、Haber-Curran 与 Arar（2026）]]通过区分提示工程（为性能而对输入做的技术性优化）与提示素养（澄清目的、批判性阅读输出、并带着说明的理由加以修订这一修辞性、伦理性与反思性的工作），使这一术语涵盖的范围更为清晰。他们的提示素养循环（澄清目的、构建提示、与输出互动、精炼提示、反思）与一份样例过程[[rubrics|量规]]使这一区分可教，并论证：只优化输出的教学，没有触及大语言模型使用中的伦理与认识论维度。

## 提示工程如何出现在研究中

- **提示作为认知痕迹：**[[misiejuk-cognitive-offloading-prompting-2026|Misiejuk 等]]显示，提示模式揭示[[cognitive-offloading|认知卸载]]——高质量的工作使用富含语境、礼貌且指令性的提示；低质量的工作则表现出没有领域依据的反应式反驳
- **深度改善的是产物，而非保持。**在 22 名研究生中，寻求解释（"为什么/如何/解释一下"）类提示的比例，在基线与知识水平和提示数量之外，预测了独立评定的任务质量（β = 6.27），然而与即时回忆的相关为零（[[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]）。
- **胜任力才是分层的变量，而且它可以被训练。**在一项对 380 名中国[[undergraduate-education|本科生]]的调查中，提示工程胜任力与被感知的学业收获强相关（r = .793），却与被感知的教育不公平仅弱相关（r = −.131），而家庭数字资本主要是通过胜任力发挥作用，而不是与之并行。随后的一项被试内实验显示，一个五成分脚手架——角色、目标、输入、过程、输出——在四个模型家族中都把评定输出质量从 3.318 提升到 4.603。公平层面的解读比效应量更重要：如果收益是经由一项技能传导的，那么谁获得提示教学就是一个分配决定（[[li-who-benefits-llms-prompt-engineering-equity-2026|Li 等，2026]]）。
- **提示认知追踪学科，而非学生。**[[student-ai-conversations-cognitive-engagement-2026|Chang 与 Li（2026）]]对 116 门课程的 60,087 条提示做了分类，发现 Bloom 层级画像因学科而异——STEM 以"应用"为主（20.8%），社会科学以"创造"为主（33.8%）——课程层面的方差超过学生层面的方差。
- **提示作为素养：**[[tracing-genai-literacy-interaction-patterns|追踪生成式人工智能素养]]与[[aaai2026-prompting-literacy-k12|K-12 提示素养]]研究把提示框定为[[ai-literacy|AI 素养]]的核心组件
- **提示素养是一种被感知的能力，却仍能预测投入。** 在 40 个完整班级的 829 名设计学生中，自陈提示素养——六个改编的自陈题项，而非观察到的提示行为——预测学习[[student-engagement|投入]]，β = 0.539，95% CI [0.473, 0.595]（[[han-prompt-literacy-ai-dependence-design-2026|Han 与 Cao，2026]]）。这一关联不受功能性依赖（p = 0.396）或情感性依赖（p = 0.941）影响。只有认知性依赖——用 AI 的判断替代自己的判断——明显稀释了它。
- **新手默认试错，并把责任推给模型。**在一门文本语言学研讨课上，十位生成式人工智能新手靠试错来精炼提示，很少使用上下文中的范例，并把糟糕的输出压倒性地归因于大语言模型，而非自己的提示措辞（[[llms-text-linguistics-teaching-2026|Brocca 与 Garassino（2026）]]）。
- **在 K–12 阶段，第一个目标只是写出一条提示。**在开始游戏之前，2 至 9 年级的 22 名学生中有 36.4% 从未为人工智能写过提示；三次会话之后，只有一名学生仍停留在量表的最低端（[[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar 等（2026）]]）。
- **含糊的提示会在对话中留下痕迹。**低质量组的标志是一个自我重复的澄清循环（IC→IC，Z = 3.25），可追溯到含糊的提示与人工智能的误读，并带有该研究中最大的挫败感差距（2.12 对 3.82）；在真实日志上做提示调试，可以在它发生时就针对它（[[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang 等（2026）]]）。
- **当讲师示范提示时，学生逐字复用它。**在来自十二个[[k-12|中学]] STEAM 小组的 310 条被记录的提示中，逐字照抄讲师指令是最常见的学生姿态，占 47.1%，高于自发提问的 28.7%（[[middle-school-genai-steam-interactions-2026|Zhao 与 Li（2026）]]）。
- **一个调节性的循环胜过一个提示公式。**在一项有 42 名本科生的准实验试点中，被教授 IDEA 循环（意图 Intent、解构 Deconstruction、表达 Expression、适应 Adaptation）的学生，在所有五类任务中都产出了比被教授"角色–任务–语境–格式"提示法的同伴更高质量的提示与输出（调整后的提示增益为 +11.77 到 +29.19 分）（[[idea-framework-metacognitive-genai-2026|Wang 等，2026]]）。
- **提示作为系统设计：**[[cotal-formative-assessment-scoring-2026|CoTAL]]把[[human-in-the-loop-ai|人在环路]]的提示工程用于[[formative-assessment|形成性评估]]评分；[[choi-anchor-aes-prompting-2025|基于锚点的提示]]改善了[[automated-essay-scoring|自动化作文评分]]
- **提示是入门技能，而非这门学科本身。**Gorsky（2026）把软件专业人员的[[ai-literacy|AI 素养]]框定为管理[[agentic-ai|代理]]的能力，而非给它们写提示的能力，并把框架化、规格化、语境工程、验证、多代理编排与可审计性列为课程必须评估的技能（[[ase-26-agentic-software-engineering-curriculum|Gorsky（2026）]]）。
- **自适应提示路由：**[[learning-to-prompt-adaptive-tutoring|Learning to Prompt]]把提示选择当作辅导系统自身的一部分——在 14 个教学特征上做学科感知的提示路由，由一个随机路由器为每段对话选出最佳提示。这把提示从一种学习者技能转变为一种自适应的系统设计杠杆，改善了[[student-engagement|投入]]与效率（在真实 A/B 测试中练习转化率为 28.1% 对 19.6%）。
- **提示模态：**[[voice-text-prompt-problems-computing-education|语音对文本输入研究]]考察提示模态是否影响[[learning-gains|学习结果]]
- 在图像生成中，句子只是输入的一半。一张基底图像，加上一个规定它对输出约束强弱的设置，承载着提示无法传达的意图：在一场为期三天、面向 20 名学生的[[design-education|建筑竞赛]]中，第二天教授了 Midjourney 参数与基底图像，学生随后把自己手绘的草图作为种子输入。仅靠措辞，空间与功能关系只是可选项；而一张图使它们成为必需。因此，向文生图模型写提示是一种双通道的规格说明——用文字表达意图，用参考图表达约束——所以对参考图影响力的控制是一项应当教授的技能，而不是可以放任不管的默认设置（[[medel-vera-generative-ai-architectural-pedagogy-competition-2026|Medel-Vera 与 Britton，2026]]）。
- **超越文本的提示——科学插图。**提示可以快速生成分子与物理[[chemistry-education|化学]]的插图，但一份局部看来有说服力的渲染仍可能是错的，或携带表征偏见，因此学生必须依据化学原理审问人工智能生成的[[visualization|可视化]]，而非信任它们（[[unesco-ai-guidelines-chemical-education-2026|Li 等（2026）]]）。
- **支架式提示：**[[guided-llm-scaffolding-independent-learning|引导式大语言模型支架]]与[[scaffolding-critical-engagement-genai-minority-students|批判性投入支架]]把结构化提示当作一项学习干预来教
- **带渐退支持的教练式提示：**在 ARPG+ 中，一个实时教练跨六个维度诊断提示质量，并随胜任力增长而渐退支持，把最终提示质量提升到 7.82，而静态模板为 5.95、无辅助为 4.52（[[ye-arpg-real-time-coaching-llm-prompting-2026|Ye 等（2026）]]）。
- **任务分解有一个最优值：**把辅导培训课的生成分三段进行，产出了评分最高的课（均值 14.67），一次通过得分最低（10.67），而五段又回落到三段之下——适度的分解胜过两个极端（[[lin-llm-interactive-lesson-generation|Lin 等（2025）]]）。
- **提示特权与公平：**[[prompt-privilege-equitable-ai-access-2026|Jin 等]]显示，提示专长的分布并不均匀——表达请求更有技巧的用户，系统地获得比以同样意图但表达欠佳的用户更好的输出。他们的提示公平转换器（Prompt Equity Transformer）把提示优化从用户移到人工智能系统，论证[[equity-in-ai-education|公平的]]输出应当被工程化进模型，而不是向新手索取。
- **提示精炼会到达平台期；此后由微调接手。**在二语听力[[assessment|评估]]中，迭代式提示设计带来的题目质量增益递减，但用优化后的提示对 GPT-4.1 做微调——提示保持不变——产出了更贴合语境、更均衡的题目，从而把"[[llm-training-and-fine-tuning|模型适配]]"而非"提示手艺"分离为下一个杠杆（[[gpt-item-generation-l2-listening-2026|Aryadoust 与 Wong，2026）]]）。
- **当提示历史成为记录时，精炼几乎普遍发生。**在收集到提示历史的 70 名[[teacher-education|职前教师]]中，有 67 人在每节课上用了两到四轮迭代，在一个宽泛的开场请求之上补入 5E 模型、小组角色与差异化（[[gold-genai-curriculum-design-preservice-2026|Gold、Winn 与 Marshall Arnold（2026）]]）。
- **提示作为[[situated-learning|情境化的]]专业判断。**在素养与系统设计之外，提示还可以被框定为一种*学科实践*。[[dierickx-taxonomy-llm-tasks-critical-ai-literacy-journalism-2026|Dierickx 等分类法]]在新闻学中把任务定义与提示当作在某领域的认识论与伦理规范之内行使的专业判断——把新闻工作翻译成显式的任务（信息采集 → 意义建构 → 编辑 → 发表/分发）使假设、优先级与[[ethics|伦理考量]]变得可见，并把提示变成[[critical-ai-literacy|批判性人工智能素养]]的教学工具。其逻辑可迁移到其他知识密集的专业（法学、医学、公共政策）。
- **提示设计作为教学规格。**Neto 及同事（2026）在其对医疗教育中生成式人工智能的[[meta-analysis-systematic-review|系统综述]]中发现，提示设计充当一种教学规格，编码了专家创作中隐含的认知目标与质量标准。然而只有 34.8% 的研究把生成内容与教学框架对齐，只有 34.8% 以足够详细的程度报告了提示以便复现。Looi、Liu 与 Sun（2026）进一步展示了提示架构如何嵌入教学规则（正确性关卡、防剧透边界、告别关卡）来约束程序性领域中[[llm|大语言模型（LLM）]]辅导的行为。
- **围绕工具的失败来构建提示。** [[korakakis-ai-prompt-architect-pro-2026|Korakakis et al.（2026）]]把面向教师的提示生成器中的自由文本请求替换为结构化选择复选框与完整、自包含的提示模板，因为他们发现在用 LLM 生成教育 HTML 应用时，对话式迭代会丢失需求并引入功能回归。他们的模板带有 JSON 模式、显式的"必须包含"功能列表、UTF-8 声明、鼠标与触摸双处理器，以及针对他们在生成过程中观察到的失败而设置的阶段中止点。该案例把提示工程当作规格说明与文档，而不只是措辞。
- **量规引导与角色感知的提示。**[[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等（2026）]]显示，量规引导的提示——把量规当作人类教学意图与机器推理之间的语义界面——把大语言模型与学生设计工作之间的一致性从 54.75% 提到 81.25%（Cronbach's Alpha 0.393 → 0.798）。为大语言模型而工程的量规必须在精确与灵活之间取得平衡：太模糊会招致自由解释，太僵硬则把模型降格为模式匹配。角色感知的提示——以讲师、同行评审与基金评审三种提示评价同一件产物——产出了质性上截然不同、认识论上不同的[[feedback|反馈]]，表明提示设计塑造的不只是准确性，还有输出的评价姿态。
- 角色提示有一个边界：让模型扮演一个能力较弱的学生，会泄露它自己的胜任力；而让它预测该学习者的下一步，则能好得多地复现真实的错误（[[hachimi-ii-learner-behavior-modeling-student-simulation-2026|Jiang 等，2026]]）。
- **提示支架可能把模型推得离教师更远。**[[llm-feedback-focus-adaptivity-student-writing-2026|Almousa 等（2026）]]让七个模型在三种提示策略下产出段落级的[[writing-education|写作]]反馈，发现对其中多数模型而言，加入类别名称或[[worked-examples|解题示例]]反而增大了与教师分布的偏离，只改善了 Mistral-7B（0.2695 到 0.2398）。零样本基线保持得最近，因此"焦点类型指令"是应当被检验而非被假定有效的东西。
- **面向评估的语境感知提示。**对预训练语言模型做语境感知的提示，可以从过程数据中自动编码[[collaborative-learning|协作问题解决]]技能的标注，建模行为编码之间的依赖关系，并融合认知与社会能力。这使结构化的 CPS 分析得以规模化、实时地进行，克服了手工编码方案的劳动密集性。
- **教师规划中基于角色的模板与质量量规。**[[luo-tahir-chatgpt-steam-lesson-planning-2026|Luo 与 Tahir（2025）]]为儿童 STEAM 艺术[[curriculum-design|课程规划]]经验性地开发了一个提示框架，把"角色（R）–指令（I）–终点目标（E）"模板（改编自 RISEN）与一份"四点一线"优化量规——标准化、实用、吸引人且完整，外加一个拓展维度——配对。把该量规应用于批判与精炼提示，使生成的方案保持在执业美术教师可接受的范围内（均分高于 4/5），同时暴露了纯一次性提示未加处理的重现性缺口（[[personalized-learning|个性化]]、[[pedagogical-safety|儿童安全]]约束、文化偏见）——表明提示模板加显式评价标准，充当了课堂生成的质量控制支架。
- **一个五部分的脚手架，在四个模型家族上检验过。** 角色—目标—输入—过程—输出式提示把评定输出质量从 3.318 提到 4.603（Δ = +1.285），覆盖 400 对匹配样本，每个模型家族都有改善，基线最弱者增益最大（[[li-who-benefits-llms-prompt-engineering-equity-2026|Li 等（2026）]]）。
- **角色与约束设计作为自变量。**[[wang-teacher-student-centered-agents-physics-2026|Wang 等（2026）]]比较了构建于同一模型与平台、温度同为 0.3 的两个代理，其唯一差别在于提示如何规定角色、技能与约束：一个从有边界的教科书知识来源作答的专家教师代理，对一个被脚本设定为诊断[[misconceptions|关于 AI 的误解]]并检查理解的共情型学生中心代理。仅角色差异就改变了学习表现、[[cognitive-load-theory|认知负荷]]、心流体验与被感知到的[[empathy|共情]]，表明角色规定是一个有可测效应的教学设计决策，而非风格上的点缀（[[pedagogical-agent|教学智能体]]）。
- **提示作为评估设计。**[[ecd-prompts-automated-essay-scoring-2026|Xiong 等（2026）]]把以证据为中心的设计（Evidence-Centered Design）的学生模型、证据模型与任务模型映射到评分提示的各个部分，推导出五项原则——意图性、可追溯性、可问责性、迭代与公平性；他们用 ECD 构建的提示在叙事作文上的评分比零样本、少样本与思维链基线更准确。
- **决定 LLM 与人类编码一致的是模型身份，而非提示措辞。** 在 [[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith 等（2026）]] 控制分解方式后，提示类型不显著（F = 1.77，p = 0.136，partial η² = .03），而模型因子的 partial η² = .19。加入定义或详细指令反而损害了清单式检测，尽管它降低了正确判断定义时的错误；价格也不追踪质量：Gemini 2.5 Pro 花费 \$178.13，表现却不如花费 \$56.77 的 GPT-4.1 Full。
- **注入理论的名称，而不是它的全文。** [[zambrano-llm-human-ai-codebook-development-2026|Zambrano 等（2026）]] 显示，点名理论的提示在有用性（4.40 对 3.20）与具体性（3.80 对 2.40）上胜过提供论文原文的提示，而全文只在理论对齐上占优（4.60 对 3.60）。
- 四项经过验证的示例把生成的 Parsons 干扰项的可编译率从 0.5787 提升到 0.6417，相对增益 10.91%，同时基于逻辑的干扰项的分歧度上升（30.4% 到 34.2%），而基于方法的干扰项没有（22.1% 到 21.3%）（[[zou-semantic-distractors-parsons-problems-2026|Zou（2026）]]）。

当任务是调试时，提示看起来是另一回事。在与 ChatGPT 一起解决编程问题的未来计算机科学教师中，[[rakhmetov-prompt-literacy-cs-teachers-2026|Rakhmetov 及其同事]]发现的提示实践，从仅仅粘贴错误信息，到说明失败的情形、预期的行为以及已经尝试过什么；而那些能说出一种调试策略的学生，也报告了更强的表现模式。他们对"好的提示意味着什么"的叙述比他们的实际做法更成熟，而这正是方法课应当瞄准的落差：有用的提示是关于这个缺陷的一个假设，而不是索要答案。

Vibe coding——用自然语言描述软件，并在有限检视下接受生成的代码——把开发者的工作从编写代码转向陈述意图和判断输出（[[aribe-vibe-coding-computing-education-2026|Aribe]]）。一篇关于这种实践的叙述性综述论证说，它节省下来的那项技能，恰恰是新手最欠缺的那项：知道该指定什么，以及如何验证它。它的评估提议是整篇论证中证据最薄弱的部分。

## 与更宽概念的关联

提示工程与[[scaffolding|脚手架]]相连——设计良好的提示可以为学生的思考搭支架，而非绕过它。它与[[metacognition|元认知]]和[[ai-literacy|AI 素养]]相交，因为有效的提示要求同时理解人工智能的能力与自己的学习目标。[[cognitive-offloading|认知外包]]研究直接把提示质量与"人工智能使用是在支持还是在破坏学习"联系起来。

- **写作技能驱动提示，而两者共同预测[[vibe-coding|氛围编程]]的成功。**在一项预注册的 CHI 2026 研究（N=100）中，[[vibe-coding-writing-cs-achievement-2026|Thorgeirsson、Weidmann 与 Su]]发现，书面沟通熟练度预测了面向 GUI 的氛围编程表现（r = .29），而人工评定的提示质量*中介*了这一联系——这是"清晰、结构化的散文会转化为更好的自然语言编程提示"的回应过程证据。写作技能与[[cs-education|计算机科学成就]]都是独立预测因子，而计算机科学成就（r = .39）承载了约两倍的独立方差，因此只改进提示，不太可能在大语言模型原生的开发中完全替代编程基础。
- **提示策略预测表现。**一项[[isaza-chatgpt-engineering-prompting-2026|对 128 名工科学生的实证研究]]发现，人工智能查询效率（清晰、结构良好的提示）与人工智能驱动的[[problem-solving|问题解决]]（把人工智能输出策略性地整合进推理）是学业成功最强的预测因子——即使在控制 GPA 之后——表明提示是一种可教的技能，它塑造了学生学习人工智能的有效程度。
- **追踪结果的不只是提示质量，还有提示风格。**从 1,540 个辅导会话中导出的特质把概念性提问与考试成绩相联，而任务委派行为与之负相关——但这些特质在下一学期未能复现，因此它们是行为模式而非稳定技能（[[principal-trait-analysis-human-ai-skills-2026|McNichols、Du 与 Lan（2026）]]）。
- **一个可用的分类法，以及哪些提示类别真正划算。**[[teacher-ai-literacy-prompt-feedback-quality-2026|Jacobsen 等（2026）]]把技术策略翻译为 3K 模型（*Kontext、Kernauftrag、Klarheit*——语境、核心任务、清晰性）：十一个面向实践的类别，每个都配好/中/差量规，每个都作为为职前教师学习目标生成的反馈的实验变体加以测试。学科专用的技术性术语是决定性的类别——把学科术语换成日常同义改写，在三个模型上都显著降低了[[ai-feedback-quality|反馈质量]]（β = −0.412）——而在第一项研究中，加入具体范例、移除思维链指令，与基线无显著差异；一旦用表现最佳的模型–提示组合重跑分析，范例确实有帮助（β = 0.52）。提示质量与模型选择共同解释了评定反馈质量中 42.8% 的方差，这是该论文的主张：提示工程是一种可测量、可教的胜任力，而非一种风格偏好——而且它的各类别在效应量上不可互换。
- **更好的提示减少了迭代，却没有提高输出质量。** 在备课实验之前接受过 AI 培训的教师写出了更长、更详细的提示，需要的精炼更少，而未受训的教师使用更短的提示、需要更多后续迭代，但盲评专家对最终材料的评分相同（[[appel-genai-teacher-lesson-preparation-experiment-2026|Appel 等，2026]]）。这里的提示手艺买到的是更少的修改轮次，而不是更强的初稿。

- **学生把意图对齐说成难点，而不是句法。** 一项对 234 名中国[[higher-ed|大学]]生的调查中，[[lei-fan-genai-prompting-strategies-2026|Fan 与 Liu（2026）]] 发现，输出不佳之后加以精炼是最受认可的能力（72.2%），而设定输出约束最不受认可（66.2%，另有 22.2% 中立）。策略偏好在研究作业与创意简报之间几乎不变：四对匹配策略中只有输出格式规定在校正后出现差异（0.26 分，dz = 0.233，BH 校正 p = .002）。固定的角色—任务—格式模板在全部通用策略中支持度最低，只有 59.4%。在回答开放题的 12.8% 中，提示意图对齐出现在 40.0% 的评论里，而增加细节并不能可靠地解开卡住的对话。这些都来自同一份问卷的[[self-report-measures|自陈]]。
- **逻辑取决于目标有多确定。**Ali、Muneeb 与 Wong（2026）对 108 项研究的综述把 30 种提示逻辑归为三个功能家族——零样本作为基础积木、少样本作为可选的支架、思维链作为蓝图——并论证：目标灵活时需要伙伴式的迭代，目标明确时需要工具式的提示（[[ali-grip-goal-responsive-prompting-2026|GRIP]]）。教这些方法却不教这种匹配，会让[[learners|学习者]]在它们之间无从选择。

## 实践启示

教师可以把提示作为一个澄清目的、构建、阅读输出、精炼与反思的循环来教，而不是一个要背诵的模板，因为调节性过程在各类任务中胜过固定公式。

教师可以先展示一个强提示的形状，然后要求学生用不同内容构建一个，因为看过示范提示的学生会原样复用它。

教学设计师可以把评价标准放进提示中，并把它保留为带版本的制品，因为量规引导的提示提高了模型与教师判断之间的一致性。

教学设计师可以让学生在重写请求之前先诊断一个薄弱的回答，因为初学者很少主动使用范例，且倾向于归咎于工具。

课程设计者可以要求学生在完成作品之外记录提示与修订，以便推理可以被检视、提示可以被复现。

教师发展人员可以为从未写过提示的学生提供结构化的提示教学，因为能力承载了大部分收益，而谁接受这种教学是一个分配决策。


## 常见误解

- **"提示质量是学生的属性。"** **提示认知追踪的是学科，而不是学生**：[[student-ai-conversations-cognitive-engagement-2026|Chang 与 Li（2026）]]对**来自 116 门课程的 60,087 条提示**作了分类，发现学科预测提示的复杂度。教学生更好地提示，处理的是一种位于学科内容之中的变异。
- **"学生会形成自己的提示实践。"** 当教师示范提示时，**学生逐字复用它**：在**来自十二个中学 STEAM 小组的 310 条录制提示**中，照抄教师指令很常见。示范产生复制，这正是它是一种系统设计杠杆而非可迁移技能的原因。
- **"提示首先是学习者技能，其次才是系统属性。"** 这把提示**移入自适应系统设计的杠杆**，并对**投入与效率（练习转化率 28.1% 对 19.6%）**有可测的效应。界面的提示可供性比提示教学更能改变行为。

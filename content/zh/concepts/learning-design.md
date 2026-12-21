---
title: 学习设计
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy, curriculum-design, educational-development, learning-design, teacher-role]
pedagogy: [scaffolding]
technology: [generative-ai]
audience: [instructors, faculty developers]
level: [higher ed]
connected_faqs: [top-10-findings-ai-education-instructors, incorporating-ai-literacy, designing-ai-into-learning, designing-educational-ai-software, asynchronous-online-courses-ai]
confidence: high
connected_resources: [claw-ed, education-agent-skills, eduprompts, id-toolbox, idstack, lesson-md, liascript, master-instructional-design, onmicro-ai, pedagogical-promptbook, playlab, vibes-diy, intelligent-textbooks, learning-design-wiki, repertoire, elearning-prompt-library, georgia-tech-academic-ai-playbook]
translation_of: concepts/learning-design
source_updated: "2026-12-16T11:29:00-05:00"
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
    date: "2026-11-17"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [interpreting-and-applying-aied-research, pedagogical-partnerships, online-teaching-and-learning, curriculum-design, scaffolding, educational-development, teacher-role, ai-literacy, generative-ai, intelligent-tutoring, personalized-learning, adaptive-learning, formative-assessment, higher-ed, k-12, agentic-ai, inclusive-learning, universal-design-for-learning, learning-theories, learning-sciences, learning-gains, behaviorism, educational-technology-developers, pedagogy, stakeholders]
connected_articles: [roy-aila-lesson-planning-teacher-choices-2026, powerful-learning-with-emerging-technology-2025, claassen-learning-analytics-genai-learning-design-2026, tang-chatbots-learning-design-2026, choi-teacher-ai-interaction-lesson-design-2026, curriculum-as-code-instructional-design-2026, dohn-boundary-object-classifying-genai-learning-activities-2026, instructional-agents-multi-agent-course-gen, didactical-teacher-assistant-dimensional-modeling, instructional-guidance-genai-learning, courseblueprint-adaptive-video-generation, bridging-instructional-design-framework-math, cotal-formative-assessment-scoring-2026, genai-mindtool-generative-learning, ludia-udl-ai-thought-partner-2026, pchl-he-framework-genai-content-creation-2026, jeon-isd-agent-bench-2026, ai-web-agents-lesson-design-2025, airis-cognitively-activated-ai-physics-2026, wang-multi-agent-systems-learning-designers-2025, ai-tpack-teacher-multi-agent-workflow, halani-designing-for-reach-2026, fowlin-operationalizing-learning-principles-ai, ai-video-dual-gatekeeping-2026, rhaimi-productivemath-2025, kibar-ilgaz-ai-instructional-design-review-2026, graph-its-adaptive-algorithms-2026, making-ai-annoying-constrained-writing-2026, instructional-design-proficiency-masters-math-2026, ai-modeling-problem-generation-platform-2026, wang-teacher-ai-co-design-review-2026, talebzadeh-ai-group-activity-roles-2026, yasar-llms-iterative-pedagogical-design-2026, zeivots-postdigital-co-design-genai-2025, zhang-genai-l2-learning-meta-analysis-2026, williams-coding-curriculum-critique-2026, bubnys-sustainable-ai-reflective-learning-2026, lu-genai-acceptance-disciplinary-contexts-2026, wright-stride-backward-design-engineering-education-2026, meixner-comparison-planned-different-publicly-available-2026, hossain-content-design-enhances-student-engagement-2026]
connected_videos: [ai-adapted-learning-designer]
connected_podcasts: [friction-is-your-friend]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **学习设计**（亦称*教学设计*）— 通过分析学习需求，并设计、开发、实施与评价教学材料与活动，来系统化地创造有效学习体验的过程。人工智能正在改变学习设计：它自动化内容创建、促成[[adaptive-learning|适应性学习]]路径、支持数据驱动的迭代，并增强 — 而非取代 — 教学设计者的角色。

## 值得思考的问题

- 想想你体验过或设计过的一门课程或一节课。哪里是“教什么”（课程）的终点、“怎么教”（学习设计）的起点 — 两者又是如何互动的？
- 一个常见假设是更好的人工智能熟练度会自动产出更好的教育内容。本页用证据反驳了这一点：决定学习效果的是显性的教学结构 — 而非只是人工智能熟练度。你在哪里见过令人印象深刻却教不了人的产出？
- 如果一个人工智能工具能从一条提示生成整门课程，哪些人类决策变得更重要而非更次要？本页论证人工智能增强而非取代教学设计者的角色 — 那种被增强的角色会是什么样子？
- 像 ADDIE 这样的一些教学设计模型被当作僵化、线性的步骤使用。但本页把它们当作迭代的、灵活的规划启发式。什么时候过于刻板地遵循流程会损害好的设计？
- 本页表明，以教学为基础的提问 — 例如基于学习理论的五步框架 — 显著改善了高阶结果。如果你要构建一个人工智能导师，你会把什么编码进一个显性的设计层，使它的教学策略保持可追溯与可复现？

## 引言

学习设计桥接人工智能能力与有效教学法。[[curriculum-design|课程设计]]处理的是在项目层面教*什么*，而学习设计处理的是在课程与课堂层面*怎么*教。本知识库的文章既探索人工智能作为学习设计者的工具，也探索构建有效[[intelligent-tutoring|人工智能辅导]]系统的学习设计原则。

这种设计工作在实践中究竟涉及什么，本身是一个经验问题。[[tang-chatbots-learning-design-2026|Tang 等人（2026）]]编目了五名新手学习设计者与嵌入设计工具的聊天机器人之间的 1,378 个设计者—机器人轮次，发现对话聚集在预期学习成果与教学方法上，而非内容生成上。设计者在把课程成分转化为具体任务时，反复回到成果作为对齐检查，而助手的角色在不同阶段间转移 — 从澄清术语，到支持任务设计，再到截止前跑一遍核验。按这一证据，设计支持与其说是产出材料，不如说是保持设计意图的连贯。

[[learning-analytics|学习分析]]与生成式人工智能支持设计的不同部分：在一所澳大利亚[[higher-ed|大学]]的 11 个焦点小组中，分析话语与情境和课程层面的[[problem-solving|问题解决]]共现最多（0.32），而 GenAI 话语集中于[[assessment|评估设计]]（0.26）与为学生自主性而设计（0.15）（[[claassen-learning-analytics-genai-learning-design-2026|Claassen 等人（2026）]]）。

## 关键研究主题

**人工智能辅助的内容创建**是最直接具有变革性的应用。**[[curriculum-as-code-instructional-design-2026|Curriculum as Code]]**提出一个把生成式人工智能与 LaTeX 和 Python 整合以自动化[[stem-education|STEM]]材料创建的六阶段架构，在 8 个模块与 28 个项目情境上验证，学生质量评分 8.5–9.9/10。**[[instructional-agents-multi-agent-course-gen|Instructional Agents]]**使用一个围绕 ADDIE 模型结构化的多代理框架，由基于角色的代理（教学教师、教学设计者、课程协调者）协作生成完整课程材料。**[[courseblueprint-adaptive-video-generation|CourseBlueprint]]**提供一个结构化的流水线，用于基于课程语料的适应性[[pedagogy|教学]][[video-education|视频生成]]，表明显性的教学结构 — 而非只是人工智能熟练度 — 对教育内容生成至关重要。[[generative-ai|生成式人工智能]]平台还能在其产出的内容中体现学习设计原则：[[ai-modeling-problem-generation-platform-2026|一个生成数学建模问题的人工智能平台]]把既定设计原则与[[rag|检索增强生成]]相结合，通过 ADDIE 方法开发出有教学依据的任务与推荐，这是常规内容生成器所缺乏的。然而，这类人工智能辅助内容与课程生成的回报受教师自身专长所中介：[[choi-teacher-ai-interaction-lesson-design-2026|Choi 等人（2026）]]发现，经验丰富的教师批判性地把人工智能生成的课程想法适配于学生与情境（重新提问并扩充输出），而新手倾向于直接接受人工智能的建议 — 因此人工智能内容工具的教学价值取决于教师的经验与人工智能熟练度，而非工具本身。对[[wang-teacher-ai-co-design-review-2026|教师—人工智能协同设计学习任务]]（Wang、Liu 与 Islam 2026）的系统综述在 28 项研究（2015–2025）上于规模层面确认了这一模式：GenAI 主要用于课程规划、提示生成与创意构想，而主导的协作模式是人工智能作为助手/内容生成者，而非更完整的共同设计者 — 其中效率、响应性、[[creativity|创造力]]与[[equity-in-ai-education|公平]]反复作为可供性出现。[[talebzadeh-ai-group-activity-roles-2026|Talebzadeh（2026）]]为小组活动设计锐化了教师专长发现：无论对人工智能熟悉程度如何，经验丰富的教师在人工智能设计的合作活动中比新手产出更丰富、更具协同、更对齐 ZPD 的角色架构，把“教学提示素养”框定为把人工智能输出转化为有效[[collaborative-learning|差异化小组学习]]的杠杆。

Aila 试验为这一模式给出了一个备课时间的数字。在其随机化的[[primary-education|小学]]中，教师用该工具备每周课花 2.51 小时，而不用则花 3.32 小时，然而中位教师只有 21% 到 40% 的课程是从零开始设计的，而这正是从零开始的工具所针对的情形（[[roy-aila-lesson-planning-teacher-choices-2026|Roy 等，2026]]）。

生成材料不足之处在于课程契合：七名数学教师给人工智能生成的[[productive-failure|生产性失败]]问题在总体质量上接近人类出的题（M = 17.19 对 17.43/25），但在课程对齐上更低（M = 2.57 对 3.29），因此生成的问题仍需在长度、[[reading-education|阅读水平]]与视觉上编辑（[[rhaimi-productivemath-2025|Rhaimi 等人（2025）]]）。

某个系所对一套教材工作流程的正面评价，是地方性的证据，而非预测。生成式 AI 用于教材设计的接受度因学科而异，预测意向的前因也随之改变，因此一项试点的结果应当作为向其他学科提出的问题去传递，而不是作为保证（[[lu-genai-acceptance-disciplinary-contexts-2026|Lu 等（2026）]]）。

文字质量是另一处短板，而它与阅读水平不是一回事。[[clark-ai-generated-language-readability-2026|Clark 等（2026）]]表明，与保留意义的改述和人类基线相比，模型输出过度使用已知会带来理解成本的构式——低频 n-gram、堆叠名词、名物化动词、长依存、缩减的关系从句——因此 AI 撰写的解释与读物需要一次年级公式捕捉不到的编辑。

**有教学依据的人工智能辅导**把教学设计原则应用于人工智能系统设计。**[[didactical-teacher-assistant-dimensional-modeling|Brisson 等人]]**构建了一个教学法驱动的[[llm|大语言模型（LLM）]]教师助手，其辅导策略被编码在一个显性的外部层 — 使内容选择与教学法结构化可追溯、可复现，直接回应了[[rethinking-scaffolding-llm-tutors|Neagu et al. (2026)]]中的不透明关切。**[[instructional-guidance-genai-learning|Hou 等人]]**证明了一个基于生成式[[learning-theories|学习理论]]的五步[[prompt-engineering|提问]]框架显著改善了高阶认知结果，表明教学指导 — 而非只是人工智能可得性 — 决定学习效果。两者都连接到[[scaffolding|脚手架]]与[[intelligent-tutoring|智能辅导]]。

**框架与评价**提供了结构化的方法。**[[bridging-instructional-design-framework-math|Ventura et al. (2026)]]**与**[[cotal-formative-assessment-scoring-2026|CoTAL]]**示范了[[human-in-the-loop-ai|人在环]]设计原则。**[[genai-mindtool-generative-learning|Dabbagh and Fake (2026)]]**把人工智能定位为“心智工具” — 一个延伸而非取代学习者思维的认知伙伴 — 直接把教学设计理论应用于人工智能整合。**[[ludia-udl-ai-thought-partner-2026|LUDIA]]**应用通用学习设计原则，为教育者创建一个无障碍的人工智能思考伙伴，把教学设计连接到[[inclusive-learning|包容性学习]]。**[[airis-cognitively-activated-ai-physics-2026|AIRIS]]**（激活—探询—反思）是一个任务结构化框架，用于认知激活的人工智能使用，它界定人工智能的贡献，使预测、解释与评价仍属学习者 — 这是扎根于[[self-regulated-learning|自我调节学习]]、[[cognitive-load-theory|认知负荷理论]]与[[human-ai-collaboration|人机协作]]的探询循环的人工智能特定改编。与这些设计框架互补，[[dohn-boundary-object-classifying-genai-learning-activities-2026|Dohn 等人（2026）的分类法]]提供的是*分类*而非设计方法：六个类别（学习目标、内容、表征形式、认识论[[student-engagement|参与]]、社会设计、产物）让设计者与[[research-methods-aied|研究者]]通过显明[[learners|学习者]]为何、以何、如何、用什么、与谁接触 GenAI，来描述、比较并设想 GenAI 学习活动 — 它是作为边界对象经后数字对话构建的。智慧课堂框架把它延伸到[[teacher-education|教师教育]]：[[instructional-design-proficiency-masters-math-2026|Zhu、Liang、Mao 与 Wang（2026）]]为智慧教育提出一个三维框架 — 学习效果、信息与通信技术（ICT）与课堂组织 — 并在一门[[math-education|数学]]教育硕士课程中实例化之，该课程整合了[[automated-assessment|自动评分]]、个性化推荐与课前、课中、课后阶段的多元[[ai-feedback-quality|人工智能反馈]]。一项准实验显示，学生制定精确、有专业依据的教学目标的能力有显著提升，产生了可迁移的**D-T-E 模型**（学科需求—技术赋能—评价循环） — 这是面向把智慧教育概念付诸实际教学设计实践的[[educational-development|教师教育者]]的[[discipline-specific-aied|学科特定]]指导。

**为触及而设计。** Halani 的七杠杆框架对每个课程情境提问：当学生独自面对人工智能时，其中哪些仍然运作？像改变分数认证什么、或没有思考就无法完成的任务这样的结构性举措，比告诉学生过程要紧走得更远（[[halani-designing-for-reach-2026|Halani，2026]]）。

**约束工具以保护思维。** 一个为期九周的[[writing-education|论辩写作]]设计编排了由教师界定范围的[[conversational-ai|聊天机器人]] — 它们提问并拒绝生成学生散文 — 而四名高中生从被动的人工智能消费者转变为敢于反驳输出的评价者；与增益同步的是策略性约束，而非不受限制的生成能力（[[making-ai-annoying-constrained-writing-2026|Konradt、Boote 与 Taub（2026）]]）。

**评分规则引导的提问作为设计杠杆。** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]证明[[rubrics|评分规则]]充当人类教学意图与机器推断之间的中介界面：把评估标准当作可修订的设计制品 — 而非固定工具 — 并与大语言模型迭代地共同精炼它们，使学生设计工作上的大语言模型—人类一致性从 54.75% 提高到 81.25%。为大语言模型设计的评分规则必须平衡精确与灵活 — 太含糊引来自由解释，太僵化则把模型沦为模式匹配 — 而角色感知的提问（教师、同侪评审、基金评审）产生各异的评价性[[feedback|反馈]]。这把评分规则工程定位为塑造人工智能评价行为的具体学习设计实践，人在环监督仍不可或缺。

**面向教学设计的人工智能代理**把该领域延伸到[[agentic-ai|代理式人工智能]]。**[[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]**是第一个标准化的、有理论依据的基准，用于评价基于大语言模型的教学设计代理 — 其 25,795 个情境的情境矩阵（51 个情境变量 × 33 个来自 ADDIE 的 ISD 子步骤）表明，扎根于经典 ISD 框架（ADDIE、Dick & Carey、快速原型 ISD）的代理优于无理论代理，经验地验证了教学设计是一个结构化纪律，而非通用提问任务。代理不只是设计的*构建者*，也是*批评者*：[[ai-web-agents-lesson-design-2025|Wang、Mitchell 与 Piech（2025）]]使用一个自主网络代理，像学生一样浏览一个多步骤的在线课程，在真实学习者参与*之前*评价一个学习设计 — 它对[[student-experience|学生体验]]的描述预测新手将在哪里流失，并浮现可行动的设计反馈，优于每个基线乃至一个模拟的学生群体（在一门全局 CS1 课程上）。这把上线前的、代理式评价框定为人类设计迭代的低成本补充。**[[wang-multi-agent-systems-learning-designers-2025|Wang (2025)]]**与**[[instructional-agents-multi-agent-course-gen|Instructional Agents]]**探索围绕教学设计模型编排基于角色的代理的多代理框架，而**[[ai-tpack-teacher-multi-agent-workflow|AI-TPACK]]**考察教师与代理如何共同应用技术—教学—内容知识。这项工作把教学设计连接到[[benchmark|基准测试]]、[[ai-ed-evaluation|人工智能教育评价]]与大规模[[curriculum-design|课程]]的设计。

**适配内容的成本是时间，而不是工具技能。** 教育专业人员把时间、材料与相互竞争的职责列为制作差异化材料的障碍，只有 12% 把技术称为主要障碍（[[hilali-adaptive-learning-challenges-2026|Hilali 与 Chergui（2026）]]）。

## 与相关概念的关联

学习设计是[[ai-education|人工智能教育]]的桥接学科 — 它连接[[curriculum-design|课程设计]]（教什么）与[[scaffolding|脚手架]]（如何支持学习者）、[[educational-development|教育发展]]（如何培养教育者）以及[[generative-ai|生成式人工智能]]（工具本身）。它与[[teacher-role|教师角色]]紧密耦合，因为人工智能工具重塑了学习设计者与教师所做的事，也与[[ai-literacy|AI 素养]]耦合，因为有效的人工智能整合要求教育者理解人工智能的能力与局限。设计工作最终落实为一个*活动次序*：[[pedagogical-patterns|教学法模式]]编目经过测试的招式次序，因此设计者可以决定人工智能在课的何处上场，而不只是包含什么。[[learning-sciences|学习科学]]是这些原则背后的研究领域：本页覆盖创造学习体验的专业实践，而学习科学则对该实践及其设计做经验研究，并产生学习设计进而操作化的认知、[[motivation|动机]]与社会原则。

## 共同设计，以及什么必须留给人

共同设计是设计实践中关系性工作最不可替代的部分。[[zeivots-postdigital-co-design-genai-2025|Zeivots 等（2025）]]把[[generative-ai|GenAI]]当作一个不可靠的合作者，而不是起草工具，并围绕这种不可靠性构建一个三阶段序列：模型挑起、复数化与促进，而小组质询它的框定、生成反叙事，并主持审议本身。留给人是协商——哪些声音缺席、小组采纳哪种框定，以及共同理解将是什么。这篇文章是十九位作者的集体论坛，没有实验，因此该序列是关于实践的提议，而不是经过检验的方法。

一个三门课程的 MOOC 系列把设计者自己的工作流当作教学内容，把特定工具的演示与长期有效的设计原则分开，使材料能经受模型版本更替（[[quintana-generative-ai-learning-design-partner-2025|Quintana 等人（2025）]]）。

**关怀与公正是设计阶段的承诺，而不是收尾模块。** 三位在埃及与南非工作的教育发展工作者描述了一个以参与、公正、关怀与实践为基础的关怀性学习设计模型，并据此主张 AI 素养课程应先建立批判意识，再引入工具（[[bali-compassionate-learning-design-critical-ai-literacies-2026|Bali、Pallitt 与 Gachago（2026）]]）。在他们看来，课程末尾的伦理周来得太晚 —— 学生此时已对这些工具形成了习惯。其设计后果是：谁发言、谁的知识被表征、谁承担代价，都必须在选择活动时就确定下来，而不是在审核教学大纲时才确定。

## 学习设计如何决定学习增益

学习设计是决定人工智能产出[[learning-gains|学习增益]]还是只是人工智能抬高的表现的杠杆。知识库的证据是一致的：**同一个人工智能工具依围绕它的学习体验如何设计，可以产生巨大增益或净伤害。** [[instructional-guidance-genai-learning|Hou 等人]]表明，一个基于学习理论的五步提问框架显著改善了高阶认知结果，而单有人工智能可得性则不然；[[genai-mindtool-generative-learning|心智工具]]与[[airis-cognitively-activated-ai-physics-2026|AIRIS]]框架保全了学习者的认知工作，从而得到持久增益（而非任务效率）。保护[[learning-gains|学习收益]]的设计选择 — 要求学生先尝试的脚手架、带无辅助结局测量的[[formative-assessment|形式性评估]]、以及使学习者始终是行动者的教学结构 — 镜像了该领域的发现（见[[learning-gains|学习收益]]）：当人工智能教练时是强增益，当它作答时是伤害。反之，设计拙劣的人工智能整合课程沦为[[cognitive-offloading|表现—学习差距]]的牺牲品，表面的成功掩盖了没有学习。

一个示例相对于学生尝试所处的位置，正是这类选择之一：放在尝试之前的[[worked-examples|示例]]提供结构；而同样的示例若作为随时可查的答案册提供，就恰好取消了它们本应为之铺垫的练习。

设计杠杆实际被使用的频率是可以测量的：一项对 2019 至 2023 年间 71 项教育聊天机器人实证研究的系统综述发现，82% 的部署并未将其设计锚定在任何正式的教育理论或学习理论之上。这使无根基的设计成为已部署领域的属性，而非个别产品的属性——这也正是在工作流中编码教学法、而不是把它留给模型自行裁量的理由（[[tan-learning-companion-critical-reasoning-2026|Tan，2026]]）。

## 实践启示

对教学设计者、课程开发者以及构建人工智能辅助学习体验的工程师而言，知识库的发现转化为可行动的实践。在实践本身之前值得标出一条边界：本页所描述的学习设计是为已知队列设计一门课程，而同样原则被烤进一个将由许多课程 — 由设计者永远不会遇见的人讲授 — 使用的产品中，则是[[educational-technology-developers|教育技术开发者]]的工作，在那里默认值、可配置性与文档承载教学分量：

**把人工智能生成扎根于一个结构化的教学模型。** 人工智能内容的好坏只取决于它背后的教学结构 — 是显性结构而非人工智能熟练度决定质量。围绕一个公认的模型（ADDIE、Dick & Carey、快速原型）设计，并显式编码教学决策，而非依赖模型去推断它们。（[[courseblueprint-adaptive-video-generation|Islam et al. (2026)]]）（[[jeon-isd-agent-bench-2026|Jeon (2026)]]）（[[didactical-teacher-assistant-dimensional-modeling|Brisson et al. (2026)]]）

这个模型同时也是一份它遗漏了什么的清单。检视 ADDIE 的五个阶段，Williams 与 Prishtina（2026）发现每个阶段都遗漏了一项使用条件：分析阶段遗漏工具可及性，设计阶段遗漏教育者培训，开发阶段遗漏课程契合，实施阶段遗漏连通性与软件兼容性，评价阶段遗漏创造性（[[williams-coding-curriculum-critique-2026|Williams 与 Prishtina，2026]]）。角色变化与之并行：在 Ch'ng（2023） 的叙述中，学科专家不再起草内容，而成为核验模型产出的“访问者”，这使复核能力成为瓶颈。

**除了教学模型，还要采纳一个原则层面的框架。** 课程层面的模型结构一个设计；一个已发表的框架设定许多设计都应满足的标准。一个值得完整阅读的例子是 Digital Promise 的*Powerful Learning with Emerging Technology*，它把指导组织在三个原则之下 — 循证的、以学习者为中心的、建设技能的 — 每个都展开为实践与策略，并把[[privacy|隐私]]、[[explainable-ai|可解释性]]与公平附加到特定实践上，作为安全义务而非可选项。（[[powerful-learning-with-emerging-technology-2025|Mills (2025)]]）
**把人工智能配置匹配到任务，而非匹配到复杂程度。** [[pchl-he-framework-genai-content-creation-2026|Nalyvaiko（2026）]]区分四个层 — 提示、情境、载体与已验证的循环 — 并应用一个最小充分层原则：使用能给出可验证结果的最不复杂配置，因为增加编排会带来协调、核验、隐私与理解的代价。

**部署位置是第二个决定：模型被放进哪个环境。** 一个三年级计算艺术模块在 TouchDesigner 中运行一个预置的[[generative-ai|Stable Diffusion]]组件 —— 那是学生已经用来创作的基于节点的可视化编程环境 —— 因此在学生接触模型之前，本地嵌入以及文本与视觉数据的混合就已处理妥当。他们的精力花在模型对其材料做了什么上，而不是花在搭建推理栈上；13% 非常同意、45% 同意嵌入式版本比他们已熟悉的生成式系统更直观，另有 38% 持中立（[[leng-digital-art-education-computational-art-module-2026|Leng（2026）]]）。

**使用基于角色的多代理工作流进行内容生产。** 不用一个通用提示，而是编排不同的代理/角色（教学教师、教学设计者、课程协调者）通过一条明确的流水线协作 — 这镜像真实课程团队如何工作，并产出比单一提示更完整的材料。（[[instructional-agents-multi-agent-course-gen|Yao (2026)]]）（[[wang-multi-agent-systems-learning-designers-2025|Wang (2025)]]）

**提供教学指导，而非只是人工智能可得性。** 无论学习者直接与人工智能互动，还是与人工智能生成的材料互动，建立在学习理论上的指导（例如扎根于生成式学习原则的逐步提问[[scaffolding|支架]]）驱动高阶结果；单有可得性则不然。围绕心智如何学习来设计学习活动，并把人工智能当作延伸思维而非取代思维的认知“心智工具”。（[[instructional-guidance-genai-learning|Hou (2026)]]）（[[genai-mindtool-generative-learning|Dabbagh and Fake (2026)]]）

**对遗忘建模，并在衰退最严重处安排复习。** G4L 用一条由经过时间与重复次数驱动的艾宾浩斯遗忘曲线来表示知识衰退，并优先处理最易受衰退影响而非最近被评分过的单元（[[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes & Kovács（2026）]]）。

Fowlin 等人（2026）为决定人工智能在哪里进场增加了一个操作步骤：把一个活动解绑为最好独立完成的成分与最好与人工智能耦合的成分，使教育者的判断处于这一切分的中心（[[fowlin-operationalizing-learning-principles-ai|Fowlin 等人（2026）]]）。

**使内容可追溯、可复核。** 让人工智能输出先经人类设计者复核与纠正再到达学习者，并结构化人工智能生成，使教学理据（为何是这些内容、按此顺序）可被检视 — 这同时回应质量问题与损害[[trust|信任]]的不透明关切。（[[bridging-instructional-design-framework-math|Ventura et al. (2026)]]）（[[cotal-formative-assessment-scoring-2026|Cohn (2026)]]）
- **在脚本阶段而非合成之后复核人工智能生成的媒体。** PedaCo 把教育者的复核放在脚本上 — 在那里教学错误修复起来便宜 — 而先于任何渲染；被评为教学效度的分数从 3.07 升至 3.86，而自动的合成后层只改善了五个维度中的两个（[[ai-video-dual-gatekeeping-2026|Kim、Baek 与 Kwak（2026）]]）。

**从一开始就为[[accessibility|可及性]]设计。** 在构建人工智能工具与人工智能生成的材料时应用[[universal-design-for-learning|UDL]]原则，使其服务多样化的学习者，而非事后改造无障碍。（[[ludia-udl-ai-thought-partner-2026|Stark and Rostan (2026)]]）

**为交付媒介做规划。** 面向[[online-teaching-and-learning|在线教与学]]的教学设计不是线下设计的中性转译 — 媒介改变哪些脚手架、评估与互动是可行的，而人工智能同时放大了机会（可扩展的[[personalized-learning|个性化]]、常在的支持）与设计者必须规划的风险（[[academic-integrity|诚信]]、[[cognitive-offloading|认知外包]]）。在线环境中要像面对面一样刻意地设计人工智能的教学包装。

**对照基准而非凭感觉评价。** 如果你在构建一个教学设计代理，就对照一个标准化的、有理论依据的基准（例如[[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]）评价它，从而可以测量扎根于真实 ISD 框架是否真的比通用大语言模型改善输出。（[[jeon-isd-agent-bench-2026|Jeon (2026)]]）

- **人工智能正在重塑教学设计实践。** [[kibar-ilgaz-ai-instructional-design-review-2026|Kibar 与 Ilgaz（2026）]][[meta-analysis-systematic-review|系统综述]]了 28 项研究（2020–2025），发现人工智能协助设计者进行内容生成、模板与个性化，并被概念化为同事/协作者/伙伴而非只是工具 — 尽管教学对齐与实践者准备度仍是挑战。

- **被记录的活动集中于循环的一个阶段。**在一项对 78 项人工智能支持的教学设计研究的综述中，设计阶段的活动出现在 **78 项研究中的 74 项（95%）**，开发阶段出现在 44 项（56%），而分析阶段只达到 11 项（14%）、评价 10 项（13%）、实施 7 项（9%）；且**没有任何研究考察横跨完整 ADDIE 循环的人工智能支持**。这个循环是一种愿景，证据基础并未覆盖它；对任何被推销"人工智能驱动的课程开发"这一端到端能力的人来说，这一点要紧（[[spyropoulou-genai-instructional-design-systematic-review-2026|Spyropoulou 与 Kameas，2026]]）。
- **三种 AI 角色，按层级分布。***生成式*使用，即 AI 按教育者的指示产出设计内容，在 **96% 的研究**中占主导；*脚手架*式使用，即 AI 为设计者自己的推理提供结构，出现在 35% 中；*评价式*使用，即 AI 评估工件质量，出现在 21% 中。该领域绝大多数是在用 AI 做东西，而不是用它来质询自己的设计决定，这与综述单独指出为教育上有前景的那种"批判性朋友"配置恰好相反。
- **设计者要求的是可操控性，而不是自主性。** 八位教学设计者测试一个题目生成平台（[[wei-perspicacious-instructional-design-2026|Wei 等人，2026]]），希望掌控难度、格式与来源，给出 78.8 的 SUS 评分，并把信任称为采用的前提条件。

在 Zhang 及其同事的综述中，设计对效应的调节作用大于技术本身：同样的生成式 AI 能力，在学习者主导时产生 g = 0.92，在自主运行时产生 g = 0.34。因此交互模式是一项设计决策，而不是工具的一项属性（[[zhang-genai-l2-learning-meta-analysis-2026|Zhang 等人，2026]]）。

**一个反思性学习的设计与审计循环。** [[bubnys-sustainable-ai-reflective-learning-2026|Bubnys 等人（2026）]] 提出 SAREL——规定所要的反思能力与一个非 AI 对照项；分配[[agency|学习者控制]]以及一条等效的可及路径；要求[[reflection|反思]]与核验；在学习之外连同公平、工作量与资源使用一起评价；把证据回灌进重新设计——以此把 AI 支持的反思保持为一个比较性的设计问题，而不是采用所带来的假定收益。这五个阶段是一份未经检验的作者提议，用于提出正确的问题，而不是一种被检验过的方法。

**为课程之上与之下的层次而设计。** 一门课程是一个更大系统中的一个层次：其中的学习者带着[[prior-knowledge|先备知识]]与课外义务进入，而周围的机构设定工作量、采购与评估规则。[[learning-environments-as-systems|作为系统的学习环境]]命名了那种把这些层次当作相互作用来对待的立场，于是课程层面所选的工具要对照机构的约束与学习者的实际情况来核查，而不是仿佛课程是封闭的来评价它。

## 常见误解

- **"AI 备课把时间还给教师。"** 在随机化的小学中，教师**用该工具每周花 2.51 小时备课，而不用则花 3.32 小时**，然而**中位教师只有 21% 到 40% 的课程是从零开始设计的**。时间被节省了，而备课并没有变得实质更周全；节省下来的时间被积累起来，而不是被再投入。
- **"与 AI 共同设计已有充分证据。"** 一项关于[[wang-teacher-ai-co-design-review-2026|教师与 AI 共同设计学习任务]]的系统综述**在 28 项研究上于规模层面确认了这一模式**，它描述的是一种一致的实践，而非证明了更优的结果。
- **"评分规则是固定的输入。"** 评分规则充当**人类教学意图与机器推断之间的中介界面**：把评估标准当作**可修订的**，才使该工具能够承载教育者的意图。固定的评分规则会把机器的默认框定转移进评估之中。

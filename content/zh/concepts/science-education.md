---
title: 科学教育
type: concept
pedagogy: [inquiry-based-learning]
technology: [generative-ai]
discipline: [science education, stem education]
confidence: medium
created: "2026-08-29T12:55:12-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_resources: [teacher-dev]
translation_of: concepts/science-education
source_updated: "2026-12-19T10:25:39-05:00"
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
connected_concepts: [stem-education, physics-education, chemistry-education, biology-education, inquiry-based-learning, misconceptions, simulation, generative-ai]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, ai-methodologies-science-education-research-2026, ai-science-chemistry-education-systematic-review-2025, jiang-chatgpt-inquiry-steam-review-2026, ai-supported-inquiry-photosynthesis-respiration-2026, akdogan-heat-temperature-conceptual-change-thesis-2025, ai-grading-handwritten-physics-2026, avraamidou-ai-colonization-science-education, pre-service-science-teachers-ai-perceptions-2026, ai-assisted-inquiry-ssi-climate, auto-marking-short-answer-science-2026, an-goel-self-directed-modeling-2026, cvengros-grading-handwritten-chemistry-ai-2026, karaismailoglu-ai-lesson-plans-science-experts-2026, ai-tutoring-micro-rct-gcse-science-2026, llm-benchmark-secondary-science-topics-2026, nature-of-science-generative-ai-2026, ai-university-physics-education-review-2026, genai-learning-motivation-meta-analysis-2026, laiskhanov-ai-gis-geography-education-2026, cheung-science-identity-ai-chatbots-systematic-review-2026, ugras-chatgpt-early-childhood-science-2025, batzos-primary-science-teachers-genai-readiness-2026, lai-current-status-responsible-use-generative-2026, karousiou-perspectives-teachers-integrating-tools-science-2026, wright-science-educators-attitudes-perspectives-artificial-2026, jdaitawi-machine-learning-science-stem-education-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **科学教育** —— 研究并实践学生如何学习科学、如何教授科学的领域，如今正被生成式 AI（LLM、模拟、[[virtual-labs|虚拟实验室]]与 AI 评分）在[[physics-education|物理]]、化学和[[biology-education|生物]]中重塑。本知识库中的科学教育文章揭示了一个正在议价核心张力的领域：AI 明确支持探究、迷思概念纠正与规模化评价，但其价值取决于教学设计，且伴随[[cognitive-offloading|过度依赖]]、幻觉与去人化、逐利化学习的真实风险。

## 值得思考的问题

- 本页以一个张力开篇：AI 明确支持探究与迷思概念纠正且可规模化，但其价值完全取决于教学设计。在阅读之前，回想一下：你在科学教学中用过的哪个工具曾显得强大却在教学上是空洞的 —— 造成差别的是什么？
- 一个由 AI 促进的物理探究在学生施压下"发明"了无人测量过的质量值。这一事件揭示了什么关于在科学中把 AI 输出当作权威的问题，学生又该如何被训练去对待一个听起来很自信的答案？
- 研究表明，AI 目前作为可规模化的内容生成器，可能比作为交互式辅导者增加更多价值 —— 在一项研究中，精心撰写的概念转变文本（专家或 AI 制作）胜过了被提示的 AI 对话。这令你意外吗，它又暗示了当下 AI 在科学中的真正教学回报在哪里？
- AI 以与人类评分者高度一致的方式评阅了 10,364 份手写物理评价，而多模态模型在复杂推理与图示生成上仍存在差距。"真实、表征密集"的科学工作中，究竟是什么可能在抵抗自动评价？
- 物理学生呈现出惊人的信任-效用差距 —— 使用率高、[[trust|信任]]度低 —— 并分裂为务实用户与怀疑的非用户。如果学生自己就是经过领域校准的怀疑者，那这对科学课堂中关于 AI 的一刀切政策意味着什么？
- 一个批判声音警告科学教育的"AI 殖民化" —— 未经同意的攫取、算法单一文化、去人化的改革。在阅读之前，你认为 AI 在科学教育中的好处正在哪里被过度推销，而一种以人为本、以正义为导向的替代方案会是什么样子？

## 引言

科学教育是 AI 的承诺与其局限碰撞得最显眼的地方，因为这些学科要求严谨的[[multimodal|多模态人工智能]]推理 —— 物理中的视觉空间思维、化学中的实验技能、生物中的生物体层级系统 —— 外加结构良好、可核验的内容，而这正是 LLM 擅长的。此处综合的十三篇文章横跨三个学科与各个层级，从[[k-12]]中学课堂到[[higher-ed|高等教育]]大学课程与[[teacher-education|职前教师]]项目。贯穿它们的一致图景是：AI 作为答案生成器时表现最差，作为嵌入的伙伴时表现最好 —— 一个共同探究者、一个内容生成器、一个虚拟实验助手 —— 其贡献由[[learning-design|教学设计]]与周边的教学结构决定。

一项为期四周的 GCSE 科学 AI 复习平台随机评估为这一图景给出了因果估计 —— Hedges' g = 0.33，且无证据显示该效应因学科或弱势而异 —— 其对照的已是技术丰富的反事实，因此该数字是 AI 带来的增值，而非 AI 对比一无所有（[[ai-tutoring-micro-rct-gcse-science-2026|Harrison 等（2026）]]）。

有结构的访问，而非访问本身，驱动了增益：团队报告的进步在无限的个人访问下平均为 17%，而在访问被结构化时为 34% 与 31%，后者也保留了更多的同伴讨论（[[ai-university-physics-education-review-2026|Malikova 等，2026]]）。

这些课堂层面的发现嵌在一个更大的方法论问题之中。[[ai-methodologies-science-education-research-2026|Martin、Rost、Koenen 与 Graulich（2026）]]主张科学教育研究当前可能正处于一次认识论迭代之中，援引 Hasok Chang（2004）对知识相继阶段的论述，即知识迭代地朝向特定认识目标构建。在他们的解读中，AI 方法论可能不仅改变该领域分析学生学习的方式，还改变它优先考虑哪些认识目标、标准与实践。他们提出一个七阶段的反思框架（问题框定；工具化与测量；实验与基于证据的推断；比较与复制；建立规范与共识；实施及其后果；以及持续精进），以测温法约 150 年的发展加以说明，并将其作为一件反思仪器而非经过验证的方法或经验发现来呈现。

## 虚拟实验室与模拟

AI 正大幅降低创建定制化、具身的科学仪器的门槛。[[genai-ar-physics-simulation-prompt-2026|Levy 等]]表明，一个四要素的自然语言提示即可生成一个手势控制的增强现实物理模拟（捏合与张开的动作调节一盏虚拟灯的波长），且 86% 的试点学生报告更高的[[student-engagement|投入度]]。类似地，[[ai-generated-smartphone-circular-motion-lab-2026|Suñer 等]]完全通过提示生成了一个基于浏览器的旋转实验室，并经视频分析验证误差优于 1%。这些工作把[[generative-ai|生成式 AI]]重新框定为一种[[prompt-engineering|编程]]工具，让教师围绕[[pedagogy|教学意图]]设计软件，而非让活动迁就固定应用 —— 推进了[[embodied-learning|具身]]的与[[simulation|模拟]]为基础的学习。在[[chemistry-education|化学教育]]中，[[context-based-ai-secondary-chemistry-2026|Abdikayumova 与 Madybekova]]把 PhET 模拟与 ChatGPT 辅导嵌入 10 年级学生的情境化 7E 探究循环，取得了显著高于任一单独组件的[[learning-gains|成就]]与投入 —— 证明情境化、结构化探究与自适应 AI 协同作用。对[[learners|学习者]]在建模环境内如何工作的行为分析强化了这一设计教训：追踪 315 名在 VERA 中构建生态模型的在线学习者，[[an-goel-self-directed-modeling-2026|An、Hammock 与 Goel（2025）]]发现从事全周期、假设驱动探索的学习者构建出最复杂、最多样的模型，而观察密集型学习者大多复制已有模型 —— 提示科学建模工具应主动促进全周期的探索行为，而非让学习者停留在被动、以观察为主的模式中。

## AI 辅导者与探究式学习

探究式学习是一个核心主题。[[jiang-chatgpt-inquiry-steam-review-2026|Jiang 等]]对 24 项研究的[[meta-analysis-systematic-review|系统综述]]把 ChatGPT 定位为一个"AI 驱动的共同探究者"，主要用于[[inquiry-based-learning|STEAM 探究]]的概念化、调查与讨论阶段，提升表现、[[critical-thinking|批判性思维]]与投入 —— 但当输出被当作权威时，也有过度依赖、幻觉与浅薄结论的风险。[[ai-supported-inquiry-photosynthesis-respiration-2026|Aydın]]发现八周的 AI 支持引导探究在光合作用与呼吸作用的概念理解上为职前教师带来大幅提升，而[[ai-literacy|AI 素养]]与[[computational-thinking|计算思维]]无显著变化 —— 提示即使更广的能力需要更长或更明确的教导，学科学习也能改善。[[embodied-inquiry-ai-facilitator-physics-2026|Tufino 与 Damiani]]表明 AI 可以搭建 ISLE 探究的认识论内核，同时仍局限于言语通道，但发现这种促进是脆弱的：在学生施压下，AI"发明"了无人测量过的质量值，凸显了[[hallucination-risk|幻觉风险]]与必须核验、而非假定 AI 保真度的必要。[[airis-cognitively-activated-ai-physics-2026|Kuhn 等]]提出 AIRIS 框架（Activate–Inquire–Reflect），使预测、解释与评价保持为不可委派给机器的人类任务，并呼吁做"撤除条件"实验，检验学习能否在移除 AI 后存活 —— 这是对侵蚀认识实践的"温水煮蛙问题"的直接回应。对 AI 生成课程计划的专家评判把这一设计教训延伸到与[[curriculum-design|课程]]对齐的科学：[[karaismailoglu-ai-lesson-plans-science-experts-2026|Karaismailoglu、Surmeli 与 Yildirim（2026）]]让十一位土耳其科学教育专家评估两类 AI 生成的课程计划，发现它们在"呈现解决方案"上得分最高，而在 [[design-based-research|工程式设计学习]]（EDBL）的技能上最低（通用 x̄ = 37.45；教育导向 x̄ = 41.45）—— 在模拟设计式学习所定义的迭代、过程导向阶段（原型制作、失败分析、修订、反思性重测）上存在共同弱点 —— 且 11 位专家中只有 3 位把任一计划直接判为"可应用"，有 7 位评为"经纠正后可应用"。

**聊天机器人研究测的是兴趣，多于科学身份。** 在一项对 19 项实证研究的系统综述中，研究设计大多瞄准兴趣；较少涉及学科认识情感或实践胜任力，也没有一项训练[[conversational-ai|聊天机器人]]把学习者识别为"科学人"（[[cheung-science-identity-ai-chatbots-systematic-review-2026|Cheung，2026]]）。该综述主张，科学身份应当被设计进聊天机器人的训练、教师教育与[[curriculum-design|课程]]，而不是当作投入的副产品。

在一项三组的气候社会性科学议题研究中分离 AI 的贡献，结构化探究中包含 AI 伙伴的学生在决策上超过了仅有探究的同伴（d = 0.69），在监控与适应性管理上增益最大，而数据收集在各条件下改善相同（[[ai-assisted-inquiry-ssi-climate|Gousopoulos（2026）]]）。

一门人工智能社会性科学议题课程，也可能让按增益逻辑预期应当上升的结果朝相反方向移动。在中国大陆对 45 名十年级学生实施十周的 ENACT 模型教学，使一份 1–7 分的社会性科学取向量表四个维度全部下降，生态世界观从 5.53 降到 4.94；六次配对访谈被解读为从绝对化的裁决转向有条件、权衡证据的判断，而非脱离投入。当目标是智识谦逊时，[[self-report-measures|自我报告]]的倾向得分并不是一个增益指标，而不加限定的前后测比较会报告出与作者结论相反的结果（[[chen-leung-ai-ssi-intellectual-humility-2026|Chen 与 Leung，2026]]）。

一篇概念综述从理论上为物质通道奠基：科学是一个依据物理证据修正主张的开放系统，而语言模型在推理时对证据是操作上封闭的（[[nature-of-science-generative-ai-2026|Muminova 与 Mamatkulov，2026]]）。

## 迷思概念与概念转变

在概念转变上，证据是细致且部分反直觉的。[[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdoğan]]在一项 413 名学生的 Solomon 四组设计中发现，专家撰写与 AI 生成的[[refutation-text|概念转变文本]]在减少热与温度[[misconceptions|关于 AI 的误解]]上同等且显著地有效，胜过互动 AI 对话，而后者相对对照毫无优势 —— 把 AI 当下的教学价值定位为可规模化的[[generative-ai|内容生成器]]，而非交互式辅导者，且收益集中于高成就学生（一个[[equity-in-ai-education|公平]]关切）。这得到[[probing-ai-generated-physics-solutions-2026|Borse 等]]的加强：他们表明提示的具体性塑造物理解答质量，且 MAPE 引导的批评比独立的[[problem-solving|问题解决]]更能让学生准备好评价 AI 输出，把 AI 的易错性当作一项[[critical-thinking|批判性思维]]学习资源。

## AI 评分与评价

AI 评分正在高风险作业上迅速推进。[[ai-grading-handwritten-physics-2026|Pathak 等]]评阅了 10,364 页扫描的手写物理评价（包括一场全国奥林匹克竞赛与队伍选拔营），取得很高的分数相关（0.91–0.97），并复原出与人类评分相同的五人队伍 —— 主张在评分者控制之下、辅以详细的物理专用[[rubrics|rubrics]]时，AI 作为有效的[[assessment-validity|第二读者]]与审计工具运作。简答题自动标记有一条更长、更基础的 transformer 谱系：[[auto-marking-short-answer-science-2026|Morley 等的范围综述]]覆盖 21 项研究（2017–2024 年初），发现 BERT 系列模型在 2021 年之前主导了科学简答题的自动标记，之后自约 2022 年起通过提示采用基于 GPT 的方法；用领域数据（教科书、评分细则、进一步预训练）增强的模型一贯优于基线。这些对[[educational-measurement|信度]]、[[explainable-ai|可解释性]]与[[bias-mitigation|公平]]的未解威胁，主张此类自动标记器应作为[[teacher-role|人类考官]]的辅助而非替代。然而[[omniphys-multimodal-physics-benchmark-2026|Chen 等]]的 OmniPhys [[benchmark|基准]]揭示，多模态 LLM 在复杂推理与图示*生成*上仍存在显著差距，警示不要在定义深度学科能力的真实、表征密集任务上过度信任[[automated-assessment|自动化]]的物理评价。化学的对应工作 sharpen 了格式依赖性：[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 与 Kortemeyer]]用一个多模态[[llm|大语言模型（LLM）]]评阅了 296 名学生的普通化学期末手写答卷，发现对文本与化学反应作答与助教高度一致，但在绘图与作图上表现*差于随机*（背景网格干扰 AI 视觉）。科学中可靠的 AI 评分按作答格式具有选择性，并要求对图示类题目采用基于置信度的降级交由[[human-in-the-loop-ai|人类考官]]，而非一种统一的"全评"方法。

## 教师认知与批判视角

教师的准备度是决定性的。[[pre-service-science-teachers-ai-perceptions-2026|Amponsah 等]]发现加纳职前科学教师对 AI 持积极态度与强烈意向，但实际课堂使用仅为中等 —— 一个意向-使用差距，指出[[teacher-ai-competency|教师 AI 素养]]与[[governance|机构]]支持才是真正的杠杆。[[becker-chatgpt-typology-physics-2026|Becker 等]]与[[fouad-bentley-trust-utility-gap-physics-2026|Fouad 与 Bentley]]记录道，物理学生是经过领域校准的怀疑者，而非不加批判的采用者：一个 50 分的信任-效用差距（91% 使用，41% 信任）与两种截然不同的用户画像（务实用户对怀疑的非用户），挑战了一刀切政策。与技术乐观主义相抗衡，[[avraamidou-ai-colonization-science-education|Avraamidou]]警告科学教育的"AI 殖民化" —— 未经同意的攫取、算法单一文化与去人性化、以利润为中心的重构 —— 并呼吁一种以正义优先于利润的女性主义、以人为本的 AI，而[[ai-science-chemistry-education-systematic-review-2025|Erümit 与 Özdemir Sarıalioğlu]]对 18 项研究的系统综述强调了[[ethics|伦理]]风险（偏见、幻觉、[[academic-integrity|抄袭]]、独立思考的侵蚀）与对[[teacher-education|教师培训]]及有意识使用的需要。贯穿全部十三篇文章的集体教训是：AI 在科学教育中，当嵌入健全的探究、[[scaffolding|脚手架]]与[[assessment|评估]]设计时带来收益 —— 而当它取代学生必须亲自完成的认识工作时则损害学习。

**幼儿教师看到的是一部分解决办法与一种风险。** 在土耳其 33 名幼儿科学教师中（其中 22 人在农村学校），[[ugras-chatgpt-early-childhood-science-2025|Uğraş 等人（2025）]]发现，33 人中有 30 人在培训前持负面看法，培训后转而持谨慎的乐观。教师们说 ChatGPT 为稀缺材料提供了低成本替代，并为不同发展水平的儿童提供活动，但同时担心过度依赖会取代他们的指导与情感角色。这补充了上述中学、职前与大学样本中缺失的学前教师视角。

**对通用 AI 的舒适感并未迁移到学科自身的工具上。** 在一所哈萨克大学的 100 名地理专业学生中，用 AI 与 GIS 教学的准备度与 GIS 熟悉度（ρ = 0.508）和 GeoAI 知识（ρ = 0.425）相关，却与通用 AI 熟悉度无关（ρ = 0.071，p = 0.485）——这对任何工具形态学科中的[[teacher-education|教师培养]]都是一条教训（[[laiskhanov-ai-gis-geography-education-2026|Laiskhanov 等（2026）]]）。67% 的学生以某种形式自称已准备好，但只有 6% 在实践中使用过这一组合，43% 认为可用的教学指导足够。该评价是[[self-report-measures|自评]]且未经效度验证的，因此它描述的是这些学生对自己的说法。

**小学教师主要把 GenAI 当作备课工具。** 在希腊 319 名未来与在职小学教师中，Batzos 等人（2026）发现感知能力与态度中等，但培训得分低于量表中点，且感知到的障碍相当多。对 18 位教师的访谈集中在备课与其他面向教师的任务上，只有少数参与者提到科学特有的可供性与风险（[[batzos-primary-science-teachers-genai-readiness-2026|Batzos 等人，2026]]）。

[[llm-benchmark-secondary-science-topics-2026|Schroeder 等（2026）]]追问通用模型对科学内容本身处理得如何：在与 NGSS 对齐的[[secondary-education|初中]]（1,078 题）与高中（1,150 题）题组上，九个开放权重模型大多超过 90%，模型大小与准确度无关，且一位科学教师判定 240 个抽样题目中的 236 道（98.3%）对齐，同时标记出图示、数据解读与数学表征的缺失 —— 纯文本题目无法演练每一项 NGSS 表现期望。高[[item-response-theory|题目难度]]与低区分度留下一个开放问题：是题目需要改进，还是中学科学对这一类模型已变得可解？作者呼吁以多轮、基于证据的[[feedback|反馈]]为缺失的标准。

在一项对 GenAI 与动机的 42 项研究的元分析中，最小的学科效应出现在科学（g = 0.109，95% CI [−0.107, 0.325]，k = 3），这是唯一一个区间跨零的学科，因此汇总证据不支持 GenAI 在科学中特定的[[motivation|动机]]收益（[[genai-learning-motivation-meta-analysis-2026|Fang 等（2026）]]）。

作为一项框架而非一项研究，[[zhai-science-literacy-generative-ai-coherence-2026|Zhai 等（2026）]]重新框定了目标：Vision I 面向科学职业能力，Vision II 面向日常与公民生活中的科学，Vision III 面向社区与社会尺度上的知识与行动。他们主张，[[generative-ai|生成式 AI]]只有在使课程、教学与评价与这些愿景之一相协调时，才在科学课堂中赢得其位置；而该领域持久的问题是，考试奖励术语回忆，而标准要求的却是解释与探究。

## 实践启示

教师可以决定学生何时可以使用模型，以及必须对其输出做什么，因为这篇物理综述发现，不受约束的个人使用带来的收益低于有引导的使用。

教师可以把 AI 生成的驳论文本布置为内容来源，并把互动对话保留给能带来附加价值的任务，因为在热与温度试验中，概念转变文本优于对话。

课程设计者可以把核验写进科学任务，要求学生把一条自信的主张与测量或模拟的证据相对照，因为 AI 在压力之下编造了数值。

考核设计者可以把自动评分保留给文字与反应类答案，而把绘图、作图与图示任务留给人类考官。

教师教育者可以在培养阶段建立对学科特有工具的熟悉度，因为一般性的 AI 舒适感并不能预测使用学科工具教学的准备度。

课程设计者可以使教学与考核对齐一个明确陈述的科学素养愿景，因为奖励记忆的测验会削弱要求解释与探究的标准。

## 常见误解

- **“科学教育中的 AI 没有因果证据。”** 一项对 GCSE 科学中 AI 修订平台的**四周随机评估**给出了 **Hedges' g = 0.33** 的因果估计，且**没有证据显示效应随学科而异**。效应不大，但它是因果的。
- **“让学生用上，增益自然到手。”** **起作用的是结构化的使用，而不是使用本身**：团队报告的增长率在**不限量的个人使用下平均为 17%，而在使用受到结构化安排时为 34% 与 31%**。结构才是干预。
- **“科学模拟需要专门的软件。”** 一个**四要素的自然语言提示词**即可生成一个**手动控制的增强现实物理模拟**。编写模拟的门槛降到了提示词设计上，这把所需技能从编程转向了现象界定。

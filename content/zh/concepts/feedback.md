---
connected_resources: [clarity, pedagogical-promptbook, snorkl]
title: 反馈
created: "2026-08-15T19:02:13-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
assessment: [ai-feedback-quality, assessment, automated-assessment, feedback, feedback-literacy, formative-assessment, peer-assessment, dialogic-feedback, feedback-uptake, evaluative-judgment]
connected_faqs: [developing-ai-tutor, ai-feedback-at-scale, check-learning-after-ai-feedback]
connected_podcasts: [correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop]
confidence: high
translation_of: concepts/feedback
source_updated: "2026-12-15T17:05:00-05:00"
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
connected_concepts: [pedagogical-patterns, eportfolio, ai-feedback-quality, feedback-literacy, formative-assessment, summative-assessment, peer-assessment, self-assessment, automated-assessment, assessment, authentic-assessment, assessment-validity, self-regulated-learning, ai-literacy, scaffolding, writing-education, reflection, dialogic-feedback, feedback-uptake, evaluative-judgment]
connected_articles: [morris-same-feedback-different-source-2026, meyer-teacher-ai-feedback-writing-2026, liu-ai-feedback-motivational-pathways-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, guberman-control-or-support-grading-2026, humburg-scistory-ai-supported-inquiry-science-learning-games-2025, jansen-argumentative-writing-feedback-receptivity-2026, ai-agents-joyful-assessment-third-space-2026, student-perspectives-ai-writing-grading-2026, usher-faraon-who-grades-best-2026, layer-sensitive-cognitive-offloading-writing-2026, farrokhnia-genai-feedback-student-revisions-2026, yilmaz-genai-feedback-srl-online-higher-ed-2026, chang-genai-peer-feedback-collaborative-argumentation-2026, luo-eaton-ai-student-feedback-ethics-2026, metacognitive-training-optimal-cognitive-offloading-2026, liu-deris-ai-feedback-literacy-uptake, mendoza-ai-feedback-feedback-literacy-srl, rethinking-ai-writing-feedback-literacy, jin-genai-learning-analytics-feedback-literacy, irwin-muller-efl-peer-feedback-literacy, ai-generated-feedback-higher-ed, care-full-feedback-genai, ai-feedback-ecosystem-higher-education-2026, learner-centered-feedback-ai, genai-feedback-design-multisite-experiment, ai-feedback-critical-thinking-writing-2026, richmond-nicholls-genai-psych-feedback-ai-literacies, zhao-learnlens-feedback-educators-loop, sequenced-ai-feedback-learning, becerra-aicofe-feedback-2026, automated-formative-assessments-a-level-sciences, fenton-oral-exams-ai-authentic-assessment-2025, marked-pedagogies-linguistic-bias-writing-feedback, shap-llm-rationales-teaching-quality-assessment, llm-adaptive-programming-error-explanations-2026, student-perceptions-ai-study-productivity-2026, yasar-llms-iterative-pedagogical-design-2026, gpt4-feedback-student-activation-2026, reddig-maclellan-personalized-feedback-llm-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, mesny-innovative-assessment-grading-management-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, tripartite-feedback-framework-ai-assessment-2026, structured-reflection-ai-explanatory-feedback-2026, bounded-reliance-ai-writing-feedback-2026, pivot-generative-video-tutors-stem-2026, llm-feedback-focus-adaptivity-student-writing-2026, nlp-student-evaluation-teaching-scoping-review-2026, nazaretsky-feedback-source-bias-2025, ai-powered-writing-feedback-awe-review-2026, zhao-ji-appraisal-human-ai-revisions-2026, xu-automated-feedback-tutor-training-2025, etq-ai-conversational-teacher-training-2026, assessment-feedback-trilemma-model-2026, porcaro-ai-grading-benchmark-2026, liu-ai-generated-teacher-feedback-writing-motivation-rct-2026, xian-process-visualization-feedback-news-translation-2026, zhang-genai-l2-learning-meta-analysis-2026, wang-human-ai-vs-teacher-collaboration-instructional-design-2026, mejeh-fromm-srl-adaptive-learning-feedback-2026, leppla-smokechem-ai-peer-feedback-argumentation-2026, elkhodr-eliciting-student-authority-over-feedback-2026, shafiee-rad-effects-dialogic-monologic-non-feedback-2026, xiangming-interplay-effects-feedback-individual-differences-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **反馈（feedback）** —— 提供给学习者、关于其表现或理解情况的信息，旨在弥合当前表现与期望表现之间的差距。在[[ai-education|教育中的人工智能]]领域，反馈已成为一个核心且迅速转变的主题：[[ai-technologies|AI 系统]]如今生成反馈、递送反馈，甚至教学生如何使用反馈，重塑着反馈过程的每一个阶段。

## 值得思考的问题

- 反馈常被想象为递交给学习者的信息，但[[research-methods-aied|研究]]认为，只有当学习者理解并据以行动时，它才算"真正"的反馈。如果反馈是一种关系而非一条消息，我们的递送方式应当发生什么改变？
- 学生对于反馈来自 AI 还是人类的感知，会改变他们从中学到多少。你认为为什么反馈的*来源*如此重要——这对你所在情境中的 AI 生成反馈意味着什么？
- 即时反馈可能是个陷阱："正确答案陷阱"表明，只是照抄订正的学生学得更少。即时反馈何时有帮助，何时又会短路掉它本想支持的学习？
- 研究甚至发现，一段精心设计的反馈序列——鼓励、提示、答案——本意是培养自主性，却尽管提升了[[student-engagement|投入度]]而实际*损害*了学习。如果学生对让他们学得更少的反馈感觉良好，我们该优化什么？
- 反馈被描述为一个有组成部分的系统：反馈回路、提供质量、学习者的接收能力，以及[[assessment|评估]]情境。如果你想改进自己课程中的反馈，你会先修哪一部分，为什么？

## 引言

这是知识库中所有反馈相关概念的总括概念。反馈位于评估与学习的交汇处：没有反馈，评估只能测量表现而不能改进表现；有了有效的反馈，评估本身便成为一次学习事件。知识库将反馈视为一个具有多个侧面的**系统**——反馈自身的质量（[[ai-feedback-quality|AI 反馈质量]]）、弥合学习差距的回路、学习者使用反馈的能力（[[feedback-literacy|反馈素养]]），以及反馈所处的评估情境（[[formative-assessment|形式性评估]]、[[peer-assessment|同伴互评]]、[[automated-assessment|自动化评估]]）。

- **[[yilmaz-genai-feedback-srl-online-higher-ed-2026|Yilmaz 等人]]**表明，学生对反馈*来源*（AI 与人类）的感知塑造了从[[generative-ai|生成式 AI]]反馈中的自我调节学习——这是对反馈有效性论断的一个关键限定。
- **[[nazaretsky-feedback-source-bias-2025|Nazaretsky 等人（2025）]]**将来源与内容分离：472 名洛桑联邦理工学院（EPFL）学生先盲评自己作品上内容可比的人类反馈与 GPT-4.0 反馈，在来源披露后再评一次，多数人无法可靠区分两者（472 人中 287 人猜对）。标签揭示后，AI 版本评分下降而人类版本上升——在真实性（Genuineness）上差异显著（p < .01）——提供者可信度也清晰分离（人类 μ = 3.28，AI μ = 2.25，Cohen's d = 0.57）。由于两个版本在正确性与认知质量上可比，这一偏见附着于提供者而非文本。[[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等人（2026）]]把反馈可信度一路传导到学习：在一篇 AI 辅助的文章之后，对 230 名商科学生而言，可信度预测了感知到的学习，其先行因素是感知能力与类人[[empathy|共情]]。

## 反馈系统

反馈最好被理解为一个由相互作用的组成部分构成的连通系统，而非单一事件，知识库将每一部分都记录为独立的概念：

- **反馈回路** —— 反馈弥合当前表现与期望表现之间差距的机制；驱动学习的"表现 → 反馈 → 修改 → 表现改进"循环。
- **[[ai-feedback-quality|AI 反馈质量]]** —— AI 生成反馈的准确性、有用性、及时性与[[pedagogy|教学性]]价值；系统的提供侧。
- **[[feedback-literacy|反馈素养]]** —— 学生理解、评估并据以行动反馈所需的能力与倾向；系统的接收侧。
- **[[formative-assessment|形式性评估]]** —— 反馈被用于在学习仍在进行时改进学习、而非仅仅评判学习的评估情境。
- **[[peer-assessment|同伴互评]]** —— [[learners|学习者]]之间交换的反馈，日益受到 AI 增强，也是培养反馈素养的场所。
- **[[automated-assessment|自动化评估]]** —— AI 驱动的评分与反馈，从[[automated-essay-scoring|自动作文评分]]到置信度感知的简答评分。
- **各部分之间相互取舍。**设计反馈意味着在[[usability-research|可用性]]、来源与可持续性之间做选择，而不是把三者都最大化；[[assessment-feedback-trilemma-model-2026|Pedlow 等人（2026）]]把可持续性当作一根支点，它不得依赖任何单一个体、单一资源或单一机构条件。

### 反馈回路

反馈回路是 AI 系统评估学生作业、递送反馈、观察学生反应并据此调整后续教学的循环过程。AI 介导的反馈回路在多个时间尺度上运作：

- **即时反馈：**[[automated-assessment|自动评分系统]]与[[intelligent-tutoring|AI 导师]]在[[problem-solving|问题解决]]过程中提供实时纠错。[[correct-answer-trap-ai-tutor|正确答案陷阱研究]]表明，如果学生只是照抄订正，即时反馈会使学习短路。导师可以用 LLM 生成这种即时纠错反馈，但这一过程仍不完美。在 Apprentice Tutor 大学代数平台的 6,926 条记录事务中，[[reddig-maclellan-personalized-feedback-llm-2026|Reddig、Arora 与 MacLellan（2025）]]发现 GPT-4 生成的提示约 66% 的时间针对学生具体错误，但约 35% 的提示过于笼统、不正确，或过早泄露答案，且基于 LLM 的自动质量检查与人类判断错位——这印证了未加审核的 AI 反馈在即时回路中存在真实的短路风险。
- **作业层面的反馈：**[[formative-assessment|形式性评估]]系统与[[ai-feedback-quality|AI 反馈质量研究]]考察 AI 生成的作业反馈能否改进后续作业。[[sequenced-ai-feedback-learning|序列化反馈研究]]检验反馈的顺序是否重要。
- **课程层面的回路：**[[learning-analytics|学习分析仪表盘]]与[[edtech-platform|教育平台]]跨作业聚合反馈，以识别模式并推荐干预。

反馈回路的有效性取决于[[ai-feedback-quality|反馈质量]]——准确性、具体性、及时性与可操作性。[[becerra-aicofe-feedback-2026|AI 同伴反馈系统]]为回路增添了社会维度。

**回路中的人：**反馈回路并非纯粹自动化——教师往往在 AI 生成的反馈抵达学习者之前先行中介。[[learner-centered-feedback-ai|对教师用 AI 反馈工具的研究]]（例如将 ML 检测器与[[llm|大语言模型（LLM）]]改写器结合的 PolyFeed 工具）发现，教师会运用专业判断来**接受、编辑或拒绝** AI 建议——一种"协助但验证"的模式——并系统性地缓和夸大的赞扬与泛泛的建议，以保护真实性与声音。反馈的**关系性/[[affective-computing|情感]]维度**（师生关系、鼓励）最强烈地抵制 AI 委托，表明回路的这一部分本质上仍属于人类。这种人在回路的介导连接着[[human-in-the-loop-ai|人在回路]]与[[teacher-role|教师角色]]。

- **关系性代价是可测量的，且可与质量分离。**在一项有 287 名写作者参与的三臂[[rct|随机对照试验]]中，AI 反馈与教师反馈同等提升了修改后作文的质量（*d* = 0.60 与 0.59），但教师反馈通过感知到的关联感提升了[[motivation|内在动机]]（[[liu-ai-generated-teacher-feedback-writing-motivation-rct-2026|Liu & Shi（2026）]]）。

接收者评判的是安排，而非来源。在三所校区用七点量表测量，教职员工对"AI 反馈单独起作用"的舒适度为 2.857，学生为 3.179，两者都低于中点。先由 AI 反馈、再由教师反馈得到教职员工 4.912、学生 5.316，是两组都置于中立以上的唯一配置；题项计数为 34 名教职员工与 234 或 235 名学生。未报告差异检验，因此这一差距是描述性的（[[roe-genai-future-feedback-student-staff-perspectives-2024|Roe 等人，2024]]）。

Luo 与 Eaton 的[[educational-policy-ai|政策]]评论强化了同一点：50 所排名最前的大学中只有 14 所对教师用 AI 做反馈有具体指引，而学生将未披露的 AI 反馈描述为"不真诚"，使透明度与同意成为[[ethics|伦理]]实践的前提而非礼数（[[luo-eaton-ai-student-feedback-ethics-2026|Luo & Eaton（2026）]]）。

LearnLens 把这种介导变成了一种机制：它把教师的编辑视为不满的信号而非订正，将额外的算力用于更深入的反思，而不是返回快速答案，其教师每次作业的中位时间从 10–30 分钟降到五分钟以下（[[zhao-learnlens-feedback-educators-loop|Zhao 等人（2025）]]）。

关系性解读比替代论更深刻。在一项有 12 名学生与 18 名教育者参与的工作坊中，[[ai-feedback-ecosystem-higher-education-2026|Bearman 等人（2026）]]发现，学生把 AI 当作一个额外但有缺陷的来源，将其与评分标准、讲义、讨论板和教育者的评语加以权衡，并在人工回应迟缓时用它作为权宜之计；有人把教育者单薄的评语粘贴进[[conversational-ai|聊天机器人]]，以弄清下一步该做什么。AI 的存在改变了关系，而非仅仅增加评语——以至于有一名学生不再信任讨论板上的同伴反馈，认为它可能是 AI 写的。作者因此提出"人在回路"（humans-as-the-loop）：让人们帮助人们随时间建立更强的反馈关系，取代对机器输出的监督。

[[care-full-feedback-genai|Winstone 等人（2026）]]将生成式 AI 反馈重新框定为关怀（care）的问题——一种伦理的、关系性的实践，而非信息传递——并命名了一种"安全空间悖论"：该工具降低的个人风险，可能放弃了对学生面对职业反馈中摩擦的预备。

### AI 如何改变反馈

AI 在三个有影响的方向上改变反馈，每一个都提高了其他侧面的风险：

- **体量与即时性。**AI 可以即时、大规模地生成反馈，大幅增加学生收到的反馈量。[[genai-feedback-design-multisite-experiment|多站点生成式 AI 反馈研究]]与[[ai-generated-feedback-higher-ed|高等教育中的 AI 反馈]]记录了 AI 反馈在可接受性与支持性上被体验为与教师反馈相当。一项遵循 PRISMA 的[[meta-analysis-systematic-review|系统综述]]（2023–2025 年 42 项实证研究）印证了这一规模效益——LLM 能加速评分并大规模递送快速、个性化的反馈，尤其在大型或[[higher-ed|高等教育]]班级中。它提醒，这类反馈有时过于泛泛或与所给分数不一致，且在较长、[[multilingual-learning|多语言]]或细微的任务上可靠性下降（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz and Wyrwa (2026)]]）。
- **解释必须被检验，不能被信任。** 对基于量规的教学质量评分，模型无关的 SHAP 归因被证明比 LLM 生成的理由更忠实：删除排名最靠前的句子使预测的移动更为连贯，且 SHAP 可跨架构迁移，而 LLM 的自我解释则不能（[[shap-llm-rationales-teaching-quality-assessment|Bueno 等，2026]]）。
- **有用性与权威是两个分开的裁决。** 13 名被告知 ChatGPT 已为自己的写作打过分的[[undergraduate-education|本科生]]觉得反馈清晰有用，却几乎都把这一判断与接受系统作为评分者分开——一种双裁决的信任分裂，使透明度成为一项教学干预（[[student-perspectives-ai-writing-grading-2026|AlGhamdi，2026]]）。
- **对机器草稿做量规批评造就了评判者。** 在一次二年级心理学评估中，学生先对照评分[[rubrics|量规]]给一份由 ChatGPT 起草的媒体稿打分，然后再修改它：94% 的人把其对目标与方法的覆盖评为及格档或更低，而 92% 认为其文风通过，且越早投入量规，剧本修改越好（d = 0.36）（[[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond 与 Nicholls，2025]]）。

- **[[personalized-learning|个性化]]是偏见的载体。**在八年级作文保持不变的情况下，四个 LLM 对被种族、语言或残疾标记的学生过度赞扬并保留批评——因此向反馈系统输入哪些学生属性是一个公平性决策，而非中立决策（[[marked-pedagogies-linguistic-bias-writing-feedback|Tan、Phalen 与 Demszky（2026）]]）。

- **对学习者的评估要求。**由于 AI 反馈可能不准确或出现幻觉，学生必须判断是否[[trust|信任]]并据以行动。这正是[[feedback-literacy|反馈素养]]与[[trust-calibration|信任校准]]变得决定性之处：[[mendoza-ai-feedback-feedback-literacy-srl|Mendoza 等人（2026）]]表明，只有具备反馈素养的学生才能将 AI 反馈转化为[[self-regulated-learning|自我调节学习]]收益，而[[llm-fallacy-misattribution|LLM 谬误]]刻画了学生可能把 AI 反馈过度归功于自己能力的现象。

- **反馈素养靠使用建立，而非靠人口统计特征。**在 486 名英语作为外语（EFL）本科生中，只有 AI 工具使用频率能预测 AI 反馈素养（β = 0.29）——而非专业或年级——因此为 AI 介导反馈搭建可及的支架，既是设计问题也是[[equity-in-ai-education|公平]]性问题（[[liu-deris-ai-feedback-literacy-uptake|Liu & Deris（2025）]]）。

- **实验室认可不等于学期使用。**全部 18 名学生在实验课上对生成式 AI 解释功能反应积极，但整个学期只有一半使用过它，理由是教师反馈已足够清楚时存在不匹配、不相关与冗余（[[jin-genai-learning-analytics-feedback-literacy|Jin 等人（2025）]]）。

- **是信任与关怀而非准确性制约接收。**17 名 EFL 学生给 AI 写作助手很高的专业评价，却因其数据处理而怀疑其可信度，并将其善意评为最低，只授权它处理宽泛的语言问题；还有人认为其建议数量多到难以应付（[[bounded-reliance-ai-writing-feedback-2026|Serpil & Mor，2026]]）。

- **任务层面的适配性：按认识状态给反馈分类。**[[tripartite-feedback-framework-ai-assessment-2026|Venetsanos（2026）]]认为，该领域依赖的框架——Hattie 与 Timperley 的层次、Boud 与 Molloy 的设计原则——解释的是反馈在学习中的*作用位置*，而非一项给定的反馈任务是否涉及规则核查、事实核验或解释性判断，而恰恰是后一种区分决定了自动化是否站得住脚。提出的三分法是：低层的结构与呈现反馈（格式、引用、语法、句子层面的清晰度——对照明确标准的规则判断，可安全自动化）。第二层是中层的事实与程序核验（一次计算是否正确使用了规定方法、一个陈述的事实是否与权威来源相符——与既有知识比较，而非对推理的判断）。第三层是高层的[[critical-thinking|批判性评估]]与综合，其判断是解释性的、必须保留给人。这些层次是维度而非阶梯：一次计算可以呈现正确、算术错误、同时方法上不恰当，并同时引来核验、过程反馈与自我调节反馈。该框架最尖锐的边界案例是清晰度：句子层面的清晰度属于表层，但*论证性*的不清晰往往意味着概念把握不完整，因此被标记的实例应升级为人工审阅，而非当作文字来订正——修改文字会放过真正的问题。

- **角色感知的反馈。**[[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]表明，[[prompt-engineering|提示]]同一个 LLM 以不同角色——教师、同伴审稿人、基金评审人——评估同一件学生作品，会产生性质上截然不同的反馈：教师式的鼓励且面向过程，同伴式的支持且对话式，基金评审人式的正式且面向结果。这些差异是认识上的，而非仅是风格上的，凸显了设计实践的不同侧面——证明角色感知的提示可以生成对角色敏感的评估性反馈，而非单一的泛泛回应。

- **分工依阶段而异。**在一项随机的[[design-thinking|设计思维]]实验中，生成式 AI 反馈在"共情"阶段带来更大的收益，因为学生看重及时性与[[privacy|隐私]]；而教师在"原型"阶段带来的收益更大，因为情境锚定更重要（[[fei-hybrid-intelligence-feedback-design-thinking-2026|Fei，2026]]）。

- **教师的反馈可以用实证方法归为十类。**[[lee-feedback-taxonomy-math-data-mining-2025|Lee 等人（2025）]]由六名专家编码者对 100 条教师就[[secondary-education|中学]]数学开放性回答撰写的反馈信息进行编码。
对 108 个非空变量做 Promax 旋转的 12 因子最小秩因子分析，并用轮廓系数选取 K 均值聚类，得到 10 个类型——直接订正、针对性肯定、提示、非言语肯定、反问、展示过程、泛泛评论、直接批评、示例演示与非特定性积极评价。
在最大的几个类簇中，出现次数分别为 26、16、4、2 与 1。

- **反馈素养与校准是可分的杠杆。**在 120 名本科生中，一份反馈素养脚本（Filter–Reason–Act–Check）提升了[[writing-education|写作]]质量、有效接收与深度修改，一项评估—表现校准活动改善了[[self-assessment|自评]]准确性并降低了过度自信，两者结合产生了最大的写作收益，且在 AI 支持撤除后保持最强（[[rethinking-ai-writing-feedback-literacy|Dai（2026）]]）。

- **清晰不等于有效。**经 LLM 改写的 Python 错误信息被评为显著更易读、认知负担更低，但在修复率、尝试次数或修复时间上没有产生显著提升（[[llm-adaptive-programming-error-explanations-2026|Moraru、Biswas 与 Gadiraju（2026）]]）。

- **比较修改路径让立场可见。** 一项对 168 篇议论文的评价分析发现，同伴反馈带来的修改变得更收缩（contractive），而 AI 修改保持了收缩与扩展的均衡混合，因此把两者依次运行，能让学生看到各自如何处理对立观点（[[zhao-ji-appraisal-human-ai-revisions-2026|Zhao 与 Ji，2026]]）。

### 什么让反馈有效：校准证据

[[metacognitive-training-optimal-cognitive-offloading-2026|Ngai & Gilbert（2026）]]就反馈设计给出了一个与 AIED 直接相关的干净实验结果：**真实的、即时的、逐试次的、与学习者自己先前预测挂钩的反馈才是改变行为的东西——仅有预测或信念是不够的**。在他们的四组设计中，反馈加上先前的表现预测改善了校准与行为，而只有预测则毫无作用，再加一个明确的过度/不足自信标签也没有更多作用。LLM 还可以在此过程中充当校准伙伴：[[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]发现，在评分量规细化之后，LLM 在应用表现阈值时比一些人类评分者更一致——这对标准化会议与[[formative-assessment|形成性同伴反馈]]环境有用，模型在此帮助校准[[evaluative-judgment|评估性判断]]而非取代它。这与知识库的反馈系统观一致：反馈的力量在于对照学习者*自己*的估计弥合差距（提供—接收配对），有效的反馈应当是即时的、准确的、明确连接到学习者所预测的东西——这是 AI 反馈系统与[[feedback-literacy|反馈素养]]训练共同的设计原则。

然而，努力并不自动地就是缺失的成分。在一项有 302 名美国成年人学习 Python 入门的预注册组间实验中，[[structured-reflection-ai-explanatory-feedback-2026|Asher、Gold 与 Carvalho（2025）]]把个性化的[[llm|Claude Sonnet 3.5]]解释性反馈与一个三步自我解释提示配对——对每一处错误代码段，正确代码做什么、学习者自己的尝试为何失败——而增加的反思没有带来任何收获。[[reflection|反思实践]]组花 4.1 分钟审阅反馈，而普通练习组为 2.1 分钟（t(267) = 11.30, p < .001），这使得只能做 2.0 道练习而非 3.4 道（t(267) = 8.20, p < .001）；每道题的价值两种情况下相同（反思 × 题号 OR = 1.03, z = 0.23, p = .486），因此普通练习以更高的掌握度收尾，79% 对 65%（d = .41），且在近[[transfer-of-learning|迁移]]、远迁移或代码评估题目上从未落后。反思也未兑现它瞄准的元认知收益：学习判断在各组间没有差异，练习条件的校准更好（不足自信 11 个点，对视频观看者过度自信 20 个点，d = −.93），报告的[[cognitive-offloading|分心]]也更少（d = −.80）——而反思者的反思平均只有 35 个词。作者的解读是，AI 反馈已经提供了自我解释通常所补充的[[scaffolding|支架]]——一条指出错误、解释正确方法并描述底层概念的信息，留给反思提示可做的事已经不多——而仍在学习陌生语法时写反思，与建立可迁移技能所需的多样化重复直接竞争。这在加工深度轴上为[[desirable-difficulties|可取的困难]]与[[productive-failure|生产性失败]]定位了一个边界条件：当努力驱动额外的提取、应用或比较时它才有回报，而当学习者已收到针对其具体错误的个性化解释时它就是冗余的。它还牵涉[[ai-feedback-quality|反馈质量]]如何与[[self-regulated-learning|接收]]互动：反馈越是详尽且有针对性，附加层能增值的空间就越窄，这使设计注意力从深化单个片段转向把稀缺的练习分钟花在题量、题目多样性与反思时机（如检测到平台期之时）上——该研究只检验了一种未经审核的增强，作者也指出这些变体仍待开放。

一个要求更深反思的提示，能帮助学生调节自己的工作吗？[[mejeh-fromm-srl-adaptive-learning-feedback-2026|Mejeh 与 Fromm]]在一门概率与统计课程中跟踪了 194 名学生八周。适应性反馈的类型很少改变[[self-regulated-learning|自我调节学习]]各阶段之间的关系。学生自己选择打开哪些资源，而日志只记录每周对各类资源的接触，不计重复使用。在试用一个要求更深[[reflection|反思]]的提示时，要检查谁会打开它，以及他们在下一道题上做了什么。

- **专注与[[adaptive-learning|适应性]]是反馈的两个可分维度。**对三门大学写作课中教师与 LLM 评语、按七种反馈专注类型的标注显示，多数模型几乎覆盖每种类型，但没有一个匹配教师在这些类型上的分布，也没有一个像专家教师那样跨草稿阶段改变其专注点（[[llm-feedback-focus-adaptivity-student-writing-2026|Almousa 等人，2026]]）。
- **聚合收益可能掩盖相互抵消的变动。**三个月的 WISE Agent 反馈、260 名中国六年级学生，总批判性思维倾向分数没有变化（t=-0.854, p=0.394），但求真性（Truth-seeking）上升（p<0.001）而认知成熟度（Cognitive Maturity）下降（p=0.019）——作者把这一下滑解读为学生正在重新校准被高估的理解。（[[ai-feedback-critical-thinking-writing-2026|Zhu 等人（2026）]]）

### 反馈在各评估情境中的表现

知识库的反馈研究横跨全部评估情境，每一种都有其独特的反馈动态：

- **形成性反馈**是反馈促学习（feedback-for-learning）的经典场所——[[formative-assessment|形成性评估]]通过学习仍在进行时抵达的反馈，滋养[[self-regulated-learning|自我调节学习]]（[[automated-formative-assessments-a-level-sciences|自动化形成性评估]]、[[ai-feedback-enactment-workflow-2026|反馈落实]]）。
- **总结性反馈**是附于[[summative-assessment|总结性评估]]的反馈——单元末测试、[[oral-assessment|口试]]以及监考/闭卷考试。在 AI 时代，总结性情境是 AI 抵抗性最重要的地方（见[[summative-assessment|终结性评价]]）：对监考口试或闭卷评估的反馈检验的是真实学习，而对 AI 辅助作业的反馈可能被夸大。[[fenton-oral-exams-ai-authentic-assessment-2025|口头评估]]把反馈时刻重新框定为一场现场互动的对话——反馈变得即时、对话化，并与评估本身不可分离，这正是它们抵抗 AI 替代的原因。
- **同伴反馈**增添了一个社会层——[[peer-assessment|同伴反馈]]培养反馈素养，并日益被 AI 增强（[[becerra-aicofe-feedback-2026|AI 同伴反馈]]、[[irwin-muller-efl-peer-feedback-literacy|EFL 同伴反馈中的生成式 AI]]）。然而同伴反馈的好坏取决于它的实际递送。在一项为期一学期的田野实验中，被分配同伴反馈的学生中不到三分之二完全没有收到任何文字反馈，而所递送的多半是非针对性的赞扬——因此当个别的 GPT-4 反馈取代不可靠的同伴时，学生维持了最高的参与度并取得了最大的内容[[learning-gains|学习收益]]（[[gpt4-feedback-student-activation-2026|Geschwind 等人，2026]]），这证明 AI 的优势是*可靠性*优势，而非固有的优越性。
- **提示支架把生成式 AI 变成反馈的促进者。**[[chang-genai-peer-feedback-collaborative-argumentation-2026|Chang 等人（2026）]]发现，获得结构化提示（情境、目标、角色）来做同伴反馈的学生产出了更多解释与建议，且只有该组在反驳数据与回应对立观点上表现出色。
- **自动化反馈**规模化地递送——从作文评分到简答评分的[[automated-assessment|自动评分与反馈]]。[[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Arthur（Yin 等人 2026）]]将其扩展到非结构化的[[quantitative-research|定量]]问题：一个逐题的[[machine-learning|XGBoost]]诊断主干，从学生提交的数值答案推断带评分标签的错误，在工程经济计算题上把它们变成自然语言反馈，而一套基于对话的方案只在置信度低时索取中间答案——在反馈准确性与学生的作答负担之间取得平衡。

- **自动写作评价是递送侧的工具，其代价可测。**一项对 50 项实证研究（2019–2024）的综述发现，自动写作评价在 25 项研究中改进了语法、标点与句子结构，在 15 项研究中减少了教师的机械性批改工作量，腾出时间处理论证、连贯性与组织；收益只在工具嵌入结构化的起草与修改循环时保持，而非作为独立辅助工具，重度依赖与更弱的[[critical-thinking|批判性思维]]和[[creativity|创造力]]相关，且工具复制了标准英语规范，EFL 使用者报告这些规范与其修辞传统错位（[[ai-powered-writing-feedback-awe-review-2026|Gres 等人，2026]]）。

一个跨情境的关键洞察是，**反馈的可靠性取决于它所依附的评估的完整性**：反馈的可信度只取决于它所回应的测量。在 AI 时代，这推动教育者走向[[authentic-assessment|真实性]]与抗 AI 的[[summative-assessment|总结性形式]]，使学生收到的反馈反映真实学习而非 AI 辅助的产出。

"为学习的评估"范式把反馈重新框定为一个总体哲学而非一个组件。[[mesny-innovative-assessment-grading-management-2026|Mesny、Roberge-Maltais 与 Galy（2026）]]综合了更广泛的高等教育文献，把[[formative-assessment|形成性]]、持续与个性化的反馈框定为该哲学的核心，平衡形成性与总结性目的，并突出[[agency|学生能动性]]、自我[[regulation|调节]]与[[metacognition|元认知]]技能。他们指出，然而在[[business-education|管理教育]]中反馈丰富的实践采用仍不均衡：自评与同伴评（同伴反馈的场所）主导了文献，而重评——用反馈驱动的第二次机会改进学习——几乎缺席。

- **"已被证明可操作"不等于"已付诸实施"。**在对 421 项将 NLP 应用于开放式教学评价评论的研究的范围综述中，61.3% 产生了达到"已证明结果"或更强层级的输出，但只有 11.6% 显示有证据表明目标用户评估或使用过它（[[nlp-student-evaluation-teaching-scoping-review-2026|Eicher & da Silva，2026]]）。

### 提供—接收配对

知识库的核心反馈洞察是，**反馈质量与反馈素养是同一个系统的两面**：高质量反馈若没有有素养的接收者就是惰性的，而有素养的学生从拙劣的反馈中也获益甚微。[[ai-feedback-quality|AI 反馈质量]]覆盖提供侧（反馈是否准确、及时、可操作？），[[feedback-literacy|反馈素养]]覆盖接收侧（学生能否评判并据以行动？）。连接两者的是反馈回路——即高质量反馈被有素养的学习者接收、从而弥合差距的机制。因此，设计有效的 AI 反馈意味着同时设计系统与学生。

落实而非提供，才是一个成形良好的反馈系统流失大部分产出的地方。在一项为期 24 周、追踪 347 名雅思考生的研究中，每一份草稿都收到相同的论证层面反馈包，每位学习者都能无限次使用聊天机器人，但 2,077 份初稿中只有 1,066 份被修改过，48.68% 的编码片段是被动的。确实发生的修改几乎总是有益于眼前这篇文本——85.4% 提高了草稿的分数，平均 +0.60 档——而在新题目上的成长仍将各剖面区分开来，分别为每周 0.107 与 0.02 档分（[[zhang-genai-feedback-l2-writing-icap-2027|Zhang 等人，2027]]）。

[[corbin-recognition-feedback-2026|Corbin、Tai 与 Flenady（2026）]]把相互承认置于这一配对之下：每一方都必须先给予对方以地位，质量或素养才得以运作，因此同一条评语会引导一名学生，却在另一名学生那里消失。

哪些学生侧的能力重要，在经验上是可分的：在 1,507 名各自就一篇论证作文收到一条标准化自动反馈信息的中学生中，只有对反馈的行为性投入与工具性态度能预测修改表现——在任一维度上处于第 75 百分位的学生，比第 25 百分位的可比学生多改进约 0.10 或 0.11 个 WLE 点，大致相当于第 46 到第 54 百分位——而总体接受度、认知投入与经验性态度与之无关，且[[technology-acceptance-model|感知有用性]]没有中介任何维度通往表现的路径。有用性作用于另一个结果：总体接受度对情境兴趣的效应完全通过感知有用性实现（间接 β = 0.09，95% CI [0.06, 0.13]），因此修改收益追踪的是据反馈行动的持久习惯，而兴趣追踪的是对特定信息的评价。（[[jansen-argumentative-writing-feedback-receptivity-2026|Jansen (2026)]]）

一个来源可以在"如何校准"上不同，而不必在"评分多准"上不同：在一项随机实验中，思维链 AI 反馈在评分量规质量上胜过一位资深教师，却没有带来更大的修改收益，而教师的反馈跨草稿保持校准，生成式 AI 反馈则追踪初稿的强弱（[[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia 等人（2026）]]）。

学生关于来源的信念会改变他们拿同样的文字做什么。在一项三条件实验中，148 名成年人收到由同一个模型就其自己的 p5.js 代码撰写的反馈，标注为 AI 生成或已由助教审阅，递送时间固定为 60 秒。那些相信自己作业被人读过的参与者留在任务上的时间更长（948 秒对 741 秒，d = 0.61），教程窗口保持聚焦的时间也更长（850 秒对 662 秒，d = 0.56），而有用性评分没有变化，代码质量也没有提升。被标注为人类的那一组中近半数并不相信该标签，这些参与者写出的程序比公开标注为 AI 的那一组更短、更简单。来源可信度是接收的一部分，而且很脆弱：被错误归属的来源可能使投入度低于如实披露（[[morris-same-feedback-different-source-2026|Morris 与 Maes，2026]]）。

一个双层模型展示了这种配对如何围绕机器组织，而又不把判断委托给它。在[[ai-agents-joyful-assessment-third-space-2026|El Khoury 与 Ma 的示例]]中，一个[[agentic-ai|智能体]]对每份成绩单生成一份基于评分量规的草稿证据报告，每个评分都附有引文摘录，然后教师审阅该报告、主持汇报，并决定证据对这名学生意味着什么。作者把这一分工总结为：AI 组织证据，教师解释证据。他们关于接收的主张是评价性的：发生在学生与同伴、教师所处的社会等级之外的反馈与迭代更容易尝试，而按学生自己的节奏排练，正是他们认为把偶然的信心变成据反馈投入的稳定习惯的东西。

**接收能力制约 AI 反馈能带来什么。**在 486 名 EFL 学生中，AI 反馈使用与自主性之间的关联，在建模的 AI 素养均值以上一个标准差处为 0.48，在其以下为 0.23，并延伸出一条通往深度认知投入的 0.10 序列间接路径（[[he-ai-feedback-deep-engagement-efl-2026|He 等人（2026）]]）。

### 为什么反馈对教育中的 AI 重要

反馈是教育中最具影响力、证据最充分的机制之一，而 AI 既放大又复杂化它。架构良好的 AI 反馈可以比肩或超越人类反馈，并规模化到整个班级，但它要求学习者具备新能力（[[feedback-literacy|反馈素养]]、[[ai-literacy|AI 素养]]），并带来风险（不加批判的接受、[[cognitive-offloading|过度依赖]]）。随着 AI 生成的反馈变得无处不在，知识库把反馈框定为一个整体系统——质量、回路、素养与评估情境协同工作——而非任何单一组件。

- **反馈可以瞄准反馈的提供者。** 导学培训是一个未被充分探索的反馈情境：自动化系统可以对导学者的开放式回答作序列标注，以标出表扬的类型（基于努力的表扬——可取的过程聚焦之一种——对基于结果的，对基于个人的，最不可取的特质归因之一种），从而提供能改变导学行为的解释性反馈。其约束条件是专家标注的数据。一种数据增强方法——GPT-4o 生成合成标注回答，把 13 个实例的低资源集扩展到 520 个，然后微调 GPT-3.5——追回了大部分差距：在基于努力的表扬上 F2 +20.5%，基于结果的 +17.3%，而在*未见过的*基于人类别上 +16.5%。对未见过表扬类型的泛化测试，是把这与过拟合作区分的效度检验，而其机制更接近教师模型蒸馏，而非经典数据增强。（[[xu-automated-feedback-tutor-training-2025|Xu (2025)]]）
- **看不见修改的反馈会被重复。**在一个由智能体批评草稿论证的[[science-education|科学学习]]游戏中，学生跨多轮修改，但一个量化的 8B 模型对一份改进后的草稿返回了实质上相同的批评，因此驱动修改的回路也产生了终结它的挫败（[[humburg-scistory-ai-supported-inquiry-science-learning-games-2025|Humburg 等人，2025]]）。

- **"语气只是反馈质量的细节。"**在它所对照的基准里，语气跟着给它的那个数字走：每一个被告知一个与作业相矛盾的分数的大模型，写出的反馈语气都随该分数变化，而在 **22 个中的 8 个**里，每一分的偏移量达到或超过了随作业质量变化的偏移量。只有语气规则经过训练有素标注者的验证，且仅基于 **1,655** 条导师回复，因此实质内容并未被测量。[[porcaro-ai-grading-benchmark-2026|依据错误分数撰写反馈的评分器，会把错误洗成赞扬或批评]]。

**反馈可以从过程而非产品中生成。**在[[xian-process-visualization-feedback-news-translation-2026|Xian 等人（2026）]]中，一组收到关于自己击键与屏幕活动的个性化[[visualization|可视化]]并配以结构化反思，另一组收到教师就准确性、清晰度与编辑质量撰写的书面评语。过程组在盲评的 0–100 编辑质量评分上提高 5.64 分，产品组为 1.91 分，组别与时间的交互显著（F(1, 20) = 4.94, p = 0.038, partial eta squared 0.198），对照组自身的提升不显著（p = 0.123）。每组 11 名学生，意味着方向本身就是发现，而不是幅度。

- **对 AI 反馈的需求可以衡量稀缺，而非偏好。**在一门关于评分的荣誉课程中，学生欢迎 AI 生成的反馈，主要是因为他们收到的教师反馈太少，而不是因为他们判定它更好，并且他们希望这种反馈由教师的判断加以限定（[[guberman-control-or-support-grading-2026|Guberman，2026]]）。

- **经人工审核的 AI 反馈改进了修改，但没有改进后测学习。**在一项涉及 354 名本科生与 1,366 篇作文的随机试验中，AI 介导的助教反馈提升了修改质量（Cohen's d = 0.50），而后测分数持平，且随着助教采纳更多建议，这一收益有所增大（[[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu 等人，2026]]）。

两项新研究收窄了 AI 反馈所能宣称的范围。在 391 名德国中学生中，教师撰写与 LLM 反馈之间没有任何结果存在显著差异：修改、后续写作、任务时间与感知在统计上无法区分。贝叶斯后验在后续写作（.80）与情感（.90）上偏向教师反馈，其中四分之一到五分之二的质量落在等价区间内。仅即时 AI 反馈被评为更有用、更有激励性（[[meyer-teacher-ai-feedback-writing-2026|Meyer 等人，2026]]）。在一项为期八周、涉及 247 名本科生的研究中，感知到的反馈质量预测了能力（β = 0.52）、自主性（β = 0.44）与关联感（β = 0.28），这把部分效应定位在反馈如何被体验上，而不只是其准确性（[[liu-ai-feedback-motivational-pathways-2026|Liu 等人，2026]]）。
**差异是维度上的，而非总体上的。** 在一项有 36 名职前教师参与的交叉实验中，教师反馈在撰写教学目标上带来更大的增益，而 AI 反馈在设计教学过程上带来更大的增益，且教师反馈在每一个心流维度上都领先（[[wang-human-ai-vs-teacher-collaboration-instructional-design-2026|Wang 等人，2026]]）。

二语（L2）综合为这一层级提供了一个实证锚点。在 48 项受控研究中，作为反馈与评估提供者部署的生成式 AI 产生了最大的效应（g = 1.15，剔除离群值后降至 g = 0.83），超过其作为互动伙伴（g = 0.81）或教学整合者（g = 0.28）的用法（[[zhang-genai-l2-learning-meta-analysis-2026|Zhang 等人，2026]]）。

**接收反馈是情绪劳动，而且这种劳动随来源而变。**在对 29 名新加坡中学生的访谈中，他们处理假设的教师反馈、同伴反馈与 AI 反馈，从收到一条评语到使用它之间出现了六种调节策略：情境修正、注意部署、认知改变、反应调节、能力修正与寻求社会支持（[[rasooli-emotional-regulation-feedback-teachers-peers-ai-2026|Rasooli 等人，2026]]）。哪一种出现取决于学习者、反馈、关系、任务、教师与文化情境，且并不一致：任务价值决定 AI 反馈是否被阅读，而对和谐的顾虑几乎只出现在学生如何控制其可见反应上。把接收者当作理性的信息应用者的反馈设计，跳过了情绪先被处理的那一步。

## 实践指引

教师可以告诉学生哪些评语来自 AI，并在序列中靠后保留教师回应，因为来源标签与来源安排都塑造学生的回应方式。

评估设计者可以把自动化评语限定在基于规则的呈现性与事实核验任务上，把论证性不清晰与解释性判断上交给人类评审。

教师可以要求学生在看到反馈之前记录一个预测，因为与先前估计相连的真实性反馈能改善校准与行为。

教师发展者可以在课程中发展反馈素养与校准活动，而不是假定更清晰的评语就会被使用，因为学习者在是否据反馈行动上存在差异。

管理者可以要求披露 AI 反馈并在这些评语到达学生之前设置教师中介步骤，因为隐藏的机器反馈损害信任。

教学设计者可以把自动化写作反馈嵌入结构化的起草与修订循环中，而不是把它作为独立辅助提供。

## 常见误解

- **"学生分辨不出 AI 反馈与人类反馈。"** 他们能分辨，而标签会改变判断：**标签一旦揭示，对 AI 版本的评分下降、对人类版本的评分上升，其中在真诚性上显著（p < .01）**。提供者的可信度塑造了对同样风格反馈的评价。
- **"实验室里的认可预测一学期的使用。"** **实验室认可不等于学期使用**：**全部 18 名学生**在实验课中对 GenAI 解释功能反应积极，**却只有一半在学期中用过它**。意图与使用之间的缺口才是设计问题。
- **"有了大语言模型，即时纠错反馈就已解决。"** 在导师系统内部生成它是**可行但不完美的**：在 Apprentice Tutor 集合的 **6,926 条记录交互**中，反馈好到可以部署，却没到可以假定其正确的地步。

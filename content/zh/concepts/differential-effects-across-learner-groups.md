---
title: 不同学习者群体间的差异效应
created: "2026-09-19T06:20:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, digital-divide, accessibility, neurodiversity, multilingual-learning, bias-mitigation, culturally-relevant-pedagogy]
technology: [personalized-learning]
methods: [meta-analysis-systematic-review, mixed-methods-research]
assessment: [assessment-validity]
research_method: [quasi-experiment, survey]
audience: [instructors, instructional designers, administrators, researchers, learners]
page_kind: [evaluation, synthesis]
confidence: medium
connected_faqs: [equity-ethics-pedagogical-safety-research, research-gaps-aied, ai-bias-fairness-education, ai-inclusive-equitable-teaching]
translation_of: concepts/differential-effects-across-learner-groups
source_updated: "2026-12-17T20:22:47-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [equity-in-ai-education, inclusive-learning, digital-divide, neurodiversity, accessibility, special-education, multilingual-learning, language-learning, bias-mitigation, culturally-relevant-pedagogy, universal-design-for-learning, assistive-technology, global-south, personalized-learning, learners, learner-identity, interpreting-and-applying-aied-research]
connected_articles: [ada-female-coded-chatbot-gender-stereotypes-2026, adhd-video-segmentation-computing-education, ai-divide-ses-personality-primary-education-2026, ai-tutoring-micro-rct-gcse-science-2026, all-girls-genai-makerspace-gender-equity-2026, arc-hubs-k12-ai-robotics-rural-2026, assistive-tech-neurodivergent-higher-ed-review-2026, bjet-genai-engagement-minority-ethnic-students-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, demographic-signals-llm-student-assessment-2026, edufair-bench-pedagogical-fairness-llm-tutors-2026, fairness-theatre-early-warning-systems-2026, genai-minoritized-knowledges-disability, gender-bias-transfer-llm-writing, hadra-ai-detector-accuracy-efl-2026, international-students-conversational-ai-adaptation, liu-course-integrated-ai-tutoring-rct-2026, marked-pedagogies-linguistic-bias-writing-feedback, nagy-ai-use-domestic-international-students-2026, neurodivergent-computing-students, petricini-ai-literacy-communication-equity-2026, porcaro-ai-grader-reliability-2026, porcaro-ai-grading-benchmark-2026, robot-assisted-language-learning-meta-analysis-2026, structural-silence-underrepresented-language-ai-2026, student-ai-inquiry-types-cs2-2026, student-attention-estimation-fairness-2026, wang-genai-metacognitive-prompting-preconceptions-2026, zhang-ai-students-disabilities-meta-analysis-2024, li-visual-ai-equity-tension-2026, sultana-ai-attitudes-competence-academic-tracks-2027, lu-genai-acceptance-disciplinary-contexts-2026, ederoclite-digital-bias-sexuality-education-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---
*本页是英文页面的机器翻译，尚未经母语者审校。*

> **不同学习者群体间的差异效应** —— [[ai-education|AI 在教育中的应用]]研究发现的关于 AI 的*使用*及其*效应*如何在不同类型的[[learners|学习者]]之间有所不同：[[special-education|残障学生]]与[[neurodiversity|神经多样性学生]]、第二语言与[[multilingual-learning|多语言学习者]]、女孩与男孩、少数群体学生、来自较低收入家庭的学生、农村学生、第一代大学生、国际学生，以及[[adult-learning|成人学习者]]。值得记住的模式是同时在两个方向上都不均衡：一些分支拥有真实证据（残障、语言），而另一些几乎空白（第一代、国际、难民）；即便在证据较强的分支中，也很少能证明某个*群体*存在差异——它们证明的是某个工具帮助或损害了该群体的一个样本，这是两种不同的主张。本页梳理了现有的研究、它们揭示了什么，以及为什么群体均值不能作为对某个学习者的预测的方法论原因。

## 值得思考的问题
- 你的工具对班上的大多数学生都有效，但有一个五人小组遇到了困难。这样规模的小组差异在这类研究中是否根本就能被检测出来——你会愿意仅凭这一点证据就为整个班级更换工具吗？
- 关于残障学生的研究报告的效应因残障类别而异。如果两类残障在同一个[[meta-analysis-systematic-review|元分析]]中处于非常不同的效应量水平，这对把"残障"当作设计决策中的一个群体意味着什么？
- 多项研究发现 AI 工具的效应*并不*因性别而异，而另一些研究显示[[ai-feedback-quality|AI 反馈]]与 AI 辅助写作*确实*会在人设或提示词带有偏见时复制性别刻板印象。这两者如何能同时成立？
- 大多数[[bias-mitigation|公平性]]研究测试的是[[simulating-students|模拟的学生]]人设而非真实学习者，因为在多数部署中模型在推理时无法获得真实的人口统计属性。反事实人设审计能够确立什么，又无法确立什么？
- 浏览本页的各条研究线索：你的工具验证背后的研究中，实际上有哪些学习者群体被代表了——如果某个群体缺席，你会怎么做？
- 一个为所有人提升成绩、但同时缩小了差距（帮助落后的学生最多）的干预，其公平性叙事与一个只提升均值的干预不同。当你评估试点时，你测量的是差距还是均值？

## 引言
"AI 对*这类*学生有效吗？"这个问题内部藏着两个问题。第一个是关于效应的：工具是否对不同群体产生不同结果。第二个是关于使用的：不同群体是否以不同方式采纳、获取或与同一工具互动，即使没有任何差异效应，这也会塑造结果。本页逐一覆盖这两个方面，并坦率说明文献止步之处。

它刻意不与相邻页面重复。[[equity-in-ai-education|AI 教育中的公平]]承载规范性与结构性框架——获取、代表性与结果公平，以及 AI 教育*应当*做什么的论证。[[inclusive-learning|全纳学习]]承载设计框架，包括[[universal-design-for-learning|通用学习设计]]。[[digital-divide|数字鸿沟]]覆盖获取与技能层面。[[neurodiversity|神经多样性]]、[[special-education|特殊教育]]、[[accessibility|可及性]]与[[multilingual-learning|多语言学习]]深入单一群体。留给本页的是跨群体证据地图与评判问题：这些效应如何被估计、哪些群体真正被研究过，以及一个群体层面的发现能赋予你什么。

## 群体差异如何被报告，以及为何其中大部分无法说明问题
**单一群体研究不是差异效应研究。** 该领域的大部分文献在没有对照组的情况下测量一个群体。[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等（2024）]]汇总了 29 项针对 AI 用于残障学生的（准）实验研究，发现中等强度的正效应（Hedges' g = 0.588，95% CI [0.349, 0.826]）——但没有神经典型对照组。这告诉你的是干预有帮助，而不是它以不同方式帮助了这个群体。

**亚组分析通常规模过小，无法回答问题。** [[ai-tutoring-micro-rct-gcse-science-2026|GCSE 科学微随机对照试验]]异常明确：其"处理 × 身份"交互效应为 0.57 分（95% CI −2.25 至 3.39），分层估计一组为 g = 0.28（95% CI −0.04 至 0.59），另一组为 g = 0.35（95% CI 0.18 至 0.52）。与零重叠的亚组区间是留给本地试点的问题，而非全班规则的基础。

**平均可以改善，而分布同时分裂。**[[li-visual-ai-equity-tension-2026|Li 等人（2026）]]发现，一个结构化视觉 AI 辅导系统在[[usability-research|可用性]]与被感知有效性上的评分高于文本聊天机器人，然而同一批数据也显示，先前聊天机器人使用体验不佳的学习者、以及在平板或手机上而非笔记本电脑上工作的学习者给出了更低的评分。

学习者群体差距的大小，取决于所测量的是哪一个参与维度。从 412 名学生中提取出的三个潜在人格画像在认知、行为与情感[[student-engagement|参与]]上的排序完全相同，但极值之间的距离在行为上最宽（标准化均值 −1.32 至 0.39，整体 χ² = 211.70），在认知上最窄（−0.91 至 0.29，χ² = 75.99）。因此，一个亚组对比究竟显得大还是中等，取决于所选用的测量工具；这既使对参与作了不同操作化的研究之间的差距大小无法相互比较，也使维度本身成为主张的一部分，而不是分析中的一处细节（[[xia-personality-profiles-ai-engagement-2026|Xia 等，2026]]）。

**人口统计属性通常是模拟的。** 真实学习者的人口统计信息很少被附加到模型输入上，因此审计改用人设。[[demographic-signals-llm-student-assessment-2026|Rooein、Benedetto 与 Hovy（2026）]]在三个教育任务上、在模型默认、显式人设与隐式历史三种条件下运行了六个指令微调模型——共 192,480 次推理调用——发现显式人设与*隐式*对话历史都会改变模型行为。他们的区分值得保留：意识到学习者差异可能是可取的（为学习者的第一语言调整反馈），而当同样的敏感性改变了对相同作业的判断时，它就是一种伤害。

**真实学习者的审计确实存在，而且能支撑交叉性主张。**[[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar 等人（2026）]]分析了来自 8,549 名学生两年的 MATHia 日志，发现了模拟人设审计无法提供的证据：2021–2022 年女生内部出现 .1007 的新兴读者基准率差距，2022–2023 年西班牙裔学生内部的差异达到 .0926，而在非新兴读者中 12 项种族×阅读组统计量有 8 项显著，新兴读者中仅 1 项显著。

**公平性修正未必可泛化。** [[student-attention-estimation-fairness-2026|Fragkiadakis 等（2026）]]在[[assessment-validity|验证]]数据上缩小了学生注意力估计中针对性别与年龄的误差差距，但这些提升未能一致地迁移到留出学科或重复的学科级划分上。

**群体标签掩盖了其内部的变异。** 在同一残障元分析中，特定学习障碍、智力与发育障碍或失聪学生的效应更大（g = 0.952），高于自闭症谱系障碍学生（g = 0.368）——作者报告这一差异在 41 个独立样本的 239 个效应量上并不具统计显著性。"残障"不是一个群体，"二语学习者"也不是。

## 残障与神经多样性
这是知识库中最深的一条线索，也是报告最扎实的一条。

- **效应真实存在，但在不同结果上分布不均。** 在[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等（2024）]]中，[[learning-gains|学业表现]]显示最大效应（k = 80，g = 0.929），高于日常生活及其他技能（g = 0.766）与社会情感技能（k = 144，g = 0.382）。存在发表偏倚（Egger 检验 β = 2.837，p < .001）；剪补法将汇总估计降至 g = 0.2694，仍具统计显著性。请把头条效应与偏倚校正后的效应一并阅读。
- **该领域已围绕[[generative-ai|生成式 AI]]重组。** [[assistive-tech-neurodivergent-higher-ed-review-2026|面向神经多样性学生的数字辅助技术范围综述]]筛查了 766 条记录，纳入 40 项实证研究，其中 15 项使用生成式 AI，11 项使用沉浸式形式。这条线索小而新，尚未成熟。
- **一些 AI 支持是拉平差距而非制造差异。** [[adhd-video-segmentation-computing-education|Pimenova、Begel 及同事]]在一项被试内研究（17 名 ADHD、10 名非 ADHD）中将[[video-education|教学视频]]切分为单条指令的片段并设置固定停顿；所有人都提升了，ADHD 参与者的错误与犹豫降至与其非 ADHD 同伴持平。这是通过自动化内容转换实现[[universal-design-for-learning|通用学习设计]]的现有最强证据形态：一项弥合差距的通用改动，而非针对群体的修补。
- **神经多样性学生所说的需求往往很平凡。** [[neurodivergent-computing-students|一项对 24 名神经多样性计算机专业学生与 20 名神经典型同伴的调查]]（含四次访谈）发现，对缺乏清晰结构或期望含糊的作业存在显著不适——而这种调整的提供成本为零。
- **设计选择也可能在认识论上排斥人。** [[genai-minoritized-knowledges-disability|Tali-Otmani（2026）]]论证，以英语为中心、西方中心的训练数据将非主流认知方式边缘化，并把残障学习者的处境置于该批判的核心。

- **"在相同的人类分数上，评分者对已识别与未识别的学生一视同仁。"**在 **3,000** 篇按裁定分数精确匹配的 ASAP 2.0 作文上，**22 个模型中的每一个**都给被标记为残障的群体打了更低的分，在六分制上从 **−0.086** 到 **−0.429**，且 **20** 个模型被读作 GAP REPLICATES。对 **20 个中的 17 个**模型而言，惯例错误与长度至多解释了其中五分之一，而由于 ASAP 2.0 只发布一个分数，该设计无法把人类评审组共享的偏见与模型共享的偏见分开（[[porcaro-ai-grading-benchmark-2026|这一读解是 SHARED GAP，而非模型偏见]]）。

## 语言：第二语言、多语言与英语学习者
按文章数量这是最大的线索，它清晰地分为工具效应与工具危害两类。

- **工具效应有前景但噪声大。** [[robot-assisted-language-learning-meta-analysis-2026|Wang、Zhang 与 Zou（2026）]]元分析了 11 项关于机器人辅助[[language-learning|语言学习]]的研究（17 个效应量，N = 595），发现总体为正效应（g = 0.83，95% CI [0.46, 1.21]）且异质性高（I² = 84.4%）；在六个被检验的调节变量中，只有"机器人—学习者互动类型"显著。这一规模的证据基础支持一个暂定的[[benchmark|基准]]，而非采购决策。
- **在任何工具被使用之前，基础设施本身就是不均衡的。** [[structural-silence-underrepresented-language-ai-2026|Roy 与 Roy（2026）]]以孟加拉语为案例记录语料缺口：占全球网络内容不到 0.5%，而英语约为 49.5%，尽管孟加拉语使用者接近世界人口的 4%。
- **教学语言会改变结果，覆盖 294 名高等教育学生。** 同一综述报告，外语内容产生的结果低于母语教学，且双语[[cs-education|编程]]教学优于纯英语教学。
- **检测器惩罚第二语言写作者。** [[hadra-ai-detector-accuracy-efl-2026|Hadra、Cambridge 与 Mesbah（2026）]]在 192 篇文本上测试了 Turnitin 与 Originality：其中一个检测器将 48 篇专业作者文本全部正确分类，却把 48 篇 EFL 学生文本中的 4 篇误分类（91.6%）。不对称正是要点——错误落在了其写作本已受到审视的那个群体上。

## 性别
此处的性别研究分为两类：工具是否区别对待学习者，以及学习者是否接触到充满刻板印象的工具。

- **一个刻意性别中立的设计未显示性别差异。** [[ada-female-coded-chatbot-gender-stereotypes-2026|一项对 195 名九年级学生的准实验研究]]测试了 ADA——一个植根于 Ada Lovelace 的女性化编码[[conversational-ai|聊天机器人]]：情境兴趣在两个性别上都上升，而在情绪反应、[[cognitive-load-theory|认知负荷]]或学业表现上没有性别差异。可以构建榜样型人设而不触发刻板印象威胁。
- **但提示词内容会把偏见转移到学生作业中。** [[gender-bias-transfer-llm-writing|一项有 123 名参与者的对照研究]]让学生在无 AI、中性 AI 与性别偏见 AI 三种条件下，为仅性别不同的配对人设撰写职业规划作文；偏见条件将性别分化的语言转移进学生写作，并不对称地抑制了女性[[agency|学习者自主性]]。研究者先在 1,600 篇生成作文上确认了这一效应。
- **空间与框架与工具本身同样重要。** [[all-girls-genai-makerspace-gender-equity-2026|一项全女生生成式 AI 创客空间案例研究]]发现女孩重视单一性别环境带来的更安全、更放松的感受，并警告"女孩化"——那种不动权力关系的表面适配。
- **模型敏感性是模型属性，不是常数。** 在[[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]]中，五个从 7B 到 70B 的辅导模型在九个人口统计层级上被审计：Qwen2.5-7B 在 12 个"领域 × 维度"单元中的 7 个超过了 |r| ≥ 0.10 的偏见阈值，而 LLaMA-3.1-8B 只超过了一次。教学导向的训练减少了某些偏见，也增加了另一些。
- **单轴修正可能让某个群体处境更糟：** 被归入"未知性别"类别的性别多样学生在每一种公平方法下的真正例率都最低，且没有任何单轴方法改善了他们的待遇——即上述群体标签变异，只是出现在预测性早期预警模型中而非辅导模型中（[[fairness-theatre-early-warning-systems-2026|McConvey 等（2026）]]）。

一学期的低利害 [[ai-literacy|AI 素养]]活动，能以不同方式改变不同群体的信心。[[petricini-ai-literacy-communication-equity-2026|Petricini 与 Cruz（2026）]]在一门异步[[speaking-and-presentation|公开演讲]]课程的第 2 至 11 周嵌入十项活动，分析了 200 名选课学生中 133 份可用回答；感知胜任力总体下降，从 1–7 量表上的 5.63 降到 5.12，且下降并不均匀。自我认同为女性的学生在两项胜任力条目上出现显著的前后下降，自我认同为男性的学生在一项上下降、在对课程价值的评价上上升，且他们在后测中对自己使用课程中任何新工具的评价更高（p = .02）。同一项干预让自我认同为白人的学生在全部三项压力与紧张条目上显著下降，包括对表现的担忧从 2.67 降到 1.90，而其他种族、族裔或文化身份的学生在这些条目上均无显著变化。

- **反馈定位的是写作者，而不只是文本。** 一项对 250,368 个[[feedback|反馈]]片段对所做的片段级审计发现，女性画像从 GPT-4o-mini 得到更多任务层面的评判、更少过程层面的指导；这一偏移在整篇回应的分数中不可见，而在反馈模块保持不变时发生了反转（[[gender-agentic-writer-llm-feedback-2026|Du 与 Cukurova，2026]]）。

## 种族、族裔与少数群体学生
这条线索按文章数量很少，但在机制上很强，因为证据涉及的是 AI 在获得人口统计属性*之后*对它做了什么。

- **[[personalized-learning|个性化]]是一条偏见通道。** [[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]]显示[[llm|大语言模型（LLM）]]写作反馈工具在用学生的种族、语言、残障、成绩或[[motivation|动机]]进行个性化时，转向与刻板印象一致的赞扬并保留批评意见——针对的是完全相同的作文。
- **人口统计线索可能是隐性的。** 上述反事实审计发现，不仅是显式人设，对话历史也会改变评分与反馈行为——即同一个[[demographic-signals-llm-student-assessment-2026|192,480 次推理调用]]结果，也是"只针对*声明*人口统计信息的披露规则并不充分"的理由。
- **迁移与语言差距可能占主导。** 在 EduFair-Bench 中，70B 模型将最大的语言与移民差距与最小的教学差距配对在一起，因此一个看起来教学很强的辅导模型，可能恰恰是对"学生看起来是谁"最敏感的那个。
- **认识论排斥，而不仅是错误：** 见上文[[genai-minoritized-knowledges-disability|对少数群体知识的边缘化]]。

## 社会经济地位、地理与年龄
- **中介因素是数字素养，而非 AI 使用。** [[ai-divide-ses-personality-primary-education-2026|Wang 及同事（2026）]]建模了荷兰 4,497 名六年级学生的调查与全国登记数据，发现人格特质与学业表现之间的联系经由数字素养而非 AI 使用强度起作用，数字素养的差异更多由人格而非社会经济地位驱动——而 SES 优势独立于 AI 参与发挥作用。经典的"只讲 SES"的框架是不完整的。
- **地理可能是约束性因素。** [[arc-hubs-k12-ai-robotics-rural-2026|ARC 的记述]]关于[[k-12]][[educational-robotics|机器人]]与 AI 教育的报告指出，农村 FIRST LEGO League 参与率在 2020 远程赛季下降且再未恢复，而城市参与率逐步回升，并指出持续性的本地技术指导——而非器材或[[curriculum-design|课程]]——才是那个按地理分布不均的约束。
- **成人学习者是独立的设计案例，** 由[[adult-learning|成人学习]]及知识库的成人教育工作覆盖，而非由 K-12 研究覆盖。
- **获取仍然制约其他一切：** 见[[digital-divide|数字鸿沟]]，以及[[access-not-enough-ai-tutoring-2026|仅有 AI 辅导的获取是不够的]]——还需要[[pedagogy|教学法]]整合这一发现。
- 学段是本页地图尚未承载的一条差异轴。生成式 AI 写作研究中的[[higher-ed|大学]]样本普遍报告增益，而香港一项为期两个月、100 名中一学生的试验发现：一个与学段对齐的聊天机器人整体上与对照组持平，在第一篇作文上则落后于一个以[[worked-examples|范例]]与[[group-work|小组合作]]取代该机器人的过程教学对照组（15.93 对 16.23，13.87 对 16.61）。作者把这一对比读作[[self-regulated-learning|自我调节学习]]与工具使用上的成熟度，这使学段成为关于调节能力的假设——可以按学习者逐一检验，而不是一个预测某个学生结果的人口统计类别（[[lau-genai-secondary-writing-cognitive-processes-2026|Lau 等，2026]]）。

## 学科背景
学科背景是这条群体—群体地图尚未承载的一条差异轴：同一工具的收益可能在不同学科间而非在不同学生人口统计群体间分布不均。

- **一个工具可能激发一个学科而挫伤另一个。** 在一项为期两周、130 名跨学科团队[[undergraduate-education|本科生]]的准实验中，[[generative-ai|ChatGPT]]提升了 STEM 学生的身体性[[student-engagement|参与]]，却降低了非 STEM 学生的参与（Q = 9.87，p < .05），且未使用 ChatGPT 撰写的笔记在学科观点的多样性与整合度上得分更高（[[caeai-chatgpt-interdisciplinary-stem-nonstem-2026|Zhu 等（2026）]]）。

- **是学术轨道，不是能力。** 在一个 1,025 名[[secondary-education|中等教育]]学生的三轨样本中，从 AI 态度到感知胜任力的路径在社会科学中最强（β = 0.611，95% CI 0.518 至 0.697，R² = 0.374），在技术中最弱（β = 0.463，95% CI 0.358 至 0.644，R² = 0.214）。普通科学居于两者之间（β = 0.488，95% CI 0.410 至 0.564，R² = 0.238）。只有社会科学与普通科学之间的差距显著（0.123，p = 0.041）；作者把这个排序读作课程接触的差异，而非能力的差异（[[sultana-ai-attitudes-competence-academic-tracks-2027|Sultana 等（2027）]]）。

- **学科改变的是哪一条理由能预测采纳。** 一项对越南六所大学 605 名学生与教职员的调查把他们分为传播、工程与经济学三组：在使用生成式 AI 设计学习材料的意向上，显著的预测前因因学科而异——传播中是社会影响，经济学中是[[technology-acceptance-model|感知有用性]]，工程中是感知风险。感知有用性在各学科间从 −0.012 到 0.344，在样本合并时不显著；感知风险从 −0.037 到 0.214，并在三个学科中都与意向正相关。作者把学科间差异报告为探索性的，因为经 Holm 校正后没有一项仍然存活（[[lu-genai-acceptance-disciplinary-contexts-2026|Lu 等（2026）]]）。

## 实践启示
教师可以检查一个工具是否看起来包容：问问该工具的验证样本中是否有像他们这样的学习者，因为在开发中具有代表性才是例外而非常态。评估设计者可以在证据允许之处选择能缩小差距的一般性改动，因为通用修补比面向特定群体的附加措施更适合混合课堂。管理者可以把亚组发现当作本试点的一个假设，而不是一条全班规则，并在评估时读差距而不是均值。教学设计者可以在个性化反馈或健康问询中隐去人口统计属性，因为正是这一机制改变了对相同作业的评语。研究者可以测量不使用该工具时的结果，因为在有协助下估计的效应一旦撤除协助就可能反转。项目负责人可以按先备知识来组建小组，这承载着最直接的过程证据，同时将其视为来自一项单一短任务的假设。

## 证据缺失之处
本综述的诚实结论是某些群体有多么单薄。以下每一条都是证据库的真实缺口，而非本页的缺口。

- **第一代大学生：** 一项研究报告的是使用差异而非效应。在[[student-ai-inquiry-types-cs2-2026|一项 CS2 探究研究]]中，续代学生把 AI 当作积极的[[problem-solving|问题解决]]伙伴，而第一代学生采取确认式的、以验证为导向的角色，总体提问更少。
- **第一代大学生：首个效应估计，而它指向错误的方向。** [[liu-course-integrated-ai-tutoring-rct-2026|Liu 等（2026）]]对一门课程整合式[[intelligent-tutoring|AI 辅导系统]]的[[rct|随机试验]]补上了前述条目所缺的——一个被测量的差异而非使用模式。在全体样本中，辅导访问权对期末成绩的效应对第一代大学生多 2.87 分（0.28 个标准差）的负面效应，即他们为 −5.10 分（−0.50 个标准差），同伴为 −2.23 分（−0.22 个标准差）；该差异在精确匹配样本中更大（−3.89 分，−0.35 个标准差），第一代学生也损失了更多作业分与平台页面浏览量。该研究未报告机制，且其精度随结果而异，但方向与"缩小差距"的叙事相反：那些先前最缺乏[[student-support-and-success|学业支持]]的学生承担了最大的被测成本。
- **国际学生：** 一项[[mixed-methods-research|混合方法]]研究（问卷 n = 60，访谈 n = 14），关于[[international-students-conversational-ai-adaptation|跨文化适应支持]]。
- **国际学生：一个被测量的参与模式，而非效应估计。**
- **同一机构中的国际学生与本地学生。** [[nagy-ai-use-domestic-international-students-2026|Nagy、Lukács 与 Torkos（2026）]]调查了一所匈牙利大学的 767 名学生，发现本地学生与国际学生之间原始的使用频率差距在调整年龄与性别后消失，而应用广度上的差距依然存在。聚类分析随后恢复出分布于两个群体的四种使用者画像，因此群体标签预测的是使用广度，而非数量。在七所英国[[business-education|商学院]]的 270 名少数族裔国际学生中，自报[[generative-ai|生成式人工智能]]使用与全部四条[[student-engagement|参与]]线索正相关——其中能动性参与最强（β = 0.429）——而促进条件（β = 0.369）是使用意愿最强的预测因子（[[bjet-genai-engagement-minority-ethnic-students-2026|Adekoya 等（2026）]]）。
- **资优与高成就学生：** 在本语料库中实际上未作为群体被研究过。
- **难民、移民与流离失所的学习者：** 没有研究。
- **性别在大多数上述研究中仍被当作二元变量分析，** 且残障类别因研究而异，因此"同一"群体的跨研究比较存在局限。

- **"学习者情境会让评分者更公平。"**对 **3,000** 篇由两个模型评分的作文所做的一次消融发现，在它能测试的每个群体上，高与低标签之间的差距都相同，每个差异都在一个等级的 **0.045** 之内。在 Qwen 上，低标签仍然从英语学习者、经济弱势与残障学生身上扣掉比同伴多 **0.06 到 0.08 分**。在没有标签的情况下，两个模型仍把后两个群体在相同人类分数下标得低于同伴。[[porcaro-ai-grader-reliability-2026|一个可能出错的记录会改变分数，而它改变得最重的正是那些本已被低估的人]]。

## 在使用这些证据时避免过度拟合群体标签
- **把群体均值当作关于总体的假设，绝不是关于个人的预测。** 上述每一条差异主张都是分布性陈述。
- **在信任工具声称的全纳性之前，先问你的学习者是否根本就在验证样本中**；神经多样性与语言两条线索都表明，开发中的代表性是例外而非常态。
- **在证据允许时优先选择拉平差距的设计。** ADHD 视频切分的结果——所有人提升、差距缩小——比针对群体的附加模块更适合作为通用课堂的目标。
- **谨慎对待消费人口统计属性的个性化。** [[marked-pedagogies-linguistic-bias-writing-feedback|marked pedagogies]]的发现直接针对该机制，它同样适用于[[well-being|身心健康]]签到、[[affective-computing|情感辅导]]，以及[[recommender-systems-and-learning-paths|推荐系统]]这类会为学习者建档的做法。
- **在本地测试，针对你关心的群体，且用不依赖该工具测量的结果。** 关于评估习惯见[[interpreting-and-applying-aied-research|解读与应用 AIEd 研究]]，关于使本地测试站得住脚的设计见[[research-methods-aied|AI 教育中的研究方法]]。
- **过程证据最直接的群体划分变量基于知识，而非人口统计。**[[wang-genai-metacognitive-prompting-preconceptions-2026|Wang 等人（2026）]]在[[prior-knowledge|先前知识]]上匹配了各组（U = 293.50, p = 0.515），却仍发现学习者如何推理塑造了结果。八个持有不同先入观念的组与六个持有相似观念的组提出了同类问题，然而 AI 在多样组中充当整合枢纽，在相似组中则落在一条线性路径上，两者持续的评估方向相反。这一结论建立在单一 60 分钟任务中的十四个组之上，因此应把它当作关于如何编组的假设，而非规则。

## 常见误解
- **“群体标签捕捉了重要的变异。”** **群体标签掩盖了其内部的变异**：在残障元分析中，特定学习障碍、智力与发育障碍以及其他类别被合并，因此群体均值不能描述其中任何一个。
- **“亚组分析回答了差异效应的问题。”** 它们通常**规模过小，无法回答**：[[ai-tutoring-micro-rct-gcse-science-2026|GCSE 科学微随机对照试验]]异常明确地指出，其**处理**对比的功效是为总体效应、而非亚组差异设计的。功效不足的亚组发现是假设，不是结果。
- **“一个中等的合并效应能告诉你某个群体是否受益。”** [[zhang-ai-students-disabilities-meta-analysis-2024|29 项（准）实验研究]]在各残障类别上合并为 **Hedges' g = 0.588（95% CI [0.349, 0.826]）**。该区间描述的是这些类别上的平均，而“哪个群体、哪种需要”是另一项分析。

---
title: "本科教育"
created: "2026-11-18T03:22:56-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
assessment: [formative-assessment, assessment, learning-gains]
technology: [generative-ai, conversational-ai, intelligent-tutoring, llm]
level: [undergraduate, higher ed]
confidence: medium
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
translation_of: concepts/undergraduate-education
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
connected_concepts: [scaffolding, help-seeking, feedback-literacy, self-regulated-learning, desirable-difficulties, process-oriented-assessment, self-report-measures, ai-detection, learning-analytics, student-support-and-success, equity-in-ai-education, writing-education, stem-education]
connected_articles: [guardrails-ai-teaching-assistants-programming-2026, genai-use-changing-institutional-policy-physics-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, patrick-ai-higher-order-thinking-systematic-review-2025, genai-reliance-human-agency-collaborative-learning-2026, genai-cognitive-offloading-learner-agency-review-2026, ai-enabled-course-development-first-year-adjustment-2026, thulin-chatbot-mental-health-students-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **本科教育** —— 高等教育中通向学士学位的阶段，通常以大班入门课程与持续性评估来教授。它关注 AI 辅导、反馈与学习支持如何能在保持学生在无辅助条件下所能做到的事情的同时大规模运作。

> **综述：** 本科教育是 AI 遭遇最大班级与最标准化[[assessment|评估]]的场域：一、二年级的基础课程里，一位教师面对数百名学生，按共同的[[rubrics|评分量表]]授课。这一层级的试验按设计而非模型分野。以课程自身教学法构建的[[intelligent-tutoring|辅导系统]]胜过了课堂内的[[active-learning|主动学习]]；一个扎根于课程、却未做教学整合的课程助手则拉低了成绩与参与度。最强的证据关乎规模化的[[feedback|反馈]]、[[help-seeking|求助]]的[[scaffolding|支架]]、经核实的学习材料，以及能推动行政截止日期的外展联络；最弱的证据关乎"通用助手能提升学生在无辅助条件下所能做到的事"这一主张。

## 值得思考的问题

- 如果辅导系统把作业分数提高了两分半，而考试分数没有变化，这门课究竟买到了什么？
- 在一门七名学生中有六人从未打开[[conversational-ai|聊天机器人]]的课程里，成绩下降了。仅仅"可用"改变了什么？
- 在一门 600 人的课程中，哪一种做法更站得住脚：检测 AI 代写的提交，还是改变提交物必须包含的内容？
- 一门一年级课程能对学生在[[secondary-education|中学]]养成的 AI 使用习惯做何假定？
- 当设计单位是 900 人的一届学生而非单个[[learners|学习者]]时，哪些[[personalized-learning|个性化]]主张仍然成立？

## 引言

本科学习即学士学位课程：讲授、讨论课、实验课与服务性课程，持续评估并累计成一个学位资历。学生是自主安排学习时间的成年人，按远比任何中学班级更大的群体授课。他们还不是研究者，也没有导师负责塑造其判断力——这正是本科与研究生教育的分界。

规模是决定性的约束。一门[[physics-education|物理]]、经济学或[[cs-education|编程]]的导论课可能注册数百至数千名学生，由助教承担教学，每人要批改数十份论文或证明。反馈的量、帮助的可得性，以及察觉一名学生陷入困境的成本，是反复出现的设计难题。决定 AI 是否帮上忙的问题，不是系统有没有给出答案，而是系统给出答案时学生自己还在做什么。

## 这一层级的证据测量了什么

本科试验容易计数，却难以比较。结果变量通常是课程成绩、教师自编测验，或对某一件作品施加的评分量表。

- **合并效应为正，且依赖持续时长。** 35 项实验与准实验研究、共 175 个效应量，得出本科生的 g = 0.53，[[learning-gains|学业表现]]的 g = 0.46（[[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing et al. (2026)]]）。学业效应从干预不超过四周时的 g = 5.07 降至超过十二周时的 g = 0.01，而异质性高于 96%。

- **延迟[[educational-measurement|测量]]是例外。** 一门 120 人的商科课程在 45 天后进行的突击测验，是这里少见的保持性测量之一：AI 辅助组得分 57.5%，对照组 68.5%，d = 0.68；前者学习了 3.2 小时，后者 5.8 小时（[[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]]）。

- **评分作品是通常的证据单位。** 这对 [[assessment-validity|评估效度]] 很重要：一篇按量表评分的论文或一套通过的测试可能改善，而课程本应培养的能力却没有。

## 大规模招生下的辅导与帮助

最大的正向结果来自以课程自身教学法构建的辅导系统，而非通用助手。

- **经过设计的辅导系统胜过了课程自身的主动学习。** 在哈佛的 Physical Sciences 2 课程中，194 名学生两次学习同样的两节课，一次在课堂上，一次使用定制的辅导系统。后测中位数为 4.5 对 3.5，任务用时 49 分钟对约 60 分钟，建模效应量为 0.63（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin (2025)]]）。该系统编码了七种教学实践，并使用教师编写的解答。

- **同样的技术若不做教学整合则会失分。** 一个扎根课程的 GPT-4o 助手覆盖了 30 位[[teacher-role|教师]]、2,379 名学生。在同一课程的不同教学班中，期末成绩下降 4.12 分（0.37 SD），记录的课堂参与下降约 0.90 SD；15% 的学生使用过它，平均约四次会话（[[liu-course-integrated-ai-tutoring-rct-2026|Liu (2026)]]）。第一代大学生下降 0.50 SD，其同龄人为 0.22。

- **定制的检索式聊天机器人可能毫无效果。** 在一门 454 人的市场营销课程中，按教学班内随机分组，兴趣、[[self-efficacy|自我效能]]、投入度与测验分数上均未出现组别×时间的交互效应。学生每周登录 0.89 次，愉悦度评分 80/100（[[thoeni-ai-chatbots-higher-education-expectations-evidence-2026|Thoeni and Fryer (2026)]]）。

- **交互设计比模型选择更能改变结果。** HelpCoach 只对含糊的问题介入：初稿中提出具体问题的比例由 40.5% 升至 57.3%，一周后的保持量为 6 分制下的 1.9 对 0.3（[[helpcoach-ai-help-seeking-scaffolding-2026|Jin (2026)]]）。

## 分数与学习之间的落差

四项研究设计把受支持任务上的分数与学生无帮助时能做的事分开，它们在方向上一致。

- **CS1：练习分数上升，概念知识未变。** 在一门 275 人的 Java 课程中，[[generative-ai|ChatGPT]] 使用者在练习上得分 71.84%，使用普通网络资源的学生为 29.85%；而前后测知识增益分别为 0.71、0.85 和 0.83 分，没有组别×时间的交互（[[bassner-performance-learning-dissociation-ai-programming-2026|Bassner (2026)]]）。

- **证明课：作业增益未传导至考试。** 在卡内基梅隆大学，153 名获得聊天机器人与证明反馈界面的学生作业得分高出 2.56 分。随后在没有 AI 的情况下参加的考试未显示显著差异，且每多发送 100 条聊天消息，与下一次考试得分低 3.02 分相关（[[ai-proof-learning-cognitive-offloading-2026|Chen (2026)]]）。

- **反馈：修订更好，后测持平。** 在一门 354 人的经济学课程中，AI 中介的反馈在 1,366 篇论文上把修订质量提升了 d = 0.50，而盲测结果为 0.59 对 0.56（[[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu (2026)]]）。

- **使用方式决定了增益能否在撤除后存留。** 一个现成聊天机器人在 211 名明德学院学生中把无辅助测验分数提高了 6.7 分（0.27 SD），且该效应持续存在。用来自动化作业的 32% 学生在工具可用期间论文提升了 0.54 SD，工具撤除后仅为 0.02 SD（[[contractor-learning-impact-generative-ai-2026|Contractor and Reyes (2026)]]）。

通常给出的机制是 [[cognitive-offloading|认知卸载]]：工具代替了任务本应引发的那个过程。由此得出的是一种次序而非禁令——先自己尝试，其次求助，并保留一次不带工具的评分判断。

## 学生如何描述自己

这一层级的调查问学生收获了什么，而他们的回答与他们自述的行为之间关系松散。[[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta 等（2026）]]调查了墨西哥索诺拉州的 1,477 名受访者，其中包括 765 名大学生。他们的投入指数依赖三种自述行为——阅读、修改、添加自己的想法——而它与单一 0–10 的学习自评几乎不相关，合并相关系数为 0.052。大学生比高中生更多使用 ChatGPT，对自身学习的评价却只略高。作者把这一结果读作关于 [[assessment-validity|评估效度]] 的警告，而非对学习的裁决，因为没有测量任何结果变量。

当预测变量同样是自报时，一个模型描述的是一种心态，而非一种机制。[[kumar-chatgpt-academic-assignments-2025|Kumar 等（2025）]]为卡纳塔克邦两所大学的 304 名学生建模了通往自评作业表现的路径。数字素养达到 β = 0.393，[[technology-acceptance-model|感知有用性]] β = 0.259，而[[ethics|伦理意识]]不能预测表现（β = −0.006，p = .924）。表现、素养与伦理均为自评，因此最强的那条路径只说明：自评数字素养高的学生也把自己的作业评得更高。伦理一项的零结果仍是有用的发现：作者将其解读为伦理影响的是行为而非分数，并建议直接评估披露与引用。

层级比较让本科生这一侧显得参差，而非一致偏低。[[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova 等（2026）]]比较了乌兹别克斯坦一所技术大学的 381 名学生，在 302 人的平衡子样本上进行分析。本科生在伦理量表上的平均分为 3.527，研究生为 4.627，伦理与学术自主性的 d = 1.47。感知[[cognitive-load-theory|认知负荷]]未因层级而异（p = .296）。分布本身说明了设计要点：研究生在伦理与[[self-regulated-learning|自我调节]]上的标准差约为本科生数值的三分之一，而本科生触及了量表下限。因此，一年级新生群体中既有能批判性评估输出的学生，也有几乎不具备这种倾向的学生。

合起来看，这些调查显示了 [[self-report-measures|自报测量]] 能确立什么、不能确立什么。它们确立的是分布与自我概念——一个新生群体有多分散、学生如何评价自己——而不是学习。上文的表现证据正是区分两者的关键，从 57.5% 对 68.5% 的保持性测验，到撤除聊天机器人后消失的 0.54 SD 增益。因此，自报的增益与自报的预测变量需要以相反方向的同等审慎对待。由自评测得的增益可能是能力，也可能是信心；以同样方式测得的预测变量之所以与结果相关，可能只是因为同一件工具产生了二者。检验的标准是：某个设计是否改变了学生的行为——一份修订过的草稿、一个经核实的来源、一次披露的使用。

## 写作、反馈与诚信

[[writing-education|写作]]是 AI 使用最显眼、评估契约最薄弱的地方，因为一篇流畅的提交不会留下任何过程痕迹。

- **[[ai-feedback-quality|AI 反馈]]在论文上与教师持平，在关系上失分。** 在 312 名一年级写作者中，AI 反馈使修订后论文质量提升 d = 0.60，教师反馈为 d = 0.59，在预设裕度内等效。[[motivation|内在动机]]为 4.90 对 5.16，d = 0.31 的差距由感知关联性中介（[[liu-ai-generated-teacher-feedback-writing-motivation-rct-2026|Liu and Shi (2026)]]）。

- **流程要求提高了采用率，质量未受损。** 在一门约 570 人的一年级计算课程中，自愿采用率一直维持在三分之二左右，直到引入"先写初稿再用 AI、并附上标注的[[reflection|反思]]与披露表"的流程后升至 93%。在控制先前写作水平后，AI 使用不能预测论文质量（[[shakil-scaffolding-genai-ethical-essay-2026|Shakil (2026)]]）。

- **检测输出可用作初筛，而非裁决。** Argus 对普渡大学 CS2 课程的六个开课班次评分：H 分数均值 2020 年为 1.1，2026 年为 11.9；经人工复核后，584 名学生中有 45.7% 被标记。被标记学生在监考考试中平均得分 61.9%，未被标记者为 73.5%，每名学生平均耗费 1.5 分钟的教职员复核时间（[[argus-academic-integrity-genai-2026|Racovan (2026)]]）。

- **检测器误差使裁决不成立。** 七种[[ai-detection|检测器]]用于 91 篇非英语母语者撰写的 TOEFL 作文，平均假阳性率为 61.22%，97% 的作文至少被一种检测器标记（[[ragab-ai-integrity-verification-model-2026|Ragab (2026)]]）。由此得出的做法是在进阶节点进行有监督的能力评估，把负担转移到 [[academic-integrity|学术诚信]] 政策而非软件上。

## 第一年：过渡、学业指导与支持

一年级学生带着在中学养成的习惯而来，且缺乏质疑一个看似合理答案的资历。面向他们的工具大多做的是行政工作。

- **习惯先于怀疑而来。** 在 1,598 名 12 至 25 岁的学生中，自报使用率在 12 至 17 岁间从 0–4 量表上的 1.24 升至 1.77，而判断的可靠性没有变化。进入大学后使用率趋平，并转向翻译；在检索任务上持强烈谨慎态度的比例在四年级达到 23.3%，一年级为 10.1%（[[cuenca-rodriguez-genai-use-caution-trajectories-2026|Cuenca-Rodríguez (2026)]]）。

- **经核实的材料帮助了最需要它的学生。** 在一门一年级经济学课程中，170 名学生可使用由 AI 生成、经助教核实播客与学习指南，其 50 分制考试得分高出 2.34 分。该增益的四分之三落在最低五分位，低于 60% 的比例下降了 24.7 个百分点，核实工作每名学生耗费 1.8 分钟的教职员时间（[[verified-study-materials-learning-gains-2026|Dang and Nguyen (2026)]]）。

- **指导外展推动的是截止日期，不是成绩。** 一个短信聊天机器人在两门大型[[online-teaching-and-learning|在线课程]]中把获得 A 或 B 的比例提高了 4 个百分点，把辅导出勤提高了 2 个百分点，覆盖 2,483 名学生（[[chatbot-outreach-course-performance-2026|Meyer et al. (2026)]]）。在八个学期、8,708 名学生中，类似服务把注册率提升了 34 个百分点，而 GPA 与续读率未变（[[mata-sustaining-ai-enabled-student-support-2026|Mata (2026)]]）。

- **预警模型属于学业指导，而非纪律处分。** 52 名编程学生前八周的 LMS 行为轨迹以 AUC 0.763 预测后续考试中的风险事件；作者把该分数定位为启动支持的提示（[[akcapinar-ai-cheating-risk-lms-prediction-2026|Akçapınar (2026)]]）。

## 关联

本科教育处在两个以不同方法研究的层级之间。[[secondary-education|中等教育]]假定义务教育出勤、有成年人中介工具，并以课堂为部署单位。本科教学假定学习者自行安排时间，并以课程为单位。[[higher-ed|高等教育]]是更宽的框架——[[governance|治理]]、[[educational-development|教师发展]]、采购与[[professions-education|专业项目]]——关于评分准确性与[[educational-policy-ai|机构政策]]的大部分证据都在那里。[[graduate-education|研究生教育]]把工作单位从课程作业转为有指导的研究，问题随之变成判断力。[[education-levels|教育层级]]给出完整的层级体系。

## 对实践的启示

**对教师**

- **教交互，而非教工具。** 一次 45 分钟的课程，讲清模型会在哪里出错，把错误答案被修订为正确的比例从 41.3% 提高到 69.3%（[[structured-genai-training-physics-problem-solving-rct-2026|Huang (2026)]]）。
- **把评分权重放在无辅助表现上。** 每一组区分二者的设计都发现受支持的作品先改善；至少给一份不用 AI 完成的作业评分。
- **要求先尝试再求助。** 卡内基梅隆证明课中"先尝试"的界面没有带来考试惩罚；开放式聊天机器人则带来了。

**对课程与项目负责人**

- **把课程聊天机器人当作一项[[pedagogy|教学]]干预。** 同样的技术在一门随机化课程中没有产生可测量的效应，在另一门中则拉低了成绩。
- **为核实工作编列人力预算。** 经核实的学习材料每名学生耗费 1.8 分钟教职员时间，并在最弱的学生中产生了最大增益。
- **在推广前监测[[differential-effects-across-learner-groups|子群效应]]。** 那项 2,379 人试验中的第一代大学生差异是最大的伤害，却在课程平均分中不可见。

**对研究者**

- **同时报告一项无辅助结果与一项延迟结果**，否则作品效应会被读作学习效应。
- **在声称 AI 反馈与教师反馈同样好时，预先设定等效裕度。**

## 常见误解

- **"课程聊天机器人是中性的基础设施。"** 在那项 2,379 人的试验中，15% 的学生使用了工具，成绩下降 0.37 SD，参与度下降 0.90 SD。
- **"练习分数更高就意味着学到更多。"** 在 CS1 练习上，ChatGPT 使用者得分 71.84% 对 29.85%，而各臂之间的概念增益在统计上完全相同。
- **"检测器可以了结一桩诚信案件。"** 七种检测器对非英语母语者作文的平均假阳性率为 61.22%，97% 的作文至少被一种检测器标记。
- **"日常使用意味着[[ai-literacy|AI 素养]]可以假定。"** 自报使用率在中学每一年都在上升，而判断的可靠性始终持平；对检索任务的谨慎直到四年级才出现。

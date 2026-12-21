---
title: 环境教育
created: "2026-09-20T12:40:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, critical-pedagogy]
technology: [generative-ai, llm, open-source]
ethics: [sustainability, ethics, global-south]
institutions: [educational-policy-ai, governance]
discipline: [environmental education]
confidence: medium
translation_of: concepts/environmental-education
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [sustainability, global-south, critical-pedagogy, inquiry-based-learning, science-education, engineering-education, teacher-education, curriculum-design, ethics, governance]
connected_articles: [daniel-ai-sustainability-scoping-review-2026, ai-assisted-inquiry-ssi-climate, aied-carbon-footprint-reporting, llm-environmental-impact-student-usage-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, beghi-teaching-environmental-science-communication-multimodal-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **环境教育**：关于气候、可持续性与自然世界的教学，而在 [[ai-education|AI 教育]]中，它同时成了两件事：一个 AI 可以通过 探究和 [[situated-learning|情境]]学习来支持的学科，以及 AI 所施加的一项成本，因为每个学生笔记本上运行的耗能巨大的 [[llm|语言模型]]自身也带着环境足迹。知识库把两半放在一起处理，因为由碳密集型工具交付的 [[sustainability|可持续性]]教育提出了一个任何单一框架都无法独自回答的问题。

## 值得思考的问题

- "AI 与环境教育"可以指两件非常不同的事：用 AI 来教*关于*气候与可持续性的内容，以及减少*使用 AI* 于课堂的环境成本。在你的机构里你听到的是哪一个——而哪一个有预算项目挂着？
- 如果一所[[higher-ed|大学]]在每个学生笔记本上用耗能巨大的 [[llm|大语言模型]] 来教气候科学，它是推进了环境教育还是削弱了它？要让答案是"两者皆有"，需要什么条件？
- [[ai-assisted-inquiry-ssi-climate|一项实验]] 发现 AI 辅助的[[inquiry-based-learning|探究]]比单纯探究更能改善气候决策，增益集中在最弱的步骤上。你会在自己的课堂里信任一个 AI 支持的气候单元吗，而你首先需要看到什么？
- 几乎没有 [[ai-education|AIED]] 论文报告它们的算力或碳足迹。未报告的 [[sustainability|可持续性]]影响，是一个研究问题、一个采购问题、一个教学问题，还是都不是？

## 引言

**环境教育** 发展[[learners|学习者]]对生态系统、气候以及人与环境相互依存的理解，连同据此行动的性情与能力——在制度上常被框定为可持续发展教育（ESD）或"绿色教育"。在 AI 教育的语境下，这个词承载着语料库经常碰到却并不总是说出的一个张力：**AI 作为环境教育的工具**（用[[generative-ai|生成式]]工具教气候与可持续性内容）与 **AI 自身的环境足迹**（机构部署的模型所耗的碳、水与能源）。这是有着不同证据、不同行动者、不同补救办法的不同问题；把它们混为一谈——像几篇论文和大多数战略文件所做的那样——使得无法说清谁为什么负责。（[[daniel-ai-sustainability-scoping-review-2026|Daniel (2026)]]）（[[aied-carbon-footprint-reporting|Eimler (2026)]]）

## 被叫作"AI 环境教育"的两件事

- **AI 用于环境教育** —— 用 AI 教环境内容、建立可持续意识，或支持绿色技能。这一半有框架、一项 [[teacher-role|教师]]调查研究，和一项课堂实验。
- **教育中 AI 的足迹** —— 无论什么学科，用于教学的模型与基础设施的排放和资源使用。这一半有一篇关于报告实践的综述、一个工程 [[benchmark|基准]]，和一项小型的界面研究——而没有任何关于专门用于环境教育的 AI 之足迹。

第三条更弱的线索，把"可持续学习"当作一种 [[pedagogy|教学法]]属性而非环境属性：持续并能迁移的学习，而不是被 [[cognitive-offloading|认知外包]]短接的学习。它与可持续性共享词汇，但不是一个环境主张。（[[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu (2026)]]）

## 用 AI 教环境与气候议题

最强的证据是一项把气候变化用作社会性科学议题的三组准实验。在结构化的 [[inquiry-based-learning|探究]]任务中与 AI 伙伴合作的学生，在决策[[rubrics|量规]]上胜过纯探究同伴（d = 0.69）与传统教学（d = 1.88），增益最大的步骤是学生进入时最弱的步骤——监测与适应性管理，以及生成替代方案。AI 条件是探究的*附加*而非替代，而数据收集与分析完全没有把各组分开，这表明 AI 支持的是关于权衡的推理，而非证据收集。（[[ai-assisted-inquiry-ssi-climate|Gousopoulos (2026)]]）

在 [[curriculum-design|课程]]层面，AI-SEE 框架把 AI 整合进整个 [[engineering-education|工程课程]]，基于四个支柱（智能驱动、绿色赋能、责任引领、实践融合），而不是把它当作一个附加的可持续性模块；一项 144 名学生的试点报告了在个人、学术、职业与社会层面上的可持续性意识与行为 [[student-engagement|参与]]增益。作者提醒，这是来自一个中国交通运输项目的单机构、自报、单时间点的访谈证据。（[[liu-ai-sustainable-engineering-education-2026|Liu (2026)]]）

两项较小的研究覆盖设计一侧。在可持续发展教学法约束下的 AI 辅助 [[learning-design|教学设计]]，以一个大到令人难以置信的效应改善了职前教师的教案（d = 2.80，28 个团队，无对照组）。另有一项对 122 名在职教师的结构方程研究发现，在科学与绿色能源任务上的*实践性* AI 使用，加上参与开发与 ESD 对齐的材料，能预测 AI 整合能力，而抽象的 AI 知识与态度不能——尽管一份二分式 [[self-report-measures|问卷]]与一个薄弱的知识构念限制了它能走多远。（[[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]]）（[[riandi-teacher-ai-green-energy-education-2026|Riandi (2026)]]）

户外与田野情境是独立的一支，也是最薄的一支。一项初步综述识别出 60 条记录，评估了 24 篇全文，纳入 12 项关于户外教育中 AI 的研究；应用集中在辅助分类、数据质量、记录与假设生成，几乎全部处于中学或研究情境，而作者未发现学习结果改善的稳健证据。他们的六阶段循环把[[inquiry-based-learning|探究]]放在首位：AI 只在第四阶段出现，即在学生不借助 AI 已经提出假设之后，而每一份输出都要对照观察、野外指南与教育者加以核对（[[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese 等，2026]]）。

## 教育中 AI 的环境足迹

这一半是语料库最薄的地方。一篇对 AIED 2025 论文集全部 396 篇论文的综述发现"采用 LLM 而不披露"：多数项目使用 [[llm|LLM]]，85 篇报告了任何计算成本，只有 57 篇提及环境影响——而且使用了互不兼容的指标，使这个领域无法汇总自己的证据。作者论证，不报告环境成本本身就是一项 [[ethics|伦理]]关切，并提出一种 [[open-source|开源]]方法（CodeCarbon，加上对专有模型的二参数 FLOPs 估计）。（[[aied-carbon-footprint-reporting|Eimler (2026)]]）

在学习者一侧，一个在使用中暴露延迟—碳权衡的生态反馈界面，在一门计算伦理课上由 89 名计算机科学[[undergraduate-education|本科生]]研究过：在约 45% 的低延迟交互中学生选择了更低碳的模式，但在高延迟时不到 5%，而可持续性意识显著提高了这种选择。样本很小且技术素养异常高，但它是语料库中唯一直接表明足迹信息确实能推动学习者的证据——并且它提示约束性的因素是耐心，而非价值观。（[[llm-environmental-impact-student-usage-2026|Kim et al. (2026)]]）

缓解证据来自一个在单张消费级 GPU（12 GB VRAM）上运行、内容为开放许可的本地部署 [[cs-education|CS]] 知识库助手：每次查询最好为 1.8 mWh——一个 30 名学生的班级各提交十次查询约为 0.54 Wh——量化感知[[llm-training-and-fine-tuning|微调]]同时控制住了仅靠压缩所导致的准确率损失与 [[hallucination-risk|幻觉]]上升。它是一个工程基准而非学习研究，但它表明足迹问题有设计杠杆（落地、量化、部署位置），而不只有使用纪律的杠杆。（[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen (2026)]]）

## 绿色技能、可持续意识与教师能力

综合起来，这些研究描述了一份交付不均的绿色技能议程：可持续性意识作为课程结果、与 ESD 对齐的材料开发作为教师能力的机制、气候决策作为可测量的推理技能。价值批判的线索提供了保留：一项概念分析论证，AI 对可持续教育的贡献是**有条件的、由治理中介的**，只有当采用服从于明确的教育价值和以人为本的目的时才支持可持续性——这把 [[governance|治理]]与 [[critical-pedagogy|批判教学法]]放进了环境教育之内，而不是旁边。（[[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami and Atallah (2026)]]）

组织这批文献的 [[meta-analysis-systematic-review|范围综述]]，提供了领域自己对规模的裁决：应用聚集在能源管理、气候监测与绿色校园项目周围，但规模有限，常常缺少伦理或环境指引，而大量研究仍是概念性的或小规模试点。覆盖偏向北美与欧洲，除少数南非研究外几乎没有来自 [[global-south|全球南方]] 的。（[[daniel-ai-sustainability-scoping-review-2026|Daniel (2026)]]）

## 证据尚未确立的部分

- **没有专门针对环境教育的足迹证据。** 碳与能源数字来自一般的 LLM 研究和一个 CS 语境基准；没有任何东西测量一个 AI 支持的气候或 ESD 课程的环境成本。
- **没有足迹干预的学习增益证据。** 生态反馈在一个偏实验室的研究里改变了选择；没有任何东西表明它改变了习惯、[[assessment|评估]]结果或采购。
- **课程框架没有因果证据。** AI-SEE 是一个单站点自报案例，E3-HOT 是一个没有实施研究的设计蓝图；SDP 课程设计的结果没有对照组。
- **没有大规模或跨情境的证据。** 这里每项实证结果都是单站点的，教师研究则依赖小的目的性样本与薄弱的工具。
- **两半很少被一起研究**，尽管两者都作用于同一间课堂。

## 实践启示

1. **说明你在回答哪个问题。** 把"可持续性"同时用于 AI 教气候与 AI 自身足迹的战略，隐藏了 [[daniel-ai-sustainability-scoping-review-2026|Daniel 等人（2026）]] 指出的问责缺口；把两套议程分开，各有各的负责人。
2. **把足迹披露当作领域基础设施。** 在准确性旁边报告算力与碳——即便测量不完美也给出可持续性声明——是走出指标互不兼容困境的唯一出路。
3. **为不耐烦的学习者设计。** 如果更低碳的选项以可感知的延迟为代价，多数学生不会选它：保持延迟低、暴露控制项、用具体的产出结果而非抽象的碳单位来描述影响。
4. **在教学法允许处选择更轻的部署。** 把模型锚定在经许可的本地语料上并用量化加微调，以一小部分能耗取得了可用的准确率——在扩展云端推理之前先复用这个模式。
5. **通过材料开发而非意识宣传来建设教师能力**，并填补 [[global-south|全球南方]]的缺口，而不是从北美与欧洲语境进口证据。

## 常见误解

- **"环境教育中的 AI 主要提供信息。"** 被测到的增益在**决策**上：在与 AI 伙伴合作完成一项结构化[[inquiry-based-learning|探究]]任务的学生，在决策测量上胜过只做探究的同侪（**d = 0.69**）与传统教学（**d = 1.88**），且增益**集中于最弱的那些步骤**。效应在推理质量上，正在学生最弱的地方。
- **"探究本身才是有效成分。"** AI 辅助的探究**在气候决策上优于单独的探究**，因此 AI 的贡献是在教学结构之上附加的，而不是与它可互换的。
- **"来自小样本的大效应仍然是大效应。"** 可持续发展教学法下的 AI 辅助[[learning-design|教学设计]]**以 28 名参与者取得 d = 2.80，改善了职前教师的教案**，审阅者自己用的词是*大得不可信*，而来自那个样本的那么大的效应应当被当作一个信号，而不是一个估计。

---
connected_resources: [teacherserver]
title: 自动题目生成
created: "2026-05-08T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
technology: [adaptive-learning, educational-nlp, generative-ai, llm, personalized-learning]
assessment: [assessment, automated-assessment, automated-question-generation, educational-measurement, formative-assessment]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
translation_of: concepts/automated-question-generation
source_updated: "2026-12-16T15:45:00-05:00"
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
connected_concepts: [llm, generative-ai, educational-nlp, automated-assessment, automated-essay-scoring, assessment, formative-assessment, adaptive-learning, personalized-learning, knowledge-tracing, student-modeling, rag, human-in-the-loop-ai, educational-measurement, item-response-theory, hallucination-risk, ai-ed-evaluation, benchmark, scaffolding, intelligent-tutoring, ai-education]
connected_articles: [genai-medical-education-transformation-review-2026, assessing-quality-ai-generated-exams-field-2025, generate-then-validate-question-gen, kt4eqg-personalized-question-generation, llm-question-generation-deaf-hard-of-hearing-2026, llm-educational-question-cognitive-depth, slidesqaqa-pedagogical-question-generation, code-gen, nsmq-riddles-science-math-benchmark, taklif-ai-interest-based-personalized-assignments, llm-difficulty-calibration-programming-exams-2026, self-referential-l2-writing-llm-assessment, cross-dataset-bloom-question-classification, llm-chatbots-cs-multiple-choice, socratic-tests-conversational-assessment, llm-turing-test-italian-legal-exams-2026, razavi-powers-item-difficulty-llm-2026, proiqa-math-item-quality-assessment-2026, colearn-agentic-tutor-co-learning-loop-2026, automated-constructive-assessment-hdr-llm-2026, student-llm-use-ai-question-difficulty-data-science-2026, bloom-classifier-ai-assisted-questions-2026, vogt-ai-mcq-recognition-medical-assessment-2026, rodemer-ai-generated-mcq-chemistry-assessment-2026, islam-human-vs-ai-sba-dental-2026, cassano-llm-mcq-video-transcripts-2026, pugh-cognitive-model-mcq-clinical-reasoning-2026, tan-llm-homogenization-teaching-2026, chen-geometry-diagram-item-models-2026, christ-edumath-standards-aligned-math-word-problems-2026, crk-evaluating-instrumental-quality-llm-generated-2026, boufrikha-evaluation-three-artificial-intelligence-chatbots-2026, jones-qgen-live-lecture-questions-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **自动题目生成（AQG）** — 使用 AI，尤其是 NLP 与 [[llm|大语言模型（LLM）]]，从源材料或学习目标自动生成 [[assessment|教育评估]]题目（选择题、简答题、填空题、编程题与表现性题目）。AQG 使规模化评估成为可能——产出 [[formative-assessment|形成性]]测验、自适应练习与练习题——但质量因题型而异，差异极大，必须经过验证以避免幻觉或校准不佳的题目。它是 [[automated-assessment|自动化评估]] 的核心组成部分，也是 [[adaptive-learning|自适应学习]] 与 [[personalized-learning|个性化学习]] 的关键使能者。

## 值得思考的问题

- 自动题目生成能从源材料规模化地产出评估题目——但本页警告，质量因题型而差异极大。在读之前，你猜 AI 生成哪种题型最可靠：选择题、简答题，还是编程题？为什么？
- 核心挑战是质量控制：LLM 会生成事实上不正确的题目。有一条流水线通过加入"生成—验证—精炼"循环把幻觉减少了 62%。你认为让 AI 验证自己的题目，为什么能真正改善题目，而不只是给自己的输出盖章？
- [[research-methods-aied|研究]]显示，除非明确为高阶结果设计，生成的题目可能偏向低阶思维（回忆）。如果你用 AI 构建练习题，你如何知道它们训练的是真正的理解，还是只是记忆？
- 难度校准很重要：AI 的难度估计与学生表现强相关，但本页告诫不要在高风险场景中误用。一道被 AI 判定为"难度合适"的题目，什么时候对某个特定学习者仍是问错了题？
- [[accessibility|无障碍]]感知的生成，为聋人与听力受损学习者构建题目，并与目标社群合作精炼。这个例子说明，为什么题目生成不能被视为一个纯粹技术或纯内容的问题？

## 引言

自动题目生成之所以重要，是因为手工创建评估题目成本高昂，而 AI 可以快速、规模化地产出题目。然而，研究显示，生成的题目必须在正确性、相关性与难度上经过验证，且不同题型（选择题、简答题、编程题）的可靠生成程度不同。因此 AQG 位于 [[generative-ai|生成式 AI]]、[[educational-nlp|教育 NLP]] 与 [[educational-measurement|教育测量]]的交叉点。

一条实际限制：节省比“AI 来写题”要窄。在来自八位牙科教师的 150 组配对题目中，单题定稿时间从 6.0 分钟降到 1.0 分钟——节省 5.1 分钟（95% CI 4.6 至 5.7，d = 3.79）——计时从一份可用草稿开始，不含上传、延迟、失败的生成与被丢弃的草稿（[[islam-human-vs-ai-sba-dental-2026|Islam 等（2026）]]）。被测到的增益是那一遍审阅，因此端到端能省多少，取决于计时器之外还站着什么。

## 题目生成的方法

知识库的研究展示了若干方法：

- **先生成再验证的流水线：** [[generate-then-validate-question-gen|Generate-Then-Validate]]引入了一条"生成 → 验证 → 精炼"循环，与直接生成相比把 LLM 幻觉减少了 62%，在 [[stem-education|STEM]]数据集上达到 89% 准确率，相关性提升 23%。验证步骤过滤无效或低质量的题目，失败的题目会触发带纠正性提示的重新生成。
- **基于知识追踪的生成：** [[kt4eqg-personalized-question-generation|KT4EQG]]在 [[knowledge-tracing|知识追踪]]的引导下生成个性化练习题目，为每个学习者的知识状态定制题目，而非生成通用题目。
- **把误解绑定的干扰项作为诊断标签：** [[colearn-agentic-tutor-co-learning-loop-2026|CoLearn（He 等，2026）]]为每个干扰项绑定一个挖掘出的误解，并标出唯一正确选项，使题目在生成时就内建了诊断目标，随后可以确定性评分而无需调用 [[llm|大语言模型（LLM）]]——在作者的实时部署中约 7.6 秒、约 \$0.005 一轮，而 LLM 评分的简答题轮次约 32 秒、\$0.015。这种绑定只与它背后的误解标签一样好，因为挖掘出的 [[misconceptions|关于 AI 的误解]]与目标误解的匹配度为 F1 ≈ 0.56，其题目选择在 0.72 的情况下服务于一项真正薄弱的技能。
- **认知深度感知的生成：** [[llm-educational-question-cognitive-depth|评估 LLM 生成题目的认知深度]]考察生成的题目是否触及 [[critical-thinking|高阶思维]]（创造、评价），还是只有记忆，连接到 [[bloom-taxonomy|Bloom 分类法]]与 [[educational-measurement|教育测量]]。
- **用于重复评估的含错案例题：** [[automated-constructive-assessment-hdr-llm-2026|Takahashi 等（2026）]]生成了新的层级诊断推理（HDR）题目——带有刻意嵌入错误、学生必须找出并解释的短案例——发现 GPT-4o 撰写的题目在内部一致性（两者 Cronbach's α = 0.78）与难度上与人类撰写的题目相当，Fisher 精确检验在 100 名参与者中未发现分数分布显著差异。该格式把 [[critical-thinking|高阶思维]]要求与受约束的回答配对，使答案收敛、评分可复现。其生成动机是题目复用：复用一个案例会引来记忆与答案复用，而结构等价但情境不同的生成案例则抑制了重复测量中的题目偏差。
- **[[pedagogy|教学法]]流水线：** [[slidesqaqa-pedagogical-question-generation|幻灯片问答生成]]使用一条多阶段流水线，从课程材料中生成教学上合理的题目。
- **无障碍感知的生成：** [[llm-question-generation-deaf-hard-of-hearing-2026|Chen 等]]为 [[inclusive-learning|聋人与听力受损]][[learners|学习者]]设计了一个 LLM 驱动的题目生成系统，引入视觉与情绪两类问题策略，针对视频中视觉或情绪困难的时刻，并与目标社群迭代精炼题目以确保语言无障碍。
- **基于 RAG、人在环中的系统：** [[code-gen|CODE-GEN]]把 [[rag|检索增强生成]]与 [[human-in-the-loop-ai|人在环中]]的审阅结合，用于生成 [[automated-assessment|选择题评估]]。
- **从转录稿到题目的流水线：** [[cassano-llm-mcq-video-transcripts-2026|Cassano 等（2026）]]按主题切分视频转录稿，抽取概念并将其分类为本质性（Essential）、支撑性（Supporting）或组织性（Organizational），再就每个本质性概念用 GPT-4o 生成一道选择题。提示中嵌入了题目写作缺陷（Item-Writing Flaws）清单，使它成为生成时的约束，而不是事后施加的过滤器。
- **作为教师核查约束的标准对齐：** EDUMATH 生成与小学数学标准对齐的应用题，并用教师标注来训练质量分类器和更小的开放模型。学生解答其题目的成功率与人类编写的题目相近，并且更喜欢定制化的版本，这使标准对齐与教师审阅成为生成流水线的一部分，而不是事后过滤（[[christ-edumath-standards-aligned-math-word-problems-2026|Christ 等（2026）]]）。
- **[[benchmark|基准]]与评估：** [[nsmq-riddles-science-math-benchmark|NSMQ Riddles]]提供了一个科学/数学谜语基准，用于评估题目生成与推理系统。
- **以单个学生的提交为条件：** [[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam、Datta 与 Chowdhury（2026）]]从一名学生自己的一份作业而非某个主题、教科书或题库生成题目，以 Bloom 层级作为排序约束，并在提问之前设置讲师审阅关口。这种以学生为锚点，正是它与[[knowledge-tracing|知识追踪]]和误解绑定方法的区别：题目绑定在学生实际产出的作品上。题目质量是另一个主张，本研究并未检验它。

## 验证与质量

AQG 的核心挑战是**质量控制**：
- **评估解题过程，而非题干：** [[proiqa-math-item-quality-assessment-2026|ProIQA]]论证题目质量审阅应遵循专家之所为——模拟解题——并为每道题构建一棵 LLM 生成的推理树，在数学正确性上验证达 90.38–97.80%，随后用图 [[machine-learning|神经网络]]编码其依赖结构，并辅以仅看题干的视角。它报告相对次优方法的平均增益为：概念评估 7.5%、难度估计 6.3%、能力评估 19.5%；其错误分析点出了一种值得关注的失效模式：一棵逻辑正确但结构浅显的推理树，会让一道难题看起来容易。
- **幻觉风险：** LLM 会生成事实上不正确的题目。[[generate-then-validate-question-gen|Generate-Then-Validate]]显示，专门的验证阶段能大幅降低这一点，而 [[hallucination-risk|幻觉风险]]在整体上是一个公认的关切。
- **难度校准：** 生成的题目必须校准到合适的难度。[[llm-difficulty-calibration-programming-exams-2026|难度校准研究]]显示，AI 难度估计与学生表现强相关（如 rho ≈ −0.87），使更好的题目选择成为可能——同时告诫不要在高风险的 [[ai-misuse-learning-harm|误用]]中使用。[[razavi-powers-item-difficulty-llm-2026|Razavi 与 Powers（2026）]]将其扩展到 K-5 数学与阅读题目（N = 5170），在 [[item-response-theory|Rasch IRT]] 模型下校准：GPT-4o 的零样本难度评分与真实难度呈中强相关（r = 0.83 数学，r = 0.81 阅读），但随年级变化，而基于特征的方法——把 LLM 抽取的认知与语言特征输入基于树的模型——达到最高 r = 0.87 的相关。该研究的结构化特征抽取（如句法复杂度、[[cognitive-load-theory|认知负荷]]、干扰项的迷惑性）及其七步实操工作流，为校准生成题目提供了模板，而其低年级范围受限的发现与可推广性告诫则提示不要用于高风险场景。难度标签的解耦可能是元数据层面的：在一项为期 10 周的数据科学研究中，生成的难度标签几乎完美地追随模型自己的 [[bloom-taxonomy|Bloom]] 层级，却与学生的实际表现毫无关联（[[student-llm-use-ai-question-difficulty-data-science-2026|An 与 Wang，2026]]）。

- **概念抽取才是真正的瓶颈：** 在[[cassano-llm-mcq-video-transcripts-2026|Cassano 等（2026）]]中，15 道生成的题目（5.84%）被评为完全错误，而每一道都源自更早的概念抽取步骤，而非题目撰写，因此在生成之前审阅概念清单就能拦住大部分损害。
- **干扰项质量是反复出现的薄弱维度：** 在来自八种生成配置的 48 道哈萨克语题目中，专家对干扰项的评分最低（M = 2.93，满分 5），在不同提示语言下给出的评分落差最大，而其评分与参与者对清晰度的评分几乎没有关联（r = 0.339）（[[orynbekova-llm-mcq-kazakh-evaluation-2026|Orynbekova 等（2026）]]）。
- **大规模的学生感知证据：**[[johnson-student-ratings-automatically-generated-questions-2025|Johnson 等人（2025）]]分析了 VitalSource Bookshelf 电子阅读器 CoachMe 练习功能中自动生成的填空题上的 5,214,211 次学生—题目会话。
评分很少见——每 1,000 次会话 3.31 个赞与 2.00 个踩——而踩与生成器可控的特征相关，包括句子重要性（优势比 2.38）、答案重要性（1.64）与答案词性，而赞的模型几乎为空。对两个重要性变量设阈值，会把踩的比例降到约每 1,000 次会话 1.62 次，使学生终端用户的评分成为调优生成的一种实用质量信号。

- 平均心理测量上的相当，可能掩盖题目层面的不足：一项对 153 篇医学教育报告的[[meta-analysis-systematic-review|范围综述]]发现，AI 生成题目有时在难度与区分度上与人类相当，然而在一项生理学比较中，只有 40 道 ChatGPT 题目中的 9 道满足全部理想标准，而教师题目为 40 道中的 19 道（[[genai-medical-education-transformation-review-2026|Zhao 等（2026）]]）。

规模最大的迭代精炼现场试验却指向相反的方向：在 91 个[[higher-ed|大学]]班级中，由“生成—评判—修改”循环构建的题目，在二参数项目反应模型下，其难度与区分度都与 AP 统计学的专家题目相当，尽管 AI 题目略偏容易（[[assessing-quality-ai-generated-exams-field-2025|Isley 等（2025）]]）。考试层面的相当——一如它在某一门课程中的缺席——是流水线及其所获[[teacher-role|教师]]材料的属性。

- **真实考试中的可辨识性，以及审阅究竟去掉了什么：** [[vogt-ai-mcq-recognition-medical-assessment-2026|Vogt 等（2026）]]把 30 道 AI 生成的选择题与 30 道国家执业医师考试选择题放进一场由 119 名五年级 [[medical-education|医学生]]参加的评分平板考试中，AI 题目由 ChatGPT-4o 与 Gemini 1.5 Pro 依据课程自身材料起草，再经一个接受了其中 82%、剔除了 18.2% 为不可用的专家评审组审定。学生对两类题目的来源归因没有差异，题目难度、干扰项分布与感知到的课程对齐在统计上不可区分——这是一个*可辨识性*结果而非质量结果，也是作者把该工作流的益处描述为把教育者的精力从起草转移到审阅、而非消除它的原因。一项探索性差异得以保留：Gemini 题目难于执业考试题目（p = 0.028），而 ChatGPT 题目不然（p = 0.984）。
- **任务依赖性：** 生成的可靠性因题型而异。[[cong-confidence-asag-2026|简答题评分]]与 [[self-referential-l2-writing-llm-assessment|分析性写作评估]]显示，开放回答与写作类题目比结构化题目更难可靠地生成与评分。
- **认知质量：** [[llm-educational-question-cognitive-depth|认知深度评估]]显示，除非明确为高阶结果设计，生成的题目可能偏向低阶思维。
- **以人类参照来测量的题型坍缩：** 迄今最强的证据比较的是生成题目要求学生做什么的*分布*，而不是它们的正确性。在 1,477 道 Illustrative Mathematics 题目与六个模型的匹配生成之间，计算类题目约占人类集合的 49%，却占直接提示输出的 81%；计算与建构合计约占生成题目的 96%，而分析与连接各低于 1%（[[tan-llm-homogenization-teaching-2026|Tan 等，2026]]）。两种[[prompt-engineering|多样性提示]]方法与在人类示范上的后训练只把计算类降到 64%，并把代表性不足的类型留在原处：生成流水线复制其训练数据的众数例行做法，因此题型构成必须被明确规定并检查，而不能指望一句要求多样性的提示。

- **题目写作[[rubrics|评分量表]]先通过，对齐却未必。** 27 道由 GPT-4 生成的[[chemistry-education|化学]]题目平均满足 22 项二元题目写作标准中的 87.71%，但只有 33.33% 减少了专门化用语、48.15% 平衡了选项长度，而与 Rasch 隐含难度相比，能力层级对齐的完全一致率只有 25.93%（[[rodemer-ai-generated-mcq-chemistry-assessment-2026|Rodemer 等（2026）]]）。真正重要的检查是实证难度，而不是那张清单。一台机器可检查的答案键从另一侧面对同样的限制：它可能不完整。[[chen-geometry-diagram-item-models-2026|Chen 与 Stein（2026）]]让一个符号几何引擎计算精确坐标并检查 15 个几何关系，然而他们的自动检查器让 200 个图中人类评分者未通过的 36 个通过了，因为题目清单遗漏了已给出的角度。计算答案键收紧了检查；它并没有使清单完整。
- **自动标注认知层级无法迁移到生成题目。** 一个在精选题库上训练的 Bloom 分类器，在 AI 生成的题目上崩溃。其宏 F1 从分布内的 0.88 跌到分布外的 0.48 与 0.20。生成题目平均词数远多（18.2 对 9.3），且与精选语料共享的 Bloom 触发动词中位数只有 10.5%，而一组更接近的集合为 35.1%。在带标签的分布外数据上重训练是最大的单项增益，阈值约为 N > 1,000 个标注样本（[[bloom-classifier-ai-assisted-questions-2026|Castanares 等，2026]]）。
- Gemini-2.5-flash 为 315 道 Python 数据科学 Parsons 题生成了 1,260 个语义干扰项，其中 750 个（59.52%）通过了每一项纳入检查：略多于一半能够编译，而在能够编译的干扰项中，90.78% 也改变了程序的输出（[[zou-semantic-distractors-parsons-problems-2026|Zou，2026]]）。

**先说明推理，再写题目，会改变题目所测量的东西。** [[pugh-cognitive-model-mcq-clinical-reasoning-2026|Pugh、Guo 与 Alves（2026）]]让一个模型先起草一份鉴别诊断的认知模型、再写题目，然后把 50 道这样的题目与 50 道纯提示题目和 50 道人类题目交给七名盲评专家评分。混合题目在总体质量上与人类题目相当，且更常被评为考查应用，但人类题目更常只有一个无歧义的正确答案（0.89 对 0.81）和合理的干扰项（0.87 对 0.80），而 100 道生成题目中有 66 道通过了审阅与修订。

## 在自适应与个性化学习中的作用

AQG 是 [[adaptive-learning|自适应]]与 [[personalized-learning|个性化]]学习的关键使能者：它产出自适应[[intelligent-tutoring|导师]]所依赖的大规模题库，并且——与 [[knowledge-tracing|知识追踪]]或 [[student-modeling|学生建模]]结合——可以生成针对个体学习者知识状态定制的题目（[[kt4eqg-personalized-question-generation|KT4EQG]]）。[[taklif-ai-interest-based-personalized-assignments|基于兴趣的个性化]]表明，AQG 也能让题目适配学生兴趣，而不只是难度。

## 实践启示

- **先生成再验证：** 始终把生成与验证/精炼阶段配对，以控制幻觉并确保相关性。
- **让题型匹配可靠性：** 在最可靠的结构化题型（选择题、填空题、编程题）上使用 AQG，并对开放回答与写作类题目施加仔细的验证。
- **为认知深度而设计：** 提示与流水线应瞄准高阶思维，而非只对准回忆，以支持真正的学习。
- **校准难度：** 用 AI 难度估计来挑选难度合适的题目，并在高风险使用前做强力验证。
- **通过学习者模型个性化：** 把 AQG 与知识追踪和兴趣模型结合，生成自适应、个体化的题目。

## 常见误解

**“生成的题目在可产出的规模上就是可用的。”** 数量不是约束；校准才是。质量因题型而异、差异极大，且需要验证以避免幻觉或校准不佳的题目，这正是有效的流水线把精力花在核验而非生成上的原因：其中一条通过加入先生成再验证精炼的循环，把幻觉减少了 **62%**。

**“精炼循环让生成的题目变得可信。”** 它让它们错得更少。幻觉减少 62% 仍留下可观的残余，而没有任何循环能解决更难的问题：一道题目所声明的难度是否与学生实际所做相符，这正是难度标签证据显示生成元数据失败的[[assessment-validity|效度]]问题。验证减少编造的内容；校准需要学生回答数据。

**“题目生成自然地个性化练习。”** 它生成供给，而个性化是一个匹配问题。产出更多题目并不能告诉你某个学习者接下来该看哪一道，而自适应选择是一个单独的机制，有它自己的证据。

**“生成使评估规模化，而不改变评估所测量的东西。”** 它改变了所测量之物的构成，因为容易生成的题目并不是能良好评估的题目的代表性样本。易生成的格式会逐步挤出更难生成的格式，从而悄然重塑构念。

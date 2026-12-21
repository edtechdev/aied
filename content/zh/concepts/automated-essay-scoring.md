---
title: 自动作文评分
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
connected_resources: [moodle-qtype-aitext]
type: concept
foundations: [ai-literacy]
technology: [generative-ai, llm, prompt-engineering]
assessment: [assessment, automated-assessment]
discipline: [writing education]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/automated-essay-scoring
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
connected_concepts: [bias-mitigation, equity-in-ai-education, automated-assessment, language-learning, educational-measurement, k-12, prompt-engineering, writing-education, ai-literacy, assessment-validity]
connected_articles: [xu-explainable-ai-essay-scoring-cot-2026, xin-auditable-automated-essay-scoring-2026, reflection-level-classification-hungarian-essays-2026, wraft-automated-writing-evaluation-argumentative-2026, automated-essay-scoring-critical-thinking-physics-2026, opraise-automated-marking-ai-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, zhang-races-consistent-essay-scoring-llms-2026, ai-scoring-language-bias-physics, choi-anchor-aes-prompting-2025, icle-plus-plus-essay-scoring, llms-do-not-grade-essays-like-humans-2026, psyscore-essay-scoring-zpd-feedback, self-referential-l2-writing-llm-assessment, aiawe-automated-writing-evaluation, automated-scoring-learning-diagnosis-mechanism-2026, llm-essay-scoring-feature-weighting-2026, llm-essay-assessment-framework-reliability-2026, falahat-chatgpt-grading-pharmacy-exams-2026, know-when-to-trust-ai-scoring-reliability-2026, swim-student-writing-simulation-2026, porcaro-ai-grading-benchmark-2026, ribeiro-teachers-writing-analytics-adoption-2026, llm-automated-essay-scoring-prompt-engineering-2026, liu-copilot-essay-rater-ethical-reasoning-2026, johnsi-multi-llm-essay-scoring-2026, celik-lost-middle-examining-scoring-reliability-2026, ryoo-automated-scoring-korean-essays-utilizing-2026, li-assisted-evaluation-revision-patterns-young-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **自动作文评分（Automated Essay Scoring, AES）** —— 用 AI 评估并给作文打分，涵盖传统的统计方法、微调过的语言模型，以及日益易得的基于[[llm|大语言模型（LLM）]]的提示策略。本知识库中的 AES[[research-methods-aied|研究]]涵盖评分准确性、公平性与偏倚、心理测量效度，以及对教育工作者的实际[[accessibility|可及性]]可用性。

## 值得思考的问题

- 自动作文评分已从传统统计模型走向基于 LLM 的提示。本页的一个关键张力在于准确性与可及性之间——微调模型评得好，但对多数教育工作者并不实用。在你自己的情境中，你会优先哪一个，为什么？
- 一个重大发现是，仅把范文写进提示词，就能让 LLM 与人的一致性接近人与人之间的信度——而且一个更便宜的模型可以匹敌更贵的模型。这说明了 AES 质量中有多少取决于模型本身、多少取决于提示方式？
- 本页警告，AI 评分可能系统性地低估来自语言多元背景的学生。在读之前，如果你看到 AI 给一位非母语者的作文打了低分，你会认为那是"偏倚问题"还是只是"分数"？什么会改变你的反应？
- 一种自参照方法通过把 L2 写作者与其自身先前作品相比较（而非与母语者常模相比较）来评估他们。比较基准的选择如何改变一个分数的含义——它又可能对哪些学生更公平？
- 当 AES 用于反馈而非评分时，它与形成性评价相交叠。机器对作文的反馈在什么时候对一位成长中的写作者真正有用，又在什么时候可能压平人类编辑会给出的那种[[qualitative-research|质性]]反馈？

## 引言

自动作文评分在教育技术中有很长的历史，从早期的统计模型到现代的基于 LLM 的方法——后者无需大型预先评分的语料即可对作文作整体评估。AES 研究中的关键张力在于准确性与可及性之间——尽管微调模型取得了很强的结果，它们资源密集，对多数教育工作者并不实用。

- **[[zhang-races-consistent-essay-scoring-llms-2026|Zhang 等]]** 的 RACES 用奖励对齐让 LLM 作文评分既准确又一致，回应了 AES 效度上的一个核心关切。

[[xu-recentering-humans-ai-assisted-writing-scoring-2026|Xu、Lu 与 Abdi（2026）]]综述了十二项比较 AI 与人类对 EFL 学术写作评分的研究，报告总体上中等程度的一致性：在表层语言特征上最强，在组织结构、连贯性与论证发展上最弱，而公平性很少被检视。

在[[primary-education|小学高年级]]的应答式写作中，[[correnti-erevise-validity-argument-formative-assessment-2026|Correnti 等（2026）]]发现，针对学生使用证据情况的[[ai-feedback-quality|自动反馈]]改善了特征分数，而修订质量取决于教师是否在讨论中采纳了该反馈，而不是只取决于系统本身。

## 关键研究主题

**基于提示的 AES** 已成为最可及的方法。**[[choi-anchor-aes-prompting-2025|Choi 等的范文研究]]**表明，在提示中纳入范文可使 LLM 与人的一致性接近人与人之间的信度，其中 GPT-4o mini 以更低的成本取得了与 GPT-4o 可相比的结果。这与更广泛的[[prompt-engineering|提示工程]]研究相连，并使 AES 对[[teacher-role|教师]]使用变得可行。

**心理测量与特质层面评分**超越了整体分数。**[[psyscore-essay-scoring-zpd-feedback|PsyScore]]**提供了一个心理测量感知的框架，用于基于[[sociocultural-learning|ZPD]]反馈的特质自适应评分。**[[icle-plus-plus-essay-scoring|ICLE++]]**为整体作文评分建模细粒度特质，推进了自动化评估的精度。

- **推理轨迹作为解释。** [[xu-explainable-ai-essay-scoring-cot-2026|Xu 等（2026）]]微调 Qwen 模型，让它在打分之前先就 IELTS 的四项特质逐步推理，再对考官偏好施加 PPO。平均 QWK 从 0.5253（7B，仅用 CoT）升至 0.5410（72B），而反馈 BLEU 在 PPO 加 CoT 之下从 0.2371 升至 0.2873；仅靠规模带来的增益很小，从 7B 到 72B 只有 2.5% 的 BLEU。

- **可审计性作为一种评分目标。** [[xin-auditable-automated-essay-scoring-2026|Xin（2026）]]构建了一条 ASAP 流水线，其反馈层为每个薄弱特质附上作文中的证据，并提供一个教师复核标记。宏观 QWK 为 0.738，而其最佳纯评分器为 0.739；而在仅凭评分量表的反馈什么都未引用之处，[[rubrics|以量表为依据的]]反馈达到了 0.829 的 Trait Recall@2 与 0.912 的有效证据率。

- **维度层面的特质评分受每个维度背后数据的限制。** [[automated-essay-scoring-critical-thinking-physics-2026|Firdausi 等（2026）]]在 106 篇印度尼西亚十一年级[[physics-education|物理]]作文（83 篇训练、23 篇测试，三位教师评分者在每个维度上以 kappa 0.78–0.84 达成一致）上，为 Ennis 的 FRISCO [[critical-thinking|批判性思维]]框架的每个维度训练了一个分类器。一致性集中在表达而非推理上：Clarity 的二次加权 kappa 达到 0.763，Situation 为 0.728，而 Focus 只有 0.374、Reason 0.332、Inference 0.227。等级信号是被制造出来的而非观察到的——合成的一级作文（模板生成、压缩至原长度的 20–40%、关键词移除）加上 LLM 改写把 Focus 从 0.028 的基线拉高了 +0.346 kappa——而一种配置达到了 0.652 的准确率，kappa 却接近零甚至为负，因此准确率在序数 AES 中不是可用的选择标准。

**偏倚与公平**是一个关键关切。**[[ai-scoring-language-bias-physics|Feser 与 Tschisgale]]**发现 AI 评分系统性地低估来自语言多元背景的学生，凸显了在 AES 部署中[[bias-mitigation|偏见缓解]]与[[equity-in-ai-education|公平性]]考量的必要性。

**教师希望分数以可复核的形式呈现，而非最终判决。** 九位经验丰富的巴西[[k-12|高中]]写作教师评价了一款[[ai-education|AIED]]-Unplugged 作文评分应用，并给出很高的评分——SUS 中位数 92.5，TAM 在有用性、易用性、相关性与使用意愿上的中位数为 7，结果质量为 6。他们主动提出，报告应当在屏幕上带有警告，说明它并非完全可靠，且必须在学生看到之前经过复核；一位教师把这项义务读作一项正面特性（[[ribeiro-teachers-writing-analytics-adoption-2026|Ribeiro 等（2026）]]）。他们要的是更多细节而不是更少：分能力诊断、一份总体摘要、一个写自己评语的字段，以及如何改进的具体示例。效度研究争论的是一致率，而这些使用者要求界面把系统与教师之间的判断分工编码进去。

**与人类评分者的分歧是系统性的，而非随机的。** 开箱即用的 GPT 与 Llama 模型与人类分数只有很弱的一致性（QWK ≈ 0.17–0.28，而两位人类评分者之间为 0.72），且偏倚方向依赖于质量——对短小、未充分展开的作文偏高，对长而强、仅带轻微表面错误的作文偏低（[[llms-do-not-grade-essays-like-humans-2026|Mathew 等（2026）]]）。

**L2 与自参照评估**探索非母语写作情境。**[[self-referential-l2-writing-llm-assessment|基于档案的 L2 评估]]**采用一种自参照方法，把学生作文与其自身先前作品比较，而非与母语者常模比较。

**[[explainable-ai|可解释性]]与特征加权**打开了 LLM 实际如何打分的黑箱。**[[llm-essay-scoring-feature-weighting-2026|Wang 等（2026）]]**在非母语英语作文上比较了三个 LLM（Qwen、GPT、Gemini）与人类评分者在十六个文本特征上的表现，发现整体上高度对齐但加权各有侧重：LLM 强调语法准确性、词汇复杂性与句法复杂度，而人类评分者优先考虑内容完整性与视觉呈现。关键的是，LLM 的权重会随熟练水平而偏移——对低熟练学生更重语言错误，对高熟练学生越来越奖励语言复杂性——而人类评分者维持着更稳定的框架。**[[llm-essay-assessment-framework-reliability-2026|Liu、Ye 与 Yan（2026）]]**用五模型评估框架（GPT-4.1、Llama 4 Maverick、Gemini 2.5 Flash、Claude Sonnet 4、DeepSeek R1）在 60 篇长作文上扩展了这一点，并用因果发现揭示出不同的评价启发法。多数模型优先考虑词汇精度与流畅性，另一些强调句法复杂度或跨领域整合，还有一些表现出不一致、分数压缩或系统性低估。这些研究共同确立了：AES 效度不仅取决于总体一致性，还取决于模型*如何*加权特征、以及该加权在不同学习者子组间是否稳定——这直接关系到[[assessment-validity|评估效度]]与[[bias-mitigation|偏见缓解]]的审计。

**题型边界与作文评分的限度。** 在一次混合形式的大学考试中，[[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat、Das、Bhaumik 与 Thambi（2026）]]发现 ChatGPT-5 在客观题上与教师的一致性为显著到近乎完美（CCC 0.935–1.000），但在开放式回答上急剧下降——简答题接近零甚至为负，问答题也只有 0.341–0.854——而且结构化评分量表并未稳定地改善作文一致性。这界定了 AES 效度的边界：模型的流畅性在界定良好的题目上有帮助，却不会延续到整体作文评分上，在那里对部分得分回答的情境化解读仍然偏向[[human-in-the-loop-ai|人类判断]]。

**诊断一致性中的问题类型边界。** [[automated-scoring-learning-diagnosis-mechanism-2026|Yao 与 Fan（2026）]]用 DeepSeek-R1 在修改前标注具体的写作问题，并在三个循环中将其标注与教师诊断相比较（平均 F1 = 0.768，SD = 0.037）。一致性在局部线索型问题上最高，如词汇选词（F1 = 0.824），在问题取决于主张—证据关系时最低（来源使用与证据，0.579），因此在诊断角色中的一致性取决于问题类型，而不只是模型或提示。
**偏斜的量表分布会让聚合评分指标误导人。** 给一个量表维度评分可能是一个标签分布偏斜的分类任务，而非连续分数。在 1,954 篇匈牙利学生作文上标注 0-3 级的[[reflection|反思]]水平时，68% 的作文处于 3 级，1.8% 处于 0 级，而最好的浅层配置（配合 Qwen3 嵌入的 SMOTEBoost）在准确率、F1 与 ROC-AUC 上的平均总分为 0.7176，最好的微调 Transformer 为 0.6872。然而一种 RidgeClassifier 配置在准确率仅 0.5162 的情况下 ROC-AUC 达到 0.7131，类别平衡又拉低了每一项指标（准确率从无平衡时的 0.6672 降到有平衡时的 0.6408）。作者把模型选择读作"哪个指标重要"的问题，Transformer 的地位是靠少数类敏感性而非聚合一致性赢得的（[[reflection-level-classification-hungarian-essays-2026|Csibi 等，2026]]）。

**高风险部署的证据。** 来自真实高风险部署的现场证据（[[human-in-the-loop-ai-scoring-national-assessment-2026|乌拉圭的 *Acredita EB*，2024–2025；Curi 等]]）显示，经过提示工程的 GPT-5 在跨 15 个题目的分析式西班牙语量表上与训练有素的人类评分者达成 60–80% 的一致，比人类评分者间一致性低约五个百分点，从未低过 15 个百分点。几乎所有题目的逐次运行一致性都高于 90%。词汇、句法与拼写是最弱的维度，而拼写题不得不交给确定性的语法检查器（LanguageTool，准确率 68%，一致性 100%），因为词元层面的正字法是模型最不稳定的地方。为某一版考试构建的提示只需做话题特定的编辑即可迁移到下一版，而 AI 系统性地比人类更严格——偏向低评而非高评。对 AES 设计而言，其教训是：即便在国家级考试中，基于提示的评分也能接近人类一致性，而其剩余的弱点位于低层次语言惯例的层面，而非整体[[writing-education|写作]]质量。

词元级置信度、概率加权评分与集成各自都改善了发散思维评分上的一致性——叠加的技术达到 r = 0.846（RMSE = 0.4848），而只把最不自信的 20% 回答路由给人工复核，使人工工作量减少了约 80%（[[know-when-to-trust-ai-scoring-reliability-2026|Organisciak 与 Acar（2026）]]）。

**人类的[[benchmark|基准]]，以及它能与不能授权什么。** [[opraise-automated-marking-ai-assessment-2026|OpRaise 研究]]是本知识库对"LLM 评分是否已可常规使用"这一问题的最强检验，而它的答案取决于基准而非模型。它比较了三个前沿系统（Claude Opus 4.6、GPT-5.4、Gemini 3 Flash），各自在 27 种跨越量表特异性、校准与评分策略的提示配置下，对照三所英国[[higher-ed|大学]]125 名学生 761 篇真实心理学作文的经协调评分。人类评分被采纳为真值，因为学术判断是社会公认的标准，而作者指出人类评分者彼此只中度一致——这界定了可以合理地要求 AI 与人的一致性达到多强。以该基准衡量，在英国学位等级上的一致性按机构从 **35% 到 65%** 不等（剑桥 63%，诺丁汉 53%，曼彻斯特都会大学 35%），且无法在机构之间迁移，因此该报告的核心建议是在机构自己的[[assessment|评估]]材料上做本地验证。有两点发现超越了此语料。第一，信度与一致性彼此分离：每个模型重新评分几乎完全相同（ICC 1.00、1.00、0.97），模型之间的一致性比它们与人类的一致性更紧密（三模型 ICC 0.91），然而三者仅在 **56%** 的提交上就学位等级达成一致——自我一致并非效度。第二，AI 评分向量表中部压缩（压缩分数为 0.47–0.82，AI 与人类平均一致的交点位于 50 多分到 60 分出头的区间），使 AI 恰恰在区分一等与二等一级、及格与不及格的分数边界处最不准确。词汇范围、连接词、句子复杂度与文本长度以小而显著的效应预测 AI 评分，而它们与人评分的关系大体上可忽略——这直接证明了 [[ai-scoring-language-bias-physics|语言偏见]] 的担忧，而且所测试的任何提示策略都没有消除它

**作为训练信号而非裁判的 AES。** 评分模型通常被当作评估者来研究，而 SWIM 把一个评分模型当作奖励函数使用：[[swim-student-writing-simulation-2026|Do、Kontak 与 Sachan（2026）]]冻结一个多特质 AES 验证器，用它为生成的学生作文打分，把预测出的特质画像转化为逐篇作文的稠密奖励（画像与目标画像之间的平均特质归一化距离）供 GRPO 使用，而刻意不用二次加权 Kappa 指标本身，因为 QWK 定义在一批目标—预测对之上、并非逐样本信号，而精确匹配奖励在多特质情境下又过于稀疏。增益针对一个 DeBERTa 评分器与一个策略从未训练过的、仅用于评估的验证器做了复核（0.598 对 SFT 的 0.479，以及 0.647 对 0.501），正是这一复核把真实的能力控制与对[[reinforcement-learning|奖励模型]]的适应区分开来。对 AES 研究而言，这是第二项效度要求：被用作训练目标的评分器会被拿来优化，因此它自身的特质权重与语言偏倚会传播到生成器学到的一切之中——本页他处记载的那些相同的特征加权不对称（模型比人类评分者更重语法准确性、词汇复杂性与句法复杂度），如今塑造的是训练而不仅是评分。
**评分与反馈需要不同的方法，因此系统应当把它们分开。** [[wraft-automated-writing-evaluation-argumentative-2026|Labib 等（2026）]]把一个 TOEFL 论辩作文系统建为三个模块——评分、针对语法与写作规范的表层反馈、针对组织结构、连贯性与论证的深层反馈——而非一个模型做三份工作，并发现在一个模块上胜出的方法在另一个模块上失利：在专有的 480 篇基准评分作文集中对其中的 120 篇对 GPT-4o 做监督[[llm-training-and-fine-tuning|微调]]、在余下的 360 篇上测试，在 0-5 量表上达到了 0.84 的二次加权 kappa 与 0.44 的 RMSE，优于 Wang 与 Gayed（2024）的基线（QWK 0.78，RMSE 0.57），然而同样的微调对反馈模块产出了不可用的输出，在那里生成教师认可的评语靠的是对 Claude 3.7 的直接提示。
**起作用的增益大多来自提示，而不是评分量表。** [[llm-automated-essay-scoring-prompt-engineering-2026|Tao 与 Min（2026）]]通过加入带分数的校准示例与一条必须写出的理由，把与 CEFR 标签的一致性从 kappa 0.488 提升到 0.829，而单独给出详细评分量表反而把它降到 0.460。

### 关联概念

AES 处于[[automated-assessment|自动化评估]]、[[writing-education|写作]]与[[generative-ai|生成式人工智能]]的交叉点。当它用于反馈而非评分时，它与[[formative-assessment|形式性评估]]相连；当它被整合进迭代式写作过程时，它与[[feedback|反馈循环]]相连；当教育者理解并校准 AES 工具时，它与[[ai-literacy|AI 素养]]相连。[[assessment-validity|评估效度]]与[[educational-measurement|教育测量]]这两个概念对确保 AES 分数有意义且公平至关重要。
- **一致性、误差，以及混合评分器增添了甚么。** 在一个小型的开放式营销写作语料上，LLM 在与人类评分者的绝对一致性上胜过了确定性规则与等权混合方法（ICC(2,1) 为 .435 对 .266 与 .091）。混合方法显著劣于单独的 LLM，而分数离散度与一篇近乎空的回答显示出这类估计在多大程度上依赖于语料构成（[[automated-scoring-marketing-posts-agreement-2026|Li (2026)]]）。

开放系统也是这幅图景的一部分：AiAWE 用 LoRA 适配的 Gemma-3-27B-it 为论辩作文评分，达到 QWK 0.828，在 360 篇评估作文中有 90.56% 与人类分数的差距在 ±0.5 以内——并报告模型规模在 LoRA 适配下并不能可靠地预测下游表现（[[aiawe-automated-writing-evaluation|Gayed (2026)]]）。

- **"一致性最好的提示模型就是最强的作文评分者。"** 在 ASAP 2.0 上，两位专家评分者已发表的一致性为 **κ 0.745**，而没有哪个提示模型的点估计达到它：22 个模型从 **0.155** 到 **0.727**，其中 **18** 个的整个区间都在其下。一个微调的 DeBERTa 评分器达到 **0.809**，而一条只统计作文长度的规则达到 **0.636**，高于 **22 个模型中的 16 个**，尽管每个模型在长度之外仍保有一致性。[[porcaro-ai-grading-benchmark-2026|要超越的基线是被训练过的评分器，而不是随便一个模型]]。

## 近期证据

一项 2026 年的测量研究把 Microsoft Copilot 作为评分者，与十位人类评分者一起评阅 100 篇伦理推理作文。Copilot 的严厉程度（+0.73 logits）落在人类区间之内，其评分量表也是有序的，但在分析性标准上，它与人类评分者两两之间的完全一致率崩塌了（B = .15，C = .19，D = .28），即便在这些标准上的系数 alpha 反而上升（例如从 .85 升至 .90）。这种标准层面的分化支持把 AI 用作结构化量表维度上的补充，而把解释性维度留给人类判断。参见 [[liu-copilot-essay-rater-ethical-reasoning-2026|Liu 等（2026）]]。

## 实践启示

- 教师可以在切换到更大模型之前，先在提示中放入几篇已评分的示例作文，因为一旦提示中提供了锚点，更便宜的模型就能与更强的模型匹敌。

- 项目负责人可以把评分与反馈作为分开的工具运行，因为提升作文分数的微调为学生产出了不可用的评语。

- 评估设计者可以在呈现特质分数时附上其背后的作文证据与一个复核旗标，使教师能看到模型对什么做出了反应。

- 教师发展者可以检查语法与词汇特征在多大程度上驱动分数，因为模型对语言特征的加权与人类读者不同。

- 研究者可以各自机构自己的作文上验证评分器，因为一致性因大学而异，并在等级边界处压缩。

- 教师可以向学生显示警告：分数是暂定的且必须经过复核，正如评价该应用的教师所要求的。

## 常见误解

- **"自动评分结果反映的是学生写作。"** 序数信号可能是**被制造出来的而非观察到的**：通过模板生成、压缩至**原长度的 20-40%**并移除关键词合成的一级作文。一个在构造的极端值上验证过的系统，可能从未在它将遇到的分布上被测过。
- **"聚合准确率是要报告的指标。"** **偏斜的分布会让单一聚合分数误导人**：对一个量表维度的自动评估常常是一个标签分布失衡的分类任务，在那里高准确率与有用的判别力彼此分离。
- **"现场部署还没有被评价过。"** 现场证据存在于一次真实的高风险部署（**乌拉圭的 Acredita EB，2024**），这是本文献中最强形式的证据，也是多数评分准确性研究从未提供的那种证据。

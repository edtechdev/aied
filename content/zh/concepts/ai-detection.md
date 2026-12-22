---
connected_resources: [process-feedback]
title: 人工智能检测
created: "2026-05-29T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy, cognitive-offloading]
technology: [generative-ai, llm]
assessment: [ai-detection, assessment, assessment-validity, process-oriented-assessment, academic-integrity]
ethics: [equity-in-ai-education]
audience: [learners]
level: [higher ed]
confidence: high
connected_faqs: [addressing-common-misconceptions-ai-education, should-we-use-ai-detectors, reduce-ai-cheating, ai-guidance-children-under-13, evidence-against-ai-detectors-education]
institutions: [educational-policy-ai]
translation_of: concepts/ai-detection
source_updated: "2026-12-19T10:51:21-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
connected_concepts: [academic-integrity, llm, generative-ai, assessment, assessment-validity, authentic-assessment, ai-literacy, cognitive-offloading, equity-in-ai-education, bias-mitigation, higher-ed, ai-education, legal-issues-and-risks]
connected_articles: [roe-ai-humanizers-legitimacy-assessment-2026, hashem-cheating-habitus-ai-governance-discourse-2026, lieske-ai-proposals-counter-ai-cheating-2026, sessional-academics-contract-cheating-digital-misconduct-2026, tench-ai-policy-isnt-a-playbook-2026, evaluation-age-ai-output-evidence-2026, best-response-student-ai-dialog-2026, detecting-llm-generated-text-latent-prompt, ivory-psychology-assessment-integrity-2026, llm-detecting-llm-generated-content-education, beyond-detection-authentic-assessment-ai-2025, responsible-assessment-ai-era-stanford-2026, coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene, student-rationalization-ai-writing, socially-fluent-ai-identity-detection, ssaho-ai-academic-integrity-review-2025, bassett-ai-detectors-education-2026, teichmann-detecting-undetectable-misconduct-2026, mohamed-temimi-assessment-imperfect-information-disclosure-2026, hadra-ai-detector-accuracy-efl-2026, van-vlasselaer-ai-detector-reliability-2026, munoz-misconduct-allegation-evidence-2026, wright-transcription-not-generation-2026, sharma-judgment-visible-genai-assessment-2026, weidlich-inference-at-risk-assessment-validity-2026, ai-written-admissions-essays-penalized-2026, detecting-gpt-assisted-writing-stylometric-2026, angelier-ai-detection-pitfalls-inclusive-assessment-2026, argus-academic-integrity-genai-2026, student-llm-code-detection-cs1-2026, kazakh-ai-text-detectors-2026, making-ai-work-for-students-ofs-2026, qureshi-better-writing-greater-suspicion-ai-authorship-2026, budhiraja-automated-quizzing-outsourced-writing-2026, atamhenwan-combinations-human-written-words-llm-2026, boer-linguistic-differences-self-written-generative-2026, investigation-pangram-ai-detector]
connected_podcasts: [the-async-vacuum]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **人工智能检测（AI detection）**——用来识别学术提交中人工智能生成内容的[[ai-technologies|技术]]与方法，以及一个更宽的问题：机构应如何应对学生使用大语言模型（LLM）生产并非出自其本人之手的作业这一风险。它涵盖基于分类器的方法、潜在提示与似然技术、水印和文体分析——并且日益涉及关于检测之限度的争论，以及重新设计评估而非加以监管的价值。

## 值得思考的问题

- 如果一款人工智能检测器把一篇学生论文标记为人工智能生成，你对这一标记正确的把握有多大——在据以行事之前，你想看到什么证据？
- 有一种论证认为，人工智能检测不仅不可靠，而且在概念上就不成立："人机二元对立"忽略了学生的作业通常是*借助*而非*由*人工智能生成的。如果作业是混合的，"检测人工智能"究竟意味着什么？
- 检测工具可能对非母语写作者有偏见，产生不公平地惩罚学生的假阳性。你会如何权衡[[legal-issues-and-risks|错误指控]]的风险与抓住真正滥用之举的价值？
- 检测可能破坏而非保障诚信，营造一种侵蚀信任的猜疑氛围。被注视，如何改变你或一名学生在评估中的行为？
- 研究表明，检测应当是一种有限的、依情境而用的工具，而非首选策略，评估设计应当承认人工智能的角色。有哪些检测之外的替代方案，能更好地验证一名学生实际学到了什么？
- 人工智能检测器无法在真实提交物上被独立验证——被标记的文本是否真的由人工智能生成，没有基准真相。在诚信调查中依一个不可验证的概率行事，你有多自在？

## 引言

人工智能检测处于[[academic-integrity|学术诚信]]、[[generative-ai|生成式人工智能]]、[[llm|大语言模型]]与[[assessment|评估]]的交汇处。它源于机构面对学生用大语言模型起草论文、代码和简答。这一领域有两条交织的线索：**技术性检测**（人工智能生成的内容能被多可靠地识别出来？）与**制度性回应**（鉴于其限度与公平问题，检测应当导致什么？）。

## 检测方法

知识库的研究说明了主要的技术家族：

- **零样本似然 / 潜在提示方法：**[[detecting-llm-generated-text-latent-prompt|EchoPrompt]]是一款无需训练的零样本检测器，它利用机器生成文本固有的潜在提示依赖性。通过恢复一个通用的助手回复前缀，并测量指令微调模型与基础模型之间的似然增益差异，它在不训练的情况下达到最先进的检测水平，且在领域偏移与改写攻击下保持稳健。这与忽略生成机制的纯概率统计检测器形成对比。
- **大语言模型自检测：**[[llm-detecting-llm-generated-content-education|Leinonen 与 Denny（2026）]]测试大语言模型能否可靠地检测自己生成的内容，覆盖编程、[[reflection|反思性写作]]和简答任务。检测被证明**高度依赖任务**：对编程和较长的反思性回复可靠，但对简答很差——大语言模型常把自己的输出判为比真实学生作业*更像*人写的。提示的微小变动会急剧降低准确率。
- **基于分类器与水印的方法：**统计分类器和水印在商业工具中被广泛部署，尽管随着大语言模型输出日益精致，其可靠性备受争议。
- **以观点来源（idea provenance）而非文字来源为准：**[[idealens-detecting-ai-ideas-2026|IdeaLens]]给分类器喂入的是话语角色提纲与改写后的内容，而非原文，从而预测一份文档承载的是谁的观点。随着人工智能撰写文本背后的人类计划越来越详细，其人工智能标记率从 94.9% 降到 6.8%，而 Pangram 4 保持在 92% 附近；它把 94.7% 的"人工智能润色过的人类文档"标为人类。作者声明其预测是统计估计，绝不可单独用作人工智能使用的确凿证据。

**作者身份可以被询问，而不是被比较。** Auth+ 根据所提交的文本与一个存储语料库生成六个关于风格、内容与记忆的问题，然后按学生答对多少来评分，每题允许 30 到 60 秒。在两项各有 36 名[[undergraduate-education|本科生]]的实验室实验中，它区分本人写作与外包文本的敏感度为 0.71、特异性为 0.79，第二项实验中则为 0.81 与 0.73（[[budhiraja-automated-quizzing-outsourced-writing-2026|Budhiraja et al., 2026]]）。花五分钟研读另一名学生的文本就让 36 人中的 20 人超过及格线，因此回忆一份文档并不等同于写过它。

## 检测的限度与风险

研究一贯告诫不要单独依赖检测：

- **效度与公平的失败：**检测工具可能对非母语写作者有偏见，产生不公平地惩罚学生的假阳性，这一关切连接到[[bias-mitigation|偏见缓解]]与[[equity-in-ai-education|公平性]]。
- **显著的错误率与信任侵蚀：**不可靠的检测破坏学生[[trust|信任]]和评估过程的诚信。
- **任务依赖性：**如自检测研究所示，准确率因任务类型而剧烈变化，因此没有单一检测器在所有评估中都可依赖。
- **粒度改变判定。** 在带来源标签的 PISA 2025 作文上，一个嵌入检测器在学生式改写下把整篇文本的 AI 召回保持在 0.94 或以上，而句子层面的召回最低跌至 0.59（[[schaller-ai-text-detection-authentic-writing-2026|Schaller 等（2026）]]）。
- **即便一个经验证的检测器也以历史基线为基：**一项为期六年的 CS2 研究对照前大语言模型基线验证了其检测器：H 分数在大语言模型公开前接近于零，到 2026 年上升到均值 11.9（[[argus-academic-integrity-genai-2026|Racovan 等（2026）]]）。
- **被量化的诚信两难。**[[karr-ai-detection-humanization-2026|一项对 642 篇已发表摘要的对照研究（Karr 等，2026）]]显示，[[educational-policy-ai|政策]]失败不只是概念性的，而且已被测出：符合规范的轻度人工智能编辑被标记的比例为 38–80%，未经修改的近期原创文本为 9–15%（非 STEM 远高于 STEM），而经"人性化工具"处理的人工智能文本有 >96% 逃避检测。由于检测器盯的是表层文体（长词元与学术词汇密度）而非作者意图，诚实的人工智能协助招致处罚，而刻意的人性化规避却溜之大吉——作者主张，检测器分数绝不应当作独立的 misconduct（不当行为）证据。

- **检测与规避是同一个商业市场的两面。**[[roe-ai-humanizers-legitimacy-assessment-2026|Roe 等人（2026）]]编目了 55 个 AI 人性化网站——即改写 AI 文本以规避检测的服务——并发现他们分析的前三个都出现在谷歌第一页，以免费增值档位加推广联盟出售。他们的政治经济学论证对检测器政策很重要：检测的卖方出售的是对作者身份的分类，而人性化工具的卖方出售的是改变这一分类的承诺，因此以检测为先的制度不仅在与规避的对抗中失败，它还制造了对付费规避的需求。这些网站是*表演*合法性而非假定合法性——文本框下方放着来路不明的大学与企业标识，无法核实的用户宣称（三个网站合计约 300 万、10,000 名学生、150 万），99.8%–100% 的成功率主张，以及"1.6 万亿参数"的玄虚——且没有一个列出注册营业地址。对检测器决策而言，其后果是：封禁一个工具并不能消除其背后的需求结构。

- **执法可能按学术资本而非按行为筛选学生（属提议，未经测量）。**[[hashem-cheating-habitus-ai-governance-discourse-2026|Hashem（2026）]]依据四份 UNESCO 与 OECD 出版物论证，更强的学科知识与[[prompt-engineering|提示]]素养使学生能把 AI 输出改写为被接受的学术语体。若果真如此，AI 协助的可见性追踪的是[[equity-in-ai-education|学术资本]]而非所获帮助的多少，而以检测为主导的执法就变成了对这种资本的筛选。该文是一篇没有标记或处分结果数据的话语分析，并把这一主张表述为需要就 AI 使用模式、检测结果与不当行为决定作比较证据的假设。

- **一次文字编辑就能改变判定，这把文体与作者身份区分开来。** 在 135,389 对经过编辑的手稿中保持作者、主题与内容不变，同样的编辑却把 13 个检测器在人类文本上推向相反方向：MAGE 的假阳性下降 10.7 个百分点，RADAR 下降 4.7，而 Fast-DetectGPT 上升 4.6（[[park-style-confound-ai-detection-non-native-writing-2026|Park、Jeong 与 Kim（2026）]]）。基线率在 0.0% 到 100.0% 之间，并随编辑强度变化。

- **检测也被读作关于错误对象的证据。** 在来自 33 名教职员与 121 名学生的开放文本中，受访者把该工具描述为在审计观点：一名学生用“观点是原创的”来解释 0% 的分数，同时承认 ChatGPT 修正过语法；另一些人则以为其机构禁止生成式 AI，而机构已发布的政策并非如此。在七点量表上，教职员的评分把检测器放在 5.382，学生为 4.885，且未做差异检验；两个角色都没有任何自由文本回答支持检测器。把一个标记读作对观点的裁断、而非对文本特征的裁断，是任何阈值都修不好的错误（[[roe-genai-future-feedback-student-staff-perspectives-2024|Roe 等，2024]]）。

最新的实证评估把这些错误率变得具体而非笼统。[[hadra-ai-detector-accuracy-efl-2026|Hadra、Cambridge 与 Mesbah（2026）]]在一个由真实 EFL 课程作业、[[technical-and-professional-writing|专业写作]]、人工智能输出与 50/50 混合文本组成的、经平衡的 192 篇语料上运行 Turnitin 与 Originality。宏平均准确率分别只有 0.69 与 0.61，两者都低于 0.55 的宏平均 F1，且对混合文本实际上毫无用处（Originality 的灵敏度为 0.02），随文本变长准确率显著下降，在科学写作上再次下降，并对正当的 EFL 学生作业表现出接近显著的误分类倾向。[[van-vlasselaer-ai-detector-reliability-2026|Van Vlasselaer、Van Droogenbroeck 与 Spruyt（2026）]]用一个有基准真相对照的 160 篇硕士论文语料测试了四款商业工具：其中三款（Turnitin、GPTZero、Copyleaks）对完全由人工智能生成的论文几乎完全失效，只有 Pangram 表现令人信服。当它被用于 1,163 篇真实提交的论文时，标记了其中 45.5%，作者坚称这不是一个发生率，因为真实提交没有基准真相。两项研究得出同一个程序性结论：检测器分数可以提示更仔细的审查，但它不是一个发现。校准问题也反向成立：由于 GPTZero 的高置信标签在 2020–2022 年带有 0.7%、0.5% 与 1.4% 的申请人级别假阳性率，[[ai-written-admissions-essays-penalized-2026|Isley、Gaebler 与 Goel（2026）]]把它的标记解读为一个美国公共政策硕士项目六轮招生周期中的保守发生率序列。至少提交一篇被标记论文的申请人比例，在签署禁令的情况下仍从 2023 年的 21.8% 升至 2024 年的 45.1%、2025 年的 56.1%，国际申请人达 69.3%，本国申请人为 38.6%。人类审读者是更弱的工具：五位招生官区分 50 篇人类论文与 50 篇人工智能论文，达到 AUC 0.70（95% CI [0.65, 0.75]），高于随机但远低于商业检测器。

在一个其人类语段可证地早于 ChatGPT 的哈萨克语语料上，五款以英语训练的检测器标记了多达 81.4% 的人类语段与 79.6% 的已发表学生论文；而一旦被校准到 1% 的假阳性率，它们对机器文本的捕获率至多只有 1.3%（[[kazakh-ai-text-detectors-2026|Ozaman（2026）]]）。

即便一款表现良好的可解释检测器，也把它的错误保留在文档层面。[[detecting-gpt-assisted-writing-stylometric-2026|Kumar、Siddiqui 与 Fuchsberger（2026）]]用九个可解释的文体测量特征——类符/形符比、hapax 比、词熵、非停用词比、词性比与句长变异性——训练了窗口级分类器：90 名参与者先独立撰写同一批提示，再通过改写 GPT 输出来写作。每位参与者的所有窗口保持在同一个折中，测试集是 18 位未见过的写作者。随机森林在 36 篇留出文档上达到 ROC-AUC 0.870 与 F1 0.842，却把 18 篇独立撰写的文档中的 4 篇标记为 GPT 辅助，假阳性率 22.2%（95% CI 9.0–45.2%）；[[explainable-ai|SHAP]]归因把最大权重给了 hapax 比。作者把这个模型框定为决策支持，应当促使依情境的审查，而非自动的不当行为筛查；而它确实达到的准确率，并不降低其错误的分量——每一个假阳性都是一篇被指控受过 GPT 协助的独立撰写文档，这是一个效度问题而非调参问题。

定义性与程序性的问题与统计性的问题并存。[[wright-transcription-not-generation-2026|Wright（2026）]]论证，对"人工智能使用"的一刀切禁令是围绕平台身份而非功能起草的，因此连非生成性的格式转换——语音转文本听写、OCR、纯文本转 LATEX——也一并被禁，更不用说它们本意要禁止的生成式起草。由于检测器把低困惑度写作读作机器作者身份，由此产生的假阳性对残障学生与[[equity-in-ai-education|公平]]上处于弱势的学生打击最重。[[sharma-judgment-visible-genai-assessment-2026|Sharma（2026）]]得出了同一结论的设计侧版本，把检测最多定位为诚信基础设施的一个补充层，因为它只问"是否使用了生成式人工智能"，而不问"决定是如何做出的"。

检测研究还承载着一个比准确率之问更持久的效度论证。[[weidlich-inference-at-risk-assessment-validity-2026|Weidlich（2026）]]把检测器输出当作一个条件的、概率性的信号，它可以促使进一步探究，但本身既不能确立 misconduct（不当行为）也不能确立胜任力，这使以检测为中心的[[governance|治理]]成为维护[[assessment-validity|评估效度]]的不充分基础。分类表现随工具、任务类型、学科、模型版本和人机编辑实践而系统变化，公式化的 STEM 写作尤其易受算法偏见之害。那么，试图通过检测来恢复评估安全性，就有引入构念无关方差的风险，威胁公平与分数的解释。

## 为何不要（或尽量不要）使用人工智能检测器

[[bassett-ai-detectors-education-2026|Bassett 等（2026）]]论证，生成式人工智能检测在教育中根本**不应被使用**，其理由超越了"谨慎为上"而到了"这在概念上就不成立"。他们的论证整合了反对依赖人工智能检测器的理由：

1. **不可验证的概率估计。**人工智能检测器输出的是"文本由人工智能生成"的概率，依据是语言学标记（困惑度、突发性）。与别的概率工具（垃圾邮件过滤器、医学诊断）不同，它们的结果**无法被独立验证**：在现实条件下，被标记文本是否真的由人工智能生成没有基准真相，因此验证沦为循环论证。信号检测指标（假阳/假阴率）只在受控测试中适用，不适用于真实提交物。
2. **训练与测试数据可疑。**检测器在生成式人工智能之前的人类写作上训练与验证（例如 Turnitin 用 70 万篇 2019 年之前的论文测试）。这类文本反映了当代学生写作——而学生如今是在被人工智能塑造的情况下写作的——这一假设未经验证，且表现随模型、提示与平台而变。
3. **"语言学标记彼此互斥"是一个有缺陷的假设。**没有原则性的理由说人不能以归于人工智能的语言学特征写作（或人工智能不能以人的特征写作），因此标记的基础本身就不牢。
4. **虚假的二元对立。**把文本分类为"人写对人工智能生成"忽略了学生的作业常是*借助*而非*由*人工智能生成这一现实——一个混合的连续体。这种二元对立不仅不充分，而且没有意义，使检测从一开始就在概念上有缺陷。
5. **程序性不公与证据不充分。**学术诚信调查必须达到"盖然性权衡"（balance of probabilities）标准；人工智能检测器分数——无论单独还是与语言学标记、文体比较、大语言模型的说法或学生的沉默相结合——都达不到该标准。受调查的学生也保有沉默权，而检测驱动的程序侵蚀之。
6. **安全与隐私风险。**检测器把学生作业存储在服务器上（有时在海外、[[privacy|隐私]]保护更弱之处），带来泄露、滥用与商业剥削的风险。
7. **检测破坏而非保障诚信。**依赖检测器与监控会营造猜疑氛围，侵蚀学生[[trust|信任]]与评估本身的诚信。

Bassett 等得出结论：人工智能检测是一个无法成立的问题的一个不可行的解法——这个问题不可能通过监控与惩罚来解决；焦点必须转向承认人工智能在学习中的角色、并承认无监督评估无法被保密的[[assessment|评估设计]]。这整合了知识库的[[beyond-detection-authentic-assessment-ai-2025|超越检测]]立场，为让检测工具退场提供了一个直接的、以证据为基础的论证。

在涵盖 16 种类型的 40 项心理学评估中，有 36 项（90%）产出的 ChatGPT 输出被判为足以及格，而四项失败的都是需要现场出席、视觉制品或学生自有数据集的任务——证据是：决定人工智能作业是否算作[[learning-gains|学业成就]]的，是及格边界而非检测（[[ivory-psychology-assessment-integrity-2026|Ivory 等（2026）]]）。

**实践落后于证据。** 在一项研究 127 所机构的调查中，[[making-ai-work-for-students-ofs-2026|OfS 与 Advance HE（2026）]]发现，在反对检测的研究共识形成数年之后，检测器的使用仍在继续。教职员描述分数作为支持性证据进入不当行为案件，一些机构已完全停用检测器，而 Turnitin 告知研究者，其工具的输出在确立作者身份时只应是一个数据点。学生描述了接收端：一旦被标记，就没有证明作者身份的途径，只能采取删去破折号或故意加入错误以降低分数之类的策略。

### 检测器偏见与军备竞赛的机制

检测不只是不精确，它的错误是有模式的。[[teichmann-detecting-undetectable-misconduct-2026|Teichmann（2026）]]汇集了反对把检测器分数当作证据的累积理由。在最全面的早期[[benchmark|基准]]中，没有任何工具达到 80% 准确率；简单的改写或"人性化"大致把这一水平再砍半；在现实基准率下，假阳性超过真阳性；非母语英语使用者被系统性地误分类，因为被检测器当作人工智能信号的那些特征，同样刻画了有能力的第二语言写作。由人判断也补不上这个缺口——专家级与新手级的评分者都无法区分人工智能与学生散文，且在犯错时都自信满满。错误的不对称意味着粗心但诚实者被抓住，蓄意不诚实者却溜掉，因为检测器还是不透明的（无阈值、无训练数据、无独立复制），因而在听证会上无法被质询或盘问。

另两点使实践风险更为尖锐。第一，随着模型被优化得越来越像人类散文，底层统计信号不断缩小，因此这场军备竞赛是机构无法取胜的。第二，实证的极限案例很刺眼：在一项隐蔽的现场研究中，94% 完全由人工智能生成的提交物，在五个心理学模块的实时在线[[summative-assessment|考试]]系统中未被察觉地通过，而且人工智能作业的平均得分高于真实学生。[[mohamed-temimi-assessment-imperfect-information-disclosure-2026|Mohamed 与 Temimi（2026）]]补充了那个反直觉的推论，它决定了监控何时才划得来：因为提高灵敏度会同时提高假阳与真阳，理性的威慑是*区分度*——标记隐蔽使用与标记正当作业之间的差距。当额外灵敏度带来的新假阳性多于新真阳性时，更多监控会使隐瞒相对更具吸引力，惩罚诚实学生比识别隐蔽使用者更快。其设计后果是：检测器、规则与披露程序不应被分开建设。

测试时适应是那一主张遗漏的反例。面对为逐次规避每个检测器而优化的人性化提示，有监督检测崩溃了：Pangram 只捕获 27.0% 的对抗性 AI 文本；而在未标注的推理时批次上适应的正未标注（PU）方法守住了 93.3%（[[ren-test-time-adaptation-ai-text-detection-2026|Ren、Raghavan 与 Garg（2026）]]）。他们的人类漂移实验产生了本页所警告的假阳性：一个固定检测器对人类文本的召回率，在模拟的十年间从 85.9% 降到 73.4%。

- **五款工具、一份手稿、互不相容的答案——以及已经停用它们的机构。**[[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier（2026）]]在同一天把一份人类撰写的手稿提交给五款商业检测器，得到的分类从"0% 人类"（Winston AI）一直到"人类生成"（GPTZero 的分类标签，印在它 42% 的人工智能数值旁边）。Copyleaks 为 80.4% 人工智能，Originality.ai 为"81% 可能为人工智能"，第五款工具为 34% 人工智能 / 66% 人类——同一文本上，三个输出偏人工智能、两个偏人类，而把跨专有系统的多数投票当作来源证据并没有经验证的依据。同一论文还记录了机构层面的退却：Vanderbilt 于 2023 年 8 月停用了 Turnitin 的人工智能检测器，其算盘是约 75,000 篇论文上 1% 的假阳性率；Curtin University 于 2025 年宣布类似停用；University of Waterloo 在 2025 年 9 月停用 Turnitin 的人工智能检测功能，此前一次内部审计中人类撰写的作业被判为 100% 人工智能生成；University of Cape Town 自 2025 年 10 月起停用人工智能分数；University of the Free State 于 2026 年 7 月跟进；University of the Witwatersrand 报告称从未采用过此类工具；而纽约一家法院撤销了一项以检测器分数为依据的 misconduct 裁定。两项程序性发现完成了这个案例：一份严重损坏的 PDF 提取件仍返回了距干净文本结果仅五个百分点的分类；而一份存档的检测器输出能确立某个界面报告了什么，却无法复现产生它的专有模型状态。

- **工具在排序上一致，在数值上不一致。**三款商业检测器能区分五个分级的 AI 使用条件（全部 p < 0.001），却在绝对分数上只有弱一致性，ICC 0.57 至 0.95（[[cheng-ai-detection-tools-humans-2025|Cheng 等人（2025）]]）；而一项涵盖 90 项研究的系统综述得出结论：已发表的假阳性率因工具与情境而差异极大，以至于无法直接比较（[[maghami-ai-detection-false-positives-2026|Maghami、Ho 与 Camilleri（2026）]]）。

- **检测器输出是卷宗里最弱的证据，而证据质量并不决定案件结果。**在对 1,162 项生成式人工智能 misconduct 指控的编码中，检测器输出获得的证明力评分最低，到 2025 年降至各项目的 0.5%。证据质量与结果无关，因为该流程未设任何证据门槛（[[munoz-misconduct-allegation-evidence-2026|Munoz 等，2026]]）。
- **学生为了在检测中存活而改动的是作业本身，而不只是答案。**该报告记录了学生为避免错误指控而把自己的答案改得平庸，以及[[teacher-role|教师]]一旦市售检测器被证明不可靠就退回非正式判断——他们称之为 AI-DAR（[[tench-ai-policy-isnt-a-playbook-2026|Tench、Weinstein 与 James，2026]]）。
- **检测器被关掉，直觉成了仅剩的东西。** 在一所机构，学期制阅卷教师失去了他们的人工智能检测器，因为它标记了语法检查工具，只剩下他们去读出捏造的参考文献（二十篇中有十九篇）与与课程材料的脱节（[[sessional-academics-contract-cheating-digital-misconduct-2026|Andriamora 与 Andriamora，2026]]）。

## 超越检测：评估重构

知识库中的一个关键主题是：检测应当是一种**有限的、依情境而用的工具——而非首选策略**。[[beyond-detection-authentic-assessment-ai-2025|Kickbusch 等（2025）]]论证，监控与检测**误诊了问题**：在一个人工智能中介的世界里，真实性无法靠监管被逼出来；它必须被重新设计。他们把真实性重构为在人工智能被预期、被声明、被细查之处被建构出来的东西，并提供学科中立的学习设计模式，把人工智能定位为协作者而非作弊应用。这把检测连接到[[authentic-assessment|真实性评估]]、[[assessment-validity|评估效度]]、[[responsible-assessment-ai-era-stanford-2026|负责任的评估]]与[[coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene|共同作者诚信]]。

建设性的问题从"我们如何阻止学生使用人工智能"转向"我们如何让他们在镜像其未来工作的情境中，深思熟虑地、负责任地、有效地使用人工智能"。因此，检测连接到[[ai-literacy|AI 素养]]（帮助学生[[reducing-ai-misuse|负责任地使用人工智能]]）、[[cognitive-offloading|过度依赖]]（理解人工智能的使用何时破坏学习）。更宽的目标是支持真实学习，而不是监管提交物。它还连接到学生侧的现象，如[[student-rationalization-ai-writing|学生对人工智能写作的合理化]]，以及[[socially-fluent-ai-identity-detection|Yan et al. (2026)]]中的身份–检测难题。

- **可检测性是作业设计的属性，而不只是检测器的属性。**[[student-llm-code-detection-cs1-2026|Ye 等（2026）]]发现，生成代码的跨模型一致性为 87.79–88.14%，但在约束严格的函数上，每 1,000 个文件只有 1–14 个不同的抽象语法树，而 2021 年的学生提交中为 151–804 个。

- **生成这些文本的模型把检测排在反制手段的最后。**[[lieske-ai-proposals-counter-ai-cheating-2026|Lieske 与 Wadley（2026）]]向来自 Anthropic、Microsoft、Google、Meta、OpenAI、Perplexity 与 DeepSeek 的八个大模型与搜索工具提出同一个提示。每个都被要求提名并排序六种在非监考作业中阻止 AI 作弊的技术，48 份回答被归并为 15 种复合方案。检测是唯一反复出现在第六位的方案，在八个模型中出现了四次，而[[personalized-learning|个性化]]、AI 辅助的过程性测量与口头追问位居前列。该文不含实证数据，其排序测量的是模型共识而非效力；它在此的意义在于，展示产出文本的这些系统如何在检测与其他替代方案之间权衡。

## 对实践的启示

- **检测是依情境的：**机构应少用检测工具，并清楚其错误率、公平限度与任务依赖性——而非作为自动的、独立的关卡。
- **评估设计比监管更重要：**投资于[[authentic-assessment|真实性]]的与[[process-oriented-assessment|基于过程]]的评估——其中人工智能的使用被预期、被声明——比单靠检测更有效地解决诚信问题。
- **公平与平等：**惩罚非母语写作者或产生假阳性的检测工具，有放大既有不平等的风险。
- **人工智能素养是互补的：**帮助学生理解恰当的人工智能使用与[[ai-misuse-learning-harm|有害的人工智能使用]]之别，比依赖监控更有成效。
- **检测可靠性的告诫。**一项关于人工智能与学术诚信的[[meta-analysis-systematic-review|系统综述]]得出结论：抄袭/人工智能检测工具不能靠它们来识别人工智能生成的内容，应与多种评估方法和人工审查配合使用——这再次确认检测是一种有限的、依情境而用的工具。（[[ssaho-ai-academic-integrity-review-2025|Balalle and Pannilage (2025)]]）
- **超越检测：对话胜过监控。**一份关于 Grand Canyon University 学习验证框架的实践者叙述（[[best-response-student-ai-dialog-2026|Mandernach，2026]]）论证，对[[student-ai-interaction|学生的人工智能使用]]最好的回应是对话而非检测。由于检测器不可靠（且对非母语写作者有偏见），GCU 不再问"学生是否用了人工智能"，而是请学生在一段简短对话中展示理解——这是[[authentic-assessment|评估重构]]的延伸，它把检测当作死胡同、把验证当作好的教学。
- **依赖跑在信心前面，代价是教学。**在一项对 20 位[[higher-ed|高等教育]]专业人士的调查中，15 人报告其机构重度依赖人工智能检测软件，而只有 4 人对它表示信心；受访者描述了来自"监管"的"[[pedagogy|教学]]倦怠"（pedagogical burnout），它挤占了[[learning-design|教学设计]]与学生辅导（[[evaluation-age-ai-output-evidence-2026|Chowdhury 与 Khan（2026）]]）。

**检测最强的技术论证，仍然测错了对象。** AIDetx2 在一条流水线里处理三个任务，覆盖 923,162 个样本：人—AI 分类、归属到产出该文本的模型，以及混合片段的定位。微调后的 BERT 达到 AUPRC 0.948，轻量模型为 0.931（[[silva-aidetx2-explainable-ai-text-detection-2026|Silva 等，2026]]）。所有 AI 文本都来自五个开放权重模型，因此该基准的基准真值在来源上是合成的，时代也构成一个混杂因素。这些正是上文反对意见所说的、无法迁移到真实提交物的受控条件：一个在已知来源上验证过的检测器，并未在要紧的那个案例上得到验证。

## 近期证据

在 2026 年的一项评分者研究中，教师对 AI 作者身份的判断表现得像一个高灵敏度、低特异性的筛子：在最灵敏的截断点上，66 个阳性标记中有 41 个涉及人类撰写的文本，假发现率 62.1%。作者得出结论：评分过程中形成的怀疑不是不当行为认定的可采证据基础，在后果性决定中不应取代 AI 检测。见 [[qureshi-better-writing-greater-suspicion-ai-authorship-2026]]。

## 常见误解

**“检测器不可靠，但它们在变得更好。”** 这一失败是结构性的，而不是成熟度问题，一个模型家族干净地演示了这一点：随着 AI 撰写文本背后的人类规划变得更细，它的 AI 标记率**从 94.9% 降到 6.8%**，它检测的是人类的规划，而不是 AI 的写作；一个竞争性检测器保持在 92% 附近，而同一系统把 **94.7% 经 AI 润色的人类文档标为人类**。准确率主张完全取决于测试集使用了哪一种问题构造。

**“假阳性很罕见，所以风险很小。”** 它们恰恰常见于你想鼓励的那类作业上。符合规范的轻度 AI 编辑被标记的比例为 **38% 到 80%**，而未作修改的近期原创文本为 **9% 到 15%**，非 STEM 写作远高于 STEM。一个指控十分之一未被动过的人类作业、以及大部分被许可编辑的检测器，不是犯了小的错误率；它在惩罚政策所邀请的行为。

**“检测器回答的问题是文本由人还是由 AI 写成。”** 这一二元不只是难以计算，而是概念上不成立。写作辅助存在于一个连续体上，多数机构的政策允许其中一部分，而输出分数上没有任何阈值能对应到一条站得住的边界。被测量到的失败是政策的失败：检测器所承诺的类别，并不存在于学生实际提交的作业中。

**“检测制度保护诚信。”** 它可能侵蚀诚信。检测助长猜疑氛围，侵蚀学生与教职员之间的 [[trust|信任]]，而本语料报告的那些 [[academic-integrity|诚信]] 文献把持久的杠杆放在评估重构上，而不是放在监管上。军备竞赛的机制还意味着该制度在衡量得更少的同时持续花费更多：基线标记率在编辑强度之间横跨 **0.0% 到 100.0%**，这不是一个区分信号。

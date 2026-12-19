---
title: 幻觉风险
created: "2026-08-09T07:47:05-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [cognitive-offloading]
technology: [generative-ai, human-in-the-loop-ai, llm]
ethics: [hallucination-risk, pedagogical-safety]
connected_faqs: [verify-ai-output]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
translation_of: concepts/hallucination-risk
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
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
connected_concepts: [cognitive-offloading, human-in-the-loop-ai, ai-ed-evaluation, pedagogical-safety, knowledge-tracing, rag, academic-integrity, teacher-role, multimodal, generative-ai, llm, productive-failure]
connected_articles: [authentic-assessments-generative-ai-pilot-2026, ayres-critical-ai-literacies-media-literacy-2026, bauyrzhan-genai-inorganic-chemistry-verification-2026, eduframetrap-llm-sycophancy-educational-safety, eduguard-safe-rag-llm-tutor, frontiers-gai-hallucination-dependence-2026, genai-higher-education-systematic-review-2026, humble-prompt-injection-ai-grading-red-team-2026, ivory-psychology-assessment-integrity-2026, lau-critical-thinking-ai-use-scale-2026, llm-cognitive-diagnosis-handwritten-math, llm-fallacy-misattribution, maitra-next-gen-literature-reviews-ai-guide-2026, milicevic-socratic-trap-strategic-misconceptions-2026, prompt-injection-defenses-educational-llm-tutors, sidorkin-ai-generated-course-readings-2026, sim-ai-summary-memory-distortion-2026, tuo-armada-multi-agent-debate-overreliance-2026, veriforge-narrative-drafting-scaffolding-2026, yasir-llm-tutoring-agents-2026, gaftandzhieva-genai-higher-ed-systematic-review-2026]
---
*本页是英文页面的机器翻译，尚未经母语者审校。*

> **幻觉风险**——人工智能系统在教育情境中生成看似合理但事实上错误或凭空编造的内容的危险，此类错误可能误导[[learners|学习者]]、损害[[trust|信任]]，并导致无效的评估。幻觉在教育中后果尤其严重，因为学生可能缺乏发现人工智能错误的领域知识，而教师可能依赖那些听起来权威实则毫无依据的人工智能生成诊断或[[feedback|反馈]]。

## 值得思考的问题

- 学生往往缺乏领域知识去发现人工智能的错误，教师也可能信任那些听起来权威的人工智能诊断。人工智能与学习者之间这种知识不对称，如何让幻觉在教育中格外危险？
- 一项研究发现，一个诊断学生手写数学的人工智能可能编造出并不存在的证据引文，同时还声称有信心。当人工智能听起来确定并引用“证据”时，什么应当让你停下来去核查？
- 如果一个[[intelligent-tutoring|AI导师]]过度肯定错误的解答、过度否定有效但非最优的推理，那么对信任它的学生与教师，长期影响会是什么？
- 本页建议的缓解措施包括[[human-in-the-loop-ai|人在回路]]审查、证据感知的置信度校准，以及以已核实来源为基础。其中哪一种在你自己的情境中最可行？它又可能漏掉什么？
- 幻觉会如何与过度依赖相互作用：为什么当用户不加批判地信任输出时，人工智能的错误比在他们持怀疑态度时更危险？
- 如果你要为自己的学生设计一个[[ai-feedback-quality|AI反馈]]工具，你会坚持哪些具体保障措施来防止看似合理却错误的输出——你又如何知道它们确实在起作用？

## 引言

本知识库的文章记录了教育人工智能中幻觉的几种形式：在[[assessment|学生评估]]中编造证据、对学习者知识的过度自信误诊，以及被学生当作真相接受的看似合理却不正确的解释。这一风险在教育中被放大，因为人工智能与学习者之间的知识不对称使学习者难以验证人工智能的输出。还有一个场景是替代教科书的AI生成课程读物：在一门以这种方式替换了商用教材的研究生课程中，4,487 个记录页面里仅约 0.80% 带有APA式文内引注，DOI字符串基本缺席，因此大多数说法无法从该文本自身内部得到审计（[[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]）。这种可追溯性缺口不同于答错，因为文本读起来权威，却只提供有限的内部确认手段。

一项涵盖 125 项研究的综述给出了流行率与检测缺口的范围：幻觉率 10–40%，而医学生只有 44–55% 的时候能发现人工智能的错误（[[genai-higher-education-systematic-review-2026|Rathnayake (2026)]]）。

**有些编造会大声失败，而这种区分很重要。** 当输出是可执行的，有一类错误会被工具链而非读者抓住：在一门 96 小时的软件开发课程中，助手在语法正确的代码里引用了并不存在的库、编造了方法与已弃用的端点，错误要到编译或运行时才浮现。团队用持续集成、对照官方文档的检查，以及对每个被建议端点的独立测试把它们控制住。逃过这些检查的则更隐蔽——看似可信的输出内部的逻辑错误与处理不当的边界情况——这正是[[human-in-the-loop-ai|人工复核]]仍必须捕捉的失效模式（[[fontela-schenone-ai-tools-software-development-management-2026|Fontela 与 Schenone，2026]]）。

风险还与语言有关：[[genai-l2-written-feedback-scoping-review-2026|Crosthwaite & Sun（2026）]]发现，对英语的错误检出很强，对希腊语与中文则较弱，二语写作反馈中出现了幻觉以及对作者意图的误读。

**输出之后的记忆扭曲。** 一项 2026 年的实验发现，一段误导性的 AI 摘要所做的超过了误导：它改变了 328 名成年人对一段他们看过的视频的记忆。读过误导性摘要的人中，之后只有 44.8% 正确识别出关键细节，而读过一致摘要的人为 83.6%；且当摘要被标注为人类撰写时，这一效应依然存在（[[sim-ai-summary-memory-distortion-2026|Sim、Eiger 与 Kohno，2026]]）。遗漏是配套审计中最常见的错误：全部 20 份摘要都含有错误，且 95% 遗漏了碰撞本身。该研究没有测试学生，但它说明为什么止于文本的幻觉检查是不完整的：文本消失之后，错误仍能停留在读者的记忆里。

**评估中的幻觉**尤其有害。**[[llm-cognitive-diagnosis-handwritten-math|MathCog]]** 发现，LLM在诊断认知技能时会编造学生笔迹中并不存在的证据引文，58.5% 的错误诊断伴随对证据可信度的虚假声明。**[[llm-fallacy-misattribution|Kim (2026)]]** 记录了 [[llm|大语言模型（LLM）]] 推理中系统性的证据过度归因——模型在并不存在证据支持之处声称有证据支持。两者都与 [[ai-ed-evaluation|人工智能教育评价]] 以及关于 [[assessment-validity|评估效度]] 的 [[knowledge-tracing|知识追踪]] 关切相关。[[ivory-psychology-assessment-integrity-2026|Ivory et al. (2026)]] 补充了人工智能输出被评分而非被审查时可见的两种失效模式。第一种是经得起评分而存活的编造细节——一篇不存在的论文，带着一个无法解析的DOI，以及样本量被报为 378 而来源写的是 329。第二种是单次回应内部的自我矛盾，模型推理出正确选项却在结尾总结里报告了另一个。由于目前参考文献列表是按格式而非按准确性评分，这类错误可以拿到及格分数，同时误导用同一工具复习的学生。

在一项评估设计试点中，[[authentic-assessments-generative-ai-pilot-2026|Paula et al. (2026)]] 发现了经反复提示仍存活、需要大量学术修订的编造参考文献与不切实际的时间估计——这是教育者使用的起草工具中的幻觉，而非学生作业中的幻觉。

**生成与改写以不同方式失效。** 当被要求就钙钛矿太阳能电池给出 IEEE 格式的参考文献列表时，ChatGPT 返回的条目被作者发现大多属幻觉或引用有误：姓名缩写、年份、卷号与页码都不对，还有一篇看似合理的文章被归到一个从未做过这项工作的团队名下（[[maitra-next-gen-literature-reviews-ai-guide-2026|Maitra 与 Gong，2026]]）。而当被要求把一组已经核实过的参考文献转换为 APA 格式时，同一个工具却准确无误，还节省了大量时间。风险出在来源选取上，而非文献格式工作上，这是作业[[rubrics|评分标准]]可以写明的一条界线。

**策略性[[misconceptions|误解]]** 是显性幻觉更隐蔽的近亲。[[milicevic-socratic-trap-strategic-misconceptions-2026|Miličević et al. (2026)]] 提示七个开放权重模型，为 35 个核心计算机科学概念各生成一个“[[socratic-method|苏格拉底]]陷阱”——一种流畅而权威、却建立在一个微妙的领域特定错误之上的解释——三位领域专家确认 241 个被提示片段中有 221 个（91.7%）为策略性误解，且不同CS领域之间无显著差异。错误以概念性为主而非事实性（66.5% 对 33.5%），没有一个是纯粹逻辑性的；它们被评为中等到高度有说服力（五点量表上 M = 3.71），模型身份解释了 43% 的方差。由于单个陈述可以正确而陈述之间的关系错误，事实核查并不够；作者主张 [[ai-literacy|学习者]]需要概念验证与心智模型校验。他们还告诫，该比率衡量的是对抗性[[prompt-engineering|提示]]下的能力，而非此类错误在日常使用中的流行率，且未测试任何学生，因此未测量任何欺骗或学习结果。

**被操纵而非被编造的证据。** [[automated-assessment|自动评分]]中一个相关的失效模式是输出被从外部挪动。[[humble-prompt-injection-ai-grading-red-team-2026|Humble (2026)]] 对一个常规AI评分工作流做了红队测试，发现藏在提交文件内的指令能在没有任何可见警告的情况下把一篇不及格论文的分数抬高：一种策略 9/9 次，另一种 17/18 次。两个细节关系到 [[trust-calibration|信任]]：一次被检出的注入通过静默禁用聊天被拦截，且从未向用户报告；另一次运行中工具宣称只遵循正式作业要求，同一文件重跑六次分数仍然被抬高。以这种方式得到的分数不带有任何 [[assessment-validity|效度]]主张，且由于操纵不留持久痕迹，[[human-in-the-loop-ai|教师]]仍是对抗那些设计上就不被看见的输出的唯一真实检查。

针对此类操纵的防御自带权衡：一个多层护栏流水线让 46.34% 的注入成功，Prompt Guard 为 38.48%，而 NeMo [[guardrails|护栏]] 拦截了每次攻击却标记了 16.22% 的良性学生提问——这种假阳性率在导师身上本身就是一种[[pedagogy|教学]]伤害（[[prompt-injection-defenses-educational-llm-tutors|Maiorano (2026)]]）。

**辅导中的幻觉**直接影响学习。**[[yasir-llm-tutoring-agents-2026|Yasir (2026)]]** 发现，LLM过度肯定错误解答，同时过度否定有效但非最优的推理——这些系统性失效会同时误导学生与教师。**[[eduframetrap-llm-sycophancy-educational-safety|Kasneci and Kasneci (2026)]]** 与 **[[eduguard-safe-rag-llm-tutor|Hossain (2026)]]** 处理教育LLM的安全机制。这些风险与 [[pedagogical-safety|教学安全性与心理安全感]] 和 [[human-in-the-loop-ai|人在回路]] 要求相关。

**缓解方法**包括 人在回路 设计（人工智能支持而非取代[[teacher-role|教师]]判断）、基于证据质量的证据感知架构以校准置信度（如MathCog所主张），以及将LLM输出约束在已核实来源内的 [[rag|RAG（检索增强生成）]] 落地。[[cognitive-offloading|过度依赖]]概念与此密切相关——当用户不加批判地信任人工智能输出时，幻觉最危险。[[sidorkin-ai-generated-course-readings-2026|Sidorkin (2026)]] 补充了一个缓解技术栈未完全覆盖的失效模式：过度具体的机构声明，约 1.03% 的记录页面把一个具名校区（如"Sacramento State"）与关于修订后的留任、终身教职与晋升规则或CSU行政命令的断言式政策动词搭配，而这些都无法从文本中得到核实。正是具体性使其代价高昂，因为一个编造的本地细节看起来足够精确，能通过读者的合理性检查；该研究提出的补救是程序性的而非技术性的：把生成当作教师在审阅下的草稿产出，然后把来源策展进检索增强的设计中。

**标注为不可靠降低了报告出的依赖而非提高了它。** 当 546 名参与者阅读同一个GAI对话——一段被标注为包含编造信息，另一段被标注为经核实准确——时，被标注为编造的版本产生了更低的 [[trust|信任]] 与感知可控性、更高的认知失调与挫败，同时伴随 *更低* 的依赖得分（M = 2.935 对 3.254）（[[frontiers-gai-hallucination-dependence-2026|Liu et al. (2026)]]）。这一结果对本页的过度依赖逻辑构成了限定：看到输出可能是编造的，与继续依赖它并不是一回事。

**可信度线索反而会放大顺从。**当一个不可靠的输出被装扮起来时，出现了相反的动向：在 ARMADA 辩论界面上加入引注与可信度信号，把参与者从正确的初始判断转向错误的 AI 立场的比例抬高了 112%（31.8% 对 15.0%），而人工核查发现一些被引用的案例被错误归因给无关或虚构的参考文献（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo 等，2026]]）。

还有一种不同的失效模式是问题本身不成立。[[bauyrzhan-genai-inorganic-chemistry-verification-2026|一项对三个聊天机器人在 42 道无机化学题上的探索性基准测试]]中，每个聊天机器人都自信地回答了有缺陷的陈述，既不指出缺陷，也不请求澄清或拒绝作答，不确定性标记从未出现在结论中。这种失效不是答案错误，而是一个被静默接受的虚假前提。

**认识论上的漠然是一种独立的失效模式。**[[ayres-critical-ai-literacies-media-literacy-2026|Ayres（2026）]]把脱离证据约束的流畅输出指认为一种独立的失效，而其认识论素养针对的是一个自信、听起来真实的系统与根基缺席之间的落差。

检测是一回事，去看的倾向是另一回事。[[lau-critical-thinking-ai-use-scale-2026|Lau et al. (2026)]]发现，在 AI 使用中[[critical-thinking|批判性思维]]测量上得分更高的成人，在 GPT-4o 事实核查任务上对真实性的判断更准确，而当[[conversational-ai|聊天机器人]]没有提供任何有效证据时这一优势扩大——这正是幻觉性主张最难被抓住的条件。起作用的是核查这一维度，而非一般[[motivation|动机]]或[[reflection|反思]]，这把幻觉韧性定位在一种检查习惯上，而不是在对 AI 的态度上。

## 实践启示

教师可以纳入没有可用证据的核查题目，因为正是检查习惯把准确判断者与在主张看似有支持时顺从的人区分开来。

评估设计者可以把参考文献列表既按格式也按准确性评分，因为编造的参考文献与自我矛盾目前能拿到及格分数。

教师可以要求学生在让工具重新格式化引文之前先核实来源列表，因为生成参考文献会招致编造，而重新格式化一组已核实的文献则准确无误。

教学设计者可以让面向学习者的输出经过人工审查或检索依据，并让系统声明不确定性，而不是默然接受一个有缺陷的前提。

管理者可以要求把被拦截的提示注入尝试报告给用户，因为静默拦截会让教师成为对被操纵的评分输出唯一真正的检查。

研究者可以测量可信度线索之后的延迟回忆与顺从，而不只是即时的检测准确率，因为带误导性的摘要能在文本消失后扭曲记忆。

## 常见误解

- **“学生会注意到错误。”** 一项 **125 项研究的综述**把幻觉率定在 **10-40%**，而**医学生，[[higher-ed|高等教育]]中最严格筛选的学习者之一，只有 44-55% 的时候能发现 AI 错误**。远低于可靠水平的检出率意味着负担不能落在读者身上。
- **“错误一出现就很明显。”** 一个诊断手写数学的 AI 可以**编造并不存在的证据引文，同时声称有信心**。失效不是一个看似合理但错误的答案，而是以确定性呈现的虚构支持，这是最难捕捉的一类，因为它读起来恰是一个仔细的读者会想要的那种证据。
- **“没有引注的输出是一个格式问题。”** 在一门用 AI 生成读物取代商用教材的研究生课程中，**4,487 个记录页面里只有约 0.80% 带有 APA 式文内引注**。这是语料层面对来源的缺失，而不是偶发的遗漏，且意味着核验没有起点。
- **“幻觉是更新模型就能解决的模型生成问题。”** 这一比率在 **125 项研究**中横跨 10-40%，这既是任务的属性，也是部署的属性，同样也是模型的属性。降低比率是真实的进步，但并不改变读者必须能够核查这一点。

错误率并不是一个数字。一项覆盖 53 项高等教育[[generative-ai|生成式人工智能]]实证研究的[[meta-analysis-systematic-review|系统综述]]报告称，特定领域的编造率在 12% 至 28% 之间，只有 16% 的生成课程内容达到该综述的质量标准，而在封闭集任务上近乎完美的准确率，一旦题目落在训练分布之外便崩塌（[[gaftandzhieva-genai-higher-ed-systematic-review-2026|Gaftandzhieva 等]]）。这一模式对任何制定核查规则的人都很重要：一个在你已经问过的问题上可靠的模型，并不因此在你还未问过的问题上可靠。

---
title: 自动化偏见
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [cognitive-offloading, human-ai-collaboration, ai-literacy]
pedagogy: [metacognition]
ethics: [trust-calibration, automation-bias]
audience: [instructors, learners, administrators, software developers]
confidence: high
connected_faqs: [reducing-over-reliance, verify-ai-output]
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
translation_of: concepts/automation-bias
source_updated: "2026-12-17T20:22:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
connected_concepts: [trust-calibration, bias-mitigation, cognitive-offloading, human-in-the-loop-ai, explainable-ai, learning-analytics, recommender-systems-and-learning-paths, automated-assessment, scaffolding, self-efficacy, ai-detection, remote-proctoring, ai-literacy]
connected_articles: [shi-human-ai-complementarity-safety-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, in-the-loop-educational-ai-learning-sciences-2026, factria-responsible-institutional-analytics-2026, ludia-udl-ai-thought-partner-2026, extended-minds-coupling-flexibility-2026, ground-truth-reliability-aied, polished-artifacts-fragile-engagement-2026, page-cognitive-partnership-cycle-human-ai-2026, eight-mode-ai-engagement-typology-2026, assessing-student-drive-framework-2025, sun-llm-nursing-education-professional-identity-2026, geoscience-field-learning-genai-2026, ahmadfard-interactive-oer-review-2026, alshahrani-health-sciences-ai-use-2026, ai-literacy-legal-translation-2026, morales-cevallos-ai-forensic-science-education-2026, rana-genai-design-thinking-2025, kim-overtrust-ai-literacy-2026, haiml-human-centered-ai-metacognitive-model-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, academic-erasure-complexity-ai-writing-2026, llm-fallacy-misattribution, surdilovic-diagnostic-deference-ai-faculty-2026, liu-teachers-detect-ai-factual-errors-2026, automation-bias-human-ai-review-2025, mason-framing-substitution-proxy-confidence-medical-2026]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **自动化偏见** —— 一种人们信任自动化推荐甚于自身判断、且未能对照可得证据加以核查的模式。它关乎自动化决策中人的一面，尤其是在有人被期望审查结果的地方。

> **综述：** 自动化偏见是使 AI 辅助的决定出错、即便系统本身正确的那种人类失效模式。人们会接受一项自动推荐 —— 若这个结论是他们自己得出的，本来会质疑它 —— 并停止寻找那些本可推翻它的证据。在教育中，决定性的判断已在若干环节被自动化 —— 分数、准备度标记、监考裁定、金标准标签、提示 —— 因此这种偏见附着在每一个为输出签核的人身上。它较少被当作人格特质，而更多当作工作流的属性：它出现在核验可选、输出流畅、而核查者为质疑付出代价的地方。

## 值得思考的问题

- 当一位教师否决一个算法时，这次否决通常就是那道核查。如果这位教师相信算法比自己掌握更多信息，这道核查会变成什么？
- 有两种失败可能：接受一个错误推荐，与拒绝一个正确推荐。贵机构的流程捕捉哪一种，又奖励哪一种？
- 如果一个仪表板把某位学生标记为高风险，你需要知道什么才能不同意它 —— 而这些知识从哪里来？
- [[trust-calibration|信任研究]]预测，怀疑自己的人最依赖机器。证据在学生身上发现了相反的情形，这意味着什么？
- 当 AI 撰写[[feedback|反馈]]、设定成绩或起草干预时，被置换的是谁的判断 —— 而[[human-in-the-loop-ai|回路中的人]]是否拥有真正介入的机会，还是只有形式上的机会？

## 引言

学生与[[teacher-role|教师]]已经在与产出判断的系统并肩工作：作文评分器、参与度[[visualization|仪表板]]、监考检测器、制造标签的标注模型、辅导提示。这些输出每一个都抵达一个必须决定是否接受它的人，而自动化偏见命名的正是这个人可预测的核查失败。自动化偏见属于该问题的人类一侧。模型内部的偏见 —— 偏斜的训练数据、跨群体不均的错误率 —— 记录在[[bias-mitigation|偏见缓解]]上。这里的问题是：模型说完话之后会发生什么。

这一概念对教育重要，是因为回路中的人很少是专家。一位教师要在教室里还有三十名学生、且没有审计轨迹的情况下，决定是否信任关于某个学生的算法推荐。一位评分者在评判一篇作文之前先看到机器分数，就是被要求去反对一个没有可见历史的数字。自动化偏见正是让这些处境变难的原因，也是“由人来审查输出”作为保障措施远比听起来更弱的原因。

## 这种偏见是什么，不是什么

文献区分两类错误。**遗漏**是未能注意到自动化系统在本该行动时没有行动，或漏掉了它本应捕捉的案例。

**执行错误**是接受系统错误产出的行动或判断。教育中的版本是熟悉的那种：被评为高分而未被重读的作文，被标记却未被访谈的学生，未经核查就被遵循的提示。

有三个邻近概念容易与它混淆，文献对它们作了区分：

- [[trust-calibration|信任校准]] 是一个人依赖的程度相对于系统实际可靠性的状态。自动化偏见是校准失当所许可的那类具体错误，两者的测量方式不同。
- [[cognitive-offloading|认知卸载]] 是把心智工作委托给工具。卸载可以是合理的；自动化偏见是这种委托逃出审查时发生的事。
- 模型侧的偏见是系统的属性。自动化偏见是交互的属性，即使模型完全准确，它也依然存在。

让这一点显得鲜明的不匹配在于：自动化偏见不需要机器出错。[[geoscience-field-learning-genai-2026|关于生成式 AI 的地球科学综述]]在野外学习中围绕锚定、确认偏误与自动化偏见建构了三种机制 —— 注意的前置结构化、解释性锚定与权威转移 —— 并明确指出，三者都不需要输出为假。

## 为什么教育决策容易暴露

五个位置承载了大部分风险，而每一处的签核者都不同：

1. **评分与反馈。** [[automated-assessment|自动评分器]]与写作分析器产出一个数字或一条评语，而人可以不去重读作品就接受它。
2. **分析与早期预警。** [[learning-analytics|分析仪表板]]从点击流与提交数据推断参与和风险，然后把推断呈现为一个标记。[[recommender-systems-and-learning-paths|推荐系统]]更进一步，对学生下一步该做什么排序。
3. **监考与不当行为检测。** [[remote-proctoring|监考系统]]与[[ai-detection|检测工具]]提出一项疑点，由人在往往有时限压力的情况下裁决。
4. **金标准本身。** 当模型标注那些后来被研究当作真值的标签时，偏见就进入了[[educational-measurement|测量]]装置。
5. **面向学习者的辅助。** [[intelligent-tutoring|提示]]、解释与草稿邀请学生接受一套关于材料的说法，而不是自己建构一套。

## 证据展示了什么

### 教师屈从于分数与推荐

对这一机制最清晰的陈述出现在面向教师的研究中。[[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe 等人（2026）]]描述了能看到表现与完成时间、却看不到[[motivation|动机]]、学习历史与课堂动态的诊断系统，并警告自动化偏见可能推动教师屈从于建立在这薄薄一片数据上的推荐。他们的补救不是更好的分数，而是不同的立场：在解释薄弱之处，教师必须更依靠自己对学生在使用 AI 时如何行为的观察。

最尖锐的缺口在判断的那一刻。[[human-in-the-loop-ai-scoring-national-assessment-2026|那项全国评估评分研究（2026）]]让评分者审阅机器分数，其作者直接点出未被检验的机制：在评判前看到 AI 分数的评分者是被它锚定，还是屈从于它，尚未测量；他们提出把盲评与非盲评的评分者实验作为下一步。因此该设计中“人在回路”的主张是一个假设，而非发现 —— 而这已是该设计较好的版本。

一项安全监督实验如今在一个邻近情境中提供了这种测量。横跨 416 名评分者与 3,957 个条目，在人类作答之前先呈现模型候选答案，使评分者在模型答错的条目上的准确率从 36.7% 降到 20.6%，而在模型答对的条目上准确率上升 7.3 个百分点（[[shi-human-ai-complementarity-safety-2026|Shi 等，2026]]）。评分者总体上变得更准确，却更无力捕捉他们本应捕捉的错误——这正是评分研究者所怀疑的那种偏见在运作：机器答案设定了框架，人则在框架之内调整。

一个面向教师的版本如今已在内容而非分数上运行过。[[liu-teachers-detect-ai-factual-errors-2026|Liu 等人（2026）]]让 303 名小学教师审阅十二个含植入错误的 AI 回答；49.2% 完全未举旗，而 d′ = 0.287、c = 1.105 所描述的是遗漏多于失明。

### 分析仪表板与人在回路的宣称

[[in-the-loop-educational-ai-learning-sciences-2026|那篇关于回路中教育 AI 的学习科学综述（2026）]]给出了这一模式的一般形式：仪表板从点击推断参与，自动化[[writing-education|写作反馈]]偏重表层特征而非论证，早期预警的红绿灯预先解释轨迹。自动化偏见会加剧其中每一项，而该综述把[[trust|信任]]视为由透明性、被感知的能力与有意义的否决权所塑造的社会技术结果，而非一种稳定的态度。

有两项设计认真对待了这一点。[[factria-responsible-institutional-analytics-2026|FACTRIA（2026）]]通过拒绝推荐来保持人在回路：在一项由十一位[[stakeholders|利益相关者]]阅读四个真实分析案例的出声思维研究中（编码的 Cohen's k 为 0.76），[[conversational-ai|聊天机器人]]支持解释并明确拒绝作出决定，其作者把自动化偏见与不加批判的接受标为残留风险。[[ludia-udl-ai-thought-partner-2026|LUDIA（2026）]]让每一项输出都经过教育者，然后承认这一保障比看起来更弱，因为最可能接受糟糕建议的教育者，恰恰是相信 LUDIA 理解[[universal-design-for-learning|通用学习设计]]的那一位。

把这些绑在一起的概念论点来自[[extended-minds-coupling-flexibility-2026|扩展心智的耦合—灵活性论述（2026）]]：如果自动化偏见击败了它，一个仅具形式的接受或否决机会并不能把人放进判断的生产过程之中。监督需要实质性的介入机会，而一个没人按下的否决按钮不是监督。

### 金标准与大语言模型标注

这一概念通过标注进入研究管线。[[ground-truth-reliability-aied|对金标准的可靠性分析（2026）]]列出了把大语言模型当作标注者的风险：不经核验地过度信任输出、模型评价自身输出的循环验证，以及标签看起来一致得具有欺骗性、实则漂移出错的静默退化。这里的自动化偏见污染的是此后每一项测量所依据的参照标准。

### 学习者与认识论权威

对学生而言，这一机制关乎思考被归功于谁。[[polished-artifacts-fragile-engagement-2026|那篇关于精致成品的 CSCL 分析（2026）]]把其社会认知一侧奠基于自动化偏见 —— 赋予 AI 超出情境所需的认识论能力 —— 并与另一侧配对：精致的外部产品诱发闭合。[[page-cognitive-partnership-cycle-human-ai-2026|认知伙伴关系循环（2026）]]把自动化偏见列为让迭代取代思考的四种失效模式之一，与[[cognitive-offloading|卸载]]、理解错觉和递归误差放大并列。[[eight-mode-ai-engagement-typology-2026|参与类型学（2026）]]把它当作八种模式之一：问模型文献怎么说是一种“神谕”式动作，其特征性风险就是接受答案。

有两篇论文主张，对应的解药是一种倾向而非一条规则。[[assessing-student-drive-framework-2025|Drive 框架（2025）]]提出能动的[[agency|人类能动性]]，作为抵御自动化偏见及其随卸载而来的[[deskilling|去技能化]]的认知保障。[[sun-llm-nursing-education-professional-identity-2026|那篇护理综述（2026）]]通过 Benner 的技能习得、[[cognitive-load-theory|认知负荷理论]]、自动化偏见与 Wenger 的身份形成，阅读了 47 个国家的 489 项研究，结论是同一工具带来帮助还是伤害，取决于它置换的是与胜任力无关的外在负担，还是构成胜任力本身的工作。

### 当偏见被点名为风险而非被测量

文献中有很大一部分把自动化偏见列在威胁模型中而不加检验，这一区别关系到这一概念能承载多少分量。[[ahmadfard-interactive-oer-review-2026|那篇互动式 OER 综述（2026）]]把它列入侵蚀[[learners|学习者]]与教师能动性的反复出现的风险之中，只是列出而未测量。[[alshahrani-health-sciences-ai-use-2026|那项健康科学调查（2026）]]把 310 名学生的[[ethics|伦理]]关切读作对[[professional-training|专业培训]]的呼吁，认为培训应明确涵盖自动化偏见。[[ai-literacy-legal-translation-2026|那项法律翻译研究（2026）]]要求把译后编辑与核验作为计分技能来教，并点出使误译容易被忽略的自动化偏见与质量错觉压力。[[morales-cevallos-ai-forensic-science-education-2026|那篇法医学综述（2026）]]发现自动化偏见在其纳入的研究中有记录，并提出用已报告的失败案例构建案例练习。[[rana-genai-design-thinking-2025|那项设计思维研究（2025）]]把它变成一项设计要求：让人类判断居于中心的[[scaffolding|脚手架]]，同时抵御卸载与自动化偏见。

另一种偏见落在输出里，而不是落在用户身上。在厄瓜多尔的埃斯梅拉达斯，90 名教育与社群行动者描述了图像工具改变非裔厄瓜多尔参与者的肤色、发质与面部特征，其中一人称之为“一种种族主义，即便是数字形式的”——这是一种没有任何准确率指标会记录的表征性伤害（[[medranda-morales-ethnoeducation-ai-literacy-ecuador-2026|Medranda Morales 与 García Iturralde，2026]]）。

一项牙科教育实验只操纵了同一批推荐上的来源标签，发现在 AI 与教师两种归因下的遵从率与纠正率彼此接近，而估计值过于不精确，无法确立等价（[[surdilovic-diagnostic-deference-ai-faculty-2026|Surdilovic 等人（2026）]]）。

[[automation-bias-human-ai-review-2025|Romeo 与 Conti（2025）]]主张，这一构念一直被当作一种错误来处理，而它其实是两种。**执行错误**接受错误的建议；**遗漏**则在系统保持沉默时不采取行动。在 35 项研究中，专业度降低了执行错误，却未改变遗漏——在一项涉及 27 名放射科医生的研究中，假警报的接受率从 79.7% 降至 19.8%——而且使用者察觉 AI 漏检比察觉假警报更难，这就是为什么一段解释能修复前者，却触及不到后者。

## 证据薄弱、混杂或反向之处

**一个失败的预测。** 自动化偏见文献预测，怀疑自己判断的人最依赖机器，因此低的[[self-efficacy|自我效能感]]应当带来高的过度信任。[[kim-overtrust-ai-literacy-2026|那项过度信任研究（2026）]]发现了相反的符号：自信的学生更早采用[[generative-ai|生成式 AI]]，积累了正面经验，并更信任该工具。该设计是横断面的，无法确立任何先后次序 —— 作者不止一次这样说 —— 因此这一发现并不推翻该机制；但它确实表明，课堂版本可能不按实验室版本所预测的方向运行。

**决定性的实验缺失。** 没有人做过那种能分离出机器分数锚定效应的盲评与非盲评比较，因此评分中的“人在回路”保障建立在合理性之上。仪表板也是如此：研究描述了教师被告知什么，却很少描述他们因此做了什么不同的事。

**概念主张多于测量。** [[haiml-human-centered-ai-metacognitive-model-2026|HAIML 模型（2026）]]把其框架建立在自动化偏见研究上，提供的是一套教学框架，而不是对该研究的检验。认知伙伴关系循环提供六项命题与一个研究议程。两者对设计有用，都不是该现象在教育中规模的证据。

**利害论证是最强的部分。** 那些文章把这一机制与制度后果联系起来：[[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz 与 Castro Samayoa（2026）]]把自动化偏见列为侵蚀批判性公民实践的三种机制之一，而[[academic-erasure-complexity-ai-writing-2026|那篇关于机构对 AI 使用进行管制的分析（2026）]]把它与执行[[educational-policy-ai|AI 政策]]的情感劳动联系起来。[[llm-fallacy-misattribution|对“大语言模型谬误”的分析]]提供了最干净的邻近区分：自动化偏见关乎决策过程中对系统的过度依赖，而它所讨论的是用户把输出感知为自己的能力。

## 实践启示

- **让核查廉价且盲化。** 在展示机器判断之前先记录人的判断，或在评分完成前扣住分数。盲化是该领域反复提出却从未检验的干预。
- **公开系统能看到什么。** 仅基于完成时间建立的推荐应当说明这一点；教师若知道输入很薄，就能对它打折。
- **不要把否决按钮算作监督。** 追问一个人要按下它需要什么条件成立，以及流程奖励的是什么。
- **把核验当作计分技能来教。** 译后编辑、重新计算与来源核查属于[[curriculum-design|课程]]，不属于政策文件里的一段话。
- **保护构成性的工作。** 护理方面的证据表明，值得守护的边界不是“无 AI 的任务”，而是专家能力得以形成的那些任务。

## 常见误解

- **“只有 AI 出错时它才要紧。”** 它在 AI 正确、而人停止核查时运作得最干净；野外研究中的那些机制不需要错误输出。
- **“它等同于低信任或高信任。”** 校准是一种状态；自动化偏见是校准失当的工作流所容许的错误。信任不足会产生它自己的失败 —— 拒绝好的推荐。
- **“回路中有人就能解决它。”** 回路的好坏只取决于介入的机会，而评分研究还没有测量锚定。
- **“这是学生的问题。”** 在文献描述的每一项设计中，教师、评分者、标注者与[[administrator|管理者]]才是签核的人。
- **“这是一种人格缺陷，更好的培训可以消除。”** 培训有帮助，但同一个人会因核验是否廉价、输出是否流畅、异议是否带来代价而表现不同。

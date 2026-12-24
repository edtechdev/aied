---
title: AI 使用的社会规范
created: "2026-09-23T09:54:12-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [course-ai-policy, reduce-ai-cheating, should-we-use-ai-detectors]
type: concept
foundations: [framing-ai-use-for-students, learner-identity]
pedagogy: [collaborative-learning, motivation, help-seeking]
technology: [generative-ai]
assessment: [peer-assessment, group-work, ai-detection, remote-proctoring, assessment, academic-integrity]
ethics: [ai-use-disclosure, trust, equity-in-ai-education, privacy, ai-misuse-learning-harm]
audience: [instructors, administrators]
level: [higher ed]
confidence: medium
translation_of: concepts/social-norms-ai-use
source_updated: "2026-12-15T20:30:00-05:00"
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
connected_concepts: [academic-integrity, ai-use-disclosure, framing-ai-use-for-students, reducing-ai-misuse, learner-identity, ai-detection, remote-proctoring, trust, equity-in-ai-education, help-seeking, group-work, student-experience, anxiety-and-stress, governance, ethics]
connected_articles: [agarwal-ethical-values-norms-aied-2026, chen-zou-genai-group-assessment-agency-2026, chirikov-regulate-ai-syllabi-2026, harerimana-remote-proctoring-nursing-scoping-2026, mohamed-temimi-assessment-imperfect-information-disclosure-2026, qu-wang-disclose-or-not-genai-2026, reddit-genai-education-discourse-analysis-2026, shame-guilt-ai-regulation-computing-education, shehata-exploring-social-sciences-humanities-student-2026, sobo-cheating-competing-ai-marketing-literacy-2025, student-perception-ai-use-collaboration, teichmann-detecting-undetectable-misconduct-2026, vassallo-ai-guilt-complex-faculty-2026, wang-hou-genai-dependency-sociotechnical-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **AI 使用的社会规范** —— 那些决定[[learners|学习者]]和[[teacher-role|教师]]何时可以使用生成式 AI、能多公开地承认这一点、以及实际上什么算 [[academic-integrity|作弊]]（而非政策上什么算作弊）的非正式、由本地执行的规则。语料库把规范作为主题的材料很薄，把产生规范的机制材料堆得很厚。学习者无法可靠地推断彼此的 AI 使用：感知者估计与其[[self-report-measures|自报]]使用画像之间的中位相关在两个时点都是 r = .73，而第二时点上对 AI 使用*种类*的排序准确度为 r = .34。[[shame-guilt-ai-regulation-computing-education|羞耻与内疚调节的是可见性而非使用]]，产生的是隐藏和选择性披露，而不是行为改变。学科规范差异极大：在 31,000 门课程中，商科教学大纲里出现了 27% 的 AI 整合作业，而[[humanities-education|人文科]]只有 5%。而正式的 [[ethics|伦理]] 文献把最少、最不可操作的规范推给最终用户，这意味着受课堂规范约束的人，在很大程度上缺席于讨论他们的文件。

## 值得思考的问题

- 如果学生无法判断谁在用 AI，那些非正式规则究竟建立在什么之上？
- 当一个机构没有政策，或者当政策与教师在课堂上所说相矛盾时，AI 规范从何而来？
- 为什么一个从未用过 AI 的学生，会对它报告比每周使用它的学生更多的内疚？
- 羞耻能做到什么政策做不到的事，又以什么代价换取 [[help-seeking|求助]]？
- 监控改变的是行为，还是只是行为的可见性？
- 在小组作业中谁说了算，小组共同的 AI 习惯的代价又由谁承担？
- 学生是否应该在制定他们要遵守的规范时有一份发言权？

## 引言

[[ai-education|教育中 AI]] 的正式 [[regulation|规制]]以[[educational-policy-ai|政策]]形式到来：可接受使用声明、教学大纲条款、[[ai-detection|检测]]程序、[[remote-proctoring|监考]]系统、荣誉守则。而学生真正经历的一切，都位于那层之下。一个从不提自己用 ChatGPT 的同学，一个说"我不在乎你怎么写"然后在教学大纲里禁止它的教师，一个悄悄就什么算公平达成一致的读书小组，一个所有人都假定评分曲线已经改变的系。这些就是规范：关于可接受行为的共享期望，由赞许、不赞许和被看见的风险来执行。

本页汇集证据基础关于那一层所说的话。这一点值得仔细区分，因为"隐性[[curriculum-design|课程]]"常被宽松地用来指任何非官方的东西。这里的主题更窄：关于 AI 使用的实际生效规则，它们如何形成、如何被执行，以及它们与成文规则之间的联系有多弱。语料库几乎没有直接测量规范的研究，这本身就是一个发现。它有的是关于机制的反复证据：推断、披露、情绪，以及塑造任何本地规范能成为什么的学科差异。

## 学生如何看待彼此

规范需要关于他人行为的信息，而这种信息比大多数教师以为的更差。[[student-perception-ai-use-collaboration|一项关于学生配对的研究]] 追踪了学习者在配对编程会话中判断伙伴 AI 使用的准确程度。对照每位伙伴自报的使用画像，中位相关在两个时点都是 r = .73，高到让人感觉像知识，低到足以让许多个体估计出错。第二时点上 AI 使用类型的排序准确度为 r = .34，25% 的团队随时间推移变得更不会判断队友。

有两个细节对规范重要。第一，偏差并没有随着反复的面对面工作而缩小。熟悉没有产生准确，这削弱了"规范随群体相互了解而稳定"的假设。第二，作者提出的修正是结构性的而非态度性的：共享提示历史、AI 使用标注，或 AI 支持工作的同伴可见记录。让 AI 使用可见，是一个与让学生对它更诚实或更有感知力不同的工程，只有前者有证据支撑。

## 可见性、羞耻与选择性披露

如果同伴无法准确看到 AI 使用，那么围绕它形成的规则就主要靠社会风险来执行。[[shame-guilt-ai-regulation-computing-education|一项对 19 名计算机专业学生的访谈研究]] 把羞耻与内疚作为社会调节器来考察，发现它们支配的是披露而非使用。学生描述了隐藏行为和选择性披露，并报告了对自己、同伴和教师的羞辱。重要的负面结果是：这些情绪与持续的 AI 使用并存，产生 [[agency|主体性]]减少与道德紧张的循环，而没有[[prompt-engineering|促使]]任何人停止。

这种模式把规范从"用还是不用"迁移到"承认还是不承认"。一个课堂可以纸面上有强大的反 AI 规范、实践中广泛使用、中间夹着一个沉默的均衡，而没有人对规则说的是什么感到困惑。它还能预测代价落在哪里：落在最无力管理社会风险的学习者身上，以及 [[equity-in-ai-education|可见使用带来不同后果的学习者]]身上。

一个答案不需要披露，而围绕张贴答案形成的规范并不关乎承认使用。当一个班级匿名聚集在一个聊天服务器里、边做边贴出答案时，Wood 论证说一两名参与者就足以设定一个班级的上限，因为迁移的是产物而不是习惯。与同期修课的学生分享答案，是 Costley（2019）的受访者作弊“最常见的方式”，而且是“没怎么想”就做的，Malik 等（2023）则报告，他们访谈的学生中有 63.1% 与朋友分享考试答案“大多数时候”（[[wood-genai-online-summative-assessment-discord-2025|Wood，2025]]）。

同一种情绪的教师一侧是可以测量的。[[vassallo-ai-guilt-complex-faculty-2026|一项对教师的调查]] 使用四项 AI 内疚指数（Cronbach's alpha = 0.88），发现预期内疚超过实际悔恨：指数均值为 2.39（SD = 1.01），22.9% 的参与者在中点以上。AI 的非使用者报告*更高*的内疚（M = 3.25，SD = 1.04，n = 8）高于使用者（n = 101，M = 2.32，SD = 0.97），t(8.39) = 2.00，p = .078，而悔恨项把两组分得更开，t(7.79) = 2.44，p = .041。聚类分析产生四个画像：自在采用者（26.6%）、内疚的非使用者（29.4%）、谨慎使用者（28.4%）与道德困扰的回避者（15.6%），在内疚上的差异得到确认，F(3, 105) = 22.13，p < .001，eta-squared = 0.39。

一个让没有行动的人也感到内疚的规范，是通过预期在做它的工作的。这是一个真实的调节机制，而任何只盯着教师和学生做了什么的政策审计都看不见它。

一项对 409 名[[undergraduate-education|本科生]]的调查把同一机制放进回归：感知到的同伴披露与对教师的舒适感是学生自身披露的最强预测因子，排在道德推脱之前（[[qu-wang-disclose-or-not-genai-2026|Qu 与 Wang（2026）]]）。学生当作规范的东西，正是他们相信同伴所做的事，而上面那项感知研究显示这种印象系统性地粗糙。按这一证据，披露是对一种被相信的规范的反应，而不是对成文规则或个人伦理标准的反应。

## 本地规则手册：学科与课堂

规范是本地性的，而关于有多本地性的证据异常具体。[[chirikov-regulate-ai-syllabi-2026|一项对 31,000 份课程教学大纲的分析]] 发现，AI 整合作业从商科的 27% 到人文科的 5% 不等。这个范围不是政策遵从的缺口；它反映的是关于这份工作是什么、什么练习值得、一个证书应该认证哪些技能的不同学科判断。作者的建议由此而来：在 [[governance|学科规范]]内授予教师自主权，而不是发布一刀切的强制令，因为强制令必须为一个并不存在的平均值来写。

课堂层还能在同一门课中与文件层相矛盾。[[sobo-cheating-competing-ai-marketing-literacy-2025|对营销专业学生的访谈]] 发现同伴规范和"不掉队"驱动采用，口碑被描述为 AI 得到的最大推广，由落后的恐惧维系。同一研究记录了一种教师会认出的矛盾：有些课要求用 AI，而教学大纲禁止它，教师课内的鼓励不总能活到成文政策里。当两者不一致时，学生把口头的规范当作实际生效的那一条，把教学大纲当作需要管理的负债。

[[group-work|小组作业]]是非正式规范做功最多的地方，因为被评分的单位是集体的。[[chen-zou-genai-group-assessment-agency-2026|一项对 52 名职前教师的研究]] 跨 15 个焦点小组，识别出不同的模式而非一条从热情到回避的线，各小组在没有共享规则的情况下协商什么算合法协助。任何见过小组悄悄就某一成员的 AI 使用达成一致的学生，都见过一个规范被实时书写，没有政策流程，通常也没有记录。

## 正式伦理，活生生的规范

关于 AI 伦理的专业文献，与它本该抵达的课堂规范正在彼此漂移，这个缺口是有记录的。[[agarwal-ethical-values-norms-aied-2026|一项关于伦理价值与规范的系统综述]] 从 15 篇文章中提取规范，并把它们映射到 Smuha（2022）的四组[[stakeholders|利益相关者]]上。开发者收到最多的规范，其次是教育机构与监管者。最终用户收到的最少也最不可操作，没有规范直接就非歧视、数据管理或教育适当性向学生发话，而学生的声音几乎从材料中缺席。

其结果是一部为建造和采购 AI 的人规定义务、却把在课堂里与它共存的人留给自行摸索规则的文献。这为一项观察提供了一个说得通的解释：为什么学生所描述的规范——如羞耻与内疚研究中的——往往关乎可见性与声誉，而非伦理文件所指名的那些价值。两个系统在调节不同的东西。

## 为什么监控不能解决规范

当机构试图用正式监控取代非正式规范时，证据是一致的，而且不客气。一项跨 105 门课程、1,760 名学生的四波研究 发现，在线监考显著提高[[anxiety-and-stress|考试焦虑]]，却对作弊的诱惑没有影响。它也没有改变感知难度或考试表现。焦虑代价集中在已经脆弱的学生身上，包括家庭环境较差、技术不太可靠的学生。

另外两项研究解释了为什么监控是规范设定的糟糕工具。[[harerimana-remote-proctoring-nursing-scoping-2026|一项远程监考的范围综述]] 发现，监控被广泛感知为能威慑不当行为，但南非讲师报告尽管有主动监控仍有持续的不诚实，Khalil 等人（2022）称之为"地下伦理"，频繁的小警报产生假阳性与教师复核工作。监控通过害怕被发现来购买顺从，而非通过对共享标准的承诺。[[mohamed-temimi-assessment-imperfect-information-disclosure-2026|一个不完美信息下的评估模型]] 把机制讲得更尖锐：威慑取决于检测器区分隐藏使用与合法工作的能力，而非其检出率，而当假阳性上升快于真阳性时，学生会脱离这个系统而不是服从它。它进一步的结果直接落在规范上：监控降低隐藏使用的吸引力，却不增加 [[ai-use-disclosure|披露]]。学生只有在报告比隐藏更安全或更有价值时才走向开放，而一项禁令可以让隐藏比服从更有吸引力。

[[teichmann-detecting-undetectable-misconduct-2026|程序正义的论证]] 得出了结论：因为熟练的或轻度编辑的 AI 使用一般而言不可检测，建立在检测之上的不当行为程序产生不公平而无实效，答案是更好的 [[assessment|评估]]，而不是更好的监控。

这种替代的代价，显现在教师和学生真正交谈的地方。在来自 26 个教育 subreddit 的 253,222 条 AI 相关记录中，三分之一的教师—学生帖子是检测或执法争议，学生开启了其中 68.4%，而负面性预测参与度（ρ = −0.72）——对抗性冲突，而非商议，是关于 [[generative-ai|GenAI]] 的跨角色接触中体量最大的形式（[[reddit-genai-education-discourse-analysis-2026|Yüce 等人（2026）]]）。

## 这对实践意味着什么

- **让使用可见，而不是去推断它。** 学生无法准确判断彼此，反复[[collaborative-learning|协作]]也不能修正。轻量的 AI 支持工作共享记录、标注或提示历史，给小组一些可以据以推理的事实。
- **预期口头的规范胜过成文的。** 如果课堂上说的与教学大纲矛盾，学生会跟着课堂走。两者之间的一致，比更严格的条款更值钱。
- **把披露当作设计问题，而非美德问题。** 当报告比隐藏更安全或更有价值时，披露才变得可能。这意味着在评估本身中让披露的使用可读，而不是把诚实当作一种品格来索取。
- **尊重学科差异。** 跨系从 27% 到 5% 的差距，不是要被抹平的 inconsistency，而是关于这个证书认证什么的不同判断。全机构范围的强制令，往往是针对一个并不存在的学科写的。
- **不要伸手拿监控来设定规范。** 监考在最强的可得研究中提高了焦虑而没有改变作弊的诱惑，而且把这种代价集中在最弱势的学生身上。
- **问问谁缺席于规范。** 伦理文献几乎不赋予学生义务，也很少考虑他们的判断，而课堂赋予他们很多并以社会方式执行。缩小这个缺口是一个课程问题，而非合规问题。

## 常见误解

**“学生知道自己同伴使用 AI 的程度。”** 他们高估自己的这种知识。感知者的估计与其自报使用画像之间的中位相关，在**两个波次都是 r = .73**，而对 AI 使用*种类*的等级准确率只有 **r = .34**。学生能大致判断多少，却判断不出是哪一种，这意味着规范围绕一种系统性地粗糙的印象形成。

**“发布政策就确立了规范。”** 本地规则手册在实践中被书写，而不是在政策文本里，且学科之间分歧明显：AI 整合式作业出现在 **31,000 门课程**中 **27% 的商科教学大纲与 5% 的人文学科教学大纲**里。学生的实际规范是自己学科的规范，一份全机构文件无法推翻它。

**“羞耻与内疚会抑制 AI 使用。”** 它们调节的是可见性，而不是使用：[[shame-guilt-ai-regulation-computing-education|羞耻与内疚调节可见性]]，产生隐藏与选择性披露，而非行为改变。羞辱性规范的可观察效果是更不诚实的报告，而不是更少的使用。

**“监控通过让使用可见，就能确定规范。”** 让行为可见并不能解决规范应当是什么，它改变的是人们愿意披露什么。已测量的模式已经是选择性披露，因此施加于此的监控机制测量的是隐瞒，而不是行为。

**“规范是非正式的，因此在机构触及范围之外。”** 它们在本地被实施，也在本地可改变，这使它们比政策更可操作：一个课程团队的明确实践之所以是杠杆，正因为它就是实际规则被设定之处。

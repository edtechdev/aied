---
title: "The generative AI learning penalty: Evidence from Chinese secondary education"
created: "2026-08-19T17:12:00-04:00"
updated: "2026-12-20T13:23:00-05:00"
type: article
foundations: [cognitive-offloading, reducing-ai-misuse]
pedagogy: [active-learning]
technology: [generative-ai]
assessment: [assessment, learning-gains]
ethics: [equity-in-ai-education]
research_method: [quasi-experiment, secondary analysis]
level: [k 12, secondary]
sources: ['raw/papers/stromberg-generative-ai-learning-penalty-secondary-2026.md']
confidence: high
audience: [policymakers, instructors, administrators]
methods: [rct]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
---
> **Synthesis:** Strömberg, Lei, and Wu (2026) provide large-scale quasi-experimental evidence of a **"[[generative-ai|generative AI]] learning penalty."** Using a multi-year panel of tens of thousands of Chinese secondary students in grades 7–12, they exploit staggered generative-AI adoption in a difference-in-differences design. AI adoption raises homework scores and cuts homework completion time, but *lowers* monthly [[summative-assessment|closed-book exam]] scores within six months, and high-stakes entrance-exam scores only after about two years. The learning losses are concentrated among the large majority of AI users whose behavior indicates **homework outsourcing**; AI users who keep homework time comparable to non-users learn as efficiently.

## Availability notice

The SSRN working paper is no longer available and is currently under review. SSRN's record states that the paper is under review or has been removed at the request of the author, SSRN, or the rights holder; no public statement explaining the review has been found. Other versions remain available as [CEPR discussion paper](https://cepr.org/publications/dp21577), the authors' [VoxEU column (4 September 2026)](https://cepr.org/voxeu/columns/generative-ai-learning-penalty-secondary-school), and a [PDF in the NBER conference archive](https://conference.nber.org/conf_papers/f240545.pdf). An asterisk (*) after a mention of this article elsewhere on the site marks that it is currently unavailable.

### Similar studies in the knowledge base

1. [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://edtechdev.github.io/aied/articles/generative-ai-guardrails-harm-learning/) — Nearly a thousand high-school students; unguarded GPT-4 practice raised practice scores but left students worse on the unassisted closed-book exam, while guardrailed hint-only tutoring removed the harm.
2. [ChatGPT as a cognitive crutch: Evidence from a randomized controlled trial on knowledge retention](https://edtechdev.github.io/aied/articles/barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025/) — Undergraduates; the ChatGPT group scored lower than traditional learners on a surprise retention test weeks later.
3. [Faster Completion, Less Learning: Generative AI Reduced Study Time on Math Problems and the Knowledge They Build](https://edtechdev.github.io/aied/articles/generative-ai-reduced-study-time-math/) — Millions of ALEKS interactions; proctored retention odds declined while AI-susceptible study time fell.
4. [Your Programming Students’ Cognition with ChatGPT: Higher Performance, Lower Retention, and Reduced Ownership](https://edtechdev.github.io/aied/articles/chatgpt-programming-performance-retention-ownership-2026/) — AI-assisted students scored much higher on coding but recalled less immediately and two days later.
5. [Fast and Forgettable: A Controlled Study of Novices’ Performance, Learning, Workload, and Emotion in AI-Assisted and Human Pair Programming Paradigms](https://edtechdev.github.io/aied/articles/gardella-copilot-fast-forgettable-2026/) — Novices; Copilot made them faster in the session, but a week later they learned less than peers who paired with a human.
6. [Effects of LLM use and note-taking on reading comprehension and memory: A randomized experiment in secondary schools](https://edtechdev.github.io/aied/articles/kreijkes-llm-note-taking-reading-comprehension-2026/) — Seven English secondary schools; note-taking beat the chatbot on every closed-book test three days later, even though students preferred the chatbot.
7. [Layer-sensitive cognitive offloading in generative AI-assisted writing: Supported performance and independent no-AI outcomes](https://edtechdev.github.io/aied/articles/layer-sensitive-cognitive-offloading-writing-2026/) — Chinese undergraduates; open AI collaboration produced the highest supported-writing scores but the lowest end-of-term independent no-AI performance.
8. [Do AI Learning Modes Improve Learning Outcomes? An Empirical Study in AI Education](https://edtechdev.github.io/aied/articles/lyu-ai-learning-modes-gemini-2026/) — Students using Gemini’s Guided Learning completed more while the tool was available but scored lower on an immediate individual post-test taken without it.
9. [The impact of large language models on programming education and student learning outcomes](https://edtechdev.github.io/aied/articles/jost-llm-programming-education-learning-outcomes/) — Students; LLM use was negatively correlated with grades on a later assignment where LLM use was prohibited.
10. [Examining the Usage of Generative AI Models in Student Learning Activities for Software Programming](https://edtechdev.github.io/aied/articles/chen-genai-programming-understanding-2026/) — Beginners using ChatGPT passed more generated tests but gave weak explanations of their own solutions.
11. [Exploring a possible algorithmic fluency illusion in AI-assisted L2 writing](https://edtechdev.github.io/aied/articles/almashour-algorithmic-fluency-illusion-l2-writing-2026/) — AI-supported revision raised rubric scores, but students’ confidence outran their writing produced independently 7–14 days later.
12. [The Effects of Course-Integrated AI Tutoring on Student Performance and Engagement: A Randomized University Trial](https://edtechdev.github.io/aied/articles/liu-course-integrated-ai-tutoring-rct-2026/) — Undergraduates; access to a course-integrated AI tutor lowered final grades in matched-course sections, though this is a course-grade outcome rather than a no-AI post-test.

## Key Findings
- **Task productivity diverges sharply from learning:** generative AI boosts homework performance (scores +18%, completion time −30%, from 64 to 45 min) while *reducing* closed-book exam performance (−20% of baseline mean, ≈1.4 SD) within six months.
- **Long-run learning costs accumulate slowly but are large:** high-stakes entrance-exam scores fall by 18% (Gaokao/college) and 24% (Zhongkao/high school) of baseline mean (1.3–1.5 SD), with the full penalty emerging only after ~two years — implying short-duration studies systematically underestimate the long-run cost.
- **The penalty is driven by homework outsourcing:** ~81% of AI users complete homework in less time than the fastest non-[[simulating-students|AI students]], receive scores matching generative-AI accuracy, and perform poorly on exams. AI users who spend as much time on homework as non-users achieve similar exam scores.
- **Effects differ by subject and student:** losses are largest in social sciences (Politics, Geography, −27%), then [[stem-education|STEM]] (−22%), then languages (English −17%, Chinese −9%); and are larger for junior students, boys, and high-achieving students.
- **Some adaptation over time:** the estimated penalty fell from ~25% (early 2023) to ~16% (June 2025), suggesting students/[[teacher-role|teachers]] are gradually adapting but persistent barriers remain.

## Study Design & Method
This is a **large-scale quasi-experimental econometric study** (working paper, June 2026). It combines 30 months of administrative panel data on 26,811 Chinese students across nine subjects, including monthly closed-book exams, high-school (Zhongkao) and college (Gaokao) entrance exams, and homework scores/completion time. Identification relies on **staggered generative-AI adoption in a difference-in-differences (DID) design**, with reported AI use rising from near zero in 2022 to ~80% by June 2025. The authors distinguish short-run learning (monthly exams) from long-run learning (entrance exams) and classify students into "outsourcing" vs. "non-outsourcing" AI users based on homework time and score patterns.

## Why the penalty ramps gradually
The study reconciles its slow-build learning loss with the large *immediate* effects reported in randomized experiments (e.g., Bastani et al. 2025, Kestin et al. 2025). In experiments, students are assigned highly accessible AI tools with explicit instructions, bypassing the learning curve; in the natural school setting here, students must learn through trial and error how to apply general-purpose AI to schoolwork, which delays both the homework-productivity boost and the exam decline. Two accumulating mechanisms drive the penalty: students' steadily declining homework completion time (growing reliance on AI), and an increasing fraction of course material being processed via generative AI — so the negative exam effect grows as the ratio of lost time to homework-time savings rises.

## Connection to the broader knowledge base
This study is central to the knowledge base's understanding of [[reducing-ai-misuse|reducing AI misuse]] and [[cognitive-offloading|cognitive offloading]]. It provides large-scale field evidence that unguarded, [[self-directed-learning|self-directed]] use of general-purpose generative AI — used as a homework substitute rather than a tutor — can undermine actual learning even while inflating homework grades, a phenomenon students often fail to perceive. Its findings connect to [[cognitive-offloading|cognitive offloading]] (bypassing the practice/effort that produces learning), [[assessment|assessment]] and [[learning-gains|learning gains]] (homework scores as misleading signals), and [[equity-in-ai-education|equity]] (larger losses for high-achieving students, boys, and junior students). Policy recommendations include informing students of the long-run learning costs, weighting closed-book in-person assessment more heavily, and having [[parents-and-families|parents]]/teachers monitor inputs (homework time, effort) rather than outputs (homework scores). The [[rct]] literature on [[intelligent-tutoring|AI tutors]] (e.g., Bastani et al. 2025, Kestin et al. 2025) provides a contrasting supply-side lens. The authors also caution that the fact that non-outsourcing AI users learn as well as non-AI users does **not** imply simply mandating longer homework time will restore learning: longer-time AI users differ on unobservables (closer parental monitoring, better knowledge of how to learn with AI), so requiring more homework time may not help students who are outsourcing because they do not know how to use AI productively.

## What this means for practice

- **Instructors.** Weight closed-book, in-person work more heavily and stop reading homework scores as evidence of learning: in this panel homework scores rose 18% while monthly closed-book exam scores fell 20% within six months, and the divergence is widest where the tool does the thinking.
- **Instructors.** Monitor inputs rather than outputs — track homework completion time and require unaided retrieval of the material about to be examined — because the penalty is concentrated among the ~81% of AI users whose faster-than-the-fastest-non-user completion times and AI-matching scores mark homework outsourcing.
- **Instructors.** Teach productive AI use instead of assuming that requiring more homework time will restore learning: non-outsourcing AI users differ on unobservables (parental monitoring, knowing how to learn with AI), so students who outsource because they cannot use AI productively need instruction in how, not just a longer clock.
- **Administrators.** Tell students and families up front that the cost is delayed and invisible: entrance-exam scores fall 18% (Gaokao) and 24% (Zhongkao) of the baseline mean, with the full penalty emerging only after about two years, so reports at the point of adoption will look like success.
- **Policymakers.** Commission evaluations long enough and closed-book enough to catch the effect: the estimated penalty fell from around 25% in early 2023 to around 16% by June 2025, so short-duration studies systematically underestimate the long-run cost and should be built around entrance-exam outcomes.

## Limitations
This is a working paper (SSRN preprint) and not yet peer-reviewed. The difference-in-differences design relies on observational AI-adoption patterns rather than randomization. The setting is Chinese [[secondary-education|secondary education]], which may not generalize to other contexts. The "homework outsourcing" classification is behaviorally inferred from homework time/scores rather than directly observed tool use. Standard-deviation effect sizes appear large in part because averaging across subjects compresses the outcome SD.

## Citation

Strömberg, D., Lei, V., & Wu, Y. (2026). [*The generative AI learning penalty: Evidence from Chinese secondary education*](https://cepr.org/publications/dp21577). CEPR Discussion Paper No. 21577. (Originally SSRN Working Paper No. 6868618; the SSRN version is currently unavailable.)

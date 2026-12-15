---
title: "Artificial Intelligence in Secondary STEM Education: A Systematic Review (2014–2026)"
created: "2026-12-09T09:06:54-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Osorio-Alfaro, C. P.", "Campos Mera, G.", "Ramírez-Segado, A.", "Benarroch Benarroch, A."]
published: "2026-12-08"
venue: "Education Sciences, 16(12), 2108"
source_url: "https://doi.org/10.3390/educsci16122108"
doi: "10.3390/educsci16122108"
foundations: [ai-literacy]
pedagogy: [pedagogy, student-engagement, motivation]
technology: [conversational-ai, intelligent-tutoring, generative-ai, educational-robotics, machine-learning]
assessment: [automated-assessment, assessment]
methods: [meta-analysis-systematic-review]
ethics: [equity-in-ai-education, digital-divide, bias-mitigation]
institutions: [educational-policy-ai]
discipline: [stem education]
level: [secondary, k 12]
audience: [curriculum designers, researchers, instructors, administrators]
research_method: [literature review]
page_kind: [synthesis]
sources: ['raw/papers/ai-secondary-stem-education-systematic-review-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Osorio-Alfaro et al. (2026) synthesize 122 empirical studies of [[ai-technologies|artificial intelligence]] in [[secondary-education|secondary]] [[stem-education|STEM]] classrooms published over the past twelve years. Chatbots and [[conversational-ai|conversational agents]] built on [[llm|large language models]] were the largest application category, and applications clustered in mathematics and physics while biology and geology were nearly absent. The benefits studies reported were mostly affective and competency-based — [[motivation]], [[student-engagement|engagement]] and emerging technological skills — while academic achievement was reported less often, so the review maps where the field's attention went rather than settling what works. The authors read the [[limitations-in-aied-research|limitations]] as two linked problems, equitable access and [[trust]] in educational use, and conclude that secondary STEM integration depends on [[teacher-role|teacher]] professional development, infrastructure, and [[ai-literacy]] rather than on the tools themselves.

## Key Findings

1. **The literature is recent and growing quickly.** Most of the included studies were published from 2021 onward, with records drawn from three databases and checked against a [[meta-analysis-systematic-review|PRISMA]] protocol.
2. **Chatbots dominate the application mix.** Chatbots and conversational agents were the largest category, ahead of data analysis, specialized tools, [[intelligent-tutoring|intelligent tutoring]] systems, and machine learning as an object of learning.
3. **Mathematics and physics carry most of the research.** Mathematics and physics lead among single-discipline studies, technology and chemistry follow, and biology and geology are barely represented, with interdisciplinary studies bridging the gap.
4. **Reported benefits are mostly motivational and competency-based.** [[self-efficacy]], motivation and engagement were the most-reported benefits, ahead of achievement and content understanding and emerging skills such as [[computational-thinking|computational thinking]].
5. **Fewer studies report classroom-level outcomes than tool functions.** [[automated-assessment|Automated assessment]], prediction from educational data and [[feedback|adaptive feedback]] or personalized [[scaffolding|scaffolding]] appear more often as documented capabilities than as measured learning.
6. **Teacher development and equity were minority concerns.** Teacher [[educational-development|professional development]] and ethics, equity and social justice — including inclusion, [[accessibility|accessibility]], [[bias-mitigation|bias]] and [[critical-ai-literacy|critical AI literacy]] — appeared in only a small share of studies.
7. **Coding agreement was strong.** Two authors coded independently, reached high initial and chance-corrected agreement, and reconciled their disagreements through consensus meetings.

## What the corpus covers, and what it leaves out

The distribution of subject matter is the review's most actionable descriptive finding. AI integration has concentrated where [[problem-solving|problem solving]], modeling, programming, data analysis, and simulation of physical phenomena already live, which means the evidence base for [[chemistry-education]], [[biology-education]], and earth science is thin compared with [[math-education]] and [[physics-education]]. The interdisciplinary studies, most often combining mathematics, technology, and engineering, suggest AI is functioning as an integrating element across STEM rather than a tool inside one subject. The application categories tell a similar story about maturity: the largest category is conversation, the cheapest capability to deploy, while [[intelligent-tutoring]] and [[educational-robotics]] appear less often, and [[machine-learning|machine learning]] appears as content students learn about rather than only as a tool they use.

## Benefits as studies report them, not as designs establish them

The authors are explicit that the benefit counts record what each article highlighted, not a synthesis of effect sizes; designs, comparators, and the direction of results were not extracted for each variable. That caveat matters because the largest benefit category is affective and the second is achievement, and the review notes that some studies reported positive reception coexisting with weaker-than-expected learning. The same caution applies to the tool-function findings: a system that scores tasks, identifies patterns, and adjusts hints has demonstrated a capability, and whether that capability improves learning requires outcome measures the review did not pool. Read this way, the review maps a field's attention rather than settling its effects, and the practical claim it supports is about where evidence is missing, especially in under-represented disciplines and in studies that measure learning rather than perception.

## Six kinds of limitation, and two that recur

The limitations reported across the corpus cluster into [[pedagogy|pedagogical]], structural and access, [[ethics|ethical]] and [[governance|governance]], [[human-ai-collaboration|human-AI interaction]], cognitive and AI literacy, and technological dimensions, and the authors deliberately assign no weights to them. Their [[qualitative-research|qualitative reading]] is nonetheless pointed: insufficient [[teacher-education|teacher training]] is described as one of the main obstacles, and unreliable [[generative-ai|AI-generated content]] is reported consistently across studies, while interaction and cognitive limitations attach to particular tools or to users' level of [[ai-literacy]]. The [[equity-in-ai-education|equity]] findings are concrete, [[digital-divide|unequal device and connectivity access]] affecting socioeconomically disadvantaged students, rural and low-resource [[k-12|schools]], and speakers of languages other than the system's, with paid applications deepening the gap where infrastructure is weakest. That is why the review's recommendations land on professional development, infrastructure, and critical use rather than on adoption, and on [[educational-policy-ai]] rather than procurement.

## What this means for practice

- **Instructors.** Judge an AI tool by whether it changes what students can do in your subject, not by whether students liked it; the most-reported benefit in this literature was motivation, not achievement.
- **Curriculum designers.** Look for evidence in your discipline before adopting: biology, chemistry, and geology are barely represented, so a tool validated in mathematics has no [[discipline-specific-aied|subject-specific]] evidence behind it.
- **Administrators.** Budget for teacher professional development and infrastructure together, since the two most consistently reported obstacles were unprepared teachers and unequal access.
- **Researchers.** Measure learning outcomes and report designs and comparators, not only capabilities and perceptions; the review could not pool effects because studies did not report them comparably.

## Limitations

- The review reports benefit frequencies as highlighted by each included study and explicitly did not extract designs, comparators, or the direction of results, so it cannot support claims about effect size.
- Only three databases were searched (Scopus, Web of Science, ERIC) and only English-language records, which likely underrepresents research from non-English-speaking systems.
- The six limitation dimensions emerged from thematic coding and were given no quantitative weights, so their relative importance is a qualitative reading rather than a measured distribution.
- Studies were assigned to a single application category by predominant function, so a system that both tutors and assesses is counted once and the category totals understate overlap.
- The corpus ends in June 2026, and 96.7 percent of it was published from 2021 onward, so the field is young enough that application shares may shift quickly.

## Citation

Osorio-Alfaro, C. P., Campos Mera, G., Ramírez-Segado, A., & Benarroch Benarroch, A. (2026). [Artificial Intelligence in Secondary STEM Education: A Systematic Review (2014–2026)](https://doi.org/10.3390/educsci16122108). Education Sciences, 16(12), 2108.

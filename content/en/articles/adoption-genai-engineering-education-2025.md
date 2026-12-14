---
title: "Assessing Student Adoption of Generative Artificial Intelligence across Engineering Education from 2023 to 2024"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2025"
source_url: "https://peer.asee.org/55471"
sources: ['raw/papers/adoption-genai-engineering-education-2025.md']
confidence: high
contributors: [editor]
evidence_context: educational
discipline: [engineering education]
level: [higher ed]
methods: [quantitative-research, longitudinal-research]
research_method: [survey]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Ovi, Fierro and Smith (2025) surveyed the entire student body at the Colorado School of Mines twice, in May 2023 and September 2024, to track how engineering students adopted generative AI, what they used it for, what worried them, and how they weighed benefits against harms. Never-use fell to about one in six, and nearly half used a chatbot weekly or daily by 2024. Students mostly asked chatbots to explain material, debug code, and revise drafts rather than to produce work outright. Nearly all rated their own use ethical, yet misinformation led their concerns and estimates of catastrophic risk split the campus in two.

## Key Findings

1. **Chatbot use became ordinary.** Never-use fell from 30.8% in 2023 to 17.9% in 2024, and weekly or daily use grew to 45.1%.
2. **Students used chatbots to understand and revise, not to produce.** Explaining difficult topics, replacing search engines, and breaking problems into parts outpaced generating solutions without first solving them. Debugging and explaining code beat drafting code; improving a draft beat producing a first draft.
3. **Motives were mostly learning-oriented.** Deepening understanding, improving work quality, and curiosity led among the 142 students who ranked reasons; grades, overwhelm, and free time were named by small minorities.
4. **Self-assessment was permissive; societal worry was not.** Most students rated their own LLM use as ethical, while naming misinformation, dishonest use by others, and biased training data as their leading concerns.
5. **Use divided by discipline and background.** CS-EE-AMS students were more likely to be daily users, mechanical and civil students less likely, and physics and chemistry students more likely never to use the tools.
6. **Optimism about the present coexisted with alarm about the future.** Ratings of benefit to one's field fell from a median of 7 to 6, while personal estimates of the probability of AI catastrophe split into two clusters.

## Study Design & Method

Both surveys went to the entire student body at the Colorado School of Mines, a small engineering-focused R-1 university that enrolled 7,608 students in Fall 2023. The authors calculated that 507 responses would give 98% confidence with a 5% margin of error, and exceeded that twice: 601 students in May 2023 and 862 in September 2024. Recruitment ran through provost-approved emails to the undergraduate and graduate listservs; responses were anonymous and entered into a drawing for four \$25 gift cards. The 2023 instrument was largely open-ended and exploratory. The 2024 version repeated the frequency-of-use and benefit-harm items word for word, but replaced free-response use-case questions with multiple-choice options derived from the 2023 codebook, which is why most descriptive results rest on 2024 alone. Departments were clustered into five groups for comparison. The design compares two independent samples, not the same students.

## Students adopted the tool faster than they trusted the technology

The two headline results look contradictory only if you assume a single attitude toward generative AI. Separate the object of judgment and they cohere. Students rated the chatbot they used on Tuesday night — did it explain the problem set, find the bug, tighten the paragraph — and separately rated the technology as a social force, which they know mostly from news and public argument. The first judgment is empirical and favorable; the second is speculative and dark.

Frequency data show the first winning. Never-use fell from 30.8% to 17.9% between the two surveys, and growth landed in the weekly and daily categories rather than the experimental middle. Use cases explain why. Students asked for explanations most often, then help replacing search engines, debugging code, and reading code, while drafting a function or a first draft trailed.

That pattern makes the ethical self-rating legible. The modal rating of students' own use was 7 out of 7, and most wanted generative AI integrated into coursework. A tool that functions as tutor and editor feels closer to a writing center than to copying.

The societal judgment runs the other way. Benefit ratings for one's own field fell even as self-directed ratings stayed neutral-to-positive. On the probability of catastrophe, the mean estimate was far above the risk experts gave in 2022, with a bimodal distribution; higher socioeconomic status predicted lower estimates.

The authors read this as cognitive dissonance; a simpler reading is that the ratings answer different questions. The cost of keeping them apart is pedagogical: debugging, tracing, and revision are where misconceptions become visible, and delegating them removes the diagnostic moment. The reassuring finding, that students edit rather than create, is also the worrying one.

## Connection to the broader knowledge base

Research on [[engineering-education|engineering education]] is heavy on single-course studies and on adoption models that explain intention — TAM-style surveys asking why a student means to use a tool. This paper supplies what those cannot: a two-wave baseline with identical items asked twice, which lets it claim adoption rose, not merely that it is high. It also sharpens the [[academic-integrity|academic integrity]] discussion by locating the problem in student perception rather than policy compliance. Students call their own use ethical and worry about everyone else's — the asymmetry behind the [[assessment|assessment]] redesign argument that when students believe the tool is legitimate, detection rules lose purchase and task design does the work. Its sharpest contribution is the use-case split: revision and critique dominate, first-draft generation trails.

## What this means for practice

- **Instructors.** Assume half the room uses a chatbot weekly and half barely at all; design each unit with one activity a non-user can complete and one that shows a daily user what the tool cannot do.
- **Writing center staff.** Build consultations around revision and critique, where students already use chatbots, and coach writers on what a model's edit flattens or misses.
- **Program directors.** Ask for a department-level read before writing a school-wide rule: CS-EE-AMS students were the heaviest users and Mech-Civil among the lightest, so one policy will be redundant in one building and novel in another.
- **Assessment designers.** Since a minority report generating solutions before solving, put the diagnostic step into the assessed artifact — explain your first move, trace this failing function — rather than policing generated output.
- **Instructors teaching ethics.** Open with misinformation and dishonest use, the concerns students already hold, and save bias, privacy, and job displacement for later sessions.

## Limitations

- The authors name opt-in bias, faulty recollection, and self-report as core threats: no grades or performance data were collected, so the study measures what students say, not what their use produced.
- Waves ran at different points in the term and the 2024 sample held more first-year students; the instrument also changed between waves, so use-case and motivation items are not comparable and most findings are 2024 snapshots.
- All data come from one site, a small engineering-focused R-1 with 7,608 students; the authors decline to generalize across engineering education.
- Optional items drew small subsamples (142 for motivations, 140 for paid subscriptions), and several printed percentages do not match their counts.
- This is a single-institution repeated cross-sectional survey, not a controlled experiment: adoption, use cases, and attitudes came from one instrument, so "frequent users see more benefit" cannot be separated from "students who like the tool use it more."
- The 2024 survey's use-case options were derived from 2023 free responses, which narrows what respondents could report.

## Citation

Ovi, J. A., Fierro, G. T., & Smith, C. E. (2025). [*Assessing Student Adoption of Generative Artificial Intelligence across Engineering Education from 2023 to 2024*](https://peer.asee.org/55471). 2025 ASEE Annual Conference & Exposition, Paper ID #45392.

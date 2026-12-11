---
title: "Assessing Student Adoption of Generative Artificial Intelligence across Engineering Education from 2023 to 2024"
created: "2026-12-11T15:00:00-05:00"
updated: "2026-12-11T15:00:00-05:00"
type: article
published: "2025"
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
---

> **Synthesis:** Ovi, Fierro and Smith (2025) surveyed the entire student body at the Colorado School of Mines twice — 601 students in May 2023 and 862 in September 2024 — to track how engineering students adopted generative AI, what they used it for, what worried them, and how they weighed benefits against harms. Never-use fell from 30.8% to 17.9%, and 45.1% were weekly or daily users by 2024. Students mostly asked chatbots to explain material, debug code, and revise drafts rather than to produce work outright. Nearly all rated their own use ethical, yet misinformation led their concerns and estimates of catastrophic risk split the campus in two.

## Key Findings

1. **Chatbot use became ordinary.** Never-use fell from 30.8% in 2023 to 17.9% in 2024; weekly users rose from 22.46% to 32.3% and daily users from 9.3% to 12.8%.
2. **Students used chatbots to understand and revise, not to produce.** Explaining difficult topics (62.3%), replacing search engines (55.7%), and breaking problems into parts (47.6%) outpaced generating solutions without first solving them (20.8%). Debugging code (48.4%) and explaining what code does (44%) beat drafting code (26.5%); improving a draft (46.7%) beat producing a first draft (20%).
3. **Motives were mostly learning-oriented.** Deepening understanding (57.7%), improving work quality (40.1%), and curiosity (33.1%) led among the 142 students who ranked reasons; grades, overwhelm, and free time were named by small minorities.
4. **Self-assessment was permissive; societal worry was not.** Most students rated their own LLM use as ethical, at the top of a seven-point scale, while naming misinformation (73%), dishonest use by others (54.2%), and biased training data (34.3%) as their leading concerns.
5. **Use divided by discipline and background.** CS-EE-AMS students were more likely to be daily users, mechanical and civil students less likely, and physics and chemistry students more likely never to use the tools. Graduate students, low-SES students, and Asian students were overrepresented among the heaviest users, while years enrolled, gender, and disability status showed no association.
6. **Optimism about the present coexisted with alarm about the future.** Ratings of benefit to one's field fell from a median of 7 to 6. Personal estimates of the probability of AI catastrophe averaged 46.7 out of 100 and split into two clusters near 21.1 and 60.8, with 44% low and 56% high.

## Study Design & Method

Both surveys went to the entire student body at the Colorado School of Mines, a small engineering-focused R-1 university that enrolled 7,608 students in Fall 2023. The authors calculated that 507 responses would give 98% confidence with a 5% margin of error, and exceeded that twice: 601 students in May 2023 (474 undergraduates, 127 graduate students) and 862 in September 2024 (647 undergraduates, 215 graduate students). Recruitment ran through provost-approved emails to the undergraduate and graduate listservs; responses were anonymous and entered into a drawing for four \$25 gift cards. The 2023 instrument was largely open-ended and exploratory. The 2024 version repeated the frequency-of-use and benefit-harm items word for word, but replaced free-response use-case questions with multiple-choice options derived from the 2023 codebook, which is why most descriptive results rest on 2024 alone. Departments were clustered into five groups for comparison. The design compares two independent samples, not the same students.

## Students adopted the tool faster than they trusted the technology

The two headline results look contradictory only if you assume a single attitude toward generative AI. Separate the object of judgment and they cohere. Students rated the chatbot they used on Tuesday night — did it explain the problem set, find the bug, tighten the paragraph — and separately rated the technology as a social force, which they know mostly from news and public argument. The first judgment is empirical and favorable; the second is speculative and dark.

Frequency data show the first winning. Never-use fell from 30.8% to 17.9% between the two surveys, and growth landed in the weekly and daily categories rather than the experimental middle. Use cases explain why. Students asked for explanations (62.3%), replaced search engines (55.7%), and sought help debugging (48.4%) or reading code (44%), while drafting a function (26.5%) or a first draft (20%) trailed.

That pattern makes the ethical self-rating legible. Of 651 students, the modal rating of their own use was 7 out of 7, and 91.9% wanted generative AI integrated into coursework. A tool that functions as tutor and editor feels closer to a writing center than to copying.

The societal judgment runs the other way. Benefit ratings for one's own field fell from a median of 7 to 6 even as self-directed ratings stayed neutral-to-positive. On P(doom), the mean estimate was 46.7 out of 100 — far above the 5% extinction risk experts gave in 2022 — with a bimodal distribution peaking at 21.1 and 60.8 (kurtosis = −12.9, p < 0.05). Higher socioeconomic status predicted lower estimates (Coef = −0.14, p < 0.01); department, gender, and degree level did not.

The authors read this as cognitive dissonance; a simpler reading is that the ratings answer different questions. The cost of keeping them apart is pedagogical: debugging, tracing, and revision are where misconceptions become visible, and delegating them removes the diagnostic moment. The reassuring finding, that students edit rather than create, is also the worrying one.

## Connection to the broader knowledge base

The wiki's [[engineering-education|engineering education]] shelf is heavy on single-course studies and on adoption models that explain intention — TAM-style surveys asking why a student means to use a tool. This paper supplies what those cannot: a two-wave baseline with identical items asked twice, which lets it claim adoption rose, not merely that it is high. It also sharpens the [[academic-integrity|academic integrity]] discussion by locating the problem in student perception rather than policy compliance. Students call their own use ethical and worry about everyone else's — the asymmetry behind the [[assessment|assessment]] redesign argument the corpus already carries: when students believe the tool is legitimate, detection rules lose purchase and task design does the work. Read against the [[writing-education|writing]] literature here, its sharpest contribution is the use-case split: revision and critique dominate, first-draft generation trails.

## What this means for practice

- **Instructors.** Assume half the room uses a chatbot weekly and half barely at all; design each unit with one activity a non-user can complete and one that shows a daily user what the tool cannot do.
- **Writing center staff.** Build consultations around revision and critique, where students already use chatbots (46.7% revise with them, 20% draft), and coach writers on what a model's edit flattens or misses.
- **Program directors.** Ask for a department-level read before writing a school-wide rule: CS-EE-AMS students were the heaviest users and Mech-Civil among the lightest, so one policy will be redundant in one building and novel in another.
- **Assessment designers.** Since 20.8% report generating solutions before solving, put the diagnostic step into the assessed artifact — explain your first move, trace this failing function — rather than policing generated output.
- **Instructors teaching ethics.** Open with misinformation and dishonest use, the concerns students already hold (73% and 54.2%), and save bias, privacy, and job displacement for later sessions.

## Limitations

- The authors name opt-in bias, faulty recollection, and self-report as core threats: no grades or performance data were collected, so the study measures what students say, not what their use produced.
- Waves ran at different points in the term and the 2024 sample held more first-year students; the instrument also changed between waves, so use-case and motivation items are not comparable and most findings are 2024 snapshots.
- All data come from one site, a small engineering-focused R-1 with 7,608 students; the authors decline to generalize across engineering education.
- Optional items drew small subsamples (142 for motivations, 140 for paid subscriptions), and several printed percentages do not match their counts — the 23 students who cited overwhelm cannot be 3.6% of 142.
- This is a single-institution repeated cross-sectional survey, not a controlled experiment: adoption, use cases, and attitudes came from one instrument, so "frequent users see more benefit" cannot be separated from "students who like the tool use it more."

## Citation

Ovi, J. A., Fierro, G. T., & Smith, C. E. (2025). [*Assessing Student Adoption of Generative Artificial Intelligence across Engineering Education from 2023 to 2024*](https://peer.asee.org/55471). 2025 ASEE Annual Conference & Exposition, Paper ID #45392.

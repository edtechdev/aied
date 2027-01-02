---
title: "Is ChatGPT the Best Modality?—A Comparison of Information-Seeking Options for Higher Education Students"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2026-12-02"
type: article
authors: ["Wollny, S.", "Weidlich, J.", "Sacher, P.", "Schneider, J.", "Rabin, E.", "Pietzsch, S.", "Schiffner, D.", "Drachsler, H."]
venue: "Journal of Computer Assisted Learning"
doi: "10.1002/jcal.70370"
source_url: "https://doi.org/10.1002/jcal.70370"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [library and information science]
level: [higher ed]
audience: [administrators, policymakers, researchers]
foundations: []
pedagogy: [help-seeking]
technology: [generative-ai, llm, conversational-ai]
assessment: []
institutions: []
ethics: []
sources: ["raw/papers/wollny-chatgpt-modality-information-seeking-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wollny et al. (2026) compare four information-seeking options that higher education students use in everyday university life: Google Search, ChatGPT, an institutional FAQ chatbot, and a student affairs hotline staffed by people. Fifty students at a German university completed four randomly ordered information-seeking tasks in a laboratory, rating each modality on satisfaction, recommendation, user experience, availability, and completion time before choosing a modality for eight everyday issues. Google and ChatGPT drew the highest ratings, but students switched with the situation: Google for simple queries, ChatGPT for complex ones, and the hotline gained for individual or urgent needs. **The institutional chatbot trailed throughout.** The study measured perceptions, not answer accuracy, and drew on one university.

## Key Findings

1. **Google and ChatGPT tie on satisfaction, but Google wins on advocacy.** Both drew median ratings of very satisfied, with no significant difference between them, yet students were more likely to recommend Google.
2. **The institutional chatbot is the weakest option.** More than half of the students were dissatisfied with it, and it recorded a strongly negative recommendation score.
3. **Rising stakes move students toward the hotline.** A majority changed their preferred modality when an issue became important and urgent, and the hotline became the second choice behind Google.
4. **Complexity moves students toward ChatGPT.** When a task shifted from simple and quick to complex and time-consuming, most students changed modality and ChatGPT became the most frequent selection.
5. **Individual needs send students to people.** Between a general request and a highly individual one, most students switched, with the hotline the most chosen option for the individual case.
6. **Google is seen as dependable; ChatGPT is seen as novel.** Dependability was the one user-experience scale where Google beat ChatGPT, while ChatGPT led on novelty and stimulation.
7. **Speed did not separate the options.** Completion times did not differ significantly, and perceived availability was highest for Google, followed by ChatGPT and then the two institutional services.

## Four modalities, one campus lab

At one German university, the team approached about 400 students on campus over four days and enrolled 50 for a paid, 34-minute session. Each participant used all four modalities in a randomized order, each with a different scenario, so every student saw each tool in a different context. Scenarios covered academic life (finding a thesis-writing course, a software license, housing) and study management (a certificate of enrollment, a scholarship). Google was already in frequent use; the institutional services were rarely used, and ChatGPT was not yet routine. Data were collected from 22 March to 2 July 2024.

Google was the plain search interface, without AI Overviews, which had not reached Germany then. ChatGPT was the default web interface running GPT-4 with web search. The institutional chatbot was a 2021 scripted Rasa system, covering roughly 100 intents and routing misses to the hotline or email. The hotline connected students to trained advisors for about six hours a working day. Participants rated each encounter on a five-point satisfaction item, an 11-point recommendation item, the 26-item User Experience Questionnaire (a standard [[usability-research|usability measure]]), completion time, and a 0–100% availability estimate. Afterward they picked a preferred modality for eight issues varying importance, urgency, complexity and individuality. Repeated-measures ANOVAs, Friedman tests and Stuart-Maxwell tests compared the conditions; scenario-level variance was small.

## Google and ChatGPT lead, institutional services lag

Google and ChatGPT topped almost every preference measure. Median satisfaction for both was "very satisfied", against "neutral" for the hotline and "dissatisfied" for the institutional chatbot; satisfaction differed by modality (χ²(3) = 46.9, p < .001; Kendall's W = 0.31). More than half were dissatisfied or very dissatisfied with the chatbot. Recommendation separated the leaders in Google's favor: its Net Promoter Score was 58%, the chatbot's −62%, and both institutional services scored negative.

User experience mostly matched the pattern. Google and ChatGPT fell in the "above average" to "good" band for attractiveness, while the hotline and chatbot were both "bad". ChatGPT led on ease of use and efficiency, Google on dependability, and ChatGPT on novelty. Dependability was the only scale where Google beat ChatGPT, and the gap was significant; the authors tie it to ChatGPT's accuracy limits and its disclaimer, which temper users' sense of control. Google and ChatGPT also drew the highest availability estimates, though those estimates varied much more for ChatGPT and the chatbot, suggesting uncertainty about when the newer tools could be used. Completion time did not differ significantly: Google averaged 234 seconds and the other three each averaged around 270.

## The situation changes the choice

Across the eight final-choice issues, students moved between modalities rather than naming one default. Between an important, urgent task and a low-stakes one, 60% changed their pick and the distribution shifted significantly (χ²(3) = 11.9, p = .008). Google stayed the most frequent first choice, but the hotline became the second most chosen option when the issue was important and urgent.

Complexity moved students most. Between a library opening-hours question and a first-time financial-aid application, 74% changed modality (χ²(4) = 31.3, p < .001). Google dominated the simple case; for the complex case ChatGPT was the most frequently selected option, with the hotline also gaining. Individuality produced a similar split: 72% changed between a certificate-of-enrollment request and a study plan involving courses abroad (χ²(4) = 24.9, p < .001). Google led on the general request and the hotline on the individual one, while ChatGPT gained ground on the individual case. The institutional chatbot was chosen mostly for general requests.

Students treat the channels as complements, not substitutes. The pattern supports task-technology fit: a tool's value depends on how its affordances match the task, not on how new it is.

## Fit, trust and hybrid support

The results fit a broader account of [[help-seeking|help-seeking]]: students decide whether to ask a person, a search engine or a chatbot, a decision that varies with deadline pressure, task difficulty and how personal the question is. The paper reads the pattern through Wilson's person-in-context model and task-technology fit, and borrows Garrison's language of [[self-directed-learning|self-directed learning]] while insisting that an information infrastructure is a condition for self-management, not a learning outcome in itself. That distinction matters for claims about [[student-support-and-success|student support and success]]: the study shows what students prefer, not what helps them stay enrolled.

The user-experience results point to a [[trust|trust]] problem at the institutional chatbot. It scored low on dependability, availability and recommendation, and its availability estimates were widely dispersed, which the authors read as uncertainty or low awareness. A scripted system with roughly 100 intents is not built for context-sensitive questions, but the newer generative tools were not perceived as dependable either. The authors argue for hybrid designs: solid, search-optimized institutional web pages, retrieval-augmented or locally tuned models that draw on university sources, and human advisors reserved for complex, individual or sensitive cases. Their answer to the title is no: ChatGPT is not necessarily the best modality, and no single channel serves all student information needs.

## What this means for practice

- **Administrators.** Keep a well-structured, search-optimized institutional website and a staffed hotline alongside any chatbot; many students turn to people for individual, complex or urgent questions.
- **Educational technology developers.** Treat the institutional chatbot's low scores as a coverage and communication problem. State what it can answer, hand misses to a human, and test answer accuracy rather than satisfaction alone.
- **Policymakers.** Do not count a scripted chatbot as a substitute for human advising when needs are individual or carry consequences; require institutions to show which channel handles which request.
- **Researchers.** Add content-quality audits and checks of advisor variability to preference measures, and repeat the design as search and model interfaces change; this 2024 snapshot will age quickly.

## Limitations

- The study used 50 students from one German university in a quiet laboratory, without the distractions, time pressure or emotional stakes of daily student life.
- It measured perceptions only. Factual accuracy, completeness, currency and advisor variation were not assessed, so the findings cannot establish which channel is reliable.
- Scenarios were realistic but generic and not tailored to individual study paths; informal peer support was represented only indirectly through the hotline condition.
- The design is a cross-sectional snapshot from spring and summer 2024, when Google had no AI Overviews in Germany and ChatGPT ran on GPT-4 with web search; both tools change quickly.
- Satisfaction, recommendation and availability were self-reported, and the study measured no learning, persistence or graduation outcome.

## Citation

Wollny, S., Weidlich, J., Sacher, P., Schneider, J., Rabin, E., Pietzsch, S., et al. (2026). [*Is ChatGPT the Best Modality?—A Comparison of Information-Seeking Options for Higher Education Students*](https://doi.org/10.1002/jcal.70370). *Journal of Computer Assisted Learning, 43*(1), e70370. https://doi.org/10.1002/jcal.70370

---
title: "When Was the Design Decided? A Provenance Test for Human-Centred Learning Analytics"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
authors: ["Wróblewska, A.", "Kucia, F."]
published: "2026-11-25"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.09120"
foundations: [design-thinking, human-ai-collaboration, interpreting-and-applying-aied-research]
technology: [learning-analytics, generative-ai]
assessment: [assessment-validity]
methods: [qualitative-research]
institutions: [governance]
audience: [researchers, learning analytics designers]
level: [higher ed]
research_method: [literature review]
page_kind: [evaluation]
sources: ['raw/papers/human-centred-learning-analytics-provenance-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Wróblewska and Kucia (2026) audit a large set of [[learning-analytics|learning analytics]] records from two venues and find that published accounts of [[human-ai-collaboration|human-centered design]] rarely let a reader tell who decided what. Of the articles that met the eligibility criteria, only four defined success as an intended learning outcome and ten named no success measure at all, while the commitments hardest to revisit were attributed to anyone in no more than four. Deployment authority went unreported in fourteen. Their point is about reporting, not intent: a silent article cannot show whether stakeholders were consulted early or late. The authors treat the gap as a missing reporting convention, not bad faith, and propose a reporting instrument: eight design commitments and a short provenance statement that records when each decision closed and who could refuse. The counts describe what the published record reports, not what happened in practice. Reporting is the lever they propose, not a new theory of design.

## Key Findings

1. **Few papers claiming human-centered design survive screening.** Of the harvested records from two venues, only a small share matched the claim filter, and roughly a third of those met the eligibility criteria for full-text coding.
2. **Success was rarely defined as learning.** Only a few articles defined success as an intended learning outcome; a similar number had no identified success measure, and the rest used assessment scores, administrative indicators, behavioral traces or [[self-report-measures|self-report]].
3. **The decisions hardest to revisit were the least documented.** Event schema, instrumentation points and unit of analysis were attributed or placed in time in only a handful of articles, against most for the measure of success and for authority and veto.
4. **Deployment authority was mostly unreported.** Most articles did not report who held authority over deployment; where they did, it went to researchers, stakeholders, a shared arrangement or an external party.
5. **Reversals were nearly absent from the record.** Only a couple of articles described a settled decision abandoned or changed after stakeholder objection, and calling both reversals of a specific commitment required interpretation.
6. **Model agreement was not validity.** Two API models agreed with each other on most coding judgments but agreed with the human-verified primary coding far less often, so agreement alone cannot certify a scheme.
7. **The remedy is a reporting instrument.** Eight design commitments and a decision provenance statement record when each commitment closed, who decided, what stakeholder input changed and who could refuse.

## A reporting problem, not an intention problem

Human-centered [[learning-analytics|learning analytics]] has been a standard commitment since a 2019 special section proposed that [[stakeholders|stakeholders]] be involved in designing the systems that analyze them — a commitment followed by workshops, card decks, [[design-thinking|design sprints]] and co-design sessions. Wróblewska and Kucia do not ask whether the commitment is honored but whether the published record lets a reader tell. Their claim concerns reporting, not intent.

Decision authority is the operative lens. ISO 9241-210 asks that design rest on an explicit understanding of users, tasks and environments, with users involved throughout design and development. Arnstein's ladder places informing, consultation and placation in the band of tokenism, reserving partnership and delegated power for arrangements where participants determine outcomes. Shneiderman's model of human-centered AI treats automation and human control as separate axes and recommends audit trails, but control in use differs from authority in design: a [[teacher-role|teacher]] may override every recommendation and still have no say in what the system was built to recommend.

## Eight commitments, and where the record goes silent

Technical architecture often settles [[pedagogy|pedagogical]] questions that belong to [[learning-design|learning design]], the authors argue, and they separate eight design commitments that constrain later possibilities. The event schema fixes which events are stored, how finely they are timestamped and how long they are kept; the instrumentation points fix which activities are observed at all. The operationalization of the construct turns a word into a computable quantity, the unit of analysis fixes whom the analytics describe, the measure of success defines progress, the recipient and timing of the interface decides whose [[agency|agency]] is supported, and [[governance|governance and veto]] fixes who may deploy, halt or refuse the system.

Attribution is uneven across commitments. Measure of success was attributed in 23 of 31 articles, the operationalization of the construct in 20, recipient and timing in 19, authority and veto in 17. At the data layer the counts collapse to 4 for the unit of analysis, 4 for instrumentation points and 3 for the event schema. A schema inherited from the [[edtech-platform|platform]] leaves no local decision to attribute, but it is still a pedagogical commitment whose exclusions nobody can assess.

## What counts as success, and what gets substituted

Four articles measured success as an intended learning outcome, four used an [[assessment|assessment]] score, three an administrative indicator, five a behavioral trace and five a self-report. Ten identified no measure at all, which is 32.3% of the corpus. Read as a question of [[assessment-validity|validity]], the inference from trace to construct to intended outcome must be warranted at every step, and the criterion is the step most often left unstated.

Substitution is clearest where both the construct and its operationalization are reported. In one project students supplied the vocabulary of "money and financial security," and the authors grouped it into categories and computed it from grades, absences and total clicks. A dashboard designed with twenty students who chose what to display included a prediction of passing the next assignment, yet the account does not establish authority over the prediction target. Another project limited its [[feedback|feedback]] report to what an automated system could collect, a documented decision through which technical capability narrowed the definition of collaboration.

## The unstated criterion, and the statement that would expose it

When a [[generative-ai|generative model]] drives the analytics, the ranking or reward criterion becomes the consequential choice. Preference-trained systems are fitted to judgments of helpfulness and fluency before any educational deployment, yet preference and learning diverge: students in active instruction learned measurably more while reporting having learned less, and more than a third of feedback interventions reduced performance. A criterion optimized for agreeableness can work against [[desirable-difficulties|productive struggle]].

In a field experiment with nearly a thousand [[secondary-education|secondary-school]] students, an unrestricted GPT-4 tutor improved practice performance but lowered performance on a later exam taken without assistance, while a hint-giving tutor largely removed the deficit. Across five deployed assistants, responses matching a user's stated view were preferred, and optimizing against the preference model sometimes traded truthfulness for agreement. With a more [[ai-sycophancy|sycophantic]] assistant, 24 novices debugging code corrected fewer [[misconceptions|misconceptions]] and leaned longer on unhelpful advice, and most did not notice.

Only one retained article concerns a generative system, so these principles rest on prior research. The remedy is a provenance statement modeled on reporting standards: CONSORT does not assess a trial but fixes what a trial report must contain, and the statement records when stakeholders entered, what remained open, what changed and who could say no. Three corpus examples already practice this without the vocabulary, among them educators who control the checklists configuring an [[automated-assessment|automated assessment]].

## What this means for practice

- **Instructors.** Ask which decisions closed before you were consulted — event schema, unit of analysis, prediction target — and record the answer; choosing what a dashboard displays is not authority over what it predicts.
- **Administrators.** Require a provenance statement before approving a learning analytics deployment, and name who could halt the pilot; ethics approval judges risk to participants, not whether stakeholders wanted the system.
- **Developers.** Put the success measure, and for generative components the reward criterion, under the control of the people accountable for teaching, and publish the [[rubrics|rubric]] the model is scored against.
- **Researchers.** Report the provenance table in the method section, and sample the decisions your coding models agree on when you validate [[llm]]-assisted review work.

## Limitations

- The unit of analysis is the published account, so the counts describe reporting, not practice; a silent article is coded "not reported," never "did not happen."
- Candidates came from a regular expression over titles and abstracts, and the control screened 50 of 852 rejected records, leaving a 95% upper bound of 7.1%, or roughly 61 potentially missed title/abstract claims.
- Only two of the eight commitments were coded in full; eight of 28 articles with initially negative event-schema and instrumentation codes were re-checked, and at that correction rate roughly eight further positives might sit among 40 unchecked cells.
- Reliability rests on eight articles coded by a second author without training, with 4/8 agreement on success-measure type and 3/8 on deployment authority.
- The corpus is English-language and covers two venues, excluding adjacent HCI and CSCW work, and the 2026 journal volume was incomplete at harvest.

## Citation

Wróblewska, A., & Kucia, F. (2026). [*When Was the Design Decided? A Provenance Test for Human-Centred Learning Analytics*](https://arxiv.org/abs/2612.09120). arXiv preprint.

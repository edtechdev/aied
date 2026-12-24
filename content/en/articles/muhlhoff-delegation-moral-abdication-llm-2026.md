---
title: "From delegation to moral abdication: classifying large language model uses by judgment and epistemic control"
created: "2026-12-24T07:33:23-05:00"
updated: "2026-12-24T07:33:23-05:00"
published: "2026-09-03"
type: article
authors: ["Rainer Mühlhoff"]
venue: "AI & Society"
doi: "10.1007/s00146-026-03281-6"
source_url: "https://doi.org/10.1007/s00146-026-03281-6"
evidence_context: educational
page_kind: [framework]
research_method: [position paper, theoretical analysis]
methods: []
level: [k 12, higher ed]
audience: [administrators, assessment designers, educational technology developers, instructors, policymakers, researchers]
foundations: [agency, cognitive-offloading, philosophy-of-ai-in-education]
pedagogy: [deskilling]
technology: [edtech-platform, human-in-the-loop-ai, llm, prompt-engineering]
assessment: [automated-assessment, automated-essay-scoring, evaluative-judgment, feedback]
ethics: [automation-bias, explainable-ai, trust]
institutions: [governance, regulation]
sources: ["raw/papers/muhlhoff-delegation-moral-abdication-llm-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mühlhoff (2026) proposes judging [[llm|large language models]] by what a concrete workflow delegates, not by sector, task or risk label. The taxonomy crosses two dimensions: how much judgment a prompt hands to the system, and how much epistemic control the user keeps over the knowledge behind it. High delegation with weak control is where [[cognitive-offloading|cognitive offloading]] becomes moral abdication. He reads the templates behind [[automated-assessment|automated grading]] in German schools and a U.S. contract review. The grading tool delegates [[evaluative-judgment|evaluative judgment]] while presenting itself as bounded, criteria-guided help. His claim is that defensible use must remain tool use: users keep epistemic access, independent judgment and the ability to justify outcomes.

*This page summarizes a conceptual paper. It reports no new data: its taxonomy is developed conceptually and illustrated through two documentary case analyses.*

## Key Findings
1. **Sector, task and risk labels cannot separate uses that delegate different work.** "AI in education" covers spell-checking and grading alike, hiding how much judgment each hands over.
2. **The taxonomy crosses two independent dimensions.** One runs from execution to interpretive judgment; the other from bounded to open knowledge.
3. **The grading assistant encodes more judgment than its interface admits.** A hidden template gives the model an evaluative role while thresholds stay implicit.
4. **The contract review is the limit case.** Prompts forced a binary call on undefined categories from the first 10,000 characters of each document; one called a contract cancellable after every field came back "not found."
5. **Responsibility needs knowledge and control; interfaces can remove both.** Sealed prompts leave users unable to reconstruct a decision's grounds or contest it.
6. **Defensible use must remain tool use.** Users need epistemic access, independent judgment and justificatory authority; high delegation with low control is abdication.

## Why the usual labels are too coarse
Sector classifications sort uses by domain: education, healthcare, public administration. Task classifications sort by function: summarization, classification, question answering. Risk classifications, as in the EU AI Act, sort by potential harm and underpin [[regulation|regulation]] and [[governance|governance]]. A spelling checker and a grading engine are both "AI in education"; summarizing an uploaded report and summarizing a topic from training data differ in what a user can inspect. Mühlhoff offers a complement, a contribution to the [[philosophy-of-ai-in-education|philosophy of AI in education]].

## Prompts as records of delegated judgment
The first axis is the kind of work handed over. Execution means the standard of correctness is fixed outside the system, as in spell-checking. Judgment means interpretation, evaluation or applying criteria not fully formalized. The second axis is epistemic control: whether the material the model works from is supplied and bounded, or open to background knowledge or opaque retrieval. Crossing the axes gives four quadrants that can be ordered on one spectrum.

Prompts then become delegation artifacts, the products of [[prompt-engineering|prompt engineering]] that record how task, standard and authority are split. Generative systems arrive task-agnostic; users prompt them into a role.

## Grading help that hides its own judgment
The education case is Fobizz's grading assistant, a German [[edtech-platform|education platform]] whose AI tools are licensed to several state education authorities. A teacher enters the assignment, a sample solution, keyword criteria and a submission; a wrapper around GPT-4 returns qualitative [[feedback|feedback]], an error analysis and a grade. The template, reconstructed from a version used until mid-December 2024, makes the model an assistant for evaluating student results.

Deciding what counts as a relevant error, how criteria apply and how judgment becomes a grade requires normative discretion. Yet the template does not say how to read the expectation horizon, what thresholds separate grades, or how originality should balance against conformity. Inputs are bounded; the norms governing evaluation are open. Teachers see a form, not the prompt, so the tool looks like criteria-guided assistance. It is a general model, not dedicated [[automated-essay-scoring|automated essay scoring]].

## From delegation to abdication
The public case is the 2025 use of LLMs by the U.S. Department of Government Efficiency to flag veterans' contracts as cancellable. ProPublica obtained the prompts. Contracts were sorted into "MUNCHABLE" or "NOT MUNCHABLE" against categories such as direct patient care or work replaceable by in-house employees. No definitions were supplied, and only the first 10,000 characters of each document were shown.

Three dimensions matter: responsibility, distortion, contestability. Responsibility is forward-looking and relational: the model has no moral [[agency|agency]], so it stays with users and institutions. Nominal oversight does not restore it: a [[human-in-the-loop-ai|human in the loop]] may follow erroneous advice on tasks they can do unaided. The loss is deeper than [[deskilling|deskilling]]: what vanishes is the capacity to answer for outcomes.

Distortion follows the same gradient: implicit grading norms reproduce dominant expectations about language; undefined contract categories scale narrow assumptions about value. The user-side counterpart is [[automation-bias|automation bias]]. Contestability fails when the basis cannot be reconstructed, so [[explainable-ai|explainable AI]] is a precondition; what remains is not [[trust|trust]] but preemptive deference. Defensible use must stay tool use, a relation rather than a technical feature.

## What this means for practice
- **Instructors.** Do not treat a tool's grade as your judgment; inspect its criteria and the marks you would defend.
- **Assessment designers.** Write thresholds and weighting into criteria, and give students a basis for contesting a result.
- **Educational technology developers.** Show the prompt and standards being applied, and design the interface to invite review, not a verdict.
- **Administrators.** When procuring grading tools, ask who can explain and contest an output; if no one can, the delegation is too deep.

## Limitations
- Conceptual framework with two illustrative cases, not representative, and no empirical test.
- Prompt-level analysis needs prompt access; templates are often hidden, and the Fobizz template is not public.
- The contract case rests on ProPublica's reporting; the education case on one platform.
- Scope is prompt-mediated use; agentic systems acting over multiple steps are not covered.
- The taxonomy brackets societal consequences and stakes, so it does not rank applications.

## Citation

Mühlhoff, R. (2026). [*From delegation to moral abdication: classifying large language model uses by judgment and epistemic control*](https://doi.org/10.1007/s00146-026-03281-6). *AI & Society, 41*(11), 10585–10603.

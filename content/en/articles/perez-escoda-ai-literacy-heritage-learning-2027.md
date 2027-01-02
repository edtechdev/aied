---
title: "Designing for AI Literacy in Sustainable Heritage Learning: An Evidence-Informed Framework to Guide Use of Generative AI"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2026-12-30"
type: article
authors: ["Pérez-Escoda, A.", "Mainer, B."]
venue: "Sustainability"
doi: "10.3390/su0004757054"
source_url: "https://doi.org/10.3390/su0004757054"
evidence_context: educational
page_kind: [framework]
research_method: [survey, secondary analysis]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
discipline: [learning sciences, design education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
pedagogy: [game-based-learning, storytelling-in-education]
technology: [generative-ai, llm]
assessment: []
institutions: []
ethics: [ai-use-disclosure, accessibility, sustainability]
sources: ["raw/papers/perez-escoda-ai-literacy-heritage-learning-2027.md"]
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

> **Synthesis:** Pérez-Escoda and Mainer (2027) build a design framework for teaching [[ai-literacy|AI literacy]] through heritage-based game design, from two uneven sources: a self-reported survey of 555 undergraduates in communication and video game programs at Spanish universities, and a documentary and ludo-narrative analysis of the Legendario Español corpus, with 992 bibliographic records and more than 617 nineteenth-century texts. Students valued GenAI for understanding concepts and speeding up tasks while reporting concerns about dependency, reduced creative effort, and output reliability. The authors turn those concerns into five heritage requirements and a four-stage Evidence-to-Design Matrix, running from archival audits to a signed AI Contribution and Provenance Log. The matrix is a **conceptual design proposition**: no classroom has run it, and every outcome it targets is still a stated intention.

## Key Findings

1. **Students rate GenAI highly for comprehension and task speed and still report real worry about dependency and unreliable output.** The same ten-item block produced both patterns.
2. **Heritage legends concentrate the risk.** Hybrid myth-and-chronicle plots, fixed place names, competing editions, and archaic vocabulary give a model many places to invent or flatten.
3. **The documentary analysis yields five requirements.** They cover documentary provenance, transmedia accessibility, critical audit of representation, ludo-narrative empathy, and student interpretive agency.
4. **Two prompts to a web-connected model showed the failure modes in detail.** It attributed a legend about the 1109 siege of Ávila to a reign that ended before the siege, cited a news site instead of the repository, and turned a female-led stratagem into a stock role-playing "Guardian" class.
5. **The design response is verification work, not prohibition.** Students retrieve the primary text, audit model output against repository metadata, and then adapt what survives the audit.
6. **Assessment follows the same logic.** Evaluation would rest on provenance checks, restored cultural detail, ludo-narrative coherence, and a required AI Contribution and Provenance Log.
7. **The framework is a proposition.** No class has run it, and the authors state that learner agency and resistance to cultural homogenization are intended outcomes, not measured ones.

## What 555 undergraduates reported

The survey ran from December 2025 to February 2026 using a Google Forms questionnaire built for a larger project. The sample is a non-probability convenience group of 555 undergraduates in advertising, journalism, audiovisual and digital communication, and video game degree programs. From an 89-variable instrument the authors took one existing block of 10 items, five positive and five negative, with a Cronbach's alpha of 0.87. The analysis is descriptive, so nothing here is causal.

The positive items rank clearly. Understanding concepts drew the highest mean, 4.03 on a five-point scale, with 81.1% agreeing or strongly agreeing. Facilitating and optimizing creative tasks followed at 3.99, with 82% agreement. Broader claims drew weaker support: 59.6% agreed that GenAI enriches learning and creativity, and 23.1% stayed neutral on that item. On the negative side, dependency was the top concern at 3.79, then reduced creative effort at 3.70, where 67.2% agreed and 18.2% disagreed. Doubts about output reliability reached 3.45, with 54.2% agreeing. Limits on [[critical-thinking|critical thinking]] and problem-solving drew the most divided response, a mean of 3.19, with 45.8% agreeing and 33.7% disagreeing.

The authors read an asymmetry: [[generative-ai|GenAI]] speeds the work and threatens the effort behind it. They also caution that a low reliability rating is an attitude, not evidence of checking sources, and that the ten items do not measure [[ai-literacy|AI literacy]].

## Why heritage texts are a hard test

The documentary strand examines the Legendario Español project, which collects Spanish legendary narratives from the tenth to the nineteenth centuries. Its corpus rests on 992 bibliographic records, including 137 anthologies and general repertoires, 34 dramatic legends, and 821 separately published legends. Five specialists in Hispanic literature selected more than 617 texts by about 200 authors using three criteria: removing duplicates and reprints, keeping nineteenth-century Hispanic legend, and requiring complete, legible narratives.

The texts sit in Biblioteca Digital Descubre Leyendas, a DSpace 7 repository with Dublin Core, Europeana, and METS metadata, OAI-PMH harvesting, OCR, and persistent URIs. The authors treat that metadata as teaching material: it gives learners a ground truth for checking a model's claims and a chain of provenance back to a source.

Close reading names four features that make the genre fragile under automation: it mixes documented chronicle with oral legend, is tied to real places and dates, survives in competing editions that change plots and politics, and uses dense archaic vocabulary. Unguarded summaries tend to interpolate facts, flatten geography, favor one variant, and modernize without marking the change. From this, the authors derive five requirements: documentary provenance and archival fidelity; transmedia and hypermedia accessibility; critical audit of algorithmic representation; ludo-narrative empathy, which asks students to hold an evidence-extracting stance and an immersive one at once; and preservation of learner interpretive agency.

The list is an argument from expert reading: the analysis is hermeneutic rather than deductive coding, so inter-coder reliability figures do not apply and trustworthiness rests on cross-review and consensus among the specialists. It is a reasoned account of where [[hallucination-risk|fabricated detail]] becomes likely, not how often.

## The worked example and the four stages

For Pirala's 1859 legend about Jimena Blázquez, defender of Ávila in 1109, the authors asked Microsoft Copilot to summarize the text and to design an action-adventure character and opening scene, without supplying the source. The summary found an open-access mirror but added a king absent from the tale, cited a news site instead of the repository bibliography, and dropped period terms and the narrator's address to women subscribers. The game prompt produced "The Walls of Ávila: Rise of the Guardian," a stock Guardian/Strategist class, invented two non-player characters, and lost the daughters, daughters-in-law, and women in armor who carry the plot. Two prompts against one model in December 2026 illustrate the failure modes, not model behavior in general.

The four-stage matrix responds to them. Stage 1, Epistemic Verification, has students retrieve the legend by its repository URI, generate a historical and mythical synthesis, and audit the difference. Stage 2, Critical Representation, compares coded motifs, actants, and locations with AI-generated character profiles and world-building. Stage 3, Transactional Agency, has students write dialogues, mechanics, and puzzles, and revise or reject AI suggestions to keep interpretive control. Stage 4, Transparent Attribution, publishes an accessible prototype with contemporary geolocations and a required AI Contribution and Provenance Log.

Across all four stages, every historical claim must attach to a verified repository URI and every AI-assisted draft needs documented human revision. Evaluation shifts away from polished products toward provenance verification, restored cultural nuance, ludo-narrative coherence, and transparent attribution, with stage-level indicators proposed for testing. The matrix, the verification protocol, and the workflow remain at the conceptual design stage, unpiloted in classrooms. The frame is [[human-ai-collaboration|human–AI collaboration]], with the model an interrogative partner, not a content generator.

## What this means for practice

- **Instructors.** Run the cold-prompt audit before any adaptation: students retrieve the source by URI, ask a model to summarize, and log each claim the text does not support. That exercise carries the framework's epistemic core and needs no custom platform.
- **Instructional designers.** Build the checkpoints into the assignment sequence, not the syllabus preamble: source retrieval, motif comparison, revised design decisions, and the provenance log can each be a graded gate.
- **Librarians.** Repository metadata makes the audit possible. Curate persistent URIs, variant records, and authority fields as teaching material; expect students to cite them in place of a model's answer.
- **Researchers.** Treat the matrix as hypotheses. Test with behavioral logs, task-performance scoring, and delayed measures, and report inter-rater agreement.

## Limitations

- The sample is a non-probability convenience group of 555 students from communication, journalism, and video game programs in Spain, so the perceptions describe that population only.
- The 10-item block measures self-reported perception, not verified behavior or learning gains; a low reliability rating says nothing about whether students check sources.
- The documentary analysis relies on expert interpretation without inter-coder reliability, so the five requirements and the two prompt examples are reasoned and illustrative rather than measured.
- The framework has not been piloted, and its stage-level indicators have not been validated; agency and resistance to homogenization remain proposed outcomes.
- The same 555-student survey supports an earlier framework for creative interactive content design by the same authors; the new contribution is the heritage mapping.

## Citation

Pérez-Escoda, A., & Mainer, B. (2027). [*Designing for AI Literacy in Sustainable Heritage Learning: An Evidence-Informed Framework to Guide Use of Generative AI*](https://doi.org/10.3390/su0004757054). *Sustainability, 19*(1), 323. https://doi.org/10.3390/su0004757054

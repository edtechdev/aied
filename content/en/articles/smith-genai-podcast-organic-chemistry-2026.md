---
title: "Creating a Podcast Using Generative Artificial Intelligence to Support Student Learning of Organic Reaction Mechanisms"
created: "2026-12-25T13:19:19-05:00"
updated: "2026-12-25T14:05:30-05:00"
published: "2026-03-27"
type: article
authors: ["David K. Smith"]
venue: "Journal of Chemical Education"
doi: "10.1021/acs.jchemed.5c01652"
source_url: "https://pubs.acs.org/doi/10.1021/acs.jchemed.5c01652"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [mixed-methods-research]
discipline: [chemistry education]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, researchers, educational technology developers]
foundations: [learning-design, critical-ai-literacy]
pedagogy: [student-engagement, student-experience]
technology: [generative-ai, speech-and-voice-technologies]
assessment: [self-report-measures, learning-gains]
ethics: [ai-use-disclosure, ethics, sustainability]
sources: ["raw/papers/smith-genai-podcast-organic-chemistry-2026.md"]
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
> **Synthesis:** Smith (2026) used Google NotebookLM to generate a [[audio-and-podcasts|podcast]] on priority and selectivity rules for organic reaction mechanisms, then curated it for a first-year [[chemistry-education|organic chemistry]] course at the University of York. Three AI-generated audio versions were combined and instructor-checked before release, and students were told the audio was AI-produced. A voluntary feedback survey drew responses from 48 students, split between listeners and non-listeners. Listeners described the [[generative-ai|AI-generated]] episode as scientifically accurate and said it reinforced their understanding, and many wanted more podcasts. Non-listeners cited disagreement with using AI, with some raising [[sustainability|sustainability]] and [[ethics|ethical]] objections. Smith measured no [[learning-gains|learning gain]]: the study documents production workload, error patterns, and [[student-experience|student experience]] rather than achievement. The paper argues that [[student-engagement|student engagement]] with AI-supported materials depends on [[ai-use-disclosure|transparent disclosure]] and ethical framing as much as on audio quality.

## Key Findings
1. **NotebookLM produced a listenable chemistry podcast from one source paper.** Prompted with Smith's open-access article, it generated a 20-minute two-voice episode with natural delivery and useful analogies.
2. **Errors clustered in technical detail and sequencing.** The AI called the lowest unoccupied molecular orbital the HOMO, called a chloride ion "chlorine," misplaced the lidocaine example, and mispronounced carbocation.
3. **Curation was where the quality came from.** Listening, editing, and splicing three versions took roughly 3 hours of academic work.
4. **Listeners rated the podcast accurate and helpful.** They gave scientific accuracy a mean of 4.61 and agreed it reinforced their understanding.
5. **Students drew a line between support and substitution.** They welcomed more optional podcasts but disagreed that podcasts could replace lectures, at a mean of 2.36.
6. **Disagreement with AI was the top reason for not listening.** Among non-listeners, that item scored highest at 3.85, above time, interest, and dislike of podcasts.
7. **Prior AI use tracked engagement and attitudes.** Students who used AI were more likely to listen and more open to integration; nonusers reported stronger ethical concern.

## Building and curating the episode

Smith wanted extra support for predicting organic reaction mechanisms. His priority and selectivity rules, published in 2023, were not yet in textbooks. He added the podcast to the course's [[learning-design|learning design]] as voluntary consolidation support alongside existing screencasts. NotebookLM took his open-access paper and a prompt about the rules, returning a 20-minute two-voice episode quickly.

In Smith's assessment, background material, analogies, and choice of key ideas were excellent. Mechanistic detail was the weak spot. The first version chose a lidocaine synthesis requiring the subtle Level 2 selectivity rules and discussed it before those rules appeared. Smith removed that example, added a simpler salbutamol synthesis, cut a section on classic reaction types, and generated two more versions.

The errors were small but telling: a lowest unoccupied molecular orbital labeled the HOMO, a chloride leaving group called "chlorine," and an epoxide the reaction did not contain. Listening back also mirrored Smith's own teaching, since the sequencing flaw existed in his original paper. He spliced the best moments from three versions, corrected captions, and attached a slide for the salbutamol mechanism. Curation, not generation, dominated the workload.

## What students reported

The voluntary survey ran through the virtual learning environment, with separate sections for listeners and non-listeners. Its 48 responses were about 20% of the cohort. These are [[self-report-measures|self-report measures]] of perceived usefulness; the survey did not test whether understanding improved.

Listeners were positive: scientific accuracy drew the highest mean, 4.61, and students agreed the podcast reinforced their understanding and was worth hearing. One said it let them "audibly remember rather than just reading it in the handout over and over again." Several asked for more worked examples or visuals.

Non-listeners were not mainly short of time. Disagreement with AI scored highest among their reasons, above lack of interest, satisfaction with existing material, and dislike of podcasts. Comments warned about outsourcing thinking and climate costs; one objected to AI displacing professors' knowledge. Smith describes three groups: engaged AI-using listeners, a smaller ethically opposed group who refused, and an intermediate group.

## Ethics, voices, and the tool's limits

The [[speech-and-voice-technologies|speech and voice technologies]] in NotebookLM offered one fixed male-female pair of generic American voices, which some students found annoying. Words could not be edited, so fixing one error meant regenerating an episode, and output was audio-only. Smith notes that AI remains unreliable at molecular structures, where some chemists have called for a ban on AI-generated images.

Comments raised sustainability, outsourced thinking, and displaced expertise; Smith adds labor effects, training-data consent, digital poverty, weak regulation, and narrowed opinion. He would steer development rather than ban it, but warns that materials many students refuse cannot serve equitable access.

The paper sketches more active uses. Students could audit an AI podcast for errors, putting [[critical-ai-literacy|critical AI literacy]] at the center, or build their own podcasts and reflect on the output. Under the PICRAT classification, this podcast was passive amplification; student production would be creative and transformative.

## What this means for practice
- **Instructors.** Treat generated audio as a draft: check chemical detail and sequencing, and budget a few hours for curation.
- **Curriculum designers.** Keep AI audio optional and complementary to existing screencasts and lectures.
- **Educational technology developers.** Prioritize text-level editing, editable voices, and image support, since one wrong word forces full regeneration.
- **Institutional leaders.** Plan how students who decline AI materials on ethical grounds will still get equivalent support.

## Limitations
- Single course at one selective UK university, with the author's own reflections as a major source.
- Opt-in survey covered about 20% of the enrolled cohort, so views may not match the average student.
- The study did not measure learning gains; reinforcement and accuracy ratings are self-reported perceptions.
- Subgroups were small, and the Likert means are descriptive, with no significance testing reported.
- NotebookLM's fixed voices, lack of text editing, and audio-only output were features of the software at the time.
- The podcast was introduced part-way through the course, with no control group or comparison against screencasts.

## Citation

Smith, D. K. (2026). [*Creating a Podcast Using Generative Artificial Intelligence to Support Student Learning of Organic Reaction Mechanisms*](https://doi.org/10.1021/acs.jchemed.5c01652). *Journal of Chemical Education, 103*(4), 2077–2084. https://doi.org/10.1021/acs.jchemed.5c01652

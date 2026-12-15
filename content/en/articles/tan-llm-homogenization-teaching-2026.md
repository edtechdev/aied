---
title: "LLMs and the Homogenization of Teaching"
created: "2026-12-13T20:55:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Tan, M.", "Nam, H.", "Subramonyam, H.", "Demszky, D."]
published: "2026-11-10"
venue: "COLM 2026"
source_url: "https://arxiv.org/abs/2611.14828"
doi: "10.48550/arXiv.2611.14828"
foundations: [ai-education, teacher-role, limitations-in-aied-research]
pedagogy: [pedagogical-patterns, problem-solving]
technology: [generative-ai, llm]
assessment: [feedback, ai-feedback-quality, automated-question-generation, formative-assessment]
methods: [quantitative-research]
research_method: [secondary analysis]
discipline: [math education, writing education]
level: [k 12]
audience: [instructors, curriculum designers, educational technology developers]
page_kind: [evaluation]
sources: ['raw/papers/tan-llm-homogenization-teaching-2026.md']
confidence: high
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Tan et al. (2026) compared six [[llm|language models]] with human-authored [[math-education|math]] problems and essay [[feedback|feedback]] and found the generated material more alike than the human material it imitates. The models collapsed onto the most common instructional moves: computation in math and correction in feedback. Two prompting methods built to increase variety changed vocabulary and numbers without restoring the rarer tasks, and fine-tuning or preference training helped small models on similarity scores while sometimes making outputs less usable. The authors argue that models inherit and amplify the most normative routines of human teaching, and that fixing this needs richer instructional data, not just a better sampler. This finding matters because a narrow repertoire narrows what students are asked to do, even when each item is correct. The study analyzes instructional material, not students; it cannot show that homogenized tasks teach worse, only that the range of work on offer is thinner.

## Key Findings

1. **Generated math and feedback are more alike than human material.** Across six models, outputs were more similar to each other than human-authored references on vocabulary and meaning measures.
2. **Models default to computation in math.** Compute problems made up most generated items, while analyze, connect, and create tasks were rare or absent compared with human sets. The default asks students to calculate.
3. **Feedback defaults to correction and commands.** Model comments asked for mechanical fixes far more often than human comments and rarely asked students to interpret or evaluate their ideas.
4. **Surface variety is not instructional variety.** Diversity prompts changed wording and numbers, but the distribution of task types and revision types barely moved even when similarity scores improved.
5. **[[llm-training-and-fine-tuning|Post-training]] improved similarity scores and cost quality.** Fine-tuned models were less alike on the metrics, yet a substantial share of outputs were not solvable, understandable, or accurate.
6. **Models amplify the most routine human practice.** Training on teacher demonstrations teaches the common move, not the judgment about when to depart from it that teachers exercise.
7. **The study measures materials, not learning.** No students, classrooms, or outcomes were tested, so the claim is about opportunity, not its effect on students.

## What the study compared

The design is a corpus comparison, not a classroom trial. Human references were 1,477 practice problems drawn from 20 units of Illustrative Mathematics, spanning grade 6 through Algebra II, and 3,021 inline comments written by 61 experienced U.S. middle and [[secondary-education|high school]] English teachers on 448 essays for 18 assignments. Six models were tested, two frontier and four open-weight. Under direct [[prompt-engineering|prompting]], each model generated matched samples. Two prompting methods were added: verbalized sampling, which asks for several responses with probabilities, and negatively correlated sampling, which asks for differing responses. Two small open-weight models were also fine-tuned on human demonstrations or preference pairs. Outputs were scored on lexical and semantic similarity and on a codebook of what the work asks a student to do: math task types from compute to create, feedback revision types such as operate, elaborate, interpret, and evaluate, and rhetorical strategies such as correction, command, and questions. Labels came from a language-model judge validated on samples. Three judges screened acceptability; disputed cases were adjudicated by hand.

## What they found

Directly prompted outputs were far more homogeneous than human references: about 78% higher on lexical similarity and 51% higher on semantic similarity. The gap persisted after surface tokens were masked, and in feedback masking widened the semantic gap. The instructional distribution collapsed. Compute made up about 49% of human math problems but 81% of generated ones; compute and construct together accounted for 96% of generated items, while analyze and connect each fell below 1% and create barely appeared. In feedback, comments asking students to operate, meaning mechanical fixes without judgment, were 48% of human comments but 73% of model comments; corrections were 25% versus 56%, and commands 47% versus 73%. Requests to interpret, evaluate, or connect ideas were rare. The collapse is not lack of text: models wrote longer suggestions and rewrites than teachers did. The codebook is the part that carries the argument: it asks what students are invited to do, not whether an item looks polished. This links to [[automated-question-generation]] and [[ai-feedback-quality]].

## Why the interventions do not fix it

Diversity prompting cut frontier-model similarity, but outputs stayed more homogeneous than human text, and the instructional mix barely moved: compute fell from 81% to 64%, still above the human 49%, while analyze, connect, and create stayed underrepresented. Vocabulary grew for interpret and evaluate prompts, though those types stayed under 5%; feedback commands and operate comments fell a little and stayed overrepresented. Post-training on two small models lowered similarity more than prompting did, but outputs remained substantially more homogeneous than human content, and acceptability suffered: after one preference-tuned model, only 76% of math problems were solvable and 82% understandable, and after supervised fine-tuning only 75% of feedback comments met accuracy or relevance criteria. The authors' explanation is that models learn the modal routine of a corpus, and teacher demonstrations are mostly routine. Post-training therefore teaches the surface of expert practice, not the judgment that decides when to leave the routine. That judgment is what [[teacher-role]] and the [[feedback]] literature call the adaptive part of teaching; the study finds it missing from the generated material.

## What this means for practice

- **Instructors.** Audit generated problem sets and feedback by the kind of work they request; a set that is all computation has quietly removed interpretive tasks from the unit.
- **Curriculum designers.** Name the wanted task types in the prompt and check each batch; the default is computation in math and correction in feedback.
- **Instructional designers.** Do not accept a diversity score as evidence of instructional breadth; compare the distribution of task and revision types with human examples.
- **Educational technology developers.** Check the distribution of instructional forms, not only similarity metrics; surface-diversity tricks do not move what students are asked to do.
- **Teacher educators.** Treat the judgment to depart from routine as the teachable target; models trained on demonstrations reproduce routine without it.

## Limitations

- Two U.S. [[k-12|K-12]] tasks and corpora: Illustrative Mathematics problems and ELA feedback; other subjects and curricula may have different routines.
- Instructional-form labels came from a judge calibrated on a sample, so shares carry judge error.
- Post-training covered two small models and subsets of units; losses describe this setup.
- No student outcome or classroom comparison; the study cannot show that broader task repertoires produce broader thinking.
- Diversity is measured by lexical, embedding, and a codebook; another measure could rank conditions differently.

## Citation

Tan, M., Nam, H., Subramonyam, H., & Demszky, D. (2026). [*LLMs and the Homogenization of Teaching*](https://arxiv.org/abs/2611.14828). Proceedings of the Third Conference on Language Modeling (COLM 2026).

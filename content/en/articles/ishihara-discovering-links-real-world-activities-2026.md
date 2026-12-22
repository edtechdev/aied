---
title: "Discovering the links between real-world activities and previous course contents: the potential of information retrieval using large language models"
created: "2026-12-21T22:53:24-05:00"
updated: "2026-12-21T22:53:24-05:00"
published: "2026-02-03"
type: article
authors: ["Manabu Ishihara", "Izumi Horikoshi", "Hiroaki Ogata"]
venue: "Research and Practice in Technology Enhanced Learning"
doi: "10.58459/rptel.2026.21039"
source_url: "https://doi.org/10.58459/rptel.2026.21039"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, learning analytics designers, researchers]
foundations: [learning-design]
pedagogy: [experiential-learning, reflection, self-regulated-learning]
technology: [llm, rag]
assessment: [formative-assessment]
sources: ["raw/papers/ishihara-discovering-links-real-world-activities-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [bloom-taxonomy, experiential-learning, feedback, formative-assessment, learning-analytics, learning-design, llm, metacognition, quantitative-research, rag, reflection, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ishihara, Horikoshi and Ogata (2026) asked whether information retrieval built on [[llm|large language models]] can recover which earlier course contents students draw on when they write about real-world activities, the link that [[experiential-learning|experiential learning]] depends on and that [[reflection]] rarely makes explicit. They compared an embedding baseline with three LLM-featured pipelines, a [[rag|retrieval-augmented generation]] reranker, a query-rewriting variant and a full agent, each run with and without lecture body text, and scored outputs against a teacher's labels in a [[quantitative-research|quantitative]] evaluation. LLM-featured pipelines easily beat the baseline, but validity swung with the assignment and the [[learning-design|learning design]] of the course, and supplemental text helped in some configurations while hurting in others. The authors propose the links as a basis for [[formative-assessment|formative]] feedback and [[self-regulated-learning|self-regulated learning]] support, while conceding that retrieval is not yet dependable enough to act on unaided. Their evidence is one course, one teacher and one model, and the scores move too much between weeks to treat the output as a finished teaching signal.

## Key Findings
1. Language model pipelines identified course content relevant to student descriptions far more accurately than embedding similarity alone.
2. Validity depended on the week, since abstract social and emotional concepts were much harder to match than the vocabulary of interface genres.
3. The full agent approach led on the abstract assignment, while the two retrieval-augmented variants led on the interface assignment.
4. Adding lecture body text did not yield the strongest scores and lowered validity for several approaches.
5. Query rewriting by a language model made no clear difference to validity in either assignment.
6. Certain course labels were over-selected, including terms whose general meaning in the model may explain the spurious matches.

## Retrieval stages and why they mattered

Every approach followed the same two-stage pattern of retrieval and ranking. The Embedding baseline matched query vectors to stored course content by cosine similarity and returned up to three results, discarding candidates whose scores fell below 0.1 and marking the page not applicable. Its micro F1-score was 0.29 for Assignment 2 and 0.02 for Assignment 3, so vector proximity alone missed most of the links the teacher had marked.

Adding a GPT-4o reranker changed the picture. The RAG approach reached 0.78 on Assignment 3 without supplemental information, and Query Rewriting RAG reached 0.77. Assignment 2 stayed harder, with 0.59 as the highest score, held by the LLM Agent. The authors attribute the split to how much of the candidate set each ranking stage sees. The retrieval-augmented approaches filter through half of the stored pages before the model chooses, which suits cases where relevance is easy to infer, while the agent weighs the full set and performs better when mentions are subtle. Query rewriting, which compressed each analytical passage into 100 characters of Japanese, added nothing measurable, perhaps because the descriptions were already short.

## What supplemental context adds, or costs

The second question was whether the body text of lecture pages would disambiguate their titles. Overall it did not. The two RAG variants gained from supplemental text on Assignment 2, where concepts were abstract, and lost on Assignment 3, where titles such as WIMP or Gesture Interface already resembled what students described. The agent showed the reverse pattern. The authors point to uneven source material: several lecture pages introduced a concept through an image rather than text, so the amount of supplemental text varied from page to page. They recommend a course content list with equal detail for every entry, covering definitions, effects on human behavior and example interfaces, rather than raw extractions. The wider point concerns label clarity. Abstract wording gives a reranker room to over-detect relevance, since names such as Telepresence or Affective Computing carry general meanings that a model already holds.

## Where the links stop short of learning

A correct link marks that a concept appears, not how deeply a student has acted on it. The authors concede this and tie the output to [[metacognition|metacognitive]] awareness: a dashboard could flag which course contents a cohort cites and which it never touches, then prompt students to compare concepts or find new examples. That is a [[feedback|feedback]] loop, and the paper notes that the depth of application remains unmeasured, pointing to [[bloom-taxonomy|Bloom's taxonomy]] and learner models as the missing interpretive layer. Capturing links over time would give [[learning-analytics|learning analytics]] a record of knowledge application across classroom and field settings, and the authors suggest associating those patterns with performance scores.

## What this means for practice

- **Instructors.** Ask students to describe visible features, their functions and their effects on users, and hand out a course content list whose entries are equally detailed rather than page titles lifted from slides.
- **Instructional designers.** Treat the concept list as a design artifact, with definitions, behavioral effects and examples for each topic, so abstract ideas have concrete anchors.
- **Learning analytics designers.** Keep link-level dashboards advisory: show frequently cited and neglected course contents, and let teachers read the pattern before students see any prompt.
- **Researchers.** Report validity per assignment and per concept difficulty, since the week-level swings here are more informative than one aggregate score.

## Limitations

- The data come from one human interface course in Japan with 41 [[undergraduate-education|undergraduate]] students and assignments averaging under two pages, so longer writing and other subjects remain untested.
- Labels came from a single teacher who also designed the course, assigned page by page with up to three labels each, which limits reliability and granularity.
- Course contents and body texts were not normalized and varied in length and detail.
- Images in the assignments and lecture materials were excluded from both queries and search targets.
- Only GPT-4o was tested, at one temperature setting and without prompt optimization or graph retrieval techniques.

## Citation

Ishihara, M., Horikoshi, I., & Ogata, H. (2026). [Discovering the links between real-world activities and previous course contents: the potential of information retrieval using large language models](https://doi.org/10.58459/rptel.2026.21039). Research and Practice in Technology Enhanced Learning, 21, 039.

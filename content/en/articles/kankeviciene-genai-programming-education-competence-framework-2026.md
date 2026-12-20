---
title: "How generative AI changes programming education: towards an AI-enabled programming competence framework"
created: "2026-12-20T10:03:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Lina Kankevičienė"]
venue: "European Science"
doi: "10.5281/zenodo.21862148"
source_url: "https://doi.org/10.5281/zenodo.21862148"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [cs education]
level: [higher ed]
audience: [instructors, curriculum designers, researchers]
foundations: [ai-literacy, computational-thinking, human-ai-collaboration]
pedagogy: [problem-solving, metacognition]
technology: [generative-ai, llm]
assessment: [academic-integrity]
sources: ["raw/papers/kankeviciene-genai-programming-education-competence-framework-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, assessment, cognitive-offloading, computational-thinking, critical-thinking, cs-education, curriculum-design, ethics, generative-ai, human-ai-collaboration, metacognition, problem-based-learning, prompt-engineering, reflection, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Kankevičienė (2026) asks how [[generative-ai]] has changed the teaching of programming and what competencies an AI-enabled [[curriculum-design|curriculum]] should now build. The article is a conceptual framework paper: a thematic synthesis of 28 studies published between 2023 and 2026, selected from about 100 ScienceDirect records and supplemented from Google Scholar and reference lists. From that literature the author argues that [[cs-education|programming education]] is moving from [[writing-education|writing]] code toward [[human-ai-collaboration|human–AI collaboration]] in which the learner acts as a high-level architect and quality evaluator, and proposes a framework of six complementary domains: programming knowledge, [[prompt-engineering|prompt engineering]], [[critical-thinking|critical evaluation]], debugging and testing, security and [[ethics|ethics]], and [[reflection|reflection]] with [[metacognition|metacognitive regulation]]. The framework is offered as a basis for redesigning curricula and [[assessment|assessment]]. It is not validated: no sample, instrument or outcome data are reported, the domains are derived from a compact recent literature, and the benefits and risks it cites are attributed to other studies rather than tested here.

*This page summarizes a conceptual framework paper. It reports no new data: there is no sample, instrument or experiment, and its empirical claims are cited from other work or asserted. The framework was developed from a thematic synthesis of 28 published studies.*

## Key Findings

1. **The programmer's role is being recast.** AI code generation, the paper argues, moves learners from writing every line toward acting as high-level architects who manage and evaluate technology, so the competence structure taught in courses needs redefining.
2. **Six domains make up the framework.** Programming knowledge, prompt engineering, critical evaluation, debugging and testing, security and ethics, and reflection with metacognitive regulation — presented as mutually reinforcing parts of one iterative cycle rather than a checklist of separate skills.
3. **The benefits claimed fall into four groups.** Round-the-clock personalized explanation, attention freed for design and evaluation, greater motivation and confidence, and faster task completion; the last is where the paper reports its largest figure.
4. **Five risk groups are drawn from the literature.** Cognitive offloading and metacognitive laziness, overreliance on AI assistants, weakened algorithmic thinking and debugging, AI hallucinations and code security, and academic integrity with assessment.
5. **Foundational knowledge is defended rather than displaced.** Because syntax now arrives for free, the paper keeps algorithmic principles, data structures and execution logic as the base on which evaluation depends.
6. **Reflection is the safeguard domain.** Students must be able to say which part of a solution was theirs and which was the AI's, and justify why a solution was chosen.

## How the framework was derived

The paper reports a thematic literature analysis, not an empirical study. It searched for generative artificial intelligence, programming education and programming competence, identified about 100 ScienceDirect articles, and selected 28 published between 2023 and 2026, adding items from Google Scholar and reference lists. Inclusion required work on GenAI or LLMs in programming education; the author coded recurring competence areas, benefits and challenges into themes.

The opening review frames the contrast: before GenAI, beginners struggled with problem formulation and decomposition, which is why [[problem-based-learning]] was widely used, and [[computational-thinking|computational thinking]] — abstraction, decomposition, algorithmic thinking, pattern recognition — was a core capacity. The framework treats these as prerequisites, not obsolete stages.

## The benefits and risks it gathers

Benefits are illustrated with numbers from other studies. AI is credited with round-the-clock availability, voice modes for students with vision impairments, and an "AI safety net" against the blank page; the paper cites a study reporting that over 90% of students felt more excited about coding when using AI. It also cites work reporting that tools such as GitHub Copilot allow tasks to be completed up to 55% faster without losing solution quality, with the greatest gains for less experienced students.

[[cognitive-offloading|Cognitive offloading]] is described as producing an illusion of competence in which students accept AI answers uncritically and cannot explain the solution afterwards. Overreliance makes academic success depend on prompt formulation rather than grasp of the logic, and weakened algorithmic thinking produces the "black box" effect of running code the student cannot explain. Hallucinations and security cover non-existent functions, flawed algorithms and vulnerabilities inherited from public training data. [[academic-integrity|Academic integrity]] covers assessment tools that cannot reliably distinguish AI-generated code, an arms race with detection software, the paper says.

## What holds the framework together

The integrating claim is that the six domains form one loop: the learner states a goal and constraints, checks what comes back against programming knowledge, tests it, and reflects on which contribution was theirs. Debugging shifts from fixing one's own errors to validating generated code under varied conditions, and the security and ethics domain assigns final liability to the programmer even when the code was generated. The paper is candid that the domains "should not be interpreted as isolated skills," and it places critical thinking and responsible AI use with the lecturer, who becomes a mentor rather than a transmitter.

## What this means for practice

- **Instructors.** Add evaluation to every task that allows AI use: ask students to justify a solution and explain code they did not write, because the framework treats that justification, not generation, as the competence.
- **Curriculum designers.** Read the six domains as a coverage checklist for a course sequence. A syllabus that teaches prompting without testing, security or reflection leaves most of the model unassessed.
- **Assessment designers.** Move from grading the final artifact toward artifacts that expose the process — test suites, review notes, and a student account of which decisions were theirs.
- **Faculty developers.** Treat the shift from transmitter to mentor as a role change needing support, since the paper places critical evaluation and responsible AI use with the lecturer, not a separate literacy module.

## Limitations

- The framework has no empirical validation; the paper reports no sample, instrument or outcome data, so the six domains are proposed rather than shown to predict learning.
- The synthesis rests on 28 studies selected from about 100 records, mainly from one database and published in 2023–2026, limiting the evidence behind each domain.
- Benefits and risks are reported as citations rather than appraised; the paper does not report a quality appraisal or a systematic weighing of conflicting findings.
- The domains are named but not leveled: no proficiency progression or scoring rubric is supplied, so the framework cannot yet certify competence.

## Citation

Kankevičienė, L. (2026). [How generative AI changes programming education: towards an AI-enabled programming competence framework](https://doi.org/10.5281/zenodo.21862148). *European Science*.

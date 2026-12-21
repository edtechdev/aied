---
title: "Use of generative AI in database courses: a role-based review"
created: "2026-12-21T11:05:25-05:00"
updated: "2026-12-21T11:05:25-05:00"
published: "2026-04-23"
type: article
authors: ["Oğuz Ak"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1795408"
source_url: "https://doi.org/10.3389/feduc.2026.1795408"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [cs education, information technology]
level: [higher ed, undergraduate, graduate]
audience: [instructors, researchers, curriculum designers]
foundations: [teacher-role]
pedagogy: [self-directed-learning]
technology: [generative-ai, llm]
assessment: [automated-assessment, feedback]
ethics: [privacy, equity-in-ai-education]
institutions: [governance]
sources: ["raw/papers/ak-use-generative-database-courses-role-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, automated-assessment, equity-in-ai-education, feedback, generative-ai, governance, hallucination-risk, human-in-the-loop-ai, llm, meta-analysis-systematic-review, privacy, self-directed-learning, teacher-role]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ak (2026) reviews how [[generative-ai]] and [[llm|large language models]] have been taken up in database courses, sorting the evidence by the instructional role AI plays. Following a [[meta-analysis-systematic-review|PRISMA-guided review]] protocol, the author screened 406 records from Web of Science and Scopus and retained nine empirical studies, then grouped them with a role-based framework from Xu and Ouyang that separates AI as a supplementary assistant, a direct mediator, and a new subject. Most studies treat AI as an optional helper for querying, data generation, solution checking, and error correction, and report gains in performance, efficiency, and time with few ethical concerns. Work on AI as a direct mediator, chiefly [[automated-assessment]] and [[feedback]], shows clear benefits while raising doubts about the accuracy of AI-generated evaluations. One exploratory study placing AI in the [[teacher-role]] of a new subject is the most transformative and the riskiest, with concerns about accuracy and [[equity-in-ai-education]]. Ak concludes that research is at an early stage, and that [[governance]], [[privacy]], and support for [[self-directed-learning]] remain open issues.

*This page summarizes a review. It reports no new primary data: the author synthesizes nine empirical studies into a role-based account of how generative AI is used in database instruction.*

## Key Findings
1. Generative AI is most commonly positioned as a supplementary assistant in database courses, supporting querying, synthetic data generation, solution checking, and error correction.
2. Studies of that role report positive effects on academic performance, instructional efficiency, and time savings, with relatively few ethical or pedagogical concerns.
3. When AI serves as a direct mediator for assessment and feedback, it performs accurately in structured tasks but raises worries about the reliability of AI-generated evaluations.
4. Learners perceive SQL error messages as most helpful when they pinpoint the error, state the problem in clear language, and suggest how to fix it.
5. The one study giving AI the new subject role found tutor-like explanations that were sometimes confidently wrong, alongside equity concerns for learners using weaker models.
6. The review concludes that database-focused research is at an early stage and that more empirical work is needed on mediating and tutor-like uses.

## Sorting AI by instructional role

The analysis uses a framework from Xu and Ouyang separating three ways AI enters instruction: an optional assistant that supports learning without altering the design, a direct mediator in processes such as assessment or feedback, and a new subject that takes on duties held by the instructor. Ak applies this lens to nine studies drawn from a PRISMA-guided screen of 406 records (187 in Web of Science, 219 in Scopus), narrowed to 101 and then to nine after exclusions. Three studies address entity-relationship design, four address SQL querying and assessment, and two touch broader SQL learning or database design theory. Designs span experiments, a quasi-experimental teaching case, a case study, qualitative work, and design-based studies. Five studies fall in the assistant role, three in the mediator role, and one in the new subject role. A blended learning review, by contrast, found direct mediation dominant at 40%, with supplementary assistant at 20% and new subject at 17%.

## What the assistant role achieves, and where risk gathers

In the assistant role, AI adds capability around existing tasks. Ning et al. (2024) reported that generative AI can give more accurate feedback, up to 85%, during query formulation, and that explanation and example-based feedback helped non-experts. Taipalus et al. (2025) found that error position, clear statements of what is wrong, and hints for fixing were perceived as the most effective elements of SQL error messages. Zhang (2025) had students complete entity-relationship and SQL tasks before comparing their work with AI solutions, yielding positive perceptions and enhanced conceptual understanding. Obionwu et al. (2025) used LLMs to generate synthetic SQL interaction data that closely mirrored real student behavior, and Hsueh and Wang (2025) reported that sequential queries improved execution accuracy over an agent-based approach.

The mediator and new subject roles carry the tension. Because database content and assessment criteria are structured, AI-mediated evaluation was found to be mainly accurate: Rahmanian et al. (2025) reported substantial alignment between AI evaluations of entity-relationship diagrams and human grades, with cardinality as a weak point, and Manikani et al. (2025) reported high grading accuracy and dramatically reduced evaluation time with an LLM-powered SQL autograder. Zhan and Chen (2025) embedded ChatGPT in a database management capstone, with improved outcomes for graduate students and greater learner autonomy. Ak nonetheless argues that [[hallucination-risk]] means [[human-in-the-loop-ai|human oversight]] remains necessary, that AI-mediated assessment should not be the sole basis for decisive evaluation, and that only non-personal evaluation data should reach AI systems. The new subject role drew the sharpest warning: Jamil (2025) found that LLMs serving as database design tutors gave detailed explanations alongside confident but sometimes incorrect reasoning, raising equity questions for learners who depend on less capable models. [[academic-integrity]] and data handling stay live concerns across roles.

## What this means for practice
- **Instructors.** Offer AI as an optional assistant for SQL practice and self-checking, and teach students which error-message features actually help.
- **Assessment designers.** Use AI grading of SQL queries and entity-relationship diagrams as a first pass with instructor review, watching for cardinality errors.
- **Institutions.** Keep personal student data out of AI tools and communicate responsible-use expectations to instructors and students.
- **Curriculum designers.** Pilot the new subject role on lower-risk content such as introductory SQL queries before extending it to design theory.

## Limitations
- Only nine studies met inclusion criteria, and most examined the assistant role, so conclusions about the mediator and new subject roles rest on a small base.
- The search covered peer-reviewed journal articles in Web of Science and Scopus only, with no time restriction, in December 2025.
- The report describes no formal quality appraisal and does not pool effect sizes, so effectiveness claims rest on narrative synthesis of heterogeneous designs.
- Screening and analysis were carried out by a single author, and no reliability check on inclusion decisions is reported.

## Citation

Ak, O. (2026). [Use of generative AI in database courses: a role-based review](https://doi.org/10.3389/feduc.2026.1795408). Frontiers in Education, 11, 1795408.

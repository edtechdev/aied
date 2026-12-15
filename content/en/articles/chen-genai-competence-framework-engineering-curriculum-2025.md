---
title: "A GenAI Competence Framework for Engineering Curriculum Enhancement in Higher Education"
created: "2026-11-30T08:08:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Chen, Y.", "Chai, K. K.", "Wijeratne, V.", "Naeem, U.", "Loo, J.", "Zhou, X.", "Lucas, S."]
published: "2025"
venue: "Intelligent Technologies in Education, advanced online publication"
sources: ['raw/papers/chen-genai-competence-framework-engineering-curriculum-2025.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [theoretical analysis]
page_kind: [framework]
level: [higher ed, undergraduate]
audience: [curriculum designers, faculty developers, administrators, instructors, researchers]
discipline: [engineering education]
foundations: [ai-literacy, curriculum-design, theories-and-frameworks]
pedagogy: [bloom-taxonomy, tpack, scaffolding, problem-solving]
technology: [generative-ai, llm, prompt-engineering]
assessment: [assessment, academic-integrity]
institutions: [regulation]
ethics: [ethics, bias-mitigation, privacy]
connected_concepts: [engineering-education, curriculum-design, ai-literacy, tpack, bloom-taxonomy, scaffolding, academic-integrity, ethics]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Chen and colleagues propose, rather than test, a [[curriculum-design|curriculum]] framework for embedding [[generative-ai|generative AI]] competence across an [[undergraduate-education|undergraduate]] [[engineering-education|engineering]] degree. Four elements feed each other: a competence model, staged curriculum integration, an implementation plan, and an evaluation loop. The model is three tiers keyed to [[bloom-taxonomy|Bloom's revised taxonomy]] and threaded with ethical, legal, and regulatory content; integration maps those tiers onto years of study, then sorts every existing module by how much amendment it needs. The contribution is that mapping from a competence statement to a module-level decision. No student outcome is measured anywhere in the paper.

Engineering degrees already teach AI, and that is the difficulty rather than the solution. Machine learning modules sit in the technical core, so adding AI literacy can look like duplication, while the assessments around them can now be largely produced by a chatbot. Existing [[ai-literacy|AI literacy]] frameworks state what graduates should be able to do. They do not supply a route from that statement to a module, a year, and an assignment.

*(Conceptual paper: no primary data. The framework is a design proposal argued from prior work; the studies it cites report other authors' findings, and its own pilot testing is named as future work.)*

## Key Findings

- **GenAI competence is defined in layers, and the model has three tiers pegged to cognitive bands.** Competence means responsible engagement at foundational, technical, and domain-specific levels. Tier 1, foundational literacy (prompt engineering, general applications, training data), aligns with remembering, understanding, and applying; Tier 2, specialized technical proficiency (data analysis, design, fine-tuning), with applying, analyzing, and evaluating; Tier 3, domain-specific problem solving, with analyzing, evaluating, and creating.
- **Ethics, law, and regulation run through every tier rather than sitting in one module.** Tier 1 covers fairness, bias awareness, and privacy basics; Tier 2 applied ethics, bias mitigation through prompt refinement and dataset curation, and privacy-aware implementation; Tier 3 advanced ethical reasoning, bias impact assessment, and privacy by design.
- **Integration is staged by year.** Year one, Awareness, uses AI code assistants on introductory algorithms; years two and three, Application in Context, optimize network designs and communication load; the final years, Mastery and Innovation, target energy-efficient Internet of Things systems.
- **Modules are classified by amendment level, and most need least.** High-level amendments go to AI-focused and skill-based modules, including a new first-year Introduction to AI module for all programs. Medium-level amendments update technical modules, such as generating synthetic data for large-scale simulation. Low-level modules keep their content and change only their assessment.
- **The evidence base is borrowed, and the authors say so.** It builds on a university-level AI literacy framework and DigComp's proficiency levels, and positions itself against teacher-focused frameworks rather than student outcome data. The empirical work it cites is reported as other authors' findings, and it criticizes that literature for leaning on self-report and narrow settings.

## The Bloom alignment carries more weight than the tiers do

The tier descriptions are the load-bearing part: the Bloom alignment turns a list of skills into a sequence. Tier 1 establishes vocabulary and responsible use; Tier 2 moves the same tools into design and analysis; Tier 3 puts them in open problems where the answer is not known. That ordering answers the question committees actually ask — why this content in this year — without requiring agreement on a theory of learning.

The alignment is looser than it looks: applying appears in both Tier 1 and Tier 2, evaluating in both Tier 2 and Tier 3, so the tiers overlap at their edges instead of partitioning the taxonomy. Tier assignment is a judgment about the task a student is given, not a property of the tool, so the same assistant can land in different tiers.

The model's strongest move is refusing to make ethics a separate course. The regulatory content is concrete — anonymization and differential privacy early, data sovereignty and legal compliance later — and attaching it to technical tasks survives a timetable review better than a standalone responsible-AI module, which is where [[ethics|ethics]] becomes a graded engineering competence.

## Amendment level as the unit of curriculum change

The most usable artifact is not the tier model but the classification: after a program review, each module lands in one of three categories that determine the work — rewrite content and upskill staff, add GenAI applications to technical content, or leave content alone and redesign assessment.

High-amendment work does the heavy lifting for Tier 1. One new first-year module carries foundational literacy for every student regardless of department, while advanced modules absorb transformers, self-supervised learning, and diffusion models, and skill modules add prompt engineering and critical evaluation of output to technical documentation and collaborative work.

Low-amendment modules carry the most consequential claim. Their content stays because the underlying knowledge remains necessary, but assessments asking students to solve equations or do routine computation stop being evidence once a tool can do them. The response is to shift the graded object from final output to problem-solving process — the move that runs through the [[assessment|assessment]] literature on [[academic-integrity|academic integrity]], and much harder to execute than to state. The paper specifies the direction and leaves the instrument to departments.

The pedagogical layer is thinner: [[tpack|TPACK]] frames tool choice against instructional strategy and content, and the year-on-year progression is [[scaffolding|scaffolding]] in effect, each tier assuming the one before, but neither TPACK nor the guided personalized learning model offered as a delivery approach is worked through against a specific module.

## The evaluation loop is specified as metrics, not as a test

The fourth element borrows an evaluation matrix and fills four dimensions: student outcomes, educator engagement, curriculum alignment with technology, and institutional and industry relevance. Each dimension carries methods a department can actually run — capstone work, alumni tracer studies, surveys and focus groups, pre- and post-training staff evaluation, and accreditation review.

What is missing is what would make this impact assessment rather than monitoring. There is no baseline of student competence, no comparison cohort, and no threshold that counts as success. Tracer studies and employer feedback measure employment and perception, which labor markets influence as much as curriculum. The annual review by a committee of staff, industry partners, and students is reasonable governance, but it is the body that owns the framework reviewing its own design, with no external check described.

The authors are explicit that pilot testing comes next, so this is not fatal for a proposal, but the loop closes by intention rather than evidence: evaluation feeds revision only if someone defines in advance what a bad result would look like.

## What this means for practice

- **Curriculum designers.** Start from the module inventory, not the competence statement. Sorting modules into high, medium, and low amendment yields a work plan and a cost estimate, and shows where assessment is the real problem.
- **Faculty developers.** Attach staff development to modules that are actually changing. The paper's working-group model puts module organizers in the room with the redesign; pair each tier with an artifact staff already produce, such as a lab brief or marking rubric.
- **Program directors and administrators.** Cost the first-year module before announcing the framework. A new compulsory module displaces something, and the paper concedes institutional financial and technical barriers without sizing them.
- **Instructors in low-amendment modules.** Redesign the assignment, not the syllabus. If the graded object stays the final answer, GenAI changes nothing about what the grade certifies; process evidence requires deciding what is collectable and readable by a marker.
- **Researchers.** Treat the framework as testable claims. The tier progression, and the claim that embedding GenAI in existing modules beats a bolt-on literacy course, are both checkable against student work, and neither has been checked.

## Limitations

- The framework has not been piloted. The paper states that future work will involve pilot testing in selected engineering modules, so nothing here shows that the tiers produce competence or that the redesigns work.
- It is grounded in one national system and one institution: the Quality Assurance Agency engineering benchmark statement, professional accreditation, and a single [[higher-ed|university]]'s AI literacy framework. Tier content is argued from those documents, not derived from a comparison of programs.
- The tiers overlap at their boundaries, since applying and evaluating each appear in two tiers, so placement depends on how a department reads the task rather than on a rule the framework supplies.
- The evaluation design has no baseline, no comparison condition, and no success threshold, which leaves improvement claims unfalsifiable in practice; tracer studies and surveys measure perception and employment, not competence.
- Resource claims are asserted rather than costed. Phased pilots, open-source tools, free educational licenses, and cross-institutional partnerships are plausible, but the paper offers no estimate of staff time, infrastructure, or the displacement cost of a new compulsory module.

## Citation

Chen, Y., Chai, K. K., Wijeratne, V., Naeem, U., Loo, J., Zhou, X., & Lucas, S. (2025). *A GenAI Competence Framework for Engineering Curriculum Enhancement in Higher Education*. *Intelligent Technologies in Education*, advanced online publication.

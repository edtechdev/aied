---
title: "Rethinking the Integration of AI in Higher Education Teaching and Learning"
created: "2026-11-30T08:13:02-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Schofield, L.", "Zhou, X."]
published: "2025"
venue: "Intelligent Technologies in Education, Advanced Online Publication"
sources: ['raw/papers/schofield-rethinking-ai-integration-higher-education-2025.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [theoretical analysis]
page_kind: [framework]
level: [higher ed, undergraduate]
audience: [curriculum designers, instructors, faculty developers, administrators, researchers]
discipline: [business education]
technology: [generative-ai, llm]
assessment: [assessment, authentic-assessment]
methods: []
foundations: [ai-literacy, curriculum-design, teacher-ai-competency, theory-development-aied]
pedagogy: [tpack, pedagogy, active-learning, case-based-learning, learning-theories]
institutions: [institutional-ai-infrastructure]
ethics: [ethics, accessibility, equity-in-ai-education, ai-misuse-learning-harm]
connected_concepts: [ai-literacy, curriculum-design, tpack, pedagogy, assessment, active-learning, institutional-ai-infrastructure, business-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Schofield and Zhou argue that the obstacle to [[ai-literacy|AI literacy]] in non-computer-science degrees is not a shortage of frameworks but the absence of a module-level process that turns them into teaching. They propose a five-step **GenAI Curriculum Alignment Model** (AI-CAM) built on Biggs's [[curriculum-design|constructive alignment]]: define intended learning outcomes, design assessments against them, select AI tools, design teaching activities, then monitor and evaluate. A second-year [[undergraduate-education|undergraduate]] [[business-education|business management]] data analysis module is worked through step by step to show what each stage looks like when the discipline is not computing. The contribution is procedural and deliberately modest: a sequence module organizers with limited [[tpack|technological pedagogical knowledge]] can follow without inventing a [[pedagogy|pedagogy]].

Universities now produce AI guidance at institution and program level, but the decisions that decide whether a student becomes AI-literate are made one level down, in a module's learning outcomes, its assessment tasks, and the tools a class can actually reach. The frameworks most cited for [[curriculum-design|curriculum design]] describe what literacy is or which activities support it; almost none specify the sequence by which a module organizer wires literacy into outcomes, activities and assessment within a disciplinary subject. The authors locate the shortfall in non-computer-science disciplines, where AI skills have concentrated in specialized STEM subjects, leaving educators elsewhere without a model of integration in their own content.

*(Conceptual paper: no primary data.)*

## Key Findings

- **Existing frameworks stop short of the module.** UNESCO's teacher and student competency frameworks, Ng and colleagues' four dimensions of AI literacy, Chan's three-dimension policy framework and the authors' own earlier teaching-and-learning framework each supply definitions, activities or governance, but none offers a structured process aligning literacy with learning outcomes, class activities and assessment tasks together.
- **The binding constraint is pedagogical, not disciplinary.** Drawing on Celik and on Ng and colleagues, the paper argues that educators typically know their subject well and lack the technological pedagogical knowledge to convert [[generative-ai|generative AI]] use into assessed learning.
- **Constructive alignment supplies the structure but not the content.** Aligning intended learning outcomes, teaching and learning activities and assessment tasks is the mechanism the model borrows, yet constructive alignment is silent on what AI literacy consists of, so each step has to name literacy outcomes explicitly rather than leave them implicit in tool use.
- **The model is five steps and intentionally unremarkable.** Defining outcomes, designing assessment, selecting tools, developing activities, and monitoring and evaluating are steps module organizers already recognize, and the authors treat that familiarity as the design feature that makes adoption plausible for staff with limited technical confidence.
- **Monitoring is a step, not an afterthought.** In the illustrative module, student feedback that Copilot was unreliable during daytime hours and sometimes failed to produce data visualizations led the organizer to plan a move to licensed or free alternatives so that [[equity-in-ai-education|equitable access]] would not depend on a tool's uptime or a student's subscription.
- **The framework claims applicability, not effectiveness.** The authors present AI-CAM as a conceptual model illustrated by one module and call for empirical studies of its effectiveness and adaptability, so nothing in the paper establishes that the sequence improves student AI skills.

## The gap the frameworks leave

The literature review sets out a crowded field. Definitions of literacy are well developed, from Ng and colleagues' four dimensions of knowing, using, creating and evaluating with AI to Laupichler and colleagues' account of understanding systems, evaluating outputs, recognizing bias and deciding when to use a tool; both describe a competence rather than a curriculum. Guidance for institutions is similarly mature, from UNESCO's frameworks to Chan's pedagogical, governance and operational dimensions. What the authors find missing is the middle layer, the point at which a definition becomes a set of outcomes a module is assessed against.

Two pieces of cited work sharpen the diagnosis. Southworth and colleagues report that AI literacy is integrated inconsistently across disciplines, with skills concentrated in specialized STEM areas, and Celik and Ng and colleagues identify technological pedagogical knowledge as the recurring deficit: staff who know their content may not know how to make AI use learnable and assessable. The paper adds a third obstacle, resistance rooted in [[academic-integrity|academic integrity]] concerns and in a suspicion that AI subverts learning, which any adoption argument has to answer rather than dismiss.

## The five steps and what each one turns on

The model's order is conventional, and its content is where the work sits. Step one requires the module organizer to write AI use into the intended learning outcomes as a verb with an object and a standard, not as a permitted tool. Step two designs the [[assessment|assessment]] that would show the outcome was met, which in practice means tasks where students justify analytical choices and reflect on their use of the tool, making assessment part of the learning rather than a check on it.

Step three is tool selection, treated as a pedagogical and logistical decision at once: which tool supports the intended outcome, whether every student can access it, what it costs once free credits run out, whether it meets data privacy expectations, and whether it holds up at the class size and prompt volume the module requires. Step four asks staff to reuse [[pedagogy|pedagogies]] they already trust, simulations, flipped classrooms, problem-based learning, case studies, experiential and project work, rather than invent AI-specific ones, with AI content folded into an established structure. Step five closes the loop through student feedback and assessment data, on the reasoning that a model built for fast-changing technology has to include its own revision mechanism.

## One module worked through

The illustration is a second-year BSc Business Management data analysis module whose aim was data analysis, visualization and interpretation; its gap was that students did not understand ethically responsible AI use for those tasks. Three intended learning outcomes carry the integration: use generative AI tools to visualize data, apply them to interpretation and analysis, and demonstrate understanding of the ethical considerations involved. The authors note that these align with program-level outcomes, and that where a program outcome is missing the program director has to add it, placing part of the burden above the module organizer.

The teaching sequence is the most transferable part. Students first analyze and solve cases with their own human-centered reasoning, then use generative AI to produce alternative solutions, then evaluate the generated responses against their own and interrogate why the model arrived at them, iterating over the comparison. The ordering protects independent judgment before exposure to a fluent alternative and turns the tool from an answer source into an object of study. Tool choice followed the same logic: Bricks and Power BI for visualization, with Copilot, Gemini and ChatGPT for analysis and interpretation, chosen for usability, relevance and scalability rather than novelty.

## What this means for practice

- **Curriculum designers.** Write AI literacy into module outcomes as an assessable verb with a standard, and check that the program outcome it depends on exists before the module is designed around it.
- **Instructors.** Sequence the task so students commit their own reasoning before they see the model's, then require a comparison and an explanation of why the output differed; this is what turns tool use into [[active-learning|active learning]] rather than substitution.
- **Faculty developers.** Treat the five steps as a planning checklist for staff who are confident in their subject and hesitant about technology, and spend professional development on writing outcomes and assessment criteria rather than on tool demonstrations.
- **Administrators.** Budget for licensed or free tools before the module runs: access decided by credit limits and uptime becomes an equity problem that curriculum alignment cannot fix, and [[institutional-ai-infrastructure|infrastructure]] is a precondition, not a detail.
- **Researchers.** Test the model against student outcomes and across disciplines other than business, since the paper offers a design argument and one worked example rather than evidence of learning gains.

## Limitations

- The paper is conceptual: AI-CAM has not been evaluated empirically, and the authors themselves call for studies of its effectiveness and adaptability across contexts.
- Constructive alignment imposes a structured, linear relationship between outcomes, activities and assessment, which may fit poorly with a technology that changes faster than a validation cycle; the authors suggest social constructivism as a complementary grounding but do not develop it.
- The focus on the module leaves institutional barriers, resource constraints, policy limits and infrastructure out of the model, even though those conditions decide whether a module organizer can act.
- The worked example and the tool table come from business education, so the framework's applicability to other disciplines is asserted rather than demonstrated.
- The tool list is a snapshot and will date; the authors frame it as a starting point and argue that the goal is durable literacy rather than mastery of named products.
- The model emerged from the authors' own funded projects and case studies, and the module narrative is their account of their own practice, without independent observation.

## Citation

Schofield, L., & Zhou, X. (2025). *Rethinking the Integration of AI in Higher Education Teaching and Learning*. *Intelligent Technologies in Education*, Advanced Online Publication.
---
title: "Bridging the digital divide in bio-manufacturing: construction and validation of an OBE-AI-BT integrated teaching framework using a modified Delphi method"
created: "2026-12-20T19:04:44-05:00"
updated: "2026-12-20T19:04:44-05:00"
published: "2026-06-04"
type: article
authors: ["Xiangui Wang", "Maoyu Zhao", "Yihao Tang", "Huawei Chen", "Huajie Xu", "Ju Guo"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1814782"
source_url: "https://doi.org/10.3389/feduc.2026.1814782"
evidence_context: educational
page_kind: [framework]
research_method: [delphi]
methods: [quantitative-research]
discipline: [engineering education]
level: [undergraduate]
audience: [curriculum designers, instructors, researchers]
foundations: [curriculum-design]
pedagogy: [tpack, scaffolding]
technology: [machine-learning]
assessment: [process-oriented-assessment]
ethics: [digital-divide]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/wang-bridging-digital-divide-bio-manufacturing-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, constructivist, curriculum-design, digital-divide, engineering-education, institutional-ai-infrastructure, machine-learning, process-oriented-assessment, scaffolding, situated-learning, tpack]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Wang et al. (2026) address the [[digital-divide]] that opens when fermentation engineering programs treat biology and computing as separate subjects while industry moves toward data-driven bio-manufacturing. The authors build an outcomes-based teaching framework that integrates AI and biotechnology, then submit it to a two-round modified Delphi process with academic and industry experts. The first round confirmed strong support for the reform while rejecting the depth of mathematical derivation and rating existing hardware as inadequate. In response, the team shifted instruction from algorithm construction to tool-oriented use of [[machine-learning]] libraries, moved delivery to cloud platforms to lower [[institutional-ai-infrastructure|institutional infrastructure]] demands, and added team teaching. The second round produced high expert consensus across target, content, implementation and evaluation layers. The contribution is a program-level [[curriculum-design]] architecture grounded in [[tpack]] and [[scaffolding]], with [[process-oriented-assessment]] built from code review and portfolios. The qualification matters: the study validates expert judgment rather than student learning, so claims about achievement remain open. It is best read as a feasibility case.

## Key Findings
1. Experts agreed that fermentation engineering programs must prepare graduates to work across biology, data science and process control.
2. The first round rejected the level of mathematical derivation in the draft as too demanding for biology-oriented students.
3. Hardware adequacy drew the lowest rating, with panelists warning that reliance on local GPU laboratories could widen inequality between institutions.
4. The revision redefined AI competence as using tools and workflows to solve biological problems rather than constructing algorithms from first principles.
5. Cloud-based notebook platforms replaced local high-performance computing to cut the infrastructure barrier.
6. A Dual-Tutor model pairs academic instructors with industry mentors for the capstone project.
7. The second round reached strong consensus on every framework layer, with improved internal reliability.

## How the framework is built

Three domains supply the logic: outcomes-based education sets the goals, AI supplies the tools, and biotechnology supplies the subject matter. The authors treat the relationship as multiplicative, because AI enters the biological problem-solving process directly.

The target layer converts intelligent bio-manufacturing into student learning outcomes grouped under knowledge, skill and attitude. The content layer uses a Modular Fusion model: three clusters replace a list of topics. Early modules have students visualize prepared fermentation data before writing code; middle modules connect genetic engineering to predictive modeling; the last adds IoT sensors, digital twins and a design-build-test-learn capstone.

The implementation layer is the Dual-Tutor system: an academic tutor protects scientific rigor while an industry mentor supplies real workflows and data. The evaluation layer combines process and outcome evidence. Process assessment accounts for 40% of the grade and covers code clarity, laboratory compliance and teamwork; the remaining 60% rests on project reports, model performance and fermentation results.

## What the Delphi rounds changed

Consensus rules were fixed in advance: a mean above 4.0 counted as approval and a coefficient of variation below 0.25 as high stability. The first round drew 20 experts, 10 academic and 10 industry, with a 100% response rate and an alpha of 0.86.

The scores split cleanly. Industry relevance earned a mean of 4.75 ± 0.44 with CV = 0.09. Mathematical derivation was rejected at 1.60 ± 0.6 (CV = 0.37), and hardware adequacy at 1.55 ± 0.51 (CV = 0.33), which one industry panelist linked to educational inequality. An academic panelist argued that fermentation students need to use AI as a tool, like a microscope, and do not need to build the microscope. Read through [[cognitive-load-theory]], the objection targets unnecessary abstraction rather than biological relevance.

Three revisions followed: replace derivation with parameter tuning and task-oriented Python use; replace local high-performance hardware with cloud platforms such as Google Colab; add team teaching across computer science and fermentation staff. Hardware adequacy was an [[institutional-ai-infrastructure]] problem as much as a curriculum one. In the second round, 18 experts rated the revision. Mean scores for all dimensions exceeded 4.65, the coefficient of variation stayed at or below 0.10, content reached 4.71 and implementation 4.67, and Cronbach's alpha was 0.91.

## What the study adds and where it stands

The paper claims a shift from isolated modules to a program-level architecture. That is also what the panel could judge: consensus speaks to coherence, sequencing and feasibility, not to learning. The authors read the results as support for TPACK in [[engineering-education]], since technological knowledge taught apart from content and pedagogy did not convince the panel. The revised sequence matches [[situated-learning]] and [[constructivist]] accounts, in which students build computational understanding from biological prior knowledge and authentic tasks.

Industry involvement is framed as a strategic necessity because tooling changes faster than course approval cycles. The authors acknowledge, however, that coordinating, recognizing and compensating mentors creates management burdens. The design is deliberately frugal: free cloud notebooks, ready-made models instead of neural network construction, and application before theory.

## What this means for practice

- **Curriculum designers.** Write outcomes backward from graduate capability, then sequence computing so that visualization and tool use come before model building.
- **Instructors.** Teach AI inside the discipline, co-teach with a computing colleague, and use code review so students can explain their scripts.
- **Administrators.** Treat cloud accounts and dual tutoring as line items; asking departments to buy GPU labs is the barrier the panel rejected.
- **Assessment designers.** Combine process evidence such as code clarity and laboratory compliance with outcome evidence such as reports and model performance.
- **Researchers.** Use expert consensus to establish feasibility, then test the framework with a cohort across more than one institution.

## Limitations

- The study collects expert ratings and no student data: learning outcomes, project quality and employment effects remain hypotheses.
- The panel was purposively selected and small, and two industry members withdrew before the second round.
- The design is tied to fermentation engineering and to institutions with cloud access; the authors say adaptation to other bio-related fields is future work.

## Citation

Wang, X., Zhao, M., Tang, Y., Chen, H., Xu, H., & Guo, J. (2026). [Bridging the digital divide in bio-manufacturing: construction and validation of an OBE-AI-BT integrated teaching framework using a modified Delphi method](https://doi.org/10.3389/feduc.2026.1814782). Frontiers in Education, 11, 1814782.

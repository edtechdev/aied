---
title: Research Methods in AIED
created: "2026-08-13T05:48:37-04:00"
updated: "2026-12-31T17:30:59-05:00"
type: concept
foundations: [ai-education]
assessment: [educational-measurement]
research_method: [experiment]
level: [higher ed]
page_kind: [evaluation]
confidence: high
ai_assist:
  - model: meituan/longcat-2.5:free
    role: revision
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-25"
    agent: hermes-agent
  - model: "openai/gpt-6.2"
    role: revision
    date: "2026-12-31"
    agent: "ChatGPT"
connected_faqs: [research-gaps-aied, evaluating-ai-interventions-methods, equity-ethics-pedagogical-safety-research, reporting-interpreting-aied-research, classroom-research-ai-sotl]
methods: [ai-ed-evaluation, benchmark, rct, research-methods-aied]
reviewed_by: [editor]
connected_concepts: [longitudinal-research, interpreting-and-applying-aied-research, ai-ed-evaluation, rct, benchmark, meta-analysis-systematic-review, ai-assisted-educational-research, educational-measurement, assessment-validity, simulation, ai-education, higher-ed, limitations-in-aied-research, learning-gains, theory-development-aied, qualitative-research, quantitative-research, mixed-methods-research, design-based-research, usability-research, self-report-measures, learning-sciences, discourse-analysis]
connected_articles: [ai-methodologies-science-education-research-2026, access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, genai-over-reliance-learning-2026, acceptance-ai-english-tools-2026, hazra-safetutors-pedagogical-safety-2026, zerkouk-comprehensive-review-its-2025, ai-assisted-collaborative-learning-model-dbr, teachbench-llm-teaching-evaluation, ground-truth-reliability-aied, llm-student-simulation-teacher-insights, raise-framework-ai-education-reporting-2026, ai-lms-middle-school-longitudinal, ai-in-the-wild-college, same-ai-different-pathways, tep-aied-model-reporting-2026, t2i-competence-paradox-2026, rismanchian-ai-education-four-decades-aixed-2026, weidlich-chatgpt-effect-search-cause-2025, bartos-ai-learning-meta-meta-analysis-2026, oneill-presumed-effective-meta-analysis-2026, synthetic-educational-data-structural-fidelity-2026, porcaro-ai-grading-benchmark-2026, nouri-ai-research-methodology-students-2026, alsamani-ai-visual-instruction-dyslexia-2026, zawacki-richter-ai-evidence-synthesis-odde-2026, reboucas-de-lira-cognitive-competences-mixai-reflective-portfolios-2026]
contributors: [editor]
---

> **Research methods in AIED** — the set of empirical designs, data-collection strategies, and analytic techniques researchers use to study [[ai-education|AI in education]]: whether and how AI tools support (or harm) learning, and under what conditions. The research spans experimental, survey, qualitative, design-based, computational-benchmark, and review methods. Each has distinct strengths and limitations, and choosing among them involves trade-offs among internal validity (confidence in causal claims), external validity (generalizability), ecological validity (real-world authenticity), and the feasibility of studying fast-moving AI tools.

## Questions to Consider

- Which evidence would persuade you that an AI tutor works: a randomized trial in a controlled setting, or a study inside a real course? The two trade off. If you had to decide whether an [[intelligent-tutoring|AI tutor]] helps learning, which failure would you rather live with: one that cannot attribute cause, or one that does not generalize to your classroom?
- Before you read, can you name the difference between internal, external, and ecological validity? Every design trades these off. How might a study that's rigorously causal still tell you almost nothing useful about a real classroom?
- A benchmark shows an AI scores high on accuracy, but high benchmark accuracy does not entail educational effectiveness. Why might a system that 'passes the test' still fail to help students learn — and what kind of evidence is missing?
- Design-based research iterates on a real intervention but can't attribute gains to a specific mechanism, while an RCT isolates causes but runs in artificial conditions. Given the fast pace of AI change, how long do you think a rigorous RCT remains relevant before the tool it tested is obsolete?
- Delphi expert consensus establishes agreement among experts, not empirical effect. When is it legitimate to build a competency framework from what experts believe, versus from data about what works — and how would you tell the difference in practice?
- Triangulation is the answer: combining benchmark evaluation, experiments, measurement, and qualitative work to judge both whether a tool works and how. Before you read, where in a claim like 'this AI improves learning' would each method be needed to make you confident?

## Introduction

The central tension in AIED research is that the strongest designs for causal inference — randomized experiments — are often the hardest to run with authentic AI tools in real classrooms, while the most authentic settings (field deployments, case studies, log-data analyses) offer weaker causal control. No single method resolves this; the field advances by triangulating across methods, and by being explicit about what kind of claim each design can support. Every method also carries cross-cutting limitations — generalizability, measurement validity, the fast pace of AI change, reproducibility, and weak theory use — that readers must weigh; see [[limitations-in-aied-research|limitations in AIEd research]].

Method, not findings, is the subject. [[learning-sciences|Learning sciences]] is the substantive field these methods serve. The focus is how a study should be designed, measured and reported, while that field covers what is established about how people learn and how learning environments should be designed. It treats design-based and mixed methods as the learning sciences' signature approaches rather than two options among many.

A second framing question is the level of analysis. [[learning-environments-as-systems|Learning environments as systems]] argues that the level a study measures — learner, course, institution, policy — is a theoretical decision with consequences, because effects introduced at one level propagate to the others; a design that measures only the level of introduction can miss the mechanism entirely.

A neighboring strand, [[ai-assisted-educational-research|AI-Assisted Educational Research]], covers AI as an instrument of the field's own work: literature search, screening, review automation, qualitative coding, analysis, and writing. Its scope includes practitioner research such as the scholarship of teaching and learning, and it stays distinct from the empirical designs used to establish whether AI works.

[[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen, and Graulich (2026)]] press the same scrutiny on the field's knowledge production itself, using Chang's (2004) nomic-measurement problem: measuring a quantity requires a law relating it to something observable, yet that law cannot be tested empirically without already knowing the quantity. They argue that AI-derived measurement functions, which emerge from training data and optimization rather than from the researcher, may intensify rather than resolve it. Such functions can look precise yet remain epistemically opaque, so the researcher's role shifts to interpreting and validating computational outputs. Their seven-phase reflective framework (problem framing; instrumentation and measurement; experimentation and evidence-based inference; comparisons and replication; building norms and consensus; implementation and its consequences; and continuous refinement) is offered as an analytical aid, not a validated method, and they argue comparability must extend across student populations rather than the subsets a model serves well.

### Reporting rigor and the TEP-AIED model

The reporting quality of AI-in-education studies is itself a research concern. [[tep-aied-model-reporting-2026|The TEP-AIED model (Hwang, Xie, Wah & Gasevic, 2026)]] offers a structured framework for presenting AI-in-education research with rigor, organizing the essential components of a study report — theory/technology/educational problem framing, design, data, analysis, and results — so that readers and reviewers can assess whether claims are supported and whether the work is reproducible. It responds to the field's chronic weaknesses in reporting (vague tool descriptions, unstated model versions, omitted evaluation details) that the [[limitations-in-aied-research|limitations]] page documents. Reporting frameworks like TEP-AIED sit alongside established reporting checklists (e.g., [[rct|CONSORT]]-style guidance for trials, PRISMA-style guidance for reviews) as part of the field's broader move toward [[educational-measurement|methodological transparency]] and reproducibility.

[[raise-framework-ai-education-reporting-2026|RAISE (Allison, 2026)]] approaches the same problem from the opposite direction — as a checklist rather than a narrative structure. It sets out **30 items across ten thematic domains**: educational justification and theoretical grounding, AI system specification, AI role and interaction, [[accessibility|accessibility]] and cultural fit, setting and participants, human involvement, study design and evaluation, ethics and trustworthiness, transparency and reproducibility, and limitations and implications. An editable version comes with a companion **Ethics and Risk Matrix** covering learner agency, [[equity-in-ai-education|equity]] of access, data [[governance|governance]] and algorithmic transparency. The two frameworks address each other directly: TEP-AIED characterizes RAISE as comprehensive but faults its breadth, arguing that "its breadth and granularity may make it complex and less accessible for routine empirical applications," while RAISE's own framing is that it mandates no method or model and only requires that choices be made visible. Read together they mark the trade-off in this literature: the fuller audit checklist versus the leaner three-dimension narrative. They also converge on the same non-negotiables: name and version the AI system, disclose prompts and interaction design, define treatment and comparison conditions, report ethical review and risk mitigation, and state whether outcomes measure performance, retention, or [[transfer-of-learning|transfer]]. For a study to be adjudicated on those terms, the reporting instrument has to be adopted at design time rather than assembled at manuscript stage, which is the point both frameworks insist on. Historical analysis of the full publication record is itself a methodological choice with transparency obligations. [[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian & Doroudi]] locate each paper in their AI×Ed framework based on author judgment of abstracts and full texts, explicitly acknowledge that this is not a systematic or scalable data-driven categorization, and make their full dataset publicly available as supplementary material for replication.

### Experimental and quasi-experimental designs

An **efficacy study** tests whether an intervention produces its intended learning effect, typically using experimental or quasi-experimental designs that compare outcomes with and without the intervention. Experiments randomly assign learners to conditions (e.g., AI tutor vs. human tutor, or AI-scaffolded vs. unassisted) to estimate causal effects on outcomes like learning gains, [[student-engagement|engagement]], or [[motivation|motivation]]. **Randomized controlled trials** are the gold standard for internal validity. [[access-not-enough-ai-tutoring-2026|A randomized field study of human support plus AI tutoring]] and [[genai-can-harm-teaching-rct-2026|an RCT on generative AI in teaching]] use assignment to isolate causal effects. **Quasi-experimental** designs (pre/post, between-subjects, or matched groups without randomization) are more feasible in intact classrooms but weaker on causal claims.
- **Instrument validation and baseline checks come before the effect estimate.** [[genai-cognitive-scaffold-geometric-reasoning-2026|Davor (2026)]] compared two intact Ghanaian [[secondary-education|senior high school]] classes (86 students, 43 per group) on GenAI as a geometry scaffold, sizing the sample with a G*Power analysis and piloting the Geometry Reasoning and Proof Test to a Spearman-Brown split-half reliability of 0.859 before the study. The groups did not differ significantly at pre-test, and an ANCOVA adjusting for prior performance retained the group effect (F(1, 83) = 50.30, p < .001, partial η² = .377). With no random assignment, the pilot reliability and the baseline-equivalence check are what make the adjusted comparison interpretable.

- **Strengths:** strongest causal inference; clean outcome measurement; supports effect-size estimation and efficacy claims.
- **Limitations:** costly and slow; artificial conditions can reduce ecological validity; fast-changing AI tools make long experiments date quickly; small samples often underpower detection of meaningful effects; [[ethics|ethical]] constraints on withholding potentially helpful tools.
- **Exemplars:** [[access-not-enough-ai-tutoring-2026|Robinson et al., 2026]], [[genai-can-harm-teaching-rct-2026]], [[adaptive-pretesting-retention|Akgun et al. (2026)]], [[agent-voice-accents-k12-group-learning|Ravi et al. (2026)]], [[ai-use-critical-thinking-medical-students-2026|Arshad et al. (2026)]].
- **Preregistration applies to secondary analyses, not only trials.** [[crediting-assisted-work-inflates-mastery-2026|Srivastava (2026)]] ran four [[knowledge-tracing|knowledge tracing]] update rules over identical ASSISTments logs (12,716 students, 985,813 scored events) that differed only in how they score hinted rows, held the confirmatory half sealed until a file containing the registration's URL existed, and reported that all four preregistered predictions held. Crediting any completion predicted later unaided performance barely above a skill-difficulty constant (pooled AUC 0.604 against 0.595) while declaring 93.9% of student–skill pairs mastered against 72.8% under a strict rule. When one log supports several conclusions, fixing the analysis in advance is what makes the comparison credible.
- **Code AI exclusion explicitly.** A no-AI posttest counts as verified exclusion only when the restriction is documented and compliance is checked; a supervised or paper-based test alone does not qualify ([[wei-assisted-performance-unaided-retention-2026|Wei (2026)]]).

### Survey and structural-equation-modeling studies

Cross-sectional surveys measure self-reported attitudes, perceptions, motivation, [[self-efficacy|self-efficacy]], and [[technology-acceptance-model|technology acceptance]], often modeled with regression or structural equation modeling (SEM/PLS-SEM) to test hypothesized relationships and mediators. These dominate the research literature, particularly for acceptance, motivation, and psychological-mechanism questions.

- **Strengths:** large samples; broad, low-cost coverage; can test complex mediational models of psychological mechanisms; feasible for studying attitudes that are hard to observe.
- **Limitations:** cross-sectional data cannot establish causation; common-method/self-report bias; convenience sampling limits generalizability; mediators inferred from covariance, not manipulation.

The instrument itself deserves separate scrutiny. What a questionnaire, interview, or diary can and cannot establish — and the documented gap between what people report and what they do — is gathered on [[self-report-measures|self-report measures]].
- **Exemplars:** [[acceptance-ai-english-tools-2026|Wu et al. (2026)]], [[genai-motivation-engagement-2026|Ahmed et al. (2026)]], [[ai-autonomous-learning-accomplishment-2026|Wang et al. (2026)]], [[genai-over-reliance-learning-2026|Gao et al. (2026)]], [[ai-use-critical-thinking-medical-students-2026|Arshad et al. (2026)]].

### Qualitative methods

Interviews, focus groups, and thematic analysis produce rich, contextual accounts of how students and teachers experience AI tools, the meanings they attach to them, and the tensions and harms that standardized measures miss. [[hazra-safetutors-pedagogical-safety-2026|Research on AI tutor safety]] and [[ai-changing-teaching-workflows|how AI changes teaching workflows]] rely heavily on qualitative evidence. The full treatment is in [[qualitative-research|qualitative research]]: thematic analysis, grounded theory, phenomenology/phenomenography, discourse analysis, observations and ethnography, case studies, and interviews/focus groups, each with [[rubrics|exemplars]].

The same tradition can be stretched across a whole course. In an experiential qualitative study, [[nouri-ai-research-methodology-students-2026|Nouri, Panahi, and Ghalavand (2026)]] collected 138 Experience Registration Forms from 14 Medical Library and Information Science students across a 17-week research-methods course, then ran thematic analysis over the repeated, participant-linked records. Students described AI as a supportive research companion that reduced uncertainty and helped them start proposals, while also reporting fabricated references, diminished independent reasoning and uncertainty about whether permitted use counted as learning support or cheating. The authors read this as a cognitive mediator that introduces epistemological and ethical tension, and argue research-methodology education needs explicit [[critical-ai-literacy|critical-AI-literacy]] guidance rather than tool access alone.

- **Strengths:** deep ecological and conceptual insight; surfaces unexpected phenomena, risks, and mechanisms; essential for theory-building and for studying contested constructs like [[trust|trust]], [[agency|autonomy]], and authorship.
- **Limitations:** limited generalizability; interpretive and researcher-dependent; small samples; weaker support for causal claims; findings can be hard to synthesize across studies.
- **Exemplars:** [[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]], [[ai-changing-teaching-workflows|Ler (2026)]], [[scaffolding-critical-engagement-genai-minority-students|Wang et al., 2026]].

### Mixed-methods designs

Mixed-methods studies combine quantitative and qualitative strands — often sequentially (e.g., QUAL→QUAN→qual) — so that qualitative data explains or contextualizes quantitative findings. [[genai-over-reliance-learning-2026|A mixed-method study of GenAI and sustainable learning]] pairs three-wave surveys with educator interviews; [[t2i-competence-paradox-2026|the competence-paradox study]] uses instructor focus groups, a student survey, and follow-up interviews.

- **Strengths:** triangulation increases confidence; quantitative breadth plus qualitative depth; can explain unexpected results and bridge mechanism and magnitude.
- **Limitations:** complex, resource-intensive, and methodologically demanding; integration can be shallow if not carefully designed; still inherits the weaknesses of each strand (e.g., self-report).
- **Exemplars:** [[genai-over-reliance-learning-2026|Gao et al. (2026)]], [[t2i-competence-paradox-2026|Liu et al., 2026]], [[same-ai-different-pathways|Shen (2026)]], [[fouad-bentley-trust-utility-gap-physics-2026|Fouad et al. (2026)]].

### Design-based research (DBR)

DBR iteratively designs, implements, and refines an educational intervention in authentic contexts, cycling between theory, design, and real-world practice. It is a common approach for developing AI learning environments and [[pedagogy|pedagogical]] models. See the dedicated [[design-based-research|design-based research]] concept page for the full DBR cycle, exemplars, and its strengths/limitations. A canonical AIEd example is the AI-Assisted [[collaborative-learning|Collaborative Learning]] model study ([[ai-assisted-collaborative-learning-model-dbr|Putra et al.]]), which ran a four-phase DBR cycle — needs analysis, model design, eight-week classroom implementation, and model refinement — iterating on a four-stage learning cycle (problem identification → AI-assisted collaborative inquiry → collaborative [[problem-solving|problem-solving]] → reflection and presentation). Other exemplars develop [[ai-literacy|AI literacy]] [[teacher-education|teacher training]] ([[genai-literacy-training-teacher-education-dbr-2026|Le et al., 2026]]) and [[generative-ai|GenAI]] [[scaffolding|scaffolding]] for [[critical-thinking|critical thinking]] ([[critical-thinking-genai-scaffolding|Vendrell et al. (2026)]]).

- **Strengths:** high ecological validity and practical relevance; produces both usable artifacts and theory; responsive to the complexity of real classrooms and evolving AI tools; well-suited to developing a model and refining it based on authentic implementation evidence.
- **Limitations:** weak internal validity (few/no control groups); findings are context-bound and hard to generalize; long timelines; difficult to isolate which design element caused an outcome — DBR demonstrates feasibility and improvement but cannot attribute learning gains to a specific mechanism.
- **Exemplars:** [[ai-assisted-collaborative-learning-model-dbr|Putra et al. (2026)]], [[genai-literacy-training-teacher-education-dbr-2026|Le et al., 2026]], [[critical-thinking-genai-scaffolding|Vendrell et al. (2026)]], [[human-centered-ai-teacher-educators-2026|Baran et al. (2026)]].

DBR trades the causal control of [[rct|experiments]] for ecological authenticity and iterative refinement: it is the right tool for "how do we design this AI learning environment to work in practice?" questions, and its evidence is strongest as proof-of-concept and design guidance rather than causal efficacy. Reading DBR learning gains requires the same [[limitations-in-aied-research|caution]] as other designs — without an unassisted, controlled outcome measure, gains can reflect the same AI-inflated-performance confound documented under [[learning-gains|learning gains]].

### Systematic reviews and meta-analyses

Reviews synthesize the evidence base rather than running a new experiment. Systematic and scoping reviews apply a transparent protocol to search, screen, appraise, and synthesize a body of studies; meta-analyses additionally pool effect sizes across studies to produce a weighted summary estimate and test moderators. [[zerkouk-comprehensive-review-its-2025|A comprehensive ITS review]] and [[genai-higher-education-systematic-review-2026|a systematic review of GenAI in higher education]] exemplify the approach.

- **Strengths:** efficient synthesis of a large, fragmented literature; meta-analysis yields pooled effect estimates and detects moderators; essential for evidence-based practice and identifying gaps.
- **Limitations:** depend on the quality of included studies (garbage-in/garbage-out); publication bias; heterogeneous methods and outcome measures make synthesis hard; rapidly aging given the speed of AI change.
- Google Scholar's relevance rankings are dynamic, so a PRISMA search that includes it cannot be fully reproduced from the query alone ([[ai-mathematics-education-prisma-review-2026|Omirzakova and Tileubay (2026)]]).

- **Meta-research caveat (2026):** critiques of the AIED synthesis base show that many early meta-analyses are undermined by construct incoherence, unresolved heterogeneity, unaddressed dependence among effect sizes, and invalid publication-bias assessment — inflating headline AI effect sizes (see [[bartos-ai-learning-meta-meta-analysis-2026|Bartoš et al. (2026)]], [[oneill-presumed-effective-meta-analysis-2026]], and [[weidlich-chatgpt-effect-search-cause-2025|Weidlich et al. (2025)]]). Treat pooled AIED effect sizes as upper bounds.
- **Exemplars:** [[zerkouk-comprehensive-review-its-2025|Zerkouk et al. (2025)]], [[genai-higher-education-systematic-review-2026|Rathnayake, 2026]], [[chatgpt-critical-creative-thinking-review|Li et al. (2026)]], [[zerkouk-comprehensive-review-its-2025|Zerkouk et al. (2025)]], [[agentic-ai-education-scoping-review|Wang et al. (2026)]].

See the dedicated [[meta-analysis-systematic-review|systematic review]] concept page for a fuller treatment of systematic review and meta-analysis in AI in education — including their relationship to primary designs, PRISMA reporting, and their strengths and limitations.

### Computational and benchmark evaluation

Computational evaluation assesses [[ai-technologies|AI systems]] directly — against benchmarks, ground-truth labels, or human judgments — rather than studying human learners. This includes [[benchmark|benchmarks]], [[llm|LLM]]-as-judge approaches. This is the closest method to [[ai-ed-evaluation|AI ed evaluation]] (see the distinction below).

- **Strengths:** fast, scalable, reproducible; enables head-to-head comparison of models and system versions; essential for system development and quality assurance.
- **Limitations:** measures system output, not learning — high benchmark accuracy does not entail educational effectiveness; ground-truth and rubric quality are themselves contested; can miss pedagogical quality that humans perceive. [[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian & Doroudi]] argue that LLMs' natural-language flexibility makes purely technical metrics insufficient, requiring human-inspired evaluation approaches — [[simulating-students|simulated students]], AI-[[teacher-role|teacher]] tests, and behavioral-science analyses previously reserved for human subjects — to judge learning-relevant quality, and that studying LLMs cautiously can generate insight into human learning.
- **Disjoint participants, not random splits, prevent leakage in detector evaluation.** [[detecting-gpt-assisted-writing-stylometric-2026|Kumar et al. (2026)]] built a stylometric [[ai-detection|detector]] from 90 writers who each produced one unaided and one paraphrased sample, keeping every window from a participant in a single fold so author style could not leak across the split and holding 18 people out entirely. The random forest reached ROC-AUC 0.870 with F1 0.842, but flagged 4 of 18 independently authored documents as GPT-assisted (22.2%); the authors treat that false-positive rate as the deployment-relevant result and frame the model as decision support rather than an automated misconduct screen.
- **Exemplars:** [[teachbench-llm-teaching-evaluation|Li et al. (2026)]], [[jeon-isd-agent-bench-2026|Jeon et al., 2026]], [[ground-truth-reliability-aied|Thomas et al. (2026)]], [[cong-confidence-asag-2026|Cong et al., 2026]], [[drawedumath-vlm-struggling-students-2026|Lucy et al., 2026]].
- **Reporting standards for automated pipelines, and audited benchmarks.** Two 2026 papers extend methodological accountability beyond the study itself. PRISMA-LLM maps 888 review-automation papers and 14,726 annotations, finding that 38.0% of software or product papers reported no evaluation against 9.3% of LLM papers and that 52% of positive-only LLM evaluations left a high-bar concern unmet, and proposes reporting that identifies where in the review workflow automation acted ([[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta et al., 2026]]). An expert re-grading audit of six [[physics-education|physics]] benchmarks shows the same problem at the instrument level: of 250 audited rejections only 12 (4.80%) were genuine model errors, while 143 were item defects and 95 grader errors ([[frontier-models-physics-benchmark-audit-2026|Ansari et al., 2026]]). Both argue that computational evaluations need an audited error budget before their results are read as findings about learners or models.
- **Build the human-agreement check into detector development, not after it.** [[baker-taylorizable-process-textual-detector-development-2026|Baker and colleagues (2026)]] set out a seven-step process for textual detectors of cognitive constructs — dataset selection, construct definition, codebook drafting, human inter-rater checking, category refinement, detector building, and application — so reliability on human-coded labels precedes any [[llm|LLM]]-as-judge deployment. It requires chance-corrected agreement metrics (Cohen's or Fleiss's κ, Krippendorff's α), student-level cross-validation, and subgroup error analysis as minimum standards, and argues that mismeasurement becomes a source of harm once such [[educational-nlp|detectors]] sit inside deployed platforms.

### Other designs: longitudinal, case, and simulation studies

Beyond the major families, researchers also use **[[longitudinal-research|longitudinal]]** designs that track learners over time ([[ai-lms-middle-school-longitudinal|a longitudinal LMS study]]), **case and in-the-wild** studies of authentic usage ([[ai-in-the-wild-college|large-scale analysis of real student interactions]]), and **simulation** studies in which LLMs stand in for students or patients ([[llm-student-simulation-teacher-insights|LLMs as simulated learners]], [[simulation|simulation]]). These trade breadth or control for realism and for access to phenomena that are otherwise hard to observe.

Single-case experimental designs establish a functional relation without a large sample by staggering introduction of an intervention across participants until each baseline is stable. In a multiple-probe study of three fourth-grade readers with dyslexia, AI-generated narrative illustrations coincided with a rise from near-zero to the 80% mastery criterion ([[alsamani-ai-visual-instruction-dyslexia-2026|Alsamani and Alsamiri, 2026]]).

### Expert-consensus methods: the Delphi technique

The Delphi method is a structured technique for establishing **expert consensus** on a question where the answer is not yet known empirically — most often used to develop frameworks, competency lists, and definitions that practitioners and researchers can agree on. In a Delphi study, a panel of experts responds to successive rounds of questionnaires; after each round, an anonymized summary of the group's responses is fed back, and experts revise their answers until the group converges on agreement (typically defined by a pre-set threshold, e.g., 75%). It is a way to build construct validity and professional consensus through iterative, anonymized consultation rather than a single survey or vote.

- **Strengths:** produces consensus from a diverse expert panel without in-person group pressures (anonymity reduces dominance effects); well-suited to defining constructs, competencies, and frameworks when no validated measure exists; iterative rounds let experts refine and converge; feasible where full experiments or large samples are impractical.
- **Limitations:** consensus reflects expert judgment, not empirical evidence — it establishes agreement, not effect; results depend on panel composition and the (subjective) consensus threshold; can be slow across multiple rounds; a single panel's judgment may not generalize.
- **Exemplars:** [[the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl|the SAIL framework study]] (three rounds, 17 experts, refining AI-literacy competency levels), [[hcap-human-centric-ai-pedagogy-framework-2026|the HCAP framework study]] (three rounds, 30 teachers, defining 25 AI-teacher competencies), [[ai-literacy-heptagon-2026|the AI Literacy Heptagon]] (which used expert input/consensus alongside a PRISMA-guided review), and.

Delphi is often combined with other methods — for example, expert consensus can be used to validate a framework (as in SAIL and HCAP) that is then tested or implemented via design-based research or survey studies. It sits alongside qualitative and expert-judgment approaches and contributes to the [[educational-measurement|validity]] of framework-based instruments.

### Research vs. evaluation: connections and distinctions

Research and evaluation are closely related but distinct. **Research** asks generalizable questions about how AI affects learning — "does scaffolding improve learning outcomes?" — and aims to build theory and evidence that transfers beyond the specific study. **Evaluation** (see [[ai-ed-evaluation|AI ed evaluation]]) assesses whether a *specific* AI tool or system works — is accurate, reliable, pedagogically sound, and fit for purpose — against benchmarks, rubrics, or [[stakeholders|stakeholder]]-defined criteria. Research emphasizes internal validity and generalization; evaluation emphasizes system quality and local decision-making.

The boundaries blur: benchmark studies are evaluation that can feed research, and evaluation instruments (rubrics, ground-truth sets, validity frameworks) depend on the [[educational-measurement|educational measurement]] and [[assessment-validity|assessment validity]] concerns that research clarifies. Conversely, research findings on what supports learning should inform how AI tools are [[ai-ed-evaluation|evaluated]]. The two are complementary: computational and benchmark evaluation ([[benchmark|benchmark]], [[ai-ed-evaluation|AI ed evaluation]]) tells us whether an AI system is technically sound, while efficacy and survey research ([[rct]]) tells us whether it helps people learn.

### Choosing among methods

Method choice follows the research question. Causal-effect questions favor experiments ([[rct]]); mechanism and perception questions favor surveys and qualitative work; system-quality questions favor computational evaluation ([[benchmark|benchmark]], [[ai-ed-evaluation|AI ed evaluation]]); synthesis questions favor reviews and meta-analyses; design questions favor DBR; and questions about what experts agree a construct, competency, or framework should contain favor expert-consensus methods like the Delphi technique. Given the field's heterogeneity and the speed of AI change, the literature reflects a deliberate move toward triangulation — combining computational evaluation with efficacy, qualitative, and expert-consensus evidence to judge both whether a tool works and whether it helps learning.

Equally important is reading any single study with awareness of the **cross-cutting limitations** that affect AIED research as a whole — methodological constraints, the fast pace of AI change versus slow publication, reproducibility and FAIR-practice gaps, reliance on proprietary tools, and weak or uncritical theory use. See [[limitations-in-aied-research|limitations in AIEd research]].

Zawacki-Richter et al. (2026) offer five principles for AI-augmented evidence synthesis: criteria before automation, transparent division of labor, systematic validation, researcher epistemic responsibility and reproducible audit trails; the framework turns AI-assisted reviewing into a set of documented human–AI decisions rather than a black-box output ([[zawacki-richter-ai-evidence-synthesis-odde-2026|Zawacki-Richter et al., 2026]]).

Rebouças de Lira et al. (2026) analyzed 22 reflective portfolios from six researchers using the MIXAI workflow and found that analytical, abstract and integrative thinking were activated differently during GenAI-supported qualitative analysis ([[reboucas-de-lira-cognitive-competences-mixai-reflective-portfolios-2026|Lira et al., 2026]]).

## Contrasting the major research traditions

The three major research traditions — [[quantitative-research|quantitative]], [[qualitative-research|qualitative]], and experimental — differ fundamentally in what they can claim, what they sacrifice, and when each is appropriate. Understanding these contrasts is essential for both designing and reading AI-in-education research.

### What each tradition establishes

| Dimension | Quantitative / survey | Qualitative | Experimental |
|---|---|---|---|
| Core question | How much? How related? | What does it mean? How is it experienced? | Does X cause Y? |
| Primary data | Numbers, scales, self-report | Words, observations, artifacts | Outcome measures across assigned conditions |
| Inference target | Patterns, correlations, mediation | Meaning, mechanisms, categories | Causal effects |
| Internal validity | Weak (correlational) | Weak (no control) | Strong (random assignment) |
| External validity | Strong (large samples) | Limited (small, context-bound) | Moderate (controlled conditions) |
| Ecological validity | Moderate | High | Lower (artificial conditions) |

- **[[quantitative-research|Quantitative research]]** measures and models relationships among variables — surveys, SEM/PLS-SEM, measurement, longitudinal tracking. It provides breadth, precision, and generalizability but cannot establish causation from cross-sectional data and inherits [[educational-measurement|measurement]] limitations (including self-report bias).
- **[[qualitative-research|Qualitative research]]** interprets meaning and experience — interviews, focus groups, thematic analysis, grounded theory, phenomenography, [[discourse-analysis|discourse analysis]], observation/ethnography, case studies. It provides depth, mechanism, and theory-building (see [[theory-development-aied|theory development]]) but limited generalizability and weak causal support.
[[discourse-analysis|Discourse analysis]] spans public and policy framing studies as well as coded classroom talk, and each strand carries different validity standards.

- **Experimental and quasi-experimental designs** (see [[rct]]) estimate causal effects via random assignment or matched comparison — the gold standard for internal validity, at the cost of cost, speed, and ecological validity.

### The measurement and mixed-methods links

Quantitative work depends on [[educational-measurement|educational measurement]] — reliable, valid instruments for the constructs being studied. Qualitative work reveals the mechanisms and meanings those instruments may miss. **Experimental** work estimates whether an intervention *causes* the outcomes the instruments measure. The three are complementary layers: instruments quantify constructs, experiments establish causality, and qualitative work explains the *how and why* behind the numbers.

[[mixed-methods-research|Mixed-methods designs]] intentionally combine quantitative and qualitative strands so their strengths offset each other's weaknesses — quantitative breadth plus qualitative depth, with triangulation increasing confidence.

### Usability and HCI research

A distinct methodological strand — [[usability-research|usability and HCI research]] — evaluates how users interact with an AI system: its usability, usefulness, learnability, and user experience, using think-aloud protocols, structured user studies, interviews, and observation. It is the closest to [[ai-ed-evaluation|AI ed evaluation]] and answers a *prerequisite* question: even a pedagogically sound tool fails if it is unusable. Usability research shares data-collection methods with qualitative research but aims at evaluating an artifact rather than interpreting meaning.

### Benefits and limitations across traditions

- **Quantitative/survey:** benefits — large samples, broad coverage, tests complex mediators, efficient. Limitations — no causation, self-report bias, convenience sampling, instruments may measure the wrong construct.
- **Qualitative:** benefits — deep insight, surfaces unexpected phenomena and harms, essential for theory-building, centers under-represented voices. Limitations — limited generalizability, researcher dependence, small samples, weak causal support, hard to synthesize.
- **Experimental:** benefits — strongest causal inference, clean outcome measurement, effect-size estimation. Limitations — costly/slow, artificial conditions, fast-changing AI dates results, underpowered small samples, ethical constraints.
- **Mixed-methods:** benefits — triangulation, breadth + depth, explains unexpected results. Limitations — complex, resource-intensive, integration can be shallow, inherits each strand's weaknesses.
- **Usability/HCI:** benefits — identifies adoption barriers, actionable design guidance, fast and cheap. Limitations — does not establish learning effects, small samples, self-report satisfaction can mislead.

In practice, AI-in-education research rarely falls cleanly into one tradition. The strongest evidence triangulates: a computational or usability evaluation establishes that a system works, an experiment establishes that it causes learning, quantitative instruments measure the constructs, and qualitative work reveals the mechanisms and meanings — together answering both *whether* a tool helps learning and *how and why*.

[[bulut-technology-supported-formative-assessment-2026|Bulut (2026)]] adds a bibliometric strand that sits apart from these four: mapping 407 records by co-word and co-authorship network to trace a field's conceptual development. The author is explicit that the SWOT reading built on top of it is an interpretive device rather than an independent analytical technique, which marks the boundary between synthesis and analysis in this tradition.

Topic modeling extends that bibliometric strand to the whole corpus and adds a time axis. A ten-topic LDA fitted to 5,821 abstracts published between 2016 and 2025 assigns each abstract to its highest-probability topic, then reads change from year-by-year shares of that single static fit. The design carries limits the data do not. A topic's falling share registers reclassification as readily as reduced activity, because an abstract moves between neighbouring labels on small vocabulary differences, and the ten labels were read off the model by the author, with no second coder and no reported coherence value. Unlike a [[meta-analysis-systematic-review|systematic review]], nothing screens or appraises the abstracts ([[askarnia-aied-topic-modeling-2026|Askarnia, 2026]]).

- **"A statistic can be trusted once it is computed."** The benchmark checks the check first. Every probe and every verdict except six named sets of statistics was run on simulated graders with a planted effect and without one, and a measure whose check did not find the planted effect was reported as unmeasured rather than as a result. Its reports are generated from their own markdown and code, so every printed number links to the file and field it came from and is recomputed at build. [[porcaro-ai-grading-benchmark-2026|A Verdict is a design decision that can be tested]] before any real result is read.

## Implications for Practice

Researchers can adopt a reporting framework such as TEP-AIED or RAISE at design time, naming the system version, prompts, and comparison conditions, and stating whether outcomes measure performance, retention, or transfer.

Researchers can document any AI exclusion rule and verify compliance before treating a no-AI posttest as a measure of unaided performance.

Researchers can preregister the analysis when one dataset supports several defensible conclusions, since the scoring rule chosen changes who counts as mastered.

Program leaders can use a pooled AIED estimate as a ceiling for what a local gain might reach, not as a forecast, given the construct and heterogeneity critiques of the synthesis literature.

Program leaders can ask for learning-outcome evidence rather than benchmark accuracy before adopting a tool, because a high score describes task performance under the benchmark's conditions.

Researchers can pilot instrument reliability, check baseline equivalence, and report a power estimate before running a quasi-experimental comparison in intact classes.

## Common Misconceptions

**"High benchmark accuracy shows educational effectiveness."** It does not, and the gap is the field's central measurement problem: a system can score high on accuracy while producing no learning, because benchmark accuracy measures task performance under the conditions the benchmark set. Educational effectiveness requires a learner outcome under conditions the technology does not control.

**"One research tradition is methodologically superior."** The traditions trade one limitation for another by construction. Design-based research iterates on a real intervention but cannot attribute gains to a specific mechanism, while an [[rct|RCT]] isolates causes but runs in artificial conditions. Choosing between them is choosing which claim you can make, not which method is better.

**"A lenient measurement rule is a minor methodological choice."** It changes the finding. Crediting any completion predicted later unaided performance **barely above a skill-difficulty constant (pooled AUC 0.604 against 0.595)** while declaring **93.9% of student-skill pairs mastered against 72.8%** under a strict rule. The rule produced a 21-point difference in who was declared ready and almost no predictive improvement to show for it.

**"Statistical significance settles whether an intervention worked."** It settles whether an effect was detectable. Whether it was a *learning* effect depends on the outcome measure, the comparison and the conditions under which it was taken — which is why design and reporting choices carry as much weight as the analysis.

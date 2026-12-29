---
connected_resources: [vibes-diy, vibe-coding-center, agentic-builds, vibe-coded-classroom-examples]
title: Vibe Coding
created: "2026-09-08T01:30:00-04:00"
updated: "2026-12-29T06:59:10-05:00"
type: concept
foundations: [agentic-ai, ai-literacy, computational-thinking, human-ai-collaboration, teacher-role]
technology: [generative-ai, llm, prompt-engineering]
audience: [instructors, curriculum designers, researchers, software developers]
level: [higher ed, k 12]
confidence: high
discipline: [cs education, writing education]
ai_assist:
  - model: openai/gpt-6
    role: revision
    date: "2026-12-10"
    agent: codex
  - model: deepseek/deepseek-v4.1-flash-1017
    role: link classification
    date: "2026-11-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-29"
    agent: hermes-agent
reviewed_by: [editor]
connected_concepts: [generative-ai, llm, prompt-engineering, cs-education, computational-thinking, writing-education, agentic-ai, human-ai-collaboration, ai-literacy, teacher-role, cognitive-offloading]
connected_articles: [vibe-coding-writing-cs-achievement-2026, gaide-vibe-coding-k12-teachers, vibe-coding-programming-process-visualizer, caee-vibe-coding-simulation-development-engineering-education-2026, prompt-problems-nl-programming-mistakes, reshaping-cs-education-genai, zimmer-ai-intrapreneurship-faculty-innovation-2026, vibe-coding-design-diversity-2026, ho-invariant-core-faculty-development-2027, lin-teacher-vibe-coding-uncertainty-2026, parlant-teachers-as-makers-genai-2026, code-to-learn-genai-artifact-construction-2026, tian-vibe-coding-scoping-review-2026, motin-ai-tools-software-engineering-2026]
---

> **Vibe coding** — building software by iteratively prompting a [[llm|large language model]] and judging the resulting behavior, without directly reading or editing the underlying source code. Popularized by Andrej Karpathy in 2025 as the workflow where one "forgets the code even exists," vibe coding is the LLM-native realization of natural-language programming and end-user development — framings now treated as synonyms — in which prose becomes the primary programming interface.

## Questions to Consider

- Karpathy's original framing said you should "forget the code even exists." Before you read further, ask yourself: is not seeing the code a feature (it lowers barriers) or a risk (you cannot verify or fix what you cannot see)? What does the answer imply for who should be allowed to vibe-code?
- Research on who succeeds at vibe coding found that traditional [[cs-education|computer-science achievement]] still predicts success even when the user never touches code. If that surprises you, what hidden skill might CS training be building that prose alone does not capture?
- The same study found writing skill predicts vibe-coding performance largely *because* it produces higher-quality prompts. If prompting is really the bottleneck, is the right fix to [[prompt-engineering|teach people to prompt better]] — or to redesign tools so they demand less prose skill?
- Vibe coding is often celebrated as making "anyone" a developer. But if writing skill and CS knowledge both shape outcomes, does vibe coding widen access to building software or merely relocate the skill barrier from code to prose?
- Some developers distinguish "pure" vibe coding (never reading code) from AI-assisted coding where you review and edit what the model wrote. Where do you think genuine learning — versus [[cognitive-offloading|over-reliance]] — is more likely to happen, and why?

## Introduction

Vibe coding describes an interaction style enabled by LLM-integrated development platforms (Replit, Lovable, Cursor, and others): the user specifies a program in natural language, the model generates a working system, and the user iterates based on observed behavior rather than by editing source. The term was coined by OpenAI co-founder Andrej Karpathy in February 2025 to capture the experience of relying on the model to such an extent that "the code" fades from awareness. Vibe coding sits at the convergence of several strands: it is [[generative-ai|generative AI]] applied to [[cs-education|programming]], an extreme form of [[prompt-engineering|prompt-driven]] work, a concrete instance of [[human-ai-collaboration|human AI collaboration]], and the clearest route yet to [[teacher-role|non-programmers]] and end users building their own software (end-user development).

It also has deep roots. The idea of programming in ordinary language long predates LLMs — from COBOL's aspiration to be "an English-language programming system for non-professional programmers," through Donald Knuth's literate programming, to research on natural-language programming with constrained subsets of English. Only with LLMs did it become feasible to map genuinely conversational, underspecified instructions to runnable code. Vibe coding is the particular variant in which the user deliberately does not inspect or edit the generated source, relying entirely on iterative prompting and behavioral evaluation.

## Defining the construct: "pure" vs. code-visible vibe coding

The definition of vibe coding is still in flux. Some use the term broadly to mean any AI-guided programming; others insist it refers strictly to "building software with an LLM without reviewing the code it writes." Google Cloud distinguishes a "pure" no-code version (consistent with Karpathy's definition) from a version where the user understands and refines the generated code. This distinction matters for [[research-methods-aied|research]]: a controlled study of vibe-coding proficiency requires a well-defined construct. The CHI 2026 study of predictors of vibe-coding proficiency deliberately targeted the "pure," no-code variant — participants could not view or edit the generated source, so measured performance reflected the ability to specify, refine, and debug behavior through prose and observed output alone (see [[vibe-coding-writing-cs-achievement-2026|Thorgeirsson et al.]]).

## Who succeeds at vibe coding: evidence

A preregistered cross-sectional study (N = 100 tertiary students) provides the first controlled, participant-level evidence on which skills predict vibe-coding success. Both [[writing-education|written-communication proficiency]] (r = .29) and computer-science achievement (r = .39) significantly predicted performance on expert-vetted, GUI-oriented vibe-coding tasks, with CS achievement remaining significant after controlling for domain-general cognitive skills (partial r = .281). In a joint model CS achievement contributed roughly twice the unique variance of writing skill, but both added independent predictive value. Critically, human-graded prompt quality mediated the writing→performance link, giving response-process evidence that clear prose operates by producing better prompts. Because the environment hid the source code, CS knowledge could only help indirectly (through problem decomposition, algorithmic thinking, and mental models of control flow) — so the authors argue their CS estimate is a *lower bound* for AI-assisted programming in which users may also edit code directly ([[vibe-coding-writing-cs-achievement-2026|Thorgeirsson et al., 2026]]).

A PRISMA-guided scoping review by Tian (2026) synthesized 37 studies and found the evidence base recent and narrow: only 13 used the term vibe coding, 33 appeared in 2025 or 2026, and 24 involved undergraduates ([[tian-vibe-coding-scoping-review-2026|Tian, 2026]]). Students commonly relied on debugging-oriented prompts, common-case testing, and short edit-run cycles, while exploratory, specification-rich, and evaluative interaction was associated with stronger performance; the review calls for planning hints, adaptive scaffolding, dual-mode assignments, and process-visible assessment.

Industry observers in a Finnish bachelor's thesis described a similar gap from the hiring side. Across 23 survey responses and five interviews, respondents said junior developers often paste errors into AI before debugging, struggle to explain architecture, and submit bloated changes ([[motin-ai-tools-software-engineering-2026|Motin, 2026]]). The thesis is a small, non-peer-reviewed sample of perceptions, but it adds a workplace account of skill erosion and a curriculum recommendation: teach manual coding and debugging before agentic workflows.

## Vibe coding as end-user development and teacher tooling

A major promise of vibe coding is that it lets non-programmers — including [[teacher-role|teachers]] and domain experts — build their own software, an LLM-era form of end-user development. A [[gaide-vibe-coding-k12-teachers|GAIDE framework study]] showed [[k-12]] teachers (non-programmers) using vibe coding in an eight-week workshop to create AI-powered learning tools, raising their [[ai-literacy|AI literacy]] and demonstrating "learning-by-creating" as a professional-development model. In [[higher-ed|higher education]], an instructor rapidly built a [[vibe-coding-programming-process-visualizer|programming-process visualizer from IDE activity logs]] via vibe coding in a matter of days, making students' programming processes visible for teaching and [[academic-integrity|academic integrity]] review. These cases position vibe coding not merely as a [[learners|learner]] skill but as an authoring capability that [[educational-development|reshapes who can create educational technology]].

A comparative think-aloud study asked 15 pre-service teachers, 13 in-service teachers and 10 coding experts to build an educational web app in 30 minutes, then traced how each group managed uncertainty ([[lin-teacher-vibe-coding-uncertainty-2026|Lin and Zou, 2026]]). All three groups looped through problem framing, development and verification, but they reduced uncertainty differently, and their artifacts diverged accordingly.

- **In-service teachers automated routines they already knew.** Weekly reading checks and tablet worksheets were familiar problems, so their artifacts mostly replaced existing practice: 8 of 13 fell under replacement.
- **Pre-service teachers framed through pedagogical principles.** Their projects more often built something new, with amplification in 9 of 15 cases and transformation in 1.
- **Experts worked structurally rather than by prompting harder.** They ran narrow capability probes, asked the model clarifying questions, decomposed the artifact into testable modules, and automated checks.

- **Teacher-made artifacts can be the curriculum, not just a tool for it.** A position paper documents five [[open-source|open-source]] browser artifacts built with AI for philosophy, law, physics and mathematics, and argues that prediction plus explanation — not manipulation alone — is what proves understanding ([[parlant-teachers-as-makers-genai-2026|Parlant, 2026]]).

Those workflows diverged because each group brought a different knowledge base, not because one group lacked skill. Teacher preparation should therefore integrate [[pedagogy|pedagogical]], contextual and technical expertise rather than train prompt skill alone.

**Authoring is an assessment move, not only an access story.** [[ho-invariant-core-faculty-development-2027|Ho (2026)]] draws the consequence: if artifacts no longer evidence the thinking they were meant to elicit, [[assessment|assessment]] must capture process, and process evidence needs extended observation that limited staffing cannot supply. A teacher-built tool can carry the pedagogical decisions, [[scaffolding|scaffolding]] and encouragement a purchased product will not, which returns design judgment to the instructor who is judging the learning.

A six-month [[sociocultural-learning|community of practice]], not the tool, was the intervention for eight [[primary-education|primary school]] teachers, five founding members who joined first and three additional members who joined by peer invitation. The change the authors describe is identity rather than technique, from curator to creator, and visible progress hid heavy rework, with one teacher fixing her application more than 100 times while it looked unchanged ([[noh-curators-creators-vibe-coding-cop-2026|Noh, 2026]]).

## Design homogenization: access without diversity

Vibe coding's end-user-development promise is about who can build, not what gets built. In a course deployment, 73 students building sites for distinct businesses on one vibe-coding platform produced roughly a dozen distinct designs, and felt authorship did not track measured originality ([[vibe-coding-design-diversity-2026|Boussioux et al. (2026)]]). Lowering the barrier to building may standardize the output — a cost the access promise does not advertise.

## Learning, agency, and the risk of over-reliance

Vibe coding reopens core questions about what is learned when AI automates implementation. Because the user does not read code, they must trust the model's behavior — which makes vibe coding a high-stakes case of the tension between [[agency|agency]] and [[cognitive-offloading|over-reliance]] that runs through AI-assisted programming. Curricula are responding by shifting from teaching implementation toward teaching how to direct, verify, and audit AI-generated artifacts (see [[reshaping-cs-education-genai|reshaping undergraduate CS]] and [[agentic-ai|agentic software engineering]]). Vibe coding also changes the learner's epistemic position: success depends less on writing code than on expressing intent precisely and evaluating behavior against goals, competencies closer to [[computational-thinking|computational thinking]] and structured writing than to traditional syntax mastery.

What should count as student work when the learning goal is [[physics-education|physics]]? In a conceptual preprint, [[code-to-learn-genai-artifact-construction-2026|Gousopoulos]] proposes that [[secondary-education|upper-secondary]] students specify the relationships in a model, delegate code generation, and test the result against domain knowledge. An instructor could assess a prediction, the test the student chose, and their explanation of a discrepancy. Whether this develops transferable understanding remains untested.

A second limit shows up in the building itself: removing the coding barrier can leave the diagnosis burden untouched. Two engineering case studies had an instructor build working web [[simulation|simulations]] of a battery thermal management system and three ARQ protocols by prompting Gemini in plain language within a few hours ([[caee-vibe-coding-simulation-development-engineering-education-2026|Tarasak et al. (2026)]]). A duplicate-packet error then survived repeated prompts, including one that stated the required behavior. It was fixed only when the instructor reasoned from protocol behavior to an insufficient timeout interval, a parameter the interface never exposed. Neither simulation's effect on learning was measured, so the account establishes feasibility rather than effectiveness.

## Connections to related concepts

Vibe coding connects naturally to [[prompt-engineering|prompt engineering]] (prompt quality is the mechanism of prose-driven development), [[cs-education|CS education]] (as the domain where the technique is most used and most contested), [[computational-thinking|computational thinking]] (the mental modeling that predicts success even without code access). The same family includes [[writing-education|writing education]] (writing becoming a programming skill) and [[agentic-ai|agentic AI]] (directing a model toward an artifact rather than hand-building it). It also intersects with [[ai-literacy|AI literacy]] and [[teacher-role|teacher role]], since the ability to build one's own tools changes what teachers and learners can do. Finally, it raises [[academic-integrity|academic integrity]] and assessment questions identical to those AI code generation raises across computing education.

A faculty-level case study supplies the organizational layer. [[zimmer-ai-intrapreneurship-faculty-innovation-2026|Zimmer (2026)]] describes *AI intrapreneurship* — educators building their own tools instead of waiting for institutional procurement — including an author who does not code using Claude Code to build a checker for 321 course links. The decisive enablers were organizational rather than technical: work discretion, rewards, and time availability, the last described as most obviously in deficit in academic settings and undercut by promotion and tenure. Security stayed the sober caveat: a working prototype is not a reviewed one, and classroom deployment adds student data and an LMS connection.

## Implications for Practice
**For instructors and teacher educators**

- Teach the difference between pure and code-visible vibe coding explicitly, and require the second for anything that will handle student data. The distinction is a teachable habit, not a [[philosophy-of-ai-in-education|philosophical]] nicety.
- Keep a real programming thread alongside vibe-coding work, because CS achievement carried about twice the unique predictive variance. Treating natural-language specification as a full substitute discards the stronger predictor.
- Have students evaluate the artifact behaviorally *and* inspect the source of anything they deploy. Reading generated code is a review skill, and it is not automatic for students who can prompt.

**For developers and administrators**

- Run a security review pass on any vibe-coded tool before it touches student records, consistent with the 55% secure-code finding.
- Budget for homogenization: if several staff vibe-code the same kind of tool from the same defaults, expect similar output and plan for how differentiation will be achieved deliberately.
- Prefer code-visible workflows for maintained tools and reserve pure vibe coding for throwaway prototypes.

**For researchers**

- Report the vibe-coding condition (pure versus code-visible) alongside outcomes, and use expert-vetted, GUI-oriented tasks rather than [[self-report-measures|self-reported]] success, so results are comparable across studies.
- Measure artifact diversity, not only artifact count or builder count, if the access argument is being tested.

## Common Misconceptions

**"Vibe coding lowers the skill barrier, so it is mainly a matter of writing well."** Written-communication proficiency helps and does not carry the outcome alone. In a preregistered cross-sectional study (N = 100 tertiary students), both [[writing-education|written-communication proficiency]] (r = .29) and computer-science achievement (r = .39) significantly predicted performance on expert-vetted, GUI-oriented vibe-coding tasks, and in a joint model CS achievement contributed roughly **twice the unique variance** of writing skill while both retained independent predictive value. The barrier has moved, not disappeared, and part of it remains technical.

**"Because anyone can now build software, what gets built will become more diverse."** Access and diversity are separate outcomes, and access can even compress the second. The design-homogenization evidence describes exactly this pattern: a wider population of builders working from the same models, the same component conventions and the same prompting defaults tends toward converging designs. Democratizing authorship does not automatically diversify artifacts.

**"'Pure' vibe coding is what the term means, so the distinction does not matter."** It matters for evaluation and for safety. In pure vibe coding the source is never read or edited; only behavior is judged. Code-visible work has the user reading what was produced. These are different activities with different error profiles, and a study of one does not license claims about the other.

**"If the app runs, the generated code is fine."** Running is a weak test. Veracode's 2025 analysis found only 55% of AI-generated code secure, so vibe-coded classroom tools still need a review pass before handling student data or connecting to any system worth protecting. Behavioral evaluation confirms the paths a user happens to exercise and says nothing about the ones they do not.

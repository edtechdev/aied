---
title: "EFFORT-AI: an effort-preserving module for cognitively aligned human-AI learning"
created: "2026-12-20T18:40:57-05:00"
updated: "2026-12-20T18:40:57-05:00"
published: "2026-06-10"
type: article
authors: ["Agnė Diana Liubertaitė"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1849821"
source_url: "https://doi.org/10.3389/feduc.2026.1849821"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [learning sciences]
level: [higher ed, secondary]
audience: [instructors, instructional designers, educational technology developers, policymakers, researchers]
foundations: [cognitive-offloading, ai-literacy]
pedagogy: [cognitive-load-theory, desirable-difficulties, metacognition, retrieval-spacing-interleaving, self-regulated-learning, scaffolding, transfer-of-learning]
technology: [generative-ai]
sources: ["raw/papers/liubertaite-effort-effort-preserving-module-cognitively-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, cognitive-load-theory, cognitive-offloading, desirable-difficulties, feedback, generative-ai, human-ai-collaboration, metacognition, process-oriented-assessment, retrieval-spacing-interleaving, scaffolding, self-regulated-learning, transfer-of-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Liubertaitė (2026) proposes EFFORT-AI, a design framework for sequencing [[generative-ai|generative AI]] across a learning episode so that assistance preserves the cognitive work that produces durable learning. The paper is conceptual and design-oriented, reporting no original empirical study: its case rests on theoretical triangulation across [[cognitive-load-theory|cognitive load theory]], [[retrieval-spacing-interleaving|retrieval practice]], [[desirable-difficulties|desirable difficulties]], [[metacognition]], [[self-regulated-learning|self-regulated learning]], schema formation, [[transfer-of-learning|transfer]] research, and [[cognitive-offloading]]. It builds on three premises: preserve target cognition, require bounded productive effort before strong assistance, and adapt support to learner expertise, task element interactivity, and calibration accuracy. The module combines six recursive phases (Elicit, Formulate, Feedback, Organize, Reflect, Transfer) with three control layers: effort preservation, [[scaffolding|load-adaptive scaffolding]], and accountability and [[ai-literacy|AI literacy]]. Its central claim is that educational AI is most defensible when it removes extraneous friction while leaving retrieval, explanation, monitoring, and transfer as learner-owned processes. A qualification: the framework is normative and untested, offering propositions rather than evidence of improved outcomes.

*This page summarizes a conceptual paper. It reports no new data: EFFORT-AI is argued through theoretical triangulation and testable propositions, with no sample, instrument, or original analysis.*

## Key Findings

1. AI support should preserve the learner's target cognitive act instead of performing it before an attempt.
2. Productive effort should be bounded and scaled to expertise and task element interactivity, not maximized or removed.
3. The six-phase sequence delays strong AI assistance until a learner-generated artifact exists, then fades support during transfer.
4. Three control layers govern every phase: effort preservation, load-adaptive scaffolding, and accountability and AI literacy.
5. The module treats process traces such as attempts, revision, calibration, and transfer as primary evidence and offers testable propositions for evaluation.

## Why current AI use misaligns with learning

Generative AI is already woven into study behavior, with regular use reported among most students and a growing share of teachers. The design problem is temporal: the same operations can support or replace learning depending on when they enter the sequence. Liubertaitė distinguishes target cognition, the act instruction is meant to strengthen (recalling, explaining, solving, diagnosing, transferring), from support cognition, operations that can be assisted safely (locating examples, generating variation, formatting, flagging discrepancies). Misalignment occurs when AI performs target cognition before the learner rehearses it.

Cognitive load theory supplies the first constraint: reduce extraneous burden without removing the processing that builds schema. Retrieval practice and desirable difficulties show that easier study often yields weaker later performance. Metacognition research adds that assisted fluency can create an illusion of mastery and prompt early help-seeking, while cognitive offloading research ties help-seeking to confidence and expected effort. Unrestricted AI support can improve practice scores while harming later unaided performance.

## The six phases and the support logic

EFFORT-AI is a recursive cycle: Elicit, Formulate, Feedback, Organize, Reflect, Transfer. Each phase specifies the learner's act, permissible AI role, mechanism, and risk mitigated. Elicit activates prior knowledge, surfaces misconceptions, sets goals, and collects confidence judgments. Formulate is the effort-preservation gate: the learner must externalize a first artifact (a retrieval response, partial solution, explanation, outline, or prediction) before AI becomes directive. [[feedback|Feedback]] offers hints, error localization, contrastive examples, and Socratic questioning before fuller modeling. Organize compresses corrected work into a rule, schema, cue hierarchy, or comparison table; Reflect audits confidence against performance and the error's source; Transfer requires varied, spaced, faded-support applications.

Assistance is asymmetric: AI directiveness is lowest at the start, rises only after a learner artifact exists, and fades during transfer, while learner responsibility stays high. Three control layers govern every phase: effort preservation, [[scaffolding|load-adaptive scaffolding]], and accountability and AI literacy. Systems should be judged by process indicators such as first-attempt quality, revision after hints, calibration, and transfer under faded support, not polish.

## From classroom routines to platform and policy design

At classroom level, the question becomes what AI may do at each phase. In mathematics, students predict, recall, or solve a bounded step before hints or worked examples; in writing, they produce a claim, outline, or paragraph before AI critiques structure, evidence, or argument; in science, they articulate a hypothesis or mechanism before explanatory feedback. At platform level it implies distinct modes (diagnostic, first-attempt capture, constrained feedback, schema organization, metacognitive mirror, transfer generation) with delayed answer release, artifact storage, adaptive hinting, and visible fading. At institutional level it connects to AI literacy obligations and [[process-oriented-assessment|process-trace assessment]]: pre-AI drafts, attempt logs, reflection memos, and faded-support transfer tasks offer evidence that detection-oriented policing cannot. [[human-ai-collaboration|Human-AI collaboration]] should be judged by later unaided performance: AI augments only if the learner retrieves, explains, monitors, and transfers more independently after support fades. The contribution is a phase-sensitive design grammar for classrooms, platforms, and policy.

## What this means for practice

- **Instructors.** Ask for a prediction, recall, explanation, outline, or hypothesis first, then use AI for hints, critique, or feedback, and require a revised artifact plus reflection.
- **Instructional designers.** Build the phases into lessons and judge success by first-attempt usability, revision after hints, calibration narrowing, and faded-support transfer, not polished output.
- **Educational technology developers.** Build modes with delayed answer release, first-attempt capture, adaptive hinting, visible fading, and trace logs of attempts, help given, and reflection.
- **Policymakers.** Treat AI literacy as deciding what may be delegated, interrogating output reliability, and recognizing substitution risk; prefer process-trace assessment over generic permissions or bans.
- **Researchers.** Test the propositions: delayed retention and transfer against answer-first use, mediation through attempt quality and self-explanation, and micro-attempts against unguided and answer-first conditions.

## Limitations

- The paper is conceptual with no causal evidence; validity rests on theoretical triangulation and selected emerging findings.
- The six-phase architecture may be too elaborate, and some phases may merge or need disciplinary adaptation.
- Early primary, low-literacy, low-resource, and time-constrained settings may need compressed, teacher-mediated, or simpler traces.
- Implementation burden is real: interface redesign, teacher training, assessment redesign, and process tracing ask more of teachers, platforms, and institutions.
- The empirical AI literature is young, heterogeneous, and fast-moving, so the proposed synthesis remains untested.

## Citation

Liubertaitė, A. D. (2026). [EFFORT-AI: an effort-preserving module for cognitively aligned human-AI learning](https://doi.org/10.3389/feduc.2026.1849821). Frontiers in Education, 11, 1849821.

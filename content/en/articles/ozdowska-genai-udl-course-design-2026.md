---
title: "Prompting inclusion: Development of a GenAI prototype to support UDL-aligned course design in computing education"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Anne Ozdowska", "Penny Sweetser"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3162"
source_url: "https://doi.org/10.65106/apubs.2026.3162"
evidence_context: educational
page_kind: [design case]
research_method: [system development]
methods: [design-based-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, instructional designers, faculty developers, educational technology developers]
foundations: [learning-design, curriculum-design]
pedagogy: [reflection, scaffolding]
technology: [generative-ai, conversational-ai, prompt-engineering]
assessment: [assessment, evaluative-judgment]
ethics: [universal-design-for-learning, inclusive-learning, accessibility, guardrails, privacy]
sources: ["raw/papers/ozdowska-genai-udl-course-design-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ozdowska and Sweetser (2026) describe the UDL Consultant, a custom ChatGPT application built to help computing educators in Australian [[higher-ed|higher education]] review course activities and [[assessment|assessments]] through [[universal-design-for-learning|Universal Design for Learning]]. It is a formative design report, not an evaluation. The authors derive five design considerations from the UDL implementation literature and from the known limits of [[generative-ai|generative AI]], then encode them in system instructions, a knowledge base of computing-specific learner personas, and a response structure that maps each suggestion to UDL guidelines. Scenario testing, run by the first author alone, exposed generic advice and off-topic answers and led to tighter prompt rules. The prototype is openly available and framed as a partner for [[learning-design|course design]] that supplements, rather than replaces, educator and [[accessibility|accessibility]] expertise.

*This page summarizes a prototype design report. It reports no new data: it describes the design, prompt architecture and formative scenario testing of a custom generative AI assistant, tested without intended users.*

## Key Findings
1. **The paper locates the problem in capacity, not awareness.** Universities have committed to [[inclusive-learning|inclusive learning]], but accessibility and learning design staff have little time to work with individual educators, and training is usually broad rather than course-specific.
2. **Five design considerations set the system's behavior.** They require the tool to support rather than automate professional judgment, give discipline-specific advice, consider learner variability, align with UDL guidelines, and hold [[guardrails|guardrails]] around its purpose.
3. **The prompt architecture is narrower than a general chatbot's.** The instructions fix the role as a UDL consultant for Australian higher education computing and require non-directive language, so educators decide what is feasible.
4. **Nine computing-specific personas stand in when an educator supplies no learner context.** The personas, built in a separate project, prompt the system to anticipate barriers tied to varied prior programming experience.
5. **Output is forced into a visible structure.** Suggestions appear under engagement, representation, and action and expression in a tabular format, each linked to UDL guidelines, with prescribed responses for out-of-scope requests.
6. **Early scenario testing surfaced two failure modes.** The prototype sometimes gave generic advice without using the personas and sometimes answered unrelated requests, so the prompt was tightened with required persona use, explicit scope rules, and a standard response structure.
7. **The design treats the prototype as supplementary, not authoritative.** Output is framed as non-directive prompts for educator consideration, alongside consultation with students, accessibility specialists, learning designers, and disciplinary experts.

## Where translation support falls short
The paper begins from a familiar mismatch: institutional commitments to inclusive learning outrun the practical support available to individual educators. Accessibility and learning design staff carry student access plans alongside course redesign, so individual [[curriculum-design|curriculum design]] conversations scale poorly, and workshops or webinars are broad and rarely sustained. Computing courses sharpen the problem, with abstract content, heavy cognitive load, wide variation in prior programming experience, specialized tools, technical assessment practices, and mixed delivery. Unconstrained chatbots are a risky answer there, because they can give generic or superficial advice, reproduce ableist assumptions, or ignore disciplinary context.

## Encoding the considerations in a constrained prompt
Each consideration became a configuration choice. The prototype runs as a custom ChatGPT application on a free or paid account, so the prompt must do work a bespoke system would otherwise perform. The [[conversational-ai|conversational assistant]] is told to stay inside UDL, accessibility, inclusion, learner variability, assessment, and course design. Educator-supplied context takes priority; when learner context is absent, the nine personas carry the variability analysis. Responses must separate the three UDL principles and link suggestions to named guidelines, keeping the framework visible rather than buried in fluent prose. The authors call this a constrained [[prompt-engineering|prompt and knowledge-base design]]: context, learner variability, UDL mapping, then boundaries. Its aim is to [[scaffolding|scaffold]] [[reflection|reflective practice]], not to hand over a finished redesign.

## What scenario testing changed
Testing was deliberately modest. The first author ran plausible educator requests through the prototype: whole-course reviews, assessment-specific questions, prompts supplying a learner context, and out-of-scope requests. Responses were judged on disciplinary relevance, persona use, UDL alignment, practicality, and adherence to boundaries. Two failure modes appeared: generic UDL advice that ignored the default personas, and answers to unrelated requests. The fix was stricter wording, requiring persona use when no learner context is given, adding scope rules and out-of-scope examples, and standardizing the response structure. Table 1 traces one request through that configured logic to suggested modifications. The authors state that this testing improved prompt behavior and establishes nothing about effectiveness or validity.

## Risks the guardrails do not remove
Some hazards sit outside the prompt. An educator may paste learner or course details into a [[privacy|privacy]]-sensitive system, outputs can be inaccurate or inappropriate, model behavior can change over time, and a confident response may be read as authoritative accessibility advice. The authors therefore describe suggestions as supplementary to [[evaluative-judgment|professional judgment]] and to consultation with students, accessibility specialists, learning designers, and disciplinary experts. Evaluation with intended users remains future work.

## What this means for practice
- **Faculty developers.** Offer the assistant alongside UDL workshops rather than instead of them, and brief staff on what it cannot judge.
- **Instructional designers.** Read the prompt rules before recommending such a tool, especially scope limits, persona use, and required output structure.
- **Educational technology developers.** Design for scope limitation and visible framework mapping rather than fluent, open-ended advice.
- **Institutional leaders.** Budget for model access and for the staff time that stays with educators and accessibility services.

## Limitations
- Testing was run by the first author alone, on plausible rather than authentic requests.
- No intended users, computing educators or accessibility staff, took part.
- The work is formative: no effectiveness, validity, or learning-impact evidence is reported.
- The prototype depends on ChatGPT access, and model behavior can change over time.
- The personas came from a separate research project and are not validated here.
- Design considerations rest on a literature review reported in summary form.

## Citation

Ozdowska, A., & Sweetser, P. (2026). [*Prompting inclusion: Development of a GenAI prototype to support UDL-aligned course design in computing education*](https://doi.org/10.65106/apubs.2026.3162). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 926–931).

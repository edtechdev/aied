---
title: "Reimagining Inquiry Through AI: Emerging Technologies for Scalable Complex Problem-Solving"
created: "2026-12-20T19:48:00-05:00"
updated: "2026-12-20T19:48:00-05:00"
published: "2026-10-07"
type: article
authors: ["Andrew A. Tawfik", "Shelbi Laura Kuhlmann", "Scott Vann", "Josh Czupryk"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-10034-3"
source_url: "https://doi.org/10.1007/s10758-026-10034-3"
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
discipline: [learning sciences]
level: [k 12, secondary]
audience: [instructors, instructional designers]
pedagogy: [inquiry-based-learning, self-regulated-learning, productive-failure]
technology: [vibe-coding, llm]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/tawfik-reimagining-inquiry-emerging-technologies-scalable-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, feedback, governance, human-in-the-loop-ai, inquiry-based-learning, k-12, llm, personalized-learning, privacy, productive-failure, reflection, secondary-education, self-regulated-learning, vibe-coding]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Tawfik et al. (2026) report the design, development, and classroom implementation of an AI chatbot built to sustain [[inquiry-based-learning]] during a senior capstone internship course at a university-affiliated public high [[k-12|school]]. A design team of one administrator, two teachers, and three learning technology researchers used [[vibe-coding]] on a low-code platform to create a reflective scaffold on a [[llm|large language model]], grounded in [[self-regulated-learning]], [[productive-failure]], and self-efficacy. The chatbot was configured on course rubrics, assignment descriptions, and survey items rather than generic knowledge, and it was scoped to weekly goal setting, progress monitoring, and reflection on obstacles. The report documents four initial versions, teacher testing, and prompt simplifications that reduced extraneous cognitive load. Because individualized internship projects produced varied contexts and needs, teachers could not sustain timely one-to-one guidance, which made scaling the support the central problem. The authors position the tool as a complement to teacher judgment and retain human oversight for decisions about requirements and project scope. They also flag unresolved concerns about [[privacy]], safeguards for minors, and thin district guidance on [[governance]]. No student outcome data are reported; the contribution is a design account of the decisions and tensions involved.

*This page summarizes a conceptual paper. It reports no new data: it documents the design, development, and staged refinement of a theory-aligned AI chatbot for a K-12 senior capstone course.*

## Key Findings

1. The need to scale individualized guidance was the driving instructional problem because senior internship projects varied too widely for consistent teacher support.
2. The chatbot was built as a layered instructional system spanning interface, application, model, and safeguard layers.
3. Instructional alignment came from course documents and rubrics, since the system was not fine-tuned on student data.
4. Prompts were aligned to self-regulated learning, productive failure, and self-efficacy so that the tool asked questions instead of supplying answers.
5. Teacher testing prompted simplification of an opening prompt that was close to 300 words and judged to impose extraneous load.
6. Safeguards for sensitive topics and privacy protections for minors remained the most significant unresolved challenges.

## Design process and architecture

One K-12 administrator, two teachers, and three learning technology researchers moved through six stages: defining the challenge, reviewing requirements, prototyping, aligning prompts to theory, teacher testing and refinement, and planning safeguards. A teacher's opening question framed the work: how much of the task should the AI do, and how much the teacher? The team returned to that division of labor throughout, echoing the co-intelligence argument that AI should absorb peripheral tasks while people deepen central work.

Four initial versions were developed: assignment-focused, rubric-focused, exemplar-focused, and a holistic version combining these sources, selected because projects follow divergent learning paths. The system ran on a low-code automation platform, Zapier, paired with the gpt-5.6-luna model, with students meeting it through a web interface in the capstone learning management system. The model was not fine-tuned on student data; instead, it was configured through system instructions, approved course sources, and prompt constraints. Knowledge sources included capstone requirements, rubrics, work-based learning documentation, and approved project lists. The chatbot was told to restrict responses to those documents and avoid unsupported requirements, deadlines, or policy interpretations.

## Theory alignment and prompt design

The team uploaded 19 items from the self-regulated learning strategies subsection of the Motivated Strategies for Learning Questionnaire, 12 items from the School Failure Tolerance scale, and three items from the General Self-Efficacy scale, instructing the chatbot to use them as prompt parameters. The resulting interactions asked students to set SMART goals, reflect on challenges, anticipate barriers, and prepare for advisory meetings. Follow-up prompts pressed for specificity through Socratic questioning and treated difficulty as normal in inquiry, which connects to the [[cognitive-load-theory]] rationale for lean student-facing text. Teachers judged the original opening prompt, close to 300 words, overwhelming, so the team replaced it with a short invitation to begin before narrowing to a weekly goal. Prompt constraints can thus engineer [[reflection]], though surface text still needs reduction to protect working memory.

## Tensions and what the report adds

A [[human-in-the-loop-ai|human-in-the-loop]] safeguard was built into the architecture rather than added as a disclaimer. Students were told that decisions about project approval, internship requirements, hour logging, deadlines, and scope changes belong to school personnel, and the chatbot was framed as a reflective support for [[personalized-learning]]. That framing raises the question of how much pedagogical [[feedback]] should arrive before the teacher re-enters. The team probed sensitive topics such as self harm and drug use and found guardrails required trial and error because the original build lacked explicit direction. The report also cites opaque data practices and limited district guidance for minors, arguing that future systems should offer visibility and design agency over data use. These gaps reinforce the authors' claim that deliberate prompt design is the main contribution.

## What this means for practice

- **Instructors.** Treat the chatbot as a planning and reflection partner that prepares students for advisory meetings, and reserve authoritative decisions for your own review.
- **Instructional designers.** Supply course documents and rubrics as a constrained knowledge base, and rewrite long opening prompts after watching students try them.
- **Administrators.** Define the division of labor between AI and teacher before launch, including who handles approvals, deadlines, and scope changes.
- **Educational technology developers.** Build guardrails for sensitive topics and data handling with minors early, since ad hoc patching after launch is difficult.
- **Institutions.** Do not treat a working prototype as evidence of impact; pair deployments with logging and review of student and teacher interactions.

## Limitations

- The report provides no student outcome measures, so claims about personalization and learning remain design reasoning.
- The setting is one university-affiliated public [[secondary-education|high school]] with a small team.
- The authors were designers and implementers, and no independent evaluation or student perspective data were collected.
- Teacher perceptions of usability and load are described without systematic data.
- The proposed next steps, including logging and decision thresholds, are untested.

## Citation

Tawfik, A. A., Kuhlmann, S. L., Vann, S., & Czupryk, J. (2026). [Reimagining Inquiry Through AI: Emerging Technologies for Scalable Complex Problem-Solving](https://doi.org/10.1007/s10758-026-10034-3). Technology, Knowledge and Learning.

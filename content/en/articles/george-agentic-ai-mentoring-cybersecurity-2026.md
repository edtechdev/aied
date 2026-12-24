---
title: "Towards human-centred agentic AI mentoring ecosystems for female cybersecurity students"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Mary George", "Leanne Ngo", "Jabed Chowdhury"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3314"
source_url: "https://doi.org/10.65106/apubs.2026.3314"
evidence_context: educational
page_kind: [framework, synthesis]
research_method: [position paper, literature review]
methods: []
discipline: [cs education]
level: [higher ed]
audience: [administrators, curriculum designers, educational technology developers, instructors, researchers]
foundations: [agentic-ai, human-ai-collaboration]
pedagogy: [belonging, career-development-and-readiness, reflection, scaffolding, self-efficacy, student-support-and-success]
technology: [conversational-ai, generative-ai]
assessment: [learning-gains]
ethics: [bias-mitigation, privacy]
institutions: [governance]
sources: ["raw/papers/george-agentic-ai-mentoring-cybersecurity-2026.md"]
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
> **Synthesis:** George et al. (2026) propose a [[human-ai-collaboration|human + AI]] mentoring model for women studying cybersecurity, in which an [[agentic-ai|agentic AI]] mentor complements human mentors, educators, peers and professional communities instead of replacing them. The paper is a conceptual position piece built on a targeted narrative review of women-in-cybersecurity research, Social Cognitive Career Theory and human-centered AI design, not on participant data. The authors argue that [[generative-ai|generative AI]] in cybersecurity education has concentrated on technical tutoring, leaving [[self-efficacy|self-efficacy]], [[belonging|belonging]], professional identity and [[career-development-and-readiness|career readiness]] largely unaddressed, even though women make up about 17% of the Australian cybersecurity workforce. Their framework ties three support domains, spanning academic confidence, career and professional identity, and community engagement, to those outcomes, and sets out design implications for educational purpose, conversational style and co-design. The authors are explicit that no complete agentic mentoring ecosystem has yet been built or evaluated.

*This page summarizes a conceptual paper. It reports no new data: it draws on a targeted narrative review of published literature and theory, with no participants.*

## Key Findings
1. **Cybersecurity AI has been built for skills, not for students' wider development.** Reviewed tools are mostly chatbots, tutors and retrieval-augmented systems, and evaluation concentrates on technical performance.
2. **Belonging and mentoring are where the literature locates women's persistence.** Role models, networks and professional community contact shape confidence, yet current systems rarely connect students to any of them.
3. **The ecosystem joins three domains of support.** Academic and confidence support, career and professional identity support, and mentoring with community engagement are proposed as linked services.
4. **SCCT supplies the mechanism.** Learning experiences build self-efficacy and outcome expectations, and contextual supports or barriers then enable or constrain career interests and choices.
5. **Mentoring is defined against tutoring, coaching and advising.** The proposed agent supports students' thinking aloud, student-agreed goals and connection to authentic learning and people, rather than knowledge delivery.
6. **The mentor is specified as agentic rather than conversational.** Goal-directed planning, memory, tool use, adaptation over time and coordination with human and institutional resources distinguish it from a chatbot.
7. **Responsibility is proposed to stay distributed.** The AI personalizes and refers, humans handle sensitive disclosures and assessment, institutions govern, and students control consent, memory and career decisions.

## Beyond technical tutoring
Cybersecurity's gender gap is usually framed as recruitment, but the barriers to persistence run through the student experience. The authors gather evidence on gender stereotypes, a masculine occupational image, unequal access to role models and networks, isolation, doubts about competence, biased hiring and uncertain study-to-work transitions. Technical skill alone does not answer any of these. What the literature identifies instead is developmental support: [[reflection|reflection]] on capability, encouragement toward agreed goals, and introductions to people already in the field. That is a mentoring function rather than a tutoring one, and it is where the authors see [[student-support-and-success|student support]] as most underdeveloped in current tools. Their review of cybersecurity systems finds evaluation weighted toward accuracy and short-term [[learning-gains|learning gains]], with almost nothing on whether a student's confidence or sense of fit changed.

## How the mentoring ecosystem is put together
The model was assembled in three steps: drawing educational, social and professional needs from the literature, reading them through SCCT constructs, and translating those relationships plus human-centered AI principles into components and stakeholder roles. A single [[conversational-ai|conversational agent]] sits at the center of a web of humans: mentors, educators, career advisors, peers, alumni, industry contacts and professional communities. Around it sit the three support domains, meant to build knowledge and professional dispositions. From there the authors claim a chain of outcomes running through confidence, belonging, professional identity, evaluative judgment, career readiness and workforce transition. The design borrows [[scaffolding|scaffolding]] in a specific sense: the agent prompts, questions and refers outward rather than supplying answers, and it hands over to a person when the conversation turns to disclosure, assessment or a career choice.

## Design implications: purpose, conversation and oversight
Three implications organize the authors' advice. An AI mentor should be built around declared pedagogical and career development objectives, not information retrieval. How it speaks matters as much as what it knows, so asking before advising, inviting reflection, supportive mentoring language and referrals to humans count as design requirements. And the ecosystem should be produced through iterative co-design, prototyping and evaluation with the women who will use it. The authors also assign boundaries: the AI personalizes resources, tracks student-agreed goals and flags opportunities; human mentors handle sensitive disclosures and assessment; institutions hold [[governance|governance]], escalation and oversight. [[privacy|Privacy]], [[bias-mitigation|bias mitigation]] and transparency are conditions rather than add-ons, since the agent would hold a memory of a student's goals and setbacks. Consent over stored memory and data use stays with the student. These boundaries are proposals to test; an initial Custom GPT is described as a starting point only.

## What this means for practice
- **Curriculum designers.** Build mentoring functions, not just tutoring, into cybersecurity programs, with explicit outcomes for confidence, belonging and professional identity.
- **Instructors.** Run mentoring conversations that ask before advising, and refer students to role models, networks and professional communities.
- **Educational technology developers.** Design for goal tracking, student-controlled memory and referral to humans, and co-design with women students rather than for them.
- **Institutional leaders.** Keep oversight, escalation and sensitive disclosures with human staff, and fund co-design and evaluation before scaling an AI mentor.

## Limitations
- No participants and no prototype evaluation: the framework rests on a targeted narrative review, not a systematic one.
- The review is explicitly non-exhaustive, so relevant work on women in computing may be missing.
- The agentic capabilities are design claims; the authors note that only an initial Custom GPT exists.
- Outcomes such as belonging, professional identity and evaluative judgment are proposed, not measured.
- The model is scoped to female cybersecurity students in higher education, pending co-design with them.

## Citation

George, M., Ngo, L., & Chowdhury, J. (2026). [*Towards human-centred agentic AI mentoring ecosystems for female cybersecurity students*](https://doi.org/10.65106/apubs.2026.3314). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 603–608).

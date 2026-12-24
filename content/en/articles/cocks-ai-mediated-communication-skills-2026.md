---
title: "Designing AI-mediated interactive learning environments for communication skills: Insights from two implementations"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Naomi Cocks", "Brenton Lush", "Ife MacKenzie", "Emily Calton", "Phoebe Simpson", "Christina Fernandes", "Janet Beilby", "Mitch Low", "Michael Borck", "Ashleigh Angus", "Matt Reed", "Marcelo Jopia Vilches", "Sonia Raghav"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3184"
source_url: "https://doi.org/10.65106/apubs.2026.3184"
evidence_context: educational
page_kind: [evaluation, implementation]
research_method: [survey, case study]
methods: [mixed-methods-research]
discipline: [medical education, business education]
level: [undergraduate, higher ed]
audience: [instructors, curriculum designers, assessment designers, educational technology developers]
foundations: [learning-design]
pedagogy: [experiential-learning, self-efficacy, reflection]
technology: [conversational-ai, ai-avatars-and-synthetic-instructors, speech-and-voice-technologies]
assessment: [feedback, oral-assessment, authentic-assessment]
sources: ["raw/papers/cocks-ai-mediated-communication-skills-2026.md"]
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
> **Synthesis:** Cocks et al. (2026) studied two [[conversational-ai|conversational AI]] installations built to give health and business students more [[experiential-learning|experiential learning]]: a [[speech-and-voice-technologies|voice-only]] system playing virtual clients across several health programs, and a digital human [[ai-avatars-and-synthetic-instructors|avatar]] supporting presentation rehearsal in a second-year organizational behavior unit. Sixty health students completed a pre–post questionnaire and 36 business students joined six focus groups. Students valued repeated low-stakes practice, immediate [[feedback|feedback]] and flexible engagement, and reported higher confidence and [[self-efficacy|self-efficacy]]. Both sites produced the same complaints: inaccurate or irrelevant replies, thin realism, technical unreliability and repetitive feedback. The authors' central claim concerns [[learning-design|learning design]]: these systems worked as learning environments only when prompts, scenarios and task difficulty were tuned to the learner, so their value came from pedagogical integration rather than from the tool itself.

## Key Findings
1. **Repeated, low-stakes practice was the affordance both cohorts named first.** Health students iterated on client interactions without a real client present, and business students rehearsed presentations repeatedly before a graded delivery.
2. **Immediate feedback was specific enough to act on.** The conversational system commented on questioning style, response structure and clarity; the avatar flagged pacing and fluency.
3. **Students reported greater confidence and lower anxiety.** Several said speaking to a simulated partner felt easier than speaking to peers or tutors, though the authors stress that gains were perceived rather than demonstrated.
4. **System behavior, not student willingness, set the ceiling.** Inaccurate replies, irrelevant turns, interruptions during speech, repetitive feedback, weak emotional nuance and technical failures all degraded sessions.
5. **Prompt and scenario design decided whether the interaction matched the learner.** Poorly specified prompts produced virtual clients pitched above or below students' level, requiring iterative rewriting of scenarios.
6. **Platform licensing became a pedagogical event.** A change in Hume.ai subscription terms forced a university-built interface, making prompt structure and feedback delivery local design decisions.
7. **Affordances were structural rather than disciplinary.** Client communication in health programs and business presentations are different tasks, yet both produced repetition, immediacy and audience-free practice.

## Two implementations across health and business

Study 1 deployed Hume.ai across multiple units in several health professional programs. Students took case histories, counseled virtual clients and built rapport, with the tool generating feedback on communication. Midway through, a change in the platform's subscription model required a university-specific interface, which made every exchange, prompt and feedback message the team's own design choice rather than a vendor default. Sixty students completed a mixed-methods questionnaire on perceived change in confidence, skills and knowledge, analyzed with Wilcoxon signed-rank tests and descriptive content analysis; staff separately reviewed scenario and prompt design.

Study 2 placed an AI avatar named Sophia in a second-year undergraduate organizational behavior unit, where students rehearsed [[oral-assessment|oral presentations]]. Thirty-six students joined six focus groups of 45 to 60 minutes across the Bentley, Malaysia and Mauritius campuses, analyzed thematically.

## What contact hours rarely supply

Feedback was specific rather than generic, and students reported that it prompted [[reflection|reflection]] and gave them something to change on the next attempt. Because comments arrived on demand, the authors suggest the systems can supplement instructor feedback in large cohorts, though they do not test that substitution. Confidence followed the same pattern: several students said a simulated partner was less intimidating than an audience of peers, and they carried that calm into rehearsal. The authors are firm that this is perceived growth: no observer rated communication, and no comparable assessment ran before and after.

## Where the environments broke down

Failures were not cosmetic. When irrelevant turns and interruptions dominate a dialogue, the learner spends the session managing the tool instead of practicing the conversation; the authors identify interaction quality as the mechanism linking design to outcomes. Scenario specification was the lever. Poorly written prompts produced clients pitched above or below the learner's stage, and the avatar needed configuration plus instructional guidance about how to use it. An unconfigured rehearsal partner lets students practice a performance that will not survive a marker.

## From tool to environment

Read against an experiential cycle of practice, feedback, reflection and refinement, both cases support reframing AI as an interactive learning environment rather than an autonomous tutor. What was not portable was configuration, which had to be re-authored for each cohort, unit and task. The authors therefore recommend integration rather than procurement: embed the systems in curricula with attention to usability, prompt design and alignment with objectives, and treat them as complements to instructor-led teaching. The subscription shock is the institutional version: when access rests on a vendor arrangement, a licensing change can dissolve the pedagogical structure built on top of it unless someone owns the interface. The next step is measurement of behavioral change, rated performance and transfer to [[authentic-assessment|authentic assessment]] contexts.

## What this means for practice

- **Instructors.** Write scenarios and prompts as carefully as a case, and dry-run them yourself, since a poorly specified client or avatar will misjudge the learner's level.
- **Curriculum designers.** Schedule repeated rehearsal where an experiential cycle already exists and tie the activity to a stated objective rather than a novelty.
- **Educational technology developers.** Design for interruption handling, varied feedback and voice realism, because those defects consumed students' attention.
- **Assessment designers.** Use the tool as rehearsal for a performance a person still judges, and read confidence gains as preparation rather than as evidence of skill.

## Limitations

- Gains are self-reported; no observer rated communication and no objective pre–post comparison is reported.
- The health study reports no test statistics, so the size of perceived change cannot be judged.
- The health sample was 60 self-selected students, skewed young and female like allied health cohorts.
- The business study used focus groups alone, analyzed thematically by the author team, with no control condition.
- The sites used different tools, disciplines and tasks, so shared affordances cannot be attributed to named design features.
- Neither study follows students into placements or assessed presentations, leaving transfer untested.

## Citation

Cocks, N., Lush, B., MacKenzie, I., Calton, E., Simpson, P., Fernandes, C., Beilby, J., Low, M., Borck, M., Angus, A., Reed, M., Vilches, M. J., & Raghav, S. (2026). [*Designing AI-mediated interactive learning environments for communication skills: Insights from two implementations*](https://doi.org/10.65106/apubs.2026.3184). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 540–545).

---
title: "Beyond the Helpline Number: How College Students Envision Safer Use of General-Purpose AI Chatbots in Mental Health Contexts"
created: "2026-12-07T09:10:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Dash, S. P.", "Peddi, J.", "Kamath, S.", "Wang, P.", "Duong, A.", "Onesti, N. S.", "Saha, K.", "Yoo, D. W."]
published: "2026-12-04"
venue: "arXiv preprint (cs.HC)"
source_url: "https://arxiv.org/abs/2612.07871"
pedagogy: [well-being, student-support-and-success, student-ai-interaction]
technology: [conversational-ai, llm, generative-ai]
ethics: [guardrails, pedagogical-safety, trust]
methods: [qualitative-research]
research_method: [interviews]
level: [higher ed]
audience: [administrators, instructors, software developers]
page_kind: [framework]
sources: ['raw/papers/beyond-helpline-number-students-safer-gpai-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Dash et al. (2026) study a gap: universities distribute general-purpose [[conversational-ai|AI chatbots]] to students for coursework while students [[student-ai-interaction|use the same systems]] for emotional support, and the two uses are governed by different assumptions. Through formative interviews and participatory workshops with students, they find that harm lies not only in what a chatbot says but in how its responses are ordered, emphasized and framed — a wrong answer is less dangerous than a comforting one that delays real help. When participants designed crisis responses, they specified four conditions for escalation to human support: maintaining engagement, actionable instructions, reachable destinations, and calibrated urgency. The paper reframes escalation as supporting [[student-support-and-success|connection to human assistance]] rather than producing a referral, and it argues that [[guardrails|AI safety]] cannot be evaluated at the level of single responses when the surrounding support environment determines whether guidance can be acted on. Students in the workshops wanted the same app they already open late at night to behave well at that boundary.

## Key Findings

1. **Harm is interactional, not just factual.** Participants found harm in how responses were ordered, emphasized and framed, not only in accuracy — a technically correct reply can still discourage a student from contacting a person.
2. **The study combined interviews and workshops.** Semi-structured interviews with students informed the workshop scenarios, where participants sorted scenarios by AI involvement and critiqued real chatbot conversations.
3. **Students named four conditions for escalation.** A chatbot encountering a crisis should maintain engagement, give actionable instructions, point to reachable destinations, and calibrate urgency to the situation.
4. **"Here is a helpline number" is not a handoff.** The conditions treat escalation as a supported transition — keeping the student in the conversation while connecting them to help — not a compliance behavior that ends the interaction.
5. **Campus-supported access widens the gap.** [[higher-ed|Universities]] provide education-tier access (such as [[generative-ai|ChatGPT Edu]]) under academic-use guidance, but students' [[well-being|mental-health use]] falls outside that guidance and outside the support staff who designed it.
6. **Students reasoned about [[stakeholders|stakeholders]], not just features.** Workshop participants articulated expectations for universities, model providers and support services, and the paper reports these as student-derived recommendations for safer use.
7. **The contribution is a design account, not a tested intervention.** The paper offers an account of interactional harm and a reframing of escalation, but it does not evaluate a deployed system.

## The gap between academic and personal use

The institutional logic is that a campus license makes a general-purpose [[llm|model]] available for study, with acceptable-use rules and data protections. The student logic is that the same app is already open when something goes wrong at 2 a.m., and it answers without an appointment. The study documents how students move between these frames: they use the tool for planning, social scripting and companionship, and they reason about when AI involvement should stop.

That movement is hard to govern with a [[educational-policy-ai|policy]] written for coursework. A rule that says "do not use AI for mental health support" is not a [[pedagogical-safety|safety]] measure if the alternative is no support at 2 a.m.; it is a disclaimer. The paper's participants instead asked for a system that behaves well at the boundary — one that recognizes crisis, keeps the person engaged and makes the next step concrete.

## What the four conditions change

Each condition converts a slogan into a design requirement. *Maintaining engagement* rules out responses that end with a phone number and no further conversation. *Actionable instructions* rules out "seek professional help" without saying what to do in the next ten minutes. *Reachable destinations* requires that the referred service actually exists, is open, and can be contacted from where the student is. *Calibrated urgency* requires matching the response to the severity of the disclosure rather than to a keyword.

Read together, they describe [[trust-calibration|trust calibration]] as a property of the whole pathway, not of the model's tone. A calm, empathetic reply that points to a closed clinic fails all four.

## What this means for practice

- **Administrators.** Pair any campus AI license with a published statement on mental-health use, and staff the support line the model will point to. Do not let the academic acceptable-use policy be the only guidance students receive.
- **Student support staff.** Review the referrals a chatbot is likely to produce and confirm each destination is reachable during the hours students actually use the tool.
- **Developers.** Design crisis handling as a transition, not a termination: keep the conversation open, give concrete next steps, and let the urgency of the language set the response.

## Limitations

- The study is [[qualitative-research|qualitative]] and single-institution (Indiana University Indianapolis), with 23 workshop participants and 22 interviewees, so it documents reasoning rather than prevalence.
- Workshops used scenario sorting and conversation critique, not a deployed system, so the recommendations are design expectations rather than tested behavior.
- Participants were students, not clinicians; the paper does not claim clinical validity for the four conditions.
- The sample skews toward students already reflective about AI use, and recruitment details are limited in the preprint.
- The paper does not measure whether the proposed escalation design reduces harm.

## Citation

Dash, S. P., Peddi, J., Kamath, S., Wang, P., Duong, A., Onesti, N. S., Saha, K., & Yoo, D. W. (2026). [*Beyond the Helpline Number: How College Students Envision Safer Use of General-Purpose AI Chatbots in Mental Health Contexts*](https://arxiv.org/abs/2612.07871). arXiv:2612.07871.

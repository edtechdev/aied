---
title: "Developing responsible GenAI use through authentic tasks: middle school girls’ role-based prompting in cybersecurity"
created: "2026-12-03T09:16:00-05:00"
updated: "2026-12-03T09:16:00-05:00"
type: article
published: "2026-12-01"
doi: "10.1007/s11423-026-10754-4"
sources: ['raw/papers/sager-middle-school-girls-genai-cybersecurity-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
discipline: [cs education]
level: [k 12, middle school]
audience: [instructors, curriculum designers]
pedagogy: [project-based-learning, creativity]
technology: [generative-ai, prompt-engineering]
assessment: []
methods: [qualitative-research, mixed-methods-research]
institutions: []
ethics: [equity-in-ai-education, ai-use-disclosure]
foundations: [ai-literacy, agency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Sager, Walkington and Milton report a week-long summer camp in which 33 [[secondary-education|middle school]] girls from historically marginalized communities used [[generative-ai|generative AI]] to script, illustrate and produce a 60-second cybersecurity video for a local nonprofit. Role-based task structures gave students a client, an audience and a designer role, and these partially supported [[agency|agency]] in the AI interaction but needed explicit modeling to work. Across 54 coded prompts, the model was less likely to answer fully when students packed in several constraints at once, and final video quality tracked the depth of human agency exercised over the interaction rather than any prompting technique. The study is a bounded [[qualitative-research|qualitative]] case, and it treats [[ai-literacy|AI literacy]] as something built through an [[equity-in-ai-education|equitable]], authentic task rather than a lesson about [[ethics]].

## Key Findings
1. **Roles helped, but not by themselves.** Students taking on client, audience and designer roles showed more domain-situated agency, yet the structure required explicit modeling before most groups used it well.
2. **More constraints produced less complete answers.** When prompts combined audience, accessibility and style specifications, the model was less likely to address every requirement, contradicting advice to make prompts maximally specific.
3. **Product quality tracked human agency, not prompt craft.** The strongest pattern linked evaluated video quality to how much [[student-ai-interaction|agency in the AI interaction]], not to any single [[prompt-engineering|prompting]] technique.
4. **Client detail was necessary but not sufficient.** Teams that omitted specific client information consistently produced weaker work, while including it did not guarantee quality.
5. **The camp paired ethics with making.** Students wrote scripts, built [[ai-avatars-and-synthetic-instructors|avatars]] and produced a real video for a nonprofit, so [[ai-use-disclosure|responsible use]] was practiced inside a [[project-based-learning|project]] rather than taught as a separate lesson.
6. **Thirty-three girls, one camp.** The analysis covers a single week-long program for students from underrepresented communities and does not claim transfer beyond it.

## How the task was built

The camp framed the work as a commission: a local nonprofit needed a short cybersecurity awareness video, and each team had to serve that client. Students moved through scripting, avatar design and video generation, with mentors routing their prompts to ChatGPT and transcribing prompts and outputs verbatim. The role structure was meant to distribute expertise — one student as client liaison, one as accessibility reviewer, one as visual designer — so that the group had to negotiate requirements rather than issue generic requests.

That design choice is the study's real intervention. It converts a [[creativity|creative]] production task into an exercise in specifying an audience and defending choices, which is where the [[ai-literacy|AI literacy]] claim sits: students learn what the tool will and will not do for a real user, not what a worksheet says about bias or [[academic-integrity|plagiarism]].

## What the prompts revealed

The 54 prompts were coded across five themes covering client connection, [[pedagogy|pedagogical]] elements, content elements, style and other elements. Elaboration within the first three themes was graded, which let the authors distinguish a prompt that names a client from one that specifies the client's needs.

The counterintuitive result concerns constraint stacking. Adding audience, accessibility and style detail should help a human collaborator; with this model it reduced the chance of a complete response. The authors connect this to the gap between human clarification and machine instruction-following, and they note that the pattern complicates the standard advice to be as descriptive as possible. It also gives teachers a concrete lesson: adding constraints is not the same as improving a prompt, and the output has to be checked against each requirement.

## Where agency enters

The third analysis is the one with the most practice value. Final video quality varied more with the depth of human agency over the interaction than with prompting technique. Teams that treated the model as a draft generator and revised its output did better than teams that accepted first responses, and client detail functioned as the grounding that made later revision possible.

The authors are careful about causality. This is a qualitative case with quantified coding, not an experiment, and the camp's mentors mediated every exchange, which may have slowed follow-up prompts. They also note that GPT-4o, the model used, has already been superseded, so the specific constraint-stacking finding is tied to a tool students can no longer access in that form.

## What this means for practice

- **Middle school instructors.** Give GenAI tasks a real client and a real audience; agency grows from responsibility to someone, not from a better prompt template.
- **Curriculum designers.** Model the roles explicitly before groups use them, because a role structure that is announced but not demonstrated is only partially taken up.
- **Instructors teaching prompting.** Teach constraint checking rather than constraint stacking: after generating, verify each requirement separately.
- **Programs serving underrepresented students.** Build ethical use into making, so [[equity-in-ai-education|equity]] work is about access to a capable tool and a meaningful task, not only about warnings.

## Limitations

- One week-long camp, 33 students, a single program and a single nonprofit client; no comparison group.
- Qualitative case with quantified coding; trends are descriptive and not causal.
- All GenAI access was mediated by mentors transcribing prompts, which may have reduced follow-up refinement.
- GPT-4o has been phased out, so the constraint-stacking result is tied to that model generation.

## Citation

Sager, M. T., Walkington, C., & Milton, S. (2026). [*Developing responsible GenAI use through authentic tasks: middle school girls’ role-based prompting in cybersecurity*](https://doi.org/10.1007/s11423-026-10754-4). *Educational Technology Research and Development*.

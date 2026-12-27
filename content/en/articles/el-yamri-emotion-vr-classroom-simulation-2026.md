---
title: "Emotion-Related Responses in VR Classroom Simulations: An AI-Based Analysis of Preservice Teachers’ Conflict Management"
created: "2026-12-27T08:57:32-05:00"
updated: "2026-12-27T08:57:32-05:00"
published: "2026"
type: article
sources: ["raw/papers/el-yamri-emotion-vr-classroom-simulation-2026.md"]
authors: ["Meriem El-Yamri", "Ibis Marlene Álvarez Valdivia", "Borja Manero"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14140-8"
source_url: "https://doi.org/10.1007/s10639-026-14140-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [mixed-methods-research, qualitative-research]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, faculty developers, researchers]
foundations: []
pedagogy: []
technology: [simulation, virtual-and-augmented-reality, affective-computing, learning-analytics]
assessment: [self-report-measures]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** El-Yamri, Álvarez Valdivia, and Manero analyzed 22 Spanish preservice teachers who each handled a sequence of simulated classroom conflicts in an immersive [[virtual-and-augmented-reality|virtual reality]] environment, combining [[affective-computing|AI-based vocal emotion analysis]] with [[qualitative-research|qualitative coding]] of coping strategies in a [[mixed-methods-research|mixed-methods]] design. Across 66 scenario units, the [[simulation|simulations]] produced mixed and persistent emotion-related patterns rather than a clean recovery: ambivalence and conflict dominated the opening moments, negative emotion rose as conflict escalated, and tension often remained after participants acted. The authors present the pairing of simulation records with [[self-report-measures|self-reported accounts]] as a way to broaden [[learning-analytics|learning analytics]] of emotionally demanding teaching, not as a way to decide which source is more accurate.

## Key Findings

1. Preservice teachers began the simulated conflicts already in mixed states, with an ambivalent or tension-laden classification as common as any single feeling.
2. Negative emotions grew more frequent once the conflict escalated, most visibly in the teacher-directed insult and the peer-conflict scenarios.
3. Acting on the conflict did not resolve the feeling: heterogeneous, tension-laden profiles often persisted into the final phase.
4. Compromise and domination were the most frequently coded coping strategies, with more directive responses where the interaction was more demanding.
5. Strategy and emotion category were descriptively linked in the peer-conflict scenario, but that association rests on sparse cells and is labeled exploratory.
6. Interview recordings analyzed the same way yielded mostly ambiguous-emotion indicators and far less differentiated profiles than the simulation audio.

## Design, sample, and measures

Participants were 22 preservice teachers enrolled in a Master's degree in Secondary Teacher Education at two Spanish universities. Most were women (63.6%), and the mean age was 25.6 years. Each participant worked through three conflict scenarios in Didascalia Virtual-ClassRoom, an immersive [[virtual-and-augmented-reality|virtual reality]] environment built for teacher education. The scenarios fixed the trigger but not the response: a student's insulting comment, two students defying rules and refusing to separate, and a group-work disagreement in which one student withdraws. The system registered gaze, proximity, tone of voice, and language use, and virtual students adjusted to participant actions. Because every participant completed all three scenarios in the same fixed order, the study treated the 66 scenario-level units as repeated observations of the same people.

Each scenario was recorded with Camtasia and followed by a brief semi-structured interview about what the participant felt and how they responded. Hume AI's [[affective-computing|prosody model]] processed both the simulation audio and the interview audio, returning intensity scores across a fine-grained set of emotion labels. The research team then grouped those labels into five core categories plus two composites: ambivalence, where positive emotion co-occurred with other categories, and conflict, where two or more non-positive categories co-occurred. Coping strategies were coded from the video in a framework adapted from Thomas and Kilmann, and the two coders resolved differences through discussion and review of the evidence.

## Mixed feelings that do not settle

The aggregated results show emotional states that fluctuate and linger. In the teacher-directed scenario, ambivalence covered 72.7% of units at the opening; in the peer-conflict scenario, conflict covered 59.1% at the opening. Negative emotion became more frequent during the conflict phase in the first two scenarios, while conflict stayed prominent in all three. By the response phase the profile was still heterogeneous: conflict was the most frequent category at the end of the teacher-directed scenario (40.9%), and in the group-work scenario negative emotion, ambivalence, and conflict remained together.

The authors' reading is that a coping response and an emotionally settled state do not move at the same pace. The case they illustrate follows that shape: a participant described feeling stressed when insulted, then disconnecting and eventually laughing. The paper is careful about what this does not show. The data cannot establish emotion regulation as a process, and the authors list novelty effects, performance pressure, and the structure of the scenarios as alternative explanations for the patterns, alongside the conflict content itself.

## Coping strategies and their emotional company

Compromise and domination were the most frequently coded strategies across the three scenarios. In the teacher-directed scenario, participants more often paired compromise with lower-directiveness responses such as avoidance; in the peer-conflict scenario, domination increased; in the group-work scenario, compromise and domination again predominated. When the strategies were grouped into less-directive or avoidant responses and more-directive responses, the peer-conflict scenario showed the clearest descriptive split. Emotional conflict accounted for 14 of the 18 more-directive cases and for none of the four less-directive cases. The chi-square test (13.597, four degrees of freedom) gave p = 0.009, and Fisher's exact test gave p = 0.006. However, 90% of cells had expected frequencies below five, with a minimum of 0.18, and no significant association appeared in the other two scenarios.

The authors treat these tests as exploratory. They note that the test assesses the whole table and cannot isolate the contribution of one emotion category, and they explicitly decline causal claims about emotion producing a strategy or the reverse. The pattern they defend is weaker and more useful: emotion-related responses and coping strategies co-occurred in ways that varied with the interpersonal demand of the conflict.

## Two accounts of the same conflict

Interview audio processed by the same model looked different from the simulation audio. Ambiguous emotions dominated the interviews (72.7% of participants in the first scenario), positive and negative emotions appeared at low levels, and ambivalence was largely absent. The authors attribute part of the gap to the conditions of speaking: participants responded to an unfolding conflict in the simulation but retrospectively described and interpreted it in the interview. They also point to the mutually exclusive recoding rule, which assigns ambivalent moments to one category only, and to limits in how the model handles the two kinds of speech. Neither source is treated as a more accurate window on internal states.

That caution extends to the tool. Hume AI is proprietary, so its model architecture, thresholds, and calibration are not accessible, and validation evidence for Spanish-speaking preservice teachers in VR-based simulations is thin. The study therefore calls its outputs indicators derived from vocal expressive behavior. Used this way, the pairing of simulation recordings, interview accounts, and coded strategies lets a debrief discuss where the three sources agree and where they part.

## What this means for practice

- **Instructors.** Treat ambivalence as an ordinary part of managing conflict, not a sign of professional inadequacy, and use the moment in debrief to ask which feelings arrived together.
- **Faculty developers.** Put the AI trace next to the participant's own account and make the discrepancy the discussion prompt; present the output as a provisional reading, not a diagnosis.
- **Instructional designers.** Build debriefing and scenario counterbalancing into the sequence, and do not score participants on automated emotion labels.
- **Researchers.** Report vocal indicators as exploratory, report agreement for strategy coding, and keep retrospective accounts as a complementary source rather than a benchmark.

## Limitations

- The sample was 22 preservice teachers at two Spanish universities, and the fixed scenario order may have introduced fatigue or familiarity effects.
- Contingency tables were sparse, the repeated-measures structure was not modeled, and the one significant association is exploratory.
- The seven emotion categories were constructed by the team, and the mutually exclusive recoding may have shaped the contrast between ambiguity and ambivalence.
- No kappa or percentage-agreement coefficient was reported for the initial independent coding of coping strategies.
- The analysis tool is proprietary, and its validation in this educational simulation context is limited.
- Simulated conflict is not naturalistic classroom behavior, and the study offers no evidence that responses transfer to real classrooms.

## Citation

El-Yamri, M., Álvarez Valdivia, I. M., & Manero, B. (2026). [*Emotion-Related Responses in VR Classroom Simulations: An AI-Based Analysis of Preservice Teachers’ Conflict Management*](https://doi.org/10.1007/s10639-026-14140-8). *Education and Information Technologies, 31*(16), 8899–8926. https://doi.org/10.1007/s10639-026-14140-8

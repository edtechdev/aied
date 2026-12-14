---
title: "Who makes pedagogical decisions? Teachers' perspectives on generative AI–supported instructional design: a Q methodology study"
source_url: "https://doi.org/10.3389/fpsyg.2026.2057601"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/ozmen-teacher-pedagogical-decisions-genai-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [teacher education]
level: [secondary]
methods: [qualitative-research]
research_method: [survey]
audience: [instructors, instructional designers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Özmen asked 42 Turkish primary and lower-secondary teachers, all of whom had used [[generative-ai|generative AI]] for teaching, to rank 42 statements about who should make pedagogical decisions when AI helps design instruction. Every teacher sorted into the same forced shape, and a three-factor solution retained 41 of the 42 sorts. The factors are Selective and Reasoned Human–AI Partnership (14 sorts), AI-First Pragmatic Task Delegation (13) and Teacher-Centered Pedagogical Authority (14). All three rejected the idea that evaluating an AI-generated design takes less professional thought than building one, and two of the three put letting AI have the final say at the very bottom. The remaining differences concern where authority sits in the process, not whether teachers keep it.

## Key Findings

1. **Three viewpoints emerged, and they concern the conditions of delegation rather than whether to use AI.** 41 of 42 sorts defined Selective and Reasoned Human–AI Partnership (14), AI-First Pragmatic Task Delegation (13) and Teacher-Centered Pedagogical Authority (14); one defined none.
2. **No group treated review as cheap work.** The statement that evaluating an AI-generated design takes less professional thinking than building one from scratch was rejected in all three factors, including the most delegation-friendly.
3. **Delegation and authority came apart.** The AI-first group ranked "AI may make more accurate decisions than I can" at the top, along with the view that delegating routine tasks frees teachers for more important pedagogical problems, yet denied that AI knows its students better than the teacher and gave letting a trusted tool decide only mild support.
4. **The partnership group calibrates trust to stakes and to justifiability.** Its highest placements were that trust should depend on the importance of the decision, and that the real problem is a teacher who can no longer explain the decision. It preferred alternatives to ready-made solutions.
5. **The teacher-centered group puts authority at the start of the process.** Its top two were that teachers should have the final say even when AI looks better, and that forming an independent judgment first makes evaluation more critical. It also insisted teachers define the problem before consulting AI, which the AI-first group rejected.
6. **No group accepted the loss-of-authority story.** None endorsed the claim that co-design weakens teachers' authority or that a professional-looking recommendation needs no verification; the AI-first group rejected the idea that becoming a selector and supervisor is a professional loss.
7. **The labels are sharper than the data.** The paper concedes that AI-first openness fell short of transferring authority, and the two teacher-retaining factors correlated positively while the AI-first factor correlated negatively with the teacher-centered one.

## Study Design & Method

Q methodology correlates people rather than items, so each teacher's whole ranking is the unit of analysis. The 42 participants were practicing teachers in Turkish Ministry of National Education schools, recruited purposively through the author's network and required to have used generative AI for instruction. Five taught primary classes and 37 lower-secondary subjects, across mathematics, Turkish, science, social studies, English, information technology and religious culture; 19 were women, 23 men, and 28 had six to ten years of experience.

The statements came from a review of 28 sources and a focus group with six teachers, giving 18 candidates alongside 37 from the literature. Five academics rated them; 11 were removed, several rewritten and two added, leaving 46. A pilot with five further teachers removed four more whose content was covered elsewhere. The final 42 were balanced across the paper's three concepts: 12 on autonomy and agency, 11 on trust, 11 on [[cognitive-offloading|cognitive offloading]] and eight on their intersections.

Each teacher sorted all 42 statements into an eleven-point grid from most unlike to most like their view, with fixed quotas at every position — two at each of the two outermost ranks, three at the next, four at the next, six at the next, and eight at zero. The quotas make the ranking express relative priority rather than absolute agreement, and a purpose-built web tool enforced them. Participants then wrote brief explanations for the statements at the extremes; these were read alongside the rankings but not analyzed thematically. Analysis compared three-, four- and five-factor solutions and kept the three-factor one, which retained 41 defining sorts while the fourth and fifth factors had none. One sort loaded on two factors and was assigned to the one explaining most of its variance; removing it moved four statements by one position.

## Delegation without abdication

The paper's central move is to separate the cognitive operations a teacher hands over from the question of who owns the decision. A teacher can be an enthusiastic delegator and still insist on final authority, and the AI-first group demonstrates it: routine planning, question writing and material development go to the tool, while the claim that AI cannot know the class as well as the teacher is rejected at the other end of the same sort.

Most arguments about teacher dependence assume that more use means less control. These sorts suggest the two quantities move separately. The AI-first teachers were not describing a handover. They were describing a division of labor in which the teacher remains the party who decides whether the output is good enough, which is also why every group rejected the idea that reviewing AI work is easy work.

## Two teacher-retaining positions and one capability claim

The labels imply three kinds of teacher; the arrays place two close together. Both the partnership and teacher-centered groups put letting AI have the final say at the bottom and both refused to skip verification. They differ over where in the process authority matters: the partnership group wants trust calibrated to stakes and decisions justified afterwards, while the teacher-centered group wants the problem defined before the tool is consulted.

The AI-first group is genuinely different, and its distinguishing feature is a belief about capability rather than a preference for convenience: AI may make better decisions than the teacher in some tasks. That belief, not enthusiasm for the tools, is what the sort captures. It is also the belief most exposed to evidence, and the one a school could move.

## Connection to the broader knowledge base

The study sits where [[agency|teacher agency]] meets the offloading literature, and its contribution is to show that the two are measured separately in teachers' own accounts. Work on offloading has tended to ask how much thinking is handed over; this paper asks what teachers believe they retain when they hand it over. For [[teacher-education|teacher education]] the three viewpoints are a more useful organizing device than a single competence list, because they name different failure modes — uncalibrated trust, unmonitored delegation, and problem framing surrendered to the tool. For [[human-in-the-loop-ai|human-in-the-loop design]] the finding is awkward: "teacher in the loop" is satisfied by all three viewpoints, including the one that would let AI define the problem.

## What this means for practice

- **Teacher educators.** Treat the three viewpoints as different starting points, not one training gap. Calibration, verification of delegated work, and problem framing before prompting are separate skills.
- **School leaders.** Because the AI-first position rests on perceived capability, publish evidence about where tools have and have not been reliable. Trust follows demonstrated accuracy better than exhortation.
- **Tool designers.** Require the teacher to state the problem before the tool generates options. That is where the viewpoints diverge most sharply.
- **Researchers.** Pair sorts with observation or recorded planning sessions; a ranking cannot show what a teacher does when a lesson is due tomorrow.
- **Policy writers.** Do not legislate "teacher in the loop" as a single behavior. These teachers mean different things by oversight, so a rule assuming one meaning misses the others.

## Limitations

- Q methodology cannot establish prevalence. Fourteen sorts defining a factor says nothing about how many teachers hold that view; the paper calls its generalization substantive rather than statistical. The forced distribution is the second constraint: a statement's position is relative to the other 41 and to the quota at each rank, so a high placement means "most like my view among these statements" rather than strong agreement, and a different statement set could produce a different array.
- The P-set was 42 teachers from one region, all with prior GenAI experience and recruited through the author's network, and 37 taught lower secondary. Upper-secondary, vocational and early-years teachers were absent, and subject balance was achieved by design rather than sampling.
- The findings describe expressed viewpoints, not observed decisions, and the paper collected nothing about workload or institutional expectations, which plausibly shape how authority is exercised. The statements are author-written and expert-filtered; 11 were dropped at expert review, and a viewpoint carried mainly by those statements would be invisible here. The factor labels, and the assignment of one cross-loading sort to its larger factor, are interpretive judgments, though removing that sort changed little.

## Citation

Özmen, E. (2026). [*Who makes pedagogical decisions? Teachers' perspectives on generative AI–supported instructional design: a Q methodology study*](https://doi.org/10.3389/fpsyg.2026.2057601). *Frontiers in Psychology*, 17, 2057601.

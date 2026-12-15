---
title: "AI-induced Deskilling in Medicine: A Mixed-Method Review and Research Agenda for Healthcare and Beyond"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
doi: "10.1007/s10462-025-11352-1"
published: "2025"
sources: ['raw/papers/ai-induced-deskilling-medicine-review-2025.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading]
pedagogy: [deskilling, professional-training, metacognition]
ethics: [automation-bias]
methods: [meta-analysis-systematic-review, qualitative-research]
research_method: [literature review]
audience: [medical educators, researchers]
page_kind: [synthesis]
discipline: [medical education]
evidence_context: non_educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Natali et al. (2025) review how AI decision support can erode medical expertise, pairing a systematic search of 22 papers with a narrative synthesis of 62. Mapping the concerns they found onto core [[medical-education|clinical]] competencies, they locate the vulnerability in physical examination, differential diagnosis, judgment and physician–patient communication. Their argument is that [[deskilling]] follows from lost practice opportunities rather than carelessness: if skill is retained through use, then the mix of cases a clinician handles unaided is effectively the [[curriculum-design|curriculum]], and automating routine cases removes it. They also describe upskilling inhibition, where trainees get fewer opportunities to build a skill in the first place, and warn that the loss can become institutional when no one in a department remembers how to do a task. The paper is a review and research agenda, not a new study, so its concerns describe what authors are worried about rather than how often it happens.

*This is a review and research agenda, not a new study: it synthesises published work and proposes a research program.*

## Key Findings

1. **Deskilling means lost skill, not missing skill.** Several papers defined it as a reduction in existing ability caused by a tool, distinct from never learning it.
2. **Losing practice is the mechanism.** Retention depends on use, so the cases a clinician works through unaided are what keep expertise alive.
3. **The loss hits those who must take over.** Manual skill is weakest among the heaviest users of automation, including clinicians expected to handle its failures.
4. **It is also institutional.** Automation can absorb a task until no one in a department remembers how to perform it.
5. **Confidence follows the skill.** The review found autonomy and confidence described as consequences of deskilling, which makes attitude-first remedies mistimed.
6. **The evidence is thin.** Concerns in published papers are not counts of incidence, and no reviewed study followed a cohort over time.
7. **The remedy belongs in the teaching design.** Deliberate unaided practice, double reading and human-first protocols keep a trial inside the loop.

## What the review did

Natali et al. combined two searches with different rules. A PRISMA-style [[meta-analysis-systematic-review|systematic review]] filtered the literature through deskilling terms, a medical-sector filter and AI decision-support terms, ending with 22 papers: interview studies, a rapid review, conceptual analyses and opinion pieces drawn from radiology, pathology, psychiatry and fertility medicine. A [[qualitative-research|narrative synthesis]] added 62 articles chosen for relevance rather than quality, covering human–AI interaction and how AI changes skills in organizations.

The authors then coded the concerns against the clinical skills assessed in a UK physicians' examination — physical examination, communication, differential diagnosis, clinical judgment and related competencies — and added two categories for concerns that did not fit: operational (teamwork, institutional effects) and AI-specific (automation bias, human–model interaction). No primary data were collected. The paper also includes a proposed research agenda on [[longitudinal-research|longitudinal study]], real-time monitoring and protective practices.

## What it found

The concerns cluster where judgment is exercised. Twelve of the 17 coded concerns mapped onto clinical competencies, led by differential diagnosis and clinical judgment, with physical examination and physician–patient communication close behind. The remaining concerns concerned teamwork, institutional fragility and how humans and models interact.

Two distinctions organize the argument. The first separates [[cognitive-offloading|delegation]] from dependence: the review treats the amount and difficulty of cases handled as the variable that governs expertise, so relieving a clinician of routine work is not a benefit if it shrinks the repertoire. The second separates five kinds of loss — technical, decision-making, social, moral and semiotic — where semiotic deskilling is a growing reliance on structured data in place of responsiveness to patient signs.

The evidence cannot quantify any of this. Its unit is a concern raised in a paper, so the counts describe attention in the literature, not prevalence in practice. The closest outcome evidence the review cites is a two-decade-old experiment reported secondhand in which computer-aided annotation worsened residents' electrocardiogram accuracy; no effect size is given. Nothing reviewed follows clinicians over time.

## Why the case mix is the curriculum

The causal claim rests on one premise: retention is use-dependent. If skill persists through practice, then the variable that governs expertise is how many cases of each kind a clinician works through unaided. That makes deskilling a scheduling decision before it is a character trait. If a tool triages the straightforward presentations, trainees lose familiarity with the bread-and-butter cases, and the difficult ones are read against nothing.

This reframes the usual remedies. Confidence and autonomy appear here as consequences of deskilling, not causes, which means programs that start by boosting [[self-efficacy]] or [[motivation]] may be treating the symptom. The review also links the mechanism to [[automation-bias]]: [[trust|trusting]] output a clinician cannot evaluate is a [[trust-calibration|calibration]] problem, and outputs a user can interrogate are the case for [[explainable-ai]] made on retention grounds rather than accuracy grounds. Keeping a sample of work unaided — double reading, or committing to a judgment before seeing the model's — preserves the practice that expertise depends on.

## What this means for practice

- **Clinical educators.** Schedule unaided practice, as aviation requires manual flying. Periodic reasoning exercises without decision support, logged as a proficiency requirement, keep the skill that a system failure would demand.
- **Instructors.** Fix the order of looking. Commit the human judgment first, then compare with the model; in double reading, interpret independently before comparing.
- **Program directors.** Protect the training case mix. Simple cases are what trainees need most, so if a tool absorbs them, rebuild them in [[simulation|simulation]].
- **Faculty developers.** Treat digital [[anxiety-and-stress|anxiety]] and over-trust as design issues. Give trainees and faculty a routine for questioning model output, not just a warning about it.
- **Researchers.** Measure retention, engagement and autonomy alongside accuracy, and ask for failure reports; the published record skews toward what worked.

## Limitations

- The review has no primary data, so it maps a discourse rather than establishing how often deskilling occurs or how large the effect is.
- Its competency framework was designed to assess students in controlled settings and may not capture the complexity of real clinical work.
- The narrative strand selected on relevance rather than quality, so it can chart themes but cannot weigh their evidence.
- The two key phenomena, erosion of existing skill and inhibited acquisition, remain hard to separate without agreed measures.
- Publication bias toward successful AI implementations and the pace of the technology both undercut what a review of this kind can capture.

## Citation

Natali, C., Marconi, L., Dias Duran, L. D., & Cabitza, F. (2025). [*AI-induced Deskilling in Medicine: A Mixed-Method Review and Research Agenda for Healthcare and Beyond*](https://doi.org/10.1007/s10462-025-11352-1). *Artificial Intelligence Review, 58*(11), article 356.

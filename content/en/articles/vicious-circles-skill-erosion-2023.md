---
title: "The Vicious Circles of Skill Erosion: A Case Study of Cognitive Automation"
created: "2026-12-11T13:13:29-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
doi: "10.17705/1jais.00829"
published: "2023"
sources: ['raw/papers/vicious-circles-skill-erosion-2023.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading]
pedagogy: [deskilling, professional-training]
methods: [qualitative-research]
research_method: [case study]
audience: [researchers, administrators]
page_kind: [evaluation]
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

> **Synthesis:** Rinta-Kahila et al. (2023) reconstruct how an accounting firm lost the skill to manage fixed assets over seven years of using automation, then discovered the loss when the software was replaced. Drawing on [[qualitative-research|interviews]] with accountants, managers, and the vendor, the authors model a vicious circle: the system worked reliably, so staff stopped attending to how it worked; the firm saw no reason to enforce [[professional-training|training]]; and the skill the software had taken over disappeared. The loss stayed invisible until a new system exposed the gap, leaving accountants unable to produce reports they were legally responsible for; the authors call it latent because no operational record showed the difference. Reliability is what kept the erosion hidden while the software worked. The lesson for a [[k-12|school]] or district is not that automation is bad, but that reliability removes the [[feedback|feedback]] that would keep a skill alive. This is a single case in one firm, modeled from retrospective interviews.

## Key Findings

1. **Reliability, not failure, caused the skill loss.** The software rarely erred, so accountants stopped checking, and nothing prompted them to keep the skill current.
2. **The fast remedy won the same burden.** Relying eased the task immediately; the slower path of maintaining skill paid off later, so it was dropped.
3. **Complacency spread from person to organization.** Because performance looked fine, the firm required training only for one key user and did not assess the skill.
4. **The loss surfaced only when the software was removed.** After the replacement, no one could allocate the depreciation differences the old system had handled silently.
5. **Knowledge concentrated in one person, then walked out.** The key user left after decommissioning, taking the remaining expertise, and clients began asking how figures could be trusted.
6. **Training and assessment reversed the trend.** Once aware, the firm made training mandatory, ran workshops, and wrote manuals; skills rose again within a year.
7. **The diagnostic is a probe, not a test.** Ask who can say where a number came from, who can produce it unaided, and who checks it.

## What the case was

AccComp, a pseudonym, is an international accounting firm in Northern Europe with nearly 1,000 employees and about 130 million euros in revenue. For roughly seven years its accountants used FAMSyst to manage fixed assets: the system calculated depreciation and produced the tax report from a single push of a button. In 2015 the firm replaced FAMSyst and its main system to standardize its architecture, leaving no fixed asset automation. Accountants had to return to manual work in spreadsheets. The researchers set out to study accounting automation; in the first interviews, three experienced accountants said they could no longer manage fixed assets without the removed system. The data are 25 semi-structured interviews with 16 participants from November 2016 to September 2020, 11 documents, and four overlapping lines of inquiry. Two authors open-coded the transcripts; the team built competing causal diagrams in a system dynamics approach and settled on the Shifting the Burden archetype. Two applicability checks followed with practitioners elsewhere.

## The two loops

Skill erosion is modeled as a competition between two responses to the same burden. Mindful conduction means attending to the activity, maintaining domain knowledge, and assessing outputs; it lightens a hard task by building competence, but only after a delay long enough that the benefit is invisible when the choice is made. Reliance lightens the task immediately. The fast loop therefore wins wherever nothing countervails, and its side effect closes a reinforcing loop that makes the task harder later. Reliability makes the side effect likely rather than accidental: a system that fails periodically supplies the disconfirming events that would send a user back to the manual task, while one that never fails supplies none. FAMSyst rarely erred, handled legislative updates, and offered explanations on demand. Because explanations were available, reliance was defensible without reading them; the accountants rarely did. At the organizational level, reliance produced visible performance with no visible harm, which weakened enforcement: training was mandatory only for the key user, others were encouraged, and skills were not assessed. The loss stayed latent because an accountant who can no longer do the task and one who stopped looking appear identical in the records.

## Why it matters beyond accounting

The case adds a lag to [[cognitive-offloading|offloading]]. A decision to rely on a tool is paid at the next unaided attempt; a stock of such decisions is paid years later, often by someone who never made them. It also separates [[deskilling]] as a managerial strategy from skill erosion as an unintended by-product of reliability. For schools, the parallel is any tool that plans, grades, writes feedback, or keeps records: the question is not whether it works, but who can do the task unaided if it is withdrawn. The case also runs the mechanism backward, its strongest evidence. Once aware, the firm made training mandatory, ran workshops, wrote manuals, and moved knowledge from the team leader into the team; skill levels recovered by 2017. A correlation would not predict that recovery, but a slack link being tightened would. The model cannot give magnitude: it is a conceptual diagram, not an estimated one. The three facets — activity awareness, competence maintenance, and output assessment — also give an [[assessment]] starting point, because they are observable before the loss is irreversible and make [[metacognition]] visible.

## What this means for practice

- **School and district leaders.** Treat replacing a grading, planning, or data system as a skills audit; establish what the software does that no one else can.
- **Principals and team leads.** Make skill maintenance mandatory and assessed, not encouraged; an available but unread explanation is not a safeguard.
- **Instructional technology staff.** Avoid concentrating a domain in one key user; document the workflow and rotate responsibility so a departure does not remove the knowledge.
- **Assessment designers.** Probe the three facets: who can say where a number came from, who can produce it unaided, and who checks the output.
- **Teacher educators.** Teach the habit of monitoring the tool at the moments that matter; reliability is the condition that erodes it.

## Limitations

- One firm and one task, chosen for access; the model explains why and how, not how often.
- Retrospective interviews reconstruct the process from memory; there was no real-time observation.
- Only four employees experienced the erosion firsthand; their accounts converged with other informants.
- The causal model is conceptual, not estimated; it cannot say how much erosion a given choice produces.
- Voices outside the firm are missing; skill was not measured directly, and mindfulness stood in for it.

## Citation

Rinta-Kahila, T., Penttinen, E., Salovaara, A., Soliman, W., & Ruissalo, J. (2023). [*The Vicious Circles of Skill Erosion: A Case Study of Cognitive Automation*](https://doi.org/10.17705/1jais.00829). *Journal of the Association for Information Systems, 24*(5), 1378-1412.

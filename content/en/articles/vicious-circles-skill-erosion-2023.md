---
title: "The Vicious Circles of Skill Erosion: A Case Study of Cognitive Automation"
created: "2026-12-11T13:20:00-05:00"
updated: "2026-12-11T13:20:00-05:00"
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
---

> **Synthesis:** Rinta-Kahila, Penttinen, Salovaara, Soliman and Ruissalo follow one accounting firm through seven years of fixed asset automation and reconstruct the resulting [[deskilling]] as a system-dynamics model built from 25 interviews with 16 participants. The claim is structural, not personal: offloading a burdensome task relieves it at once, breeds complacency at the individual and organizational level, and removes the practice that sustained the skill. Erosion stayed invisible while the software worked, surfacing only when the firm replaced it and the accountants could no longer produce reports they were legally accountable for.

## Key Findings

1. **The organization removed the practice, and the skill went with it.** For seven years the firm's accountants ran fixed asset management through software that calculated depreciations and produced the tax form. When it was replaced in 2015, they could no longer allocate the differentials it had handled silently: "We kind of didn't even know [that FAMSyst] did this."
2. **Two remedies competed for the same burden, and the fast one won.** Mindful conduction—attending to activities, maintaining domain knowledge, checking outputs—builds the skill that lightens a hard task, but only after a delay. Reliance lightens it now. The paper models them as rival loops, and the fast one took the burden wherever nothing countervailed.
3. **Complacency, not fear of the machine, did the damage.** The accountants did not mistrust the system; they stopped attending to it because it never failed. "There was no danger, because [FAMSyst] worked. It worked!"
4. **Mindfulness fell on all three facets: activity awareness, competence maintenance, output assessment.** The explanation function was rarely opened; accountants tuned out of training because the content was "thought out behind the software"; one "just copy-pasted" the system's suggested answer to a tax inquiry.
5. **The organization joined the loop.** Efficiency without visible harm removed the business case for maintenance: training was mandatory only for the key user, the rest were "merely encouraged," and skills "were not assessed in any way."
6. **The loss surfaced only when the automation was withdrawn.** Managers replaced the system to standardize the architecture, "not fully aware of the extent to which FAM functionality was embedded," and learned of it from client and tax-agency queries about mismatches.
7. **Expertise concentrated in one person, then left.** Maintenance sat with a key user who resigned after the decommissioning decision; the firm brought in the vendor's consultants, and a client asked "How can we trust your figures now?"

## Study Design & Method

The design is a single revelatory case—a firm that did not know what it had lost. The researchers set out to study accounting automation and found, in the first interviews, three experienced accountants unable to perform fixed asset management without a system the firm had removed. AccComp is an international accounting firm of nearly 1,000 employees in Northern Europe.

The data are 25 semi-structured interviews with 16 participants from November 2016 to September 2020, 156,802 transcribed words, and 11 online documents, collected in four overlapping inquiries: orientation with 13 AccComp informants; the task, technology and vendor; a return for organizational policy and the decommissioning; and validation interviews shaped by the emerging model. Two authors open-coded in Atlas.ti; the team built competing causal diagrams until the Shifting the Burden archetype fit. Two applicability checks followed with practitioners from two other accounting firms, testing whether the model is understandable and useful, not whether it predicts.

## Why reliability, not failure, drives the erosion

Skill erodes because the same burden admits two remedies, and only the slow one builds skill. Mindful conduction lightens a hard task by building competence, but only after a delay long enough that the benefit is invisible at the moment of choice. Reliance lightens it at once. Two balancing loops therefore compete, and a side effect of the fast loop closes a reinforcing one.

Reliability makes that side effect inevitable rather than accidental. A system that fails periodically supplies the disconfirming events that would send a user back; one that never fails supplies none. FAMSyst rarely erred, handled the task's full complexity including legislative updates, and carried explanation features. The third matters most: because explanations were available on demand, reliance was defensible without consulting them, and the accountants rarely did; a feature meant to support learning licensed skipping it.

The organizational loop turns a habit into a condition. Reliance produced performance the firm could see, and performance with no visible harm is evidence that maintenance is unnecessary. Enforcement weakened, and mindfulness fell across the unit. Neither loop is visible from inside: an accountant who can no longer do the task and one who has merely stopped needing to look identical in every operational record. That is why the authors call the loss latent.

The case also runs the machine backwards, the best evidence for the structure. Once aware, the firm made training mandatory, ran case workshops, required written manuals, and moved know-how from the team leader into the team; skill levels trended upward by mid-2017. A correlation would not predict that recovery; a slack link being tightened would. What the model cannot supply is magnitude: a conceptual diagram, not an estimated one, so no coefficient tells a manager how much erosion a choice buys.

## Connection to the broader knowledge base

The paper's contribution to [[deskilling]] is the coupling of levels. Loss in a person and loss in an organization are described separately; here they are two loops sharing a variable, mindful conduction, so a firm's response to individual loss—stop enforcing maintenance, since it looks unnecessary—becomes a cause of further loss. They also keep the term "skill erosion" because "deskilling" names a managerial strategy of moving work to cheaper labor.

Against [[cognitive-offloading]], the case adds latency. Offloading is a decision made during work, paid for at the next unaided attempt; erosion is the stock of such decisions, paid for years later by someone who never made them. The mechanism is transactive memory: people learn what the system knows and let it replace knowing the thing.

Complacency is the attentional cousin of [[automation-bias]] and the reason [[trust-calibration]] has to be read over time. Bias is favoring a suggestion against evidence; complacency is not looking for evidence. Both are rational responses to a system that is right, so more explanation cuts both ways. Copy-pasting tax responses is [[cognitive-surrender]] under a duty still held, and the difficulty of sustaining augmentation belongs with [[human-ai-collaboration]].

Two consequences follow. Motivation fell because practice did, so [[motivation]] or [[self-efficacy]] interventions arrive after the cause. And the diagnostic proposed is not a skill test but a probe of the three facets—who can say where a figure came from, who can produce it unaided, who checks it—giving [[assessment]] something to measure before the loss is irreversible and making [[metacognition]] observable at work.

## What this means for practice

- **Firm partners and operations leads.** Treat a replacement as a skills audit: establish what the software does that no one else can.
- **Team leaders.** Make maintenance mandatory and assessed. Training that is merely encouraged and skills that are never assessed are what let the loop run.
- **IT and enterprise architects.** Never concentrate a domain in one key user; the single point of knowledge left with the person who held it.
- **Vendors and designers.** An explanation available but unused is worse than none, because its presence justifies reliance. Put it in the workflow, not behind a help key.
- **Professional bodies and accreditors.** Erosion transfers bargaining power to the software provider; periodic unaided performance, not vendor certification, is the counterweight.

## Limitations

- No real-time longitudinal observation: cross-sectional interviews plus retrospective accounts reconstruct the mechanism from memory.
- Only four employees in the final sample had experienced the erosion firsthand, though their accounts converged with other informants.
- The authors can say why and how skills eroded, not when; they call for repeated surveys in one organization.
- One case, one country, one task domain, chosen for access rather than representativeness; other explanations may exist.
- Voices outside the firm are missing—other managers, developers, legal experts, tax officials.
- Skill is hard to measure and its requirements shift, so mindfulness stands in for skill; no prevention intervention was tested.

## Citation

Rinta-Kahila, T., Penttinen, E., Salovaara, A., Soliman, W., & Ruissalo, J. (2023). [*The Vicious Circles of Skill Erosion: A Case Study of Cognitive Automation*](https://doi.org/10.17705/1jais.00829). *Journal of the Association for Information Systems, 24*(5), 1378-1412.

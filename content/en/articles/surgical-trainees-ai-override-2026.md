---
title: "From Open Conversion to AI Override: Preparing Surgical Trainees for Unreliable AI"
created: "2026-12-11T13:13:29-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
doi: "10.2196/104956"
published: "2026"
sources: ['raw/papers/surgical-trainees-ai-override-2026.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading, ai-literacy]
pedagogy: [deskilling, professional-training]
ethics: [automation-bias]
discipline: [medical education]
research_method: [theoretical analysis]
audience: [medical educators]
page_kind: [commentary]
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

> **Synthesis:** Ngwu (2026) argues that [[professional-training|surgical training]] needs a competency the author calls AI override: noticing when an AI prompt, overlay or alert is unreliable, incomplete or unsafe, and pausing, verifying or rejecting it. The paper is a viewpoint with no participants of its own. It builds its case from simulator trials, experiments on misleading AI advice, endoscopy studies with mixed results and aviation research, then proposes a [[simulation|simulation]] station that two trained raters could score. The author's claim is that [[trust-calibration]] of this kind must be taught rather than assumed, because familiarity with a tool does not produce the habit of checking it. The evidence is borrowed from other fields and the proposal is untested, so the argument is a precautionary case for a [[curriculum-design|curriculum]], not a demonstration that AI causes surgical [[deskilling|deskilling]]. The remedy it sketches is a simulation station where a resident meets a tool that is mostly right and wrong once, and is scored on what happens next.

*This is a viewpoint, not a study: it has no participants or outcome data and argues from published evidence in several fields.*

## Key Findings

1. **AI-assisted performance is not evidence of unaided competence.** Scores earned with a tool in the loop say little about what a trainee can do when it is absent.
2. **The skill at risk is supervision, not just hands.** Pilots kept manual flying but lost tracking and failure recognition; in surgery the cognitive layer is the exposed one.
3. **Whether skill returns after withdrawal is unsettled.** Endoscopy studies disagree in design, endpoint and exposure, so neither reassurance nor alarm is warranted.
4. **Override breaks into observable steps.** Naming the basis for [[trust|trust]], noting discordance with the field, pausing, verifying, escalating and documenting the decision.
5. **[[assessment|Assessment]] should test misleading guidance, not only absent guidance.** A trainee needs to be scored on catching a wrong suggestion, not just on working alone.
6. **Calibration cuts both ways.** [[automation-bias|Over-acceptance]] and over-rejection are both failures; a trainee who ignores a correct prompt is not calibrated either.
7. **Nothing proposed has been tested yet.** The curriculum and the scoring station are principles and illustrations, not evaluated designs.

## What the paper is

Ngwu writes as a thoracic surgeon, and the essay is a Viewpoint: it defines a construct, reviews evidence from surgical training, radiology, AI-assisted endoscopy and aviation, and converts it into safeguards and a draft assessment. Its central [[metaphors-and-analogies|analogy]] is conversion to open surgery during minimally invasive procedures. Conversion is not a technical failure but a safety maneuver, and it depends on the surgeon keeping a set of foundational skills intact. The parallel competency for AI is the ability to step outside the tool's guidance and act on independent judgment.

The paper's argument is couched as plausible and preventable rather than proven. It does not claim that AI causes surgical deskilling; it claims that the risk is credible enough to design against, and that current assessment would not catch it.

## What the evidence suggests

Assisted scores are the first problem. In a virtual-reality simulator trial, AI-informed personalized instruction beat an intelligent tutor on selected practice trials and on [[transfer-of-learning|transfer]], but the outcome was performance with the tool present; unaided retention was not measured. The same gap opens in assessment more broadly: a trainee who catches and corrects a bad suggestion has demonstrated something real, yet it is not evidence of independent completion.

The second problem is where the loss lands. In a simulator study of airline pilots, instrument scanning and manual flying held up while cognitive work — tracking position, recognizing instrument failures — degraded, and disengagement from supervising the automation predicted the loss. That shifts the worry from manual dexterity to vigilance and judgment. Experimental work points the same way: misleading AI explanations lowered diagnostic accuracy in [[medical-education|medical students]] while correct explanations did not reliably raise it, and less experienced mammography readers were the most swayed. Perspective and experience do not immunize; [[ai-literacy|trained verification]] is the factor the author treats as protective.

The endoscopy evidence is genuinely mixed. One multicenter observational study reported lower unassisted detection after AI was introduced; a three-phase trial found better detection during assistance for less experienced endoscopists but no significant persistent change after withdrawal; a single-center study found unassisted detection maintained. The author reads this as reason for a curriculum rather than a verdict.

## What the curriculum proposes

The design rests on protected unaided practice before any AI assistance, staged exposure with cues faded, repeated measurement of unaided performance, simulation of misleading or failed guidance, and periodic refresher work on low-frequency fallback skills. The author separates these into provisional principles and pairs them with a table mapping kinds of surgical AI to a risk, a safeguard and a candidate measure.

The illustrative station gives a senior resident a laparoscopic cholecystectomy scenario. Several overlays are adequately supported, then one mislabels an incompletely characterized biliary structure as the cystic duct and recommends clipping. Critical errors include clipping on that advice and also treating a restatement by the same system as verification. Scoring runs in both directions, so blind rejection of correct advice counts too. The author warns that one scenario does not establish entrustment and that high-stakes use should wait for [[assessment-validity|validity]] evidence.

## What this means for practice

- **Program directors.** Write verification and escalation into the curriculum as named behaviors with stage-appropriate expectations, rather than assuming they follow from exposure.
- **Simulation leads.** Score misleading, absent and correct AI guidance in separate scenarios. Keep deliberately wrong guidance inside simulation, never in live care.
- **Competency committees.** Do not read an AI-assisted score as evidence of independent competence. Triangulate with observation and unaided performance before entrustment decisions.
- **Clinical teams.** Name the tool, its failure modes and the escalation route in the preoperative briefing, then pause and verify against primary evidence when guidance conflicts with the operative field.
- **Faculty developers in low-resource programs.** Annotated operative videos, scripted AI recommendations and faculty-led observation carry most of the design without a costly [[edtech-platform|platform]].

## Limitations

- The argument is conceptual and precautionary: it is not proof that AI causes surgical deskilling, and direct [[longitudinal-research|longitudinal]] evidence in surgical trainees is sparse.
- Supporting studies come from radiology, endoscopy, aviation and automation research, differing in task, expertise and consequence, so none establishes causation here.
- Nothing proposed has been tested: the safeguards are principles, the measures candidates, and the blueprint illustrative, with no reliability or rater-agreement data.
- The view is one author's, at one institution, drawn from published literature, and it offers no estimate of the opposite failure — indiscriminate rejection of correct advice.

## Citation

Ngwu, D. C. (2026). [*From Open Conversion to AI Override: Preparing Surgical Trainees for Unreliable AI*](https://doi.org/10.2196/104956). *JMIR Medical Education, 12*, e104956.

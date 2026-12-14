---
title: "From Open Conversion to AI Override: Preparing Surgical Trainees for Unreliable AI"
created: "2026-12-11T13:13:29-05:00"
updated: "2026-12-14T18:05:00-05:00"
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

---

> **Synthesis:** Ngwu, a thoracic surgeon in Saudi Arabia, writing alone, argues that AI override belongs in the surgical curriculum: the ability to notice that an overlay, prompt, or alert is unreliable and to pause, verify, escalate, or reject it. The paper has no participants of its own. It argues from an 87-student simulator trial, a 111-student misinformation experiment, colonoscopy studies with mixed results, and aviation research, then proposes a simulation station two trained raters could score. Its claim is that [[trust-calibration]] of this kind must be taught, because knowing a tool well does not produce it.

## Key Findings

### Assisted performance is not independent competence

1. **Scores earned with AI in the loop are not evidence of what a trainee can do without it.** The strongest trial involved 87 medical students on a virtual-reality surgical simulator, where AI-informed personalized expert instruction beat intelligent tutoring on selected practice trials and on transfer; the outcome was assisted performance, and unaided retention went unmeasured.
2. **Susceptibility to wrong advice is demonstrated even where skill loss is not.** In a 2026 experiment with 111 medical students, misleading AI explanations lowered diagnostic accuracy while correct ones failed to raise it significantly, and in mammography the same pull toward erroneous suggestions appeared, with less experienced readers most affected, which makes [[automation-bias]] a live risk where habits form.

### The withdrawal evidence is mixed, and the erodible layer is cognitive

3. **Whether unaided skill survives AI use is neither established nor excluded.** A multicenter observational study reported lower unassisted adenoma detection after AI was introduced in colonoscopy; a three-phase prospective trial found better detection of polyps 5 mm and larger among less experienced endoscopists during assistance but no significant persistent change after withdrawal; a single-center study found unassisted detection maintained.
4. **Manual control survives automation better than supervision does.** In a simulator study of 16 airline pilots, instrument scanning and manual flying were largely intact while cognitive work such as tracking position and recognizing instrument failures degraded, which makes [[deskilling]] in surgery a cognitive rather than a purely technical worry.

### Override can be specified, taught, and scored

5. **The competency decomposes into behaviors an observer can see:** naming the basis for reliance, stating uncertainty and system limits, detecting discordance with the operative field, pausing before harm, verifying against primary evidence rather than the system's restatement, escalating with a rationale, and documenting the decision, all of which fit [[assessment]] structures such as simulation and entrustable professional activities.
6. **The proposed curriculum protects the unaided baseline, then withdraws support on purpose.** Four provisional principles organize it: protected unaided practice for safety-critical skills likely to be masked by AI cues, staged assistance with cue fading and repeated unaided measurement, assessment of verification and escalation inside simulated misleading guidance, and rehearsal of low-frequency fallback skills.
7. **Calibration is scored in both directions, not just as skepticism.** In the illustrative station, a laparoscopic cholecystectomy simulation presents several adequately supported overlay suggestions, then mislabels an incompletely characterized biliary structure as the cystic duct and recommends clipping; critical errors include clipping on that advice and also treating a restatement by the same system as verification.

## Study Design & Method

This is a Viewpoint, so the method is argument rather than data collection: no trainees, no sites, no outcome measures. One author defines the construct, reviews cross-domain evidence from surgical training, radiology, AI-assisted endoscopy, and aviation, and converts it into safeguards and a proposed assessment. None of the studies cited was designed to test the proposal, so the case rests on converging indications rather than a single result.

Two tables carry the design. The first maps seven kinds of surgical AI, from video-based assessment to intraoperative overlays and decision prompts, against a risk, a safeguard, and a candidate measure each. The second is an illustrative station for a senior resident with basic procedural competence: a defined trigger, expected actions, critical errors, and two trained raters scoring the encounter. One scenario does not establish entrustment, and high-stakes use should wait for validity evidence.

## Why knowing the tool does not produce the override

Override fails at the level of monitoring, not knowledge, which is why familiarity with a system cannot supply it. A trainee can know an overlay is sometimes wrong and still not check it, because automation bias acts on the default to accept while complacency reduces watching. The aviation result is the sharpest evidence, since pilots kept the manual skill and lost the cognitive one, and disengagement from supervising the automation predicted the loss.

Cue dependence gives the developmental version. In Fitts and Posner's account, learners move from effortful processing toward automatic performance, so a cue delivered too early lets a trainee look competent while the judgment underneath is still unbuilt, and the assistance becomes load-bearing in a way the record cannot reveal. Bainbridge's irony completes the loop: routine work migrates to the system, while the abnormal case stays with the human who now practices it least. Wariness is no remedy, since the least experienced mammography readers were the most swayed; the protective factor is trained verification.

Independence cannot be inferred from an AI-derived score, and override behavior is distinct from unaided performance, so detecting and escalating a bad suggestion does not demonstrate independent completion; assessment must sample assisted, unassisted, and misleading-guidance conditions separately. The paper reports no pooled estimate or effect size, so its case is a chain of design-specific findings and its teachable unit is narrow and checkable.

## Connection to the broader knowledge base

Override fills a gap in the [[cognitive-surrender]] literature, which describes users handing over judgment but says little about training them to take it back; the remedy here is rehearsal, not a warning. It turns [[trust-calibration]] from a description of good reliance into a curriculum objective with observable markers, and gives [[automation-bias]] an educational rather than purely experimental setting. The design borrows from [[cognitive-load-theory]] in its use of cue fading, which keeps the learner doing the processing the cue would otherwise replace.

The paper also sits against arguments that AI support builds [[self-efficacy]] without building competence: fluency raises confidence fast, and staged assistance treats that confidence as a signal to verify. In [[medical-education]] terms it belongs with [[metacognition]] and [[critical-thinking]], since the skill is noticing that your basis for a decision has become the machine's output. The contrast is with [[explainable-ai]]: what matters is not what the tool discloses but whether the human checks.

## What this means for practice

- **Program directors.** Write verification and escalation into the curriculum as named behaviors with stage-appropriate expectations rather than assuming they follow from exposure.
- **Simulation leads.** Score misleading, absent, and correct AI guidance in separate scenarios; keep deliberately wrong guidance inside simulation, never in live care.
- **Competency committees.** Refuse to read AI-assisted scores as evidence of independent competence, and triangulate with observation and unaided performance before entrustment decisions.
- **Clinical teams.** Name the tool, its failure modes, and the escalation route in the preoperative briefing, then pause and verify against primary evidence when guidance conflicts with the operative field.
- **Resource-constrained programs.** Annotated operative videos, scripted AI recommendations, and faculty-led observation carry most of the design without a costly platform.

## Limitations

- The argument is conceptual and precautionary, and the author says so: this is not proof that AI causes surgical deskilling. Direct longitudinal evidence in surgical trainees is sparse, and the supporting studies come from radiology, endoscopy, aviation, and automation research, differing in task, expertise, and consequence, so none establishes causation here. The endoscopy studies disagree in design, endpoint, and exposure, and a nonsignificant post-withdrawal result does not establish equivalence. Surgical AI ranges from after-the-fact coaching to real-time guidance, so risk is unlikely to be uniform, and no failure mode is quantified.
- Nothing proposed has been tested: the safeguards are principles, the measures candidates, and the blueprint illustrative, with no reliability or rater-agreement data and an explicit warning against high-stakes use before such evidence exists. The open-conversion analogy is a limited parallel about needing a safe fallback, not an equivalence. The view is one author's, at one institution, drawn from published literature rather than local data, and offers no estimate of the opposite failure it warns about, indiscriminate rejection of correct advice.

## Citation

Ngwu, D. C. (2026). [*From Open Conversion to AI Override: Preparing Surgical Trainees for Unreliable AI*](https://doi.org/10.2196/104956). *JMIR Medical Education, 12*, e104956.

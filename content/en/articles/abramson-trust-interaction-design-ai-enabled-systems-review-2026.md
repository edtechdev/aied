---
title: "Trust and interaction design in AI-enabled systems: a systematic literature review"
doi: "10.3389/fpsyg.2026.1932655"
created: "2026-09-23T12:50:00-04:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
foundations: [human-ai-collaboration, limitations-in-aied-research]
technology: [conversational-ai, generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
methods: [meta-analysis-systematic-review]
ethics: [trust, trust-calibration, explainable-ai]
research_method: [literature review]
page_kind: [synthesis]
level: [higher ed]
audience: [researchers, instructional designers]
sources: ['raw/papers/abramson-trust-interaction-design-ai-enabled-systems-review-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]

---

> **Synthesis:** Abramson, Sora-Cardenas, Nandakumar, Bruce, Gopinath, Zangari, and Feijóo-García (2026) systematically review how user [[trust|trust]] in AI-enabled systems is defined, measured, and shaped by interaction design. Screening a large recent corpus across four major databases, they included 33 empirical studies. The corpus is institutionally and disciplinarily diverse but conceptually fragmented: most studies reported a trust definition drawn from several different sources, and most measured trust through self-report alone. Inductive coding produced nine design factors, led by explainability and [[anthropomorphism|anthropomorphism]], and these map onto Crampton Smith's semantics, visual, physical embodiment, and time dimensions. The authors argue for targeting [[trust-calibration|calibrated trust]] rather than higher trust, and for real rather than simulated systems, longer-term designs, and more diverse participants. Fragmentation, rather than an absence of findings, is their main diagnosis, and shared constructs and measurements would let the field build cumulative design guidance for trustworthy AI, including [[intelligent-tutoring|AI tutors]].

## Key Findings

- **No shared definition of trust.** Of 33 studies, 21 (63.64%) reported a definition, drawn from nine distinct sources, most often Lee and See with six citations and Mayer et al. with four.
- **Trust is mostly measured by self-report.** Self-report alone accounted for 24 studies (72.73%); seven combined methods, and only two relied on behavioral measures alone.
- **Explainability dominates the design literature.** Twenty studies manipulated explainability, followed by anthropomorphism (5), confidence (3), and interface and errors (2 each); four other factors had one study each.
- **Explanations do not reliably build trust.** Heatmaps aided comprehension in complex visual tasks, but multiple simultaneous explanations raised cognitive load, slowed performance, and sometimes left trust unchanged.
- **Populations are narrow and mostly adult.** Sample sizes ranged from 10 to 1,511 (mean 245.73); 28 studies (84.84%) reported participants aged 18 or older and four (12.12%) reported only non-Western participants.
- **[[simulation|Simulations]] outweigh deployed systems.** Simulation-based AI appeared in 13 studies and conversational AI in 10, so much trust evidence comes from prototypes rather than systems in sustained real use.

## How the Review Was Built

This is a non-registered PRISMA [[meta-analysis-systematic-review|systematic review]]. The search ran in June 2025 across four databases, limited to English publications from January 2023 through June 2025, with terms piloted alongside an independent [[librarians|librarian]]. Screening ran in two stages, with ambiguous abstracts escalated to the full team and full texts re-reviewed by the first two authors. Studies had to be peer-reviewed, involve human participants, and empirically test at least one interaction design factor through direct interaction or simulation. Disciplines came from Web of Science research areas, with 82.35% coder agreement, and the nine design factors emerged inductively from four researchers.

## Defining and Measuring Trust

The review defines trust as a user's willingness to be vulnerable to a system expected to perform its function, treating it as dynamic rather than static. Convergence is partial at best. The two most borrowed definitions come from automation research and organizational psychology, not from AI research itself, and measurement is similarly fragmented. Self-report alone covered 24 studies (72.73%), close to the 69.56% that Bach et al. found in work published between 2011 and 2021, suggesting little methodological change across the generative AI transition. Seven studies combined self-report with behavioral, physiological, or [[qualitative-research|qualitative]] data; the most cited instrument was Hoffman et al.'s [[explainable-ai|explainable AI]] trust scale.

## Nine Design Factors

The factors cut across Crampton Smith's semantics, visual, physical embodiment, and time dimensions, with several spanning more than one. Explainability was by far the most studied (20 papers, average sample size 285). Effects were mixed: heatmaps helped users follow reasoning in complex visual tasks, yet layering explanation types raised cognitive load and slowed users. Anthropomorphism produced no clear causal effect on trust in controlled settings, though one long-term study linked perceived anthropomorphism to integrity-based trust. Interface studies favored text-based [[conversational-ai|conversational interfaces]] over speech and [[embodied-learning|embodied]] formats, but both papers shared authors and an institution. Error studies disagreed about timing, yet agreed that trust recovers when performance improves afterward.

## Design guidance for learning systems

The review recommends designing for [[trust-calibration|calibrated trust]] rather than maximum trust: explanations should help users separate reliable outputs from unreliable ones, and confidence cues should be compared on equal terms. That target matters in education, where a persuasive tutor is not the same as a trustworthy one. Simulation-based systems dominated (13 studies versus 10 for conversational AI), so conclusions rest on prototypes that miss the variability of deployed [[generative-ai|generative AI]] tutors. Participants skewed toward adults, university-educated samples, and Western countries, a pattern the authors tie to WEIRD sampling and ethical caution about research with minors.

## What this means for practice

- **Program designers.** Design for calibrated trust, not maximum trust. The review's central recommendation is to aim at appropriate reliance, so a design decision should be judged by whether it helps users separate reliable outputs from unreliable ones rather than by whether it raises raw [[trust|trust]].
- **Program designers.** Do not assume that explanations build trust. [[explainable-ai]] was the most studied factor (20 studies), yet effects were mixed: heatmaps aided comprehension in complex visual tasks, while stacking several explanation types at once raised cognitive load, slowed users down, and in some cases left trust unchanged.
- **Program designers.** Treat expressed confidence as a calibration lever. Misalignment between a system's stated confidence and its actual accuracy tended to produce over-reliance or degraded trust, while well-calibrated expressions of uncertainty supported more appropriate reliance decisions.
- **Program designers.** Plan for error recovery, not error avoidance alone. The two error studies disagreed about whether early or late errors were more damaging, but both agreed that trust can recover when performance improves afterward, and that stakes matter: trust collapses abruptly in high-stakes settings while low-stakes users are more forgiving.
- **Program designers.** Match modality to context instead of assuming more human-like is better. Interface studies favored text-based [[conversational-ai|conversational interfaces]] over speech and embodied formats, but both papers shared authors and one institution, and anthropomorphism produced no clear causal effect on trust in controlled settings.

## Limitations

- **Trust is mostly measured by self-report.** 24 of the 33 studies (72.73%) relied on [[self-report-measures|self-report measures]] alone and only two used behavioral measures alone, so the evidence is strongest about what users say about [[trust|trust]] and weakest about what they actually do.
- **Simulations outweigh deployed systems.** Simulation-based AI appeared in 13 studies against 10 for [[conversational-ai|conversational AI]], so much of the evidence comes from prototypes rather than systems in sustained real use, which limits transfer to deployed [[generative-ai|generative AI]] tools.
- **Populations are narrow.** 28 studies (84.84%) reported participants aged 18 or older and only four (12.12%) reported solely non-Western participants, with university-educated samples and English-language requirements reinforcing the WEIRD skew the authors describe, which limits generalization to other learners and regions.
- **Definitions and instruments vary across studies.** 21 studies (63.64%) reported a definition drawn from nine different sources and measurement instruments were similarly fragmented, so findings are hard to compare and the review reports recurring patterns rather than cumulative, replicated effects.

## Citation

Abramson, S. L., Sora-Cardenas, J., Nandakumar, P., Bruce, J. E., Gopinath, N., Zangari, L. G., & Feijóo-García, P. G. (2026). [*Trust and interaction design in AI-enabled systems: a systematic literature review*](https://doi.org/10.3389/fpsyg.2026.1932655).
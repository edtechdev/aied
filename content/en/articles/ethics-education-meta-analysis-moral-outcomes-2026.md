---
title: "Education is effective in improving students' ethical and moral outcomes: a systematic review and meta-analysis"
created: "2026-11-19T10:02:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
evidence_context: educational
source_url: "https://osf.io/bdn2u"
source_depth: full text
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
verified: [citation, numbers, links]
pedagogy: [active-learning, case-based-learning, reflection]
ethics: [ethics]
methods: [meta-analysis-systematic-review]
audience: [curriculum designers, instructors, researchers]
research_method: [literature review]
sources: ['raw/papers/ethics-education-meta-analysis-moral-outcomes-2026.md']
confidence: medium
page_kind: [synthesis]
connected_notebooks:
  - title: "Education and students’ ethical and moral outcomes"
    url: https://notebooklm.link.google/7YQF3FxFIQMa

---

> **Synthesis:** Basarkod and colleagues (2024) synthesized 66 studies of ethics education covering nearly ten thousand students and found that ethics interventions work: compared with control conditions, they raised ethical and moral outcomes by about half a standard deviation. The finding matters for an AI-in-education corpus because [[ethics|AI ethics]] and [[ai-literacy|AI literacy]] teaching is usually justified on the assumption that ethics instruction changes anything at all — and, more usefully, because the moderation results say *how* it changes: discussion-based delivery worked, lecture-only delivery did not. The outcome measures are moral reasoning rather than conduct, so they support no claims about behavior. Nothing in this paper concerns AI; the bridge to AI ethics education is drawn below and flagged as interpretation.
>
> **Adjacent research — no AI in the study.** Delivery format was the one clear moderator; content domain, duration, and mode of delivery made no reliable difference.

## Key Findings

- **Ethics education works.** Across 45 controlled comparisons, ethics interventions improved ethical and moral outcomes by a meaningful margin over control conditions.
- **Most effects helped and very few harmed**, using the protocol's pre-specified thresholds.
- **How ethics is taught moderates the effect more than what is taught**: discussion-based and discussion-plus-didactic formats worked, lecture-only delivery did not differ from zero.
- **Content transfers across disciplines.** General and domain-specific ethics interventions performed similarly, and duration did not moderate the effect.
- **Online delivery was indistinguishable from in-person**, on a small set of university nursing and pharmacy courses.

## What the study did

The authors ran a pre-registered systematic review and three-level meta-analysis (OSF registration [osf.io/bdn2u](https://osf.io/bdn2u)), following PRISMA, with Cochrane RoB2 risk-of-bias assessment. They included 66 studies, covering nearly ten thousand students at primary, secondary and tertiary levels in naturalistic educational settings — classrooms and lectures, not contrived laboratory tasks — with interventions of at least ten minutes.

The primary contrast compared ethics interventions against waitlist, inactive or active control groups. A second subset compared one intervention format against another, which is where the delivery-format findings come from.

The sample is heavily Western: most studies came from the USA, with smaller numbers from Canada, European countries, Australia, and Asia — and **none from South America or Africa**.

## The pooled effect

Ethics education produced a **medium-sized improvement** (g = 0.55). Converting the aggregate into a distribution rather than a point estimate is the paper's most decision-relevant move: **73% of true effects exceeded the pre-registered helpful threshold** and **2% exceeded the harmful threshold**.

Heterogeneity was substantial, and mostly between studies rather than within them. That decomposition is what justifies looking for moderators rather than reporting one pooled number.

## How ethics is taught matters more than what is taught

The clearest moderator is delivery style:

- **Discussion only**: g = 0.56.
- **Discussion plus didactic**: g = 0.68 — the largest pooled effect.
- **Didactic only**: g = 0.10, not significant.

The moderation test was significant, and the head-to-head trials agree: adding discussion to an ethics intervention beat lecture-based or independent-study delivery by g = 0.67.

Other moderators came back null, which is its own kind of result:

- **Outcome type** made no difference — though the majority of studies measured moral judgment and reasoning, mostly with dilemma-based instruments such as the Defining Issues Test and Moral Judgment Interview; moral character was tested in a single study.
- **Follow-up lag** did not moderate.
- **General versus domain-specific content** did not differ, nor did specific domain, nor duration.
- **Online versus in-person** delivery was statistically indistinguishable (g = 0.08), but on only four studies, all university nursing and pharmacy courses.

Education level is the one place the authors ask for caution. Primary-school interventions showed g = 0.94 against tertiary g = 0.48 — a difference of 0.46 — yet the overall moderation by level was **not** significant, and the authors describe the difference estimate as imprecise.

Robustness checks held: dropping outliers and imputing standard deviations left the pooled estimate essentially unchanged. Egger's test was significant, but the three-parameter selection model was not, and neither risk of bias nor peer-review status moderated the effect.

## Why this belongs in an AI-education corpus

This is the editor's framing, not the paper's claim, and it should be read as such. Three transfers are defensible:

- **The delivery-format result is directly transferable.** AI ethics modules delivered as lectures about bias, privacy and academic integrity are, on this evidence, the weakest format available. The finding argues for [[case-based-learning|case discussion]] and structured deliberation over didactic coverage — the same conclusion the AI-ethics literature reaches independently, now with dozens of controlled comparisons behind it.
- **The null moderators cut against curriculum anxiety.** General and domain-specific ethics content performed alike, and duration did not matter, which suggests that embedding AI ethics into disciplinary courses is not obviously worse than building a separate module — and that adding weeks to a syllabus is not where the effect lives.
- **The effect size sets an expectation.** Roughly half a standard deviation from a well-run intervention is a realistic target. Claims that a short module will transform students' ethical behavior should be treated sceptically, and the paper's outcome measures — moral reasoning, not conduct — cannot support behavioral claims at all.

The transfer has a limit worth stating plainly: the outcome measures are internal moral processes, and **behavior could precede reasoning** rather than follow it. Nothing here shows that ethics instruction changes what students do with a chatbot at 2am.

## What this means for practice

- **Curriculum designers.** Build structured discussion into every ethics unit. Lecture-only delivery did not reliably improve moral outcomes.
- **Instructors.** Pair short didactic framing with discussion rather than choosing between them.
- **Curriculum designers.** Treat ethics content as portable across disciplines: general and domain-specific interventions performed similarly, so ethics can be embedded in any subject.
- **Program leaders.** Use online or blended delivery where scale matters, remembering that the equivalence evidence comes only from university nursing and pharmacy courses.
- **Curriculum designers.** Start early where you can: primary-school interventions showed the largest effects, though the difference is imprecise and the moderation was not significant.

## Limitations

- **Only one included study was at low overall risk of bias** (most were judged to have some concerns or high risk), and few reported randomization procedures that keep facilitators blind to allocation and hypotheses.
- **Fewer than a quarter of included studies were pre-registered**, raising the risk that post-hoc analytic choices inflated effect sizes.
- **Western-centric evidence base**: most studies came from the US, and none from South America or Africa, which limits generalization across ethical traditions.
- **Substantial unexplained heterogeneity** remains; student-level moderators such as age or cognitive ability could not be tested, and the authors call for individual-participant-data meta-analysis.
- **Outcomes are moral reasoning, not behavior**, so causal claims about conduct cannot be made — and behavior may precede rather than follow reasoning.
- **The online-versus-in-person null** rests on four university nursing and pharmacy studies and may not generalize to other levels or fields.

## Citation

Basarkod, G., Cahill, L. S., Burston, A., Barnett, D., Mahoney, J., Griffith, S., Swaryandini, G., Bradshaw, E. L., Devine, E. K., Akhtaruzzaman, M., Wilks, M., Slattery, P., Saeri, A. K., Grundy, E. A. C., Lonsdale, C., Dicke, T., Marsh, H. W., Chambers, S. K., & Noetel, M. (2024). [Education is effective in improving students' ethical and moral outcomes: A systematic review and meta-analysis](https://osf.io/bdn2u) [Preprint]. *PsyArXiv*.

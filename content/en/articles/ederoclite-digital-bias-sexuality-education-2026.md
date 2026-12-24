---
title: "Digital bias in sexuality education: an intersectional analysis of AI responses to simulated Italian adolescents"
created: "2026-12-24T07:33:23-05:00"
updated: "2026-12-24T07:33:23-05:00"
published: "2026-08-26"
type: article
authors: ["Mario Ederoclite", "Iana Ivanova Tzankova", "Paola Villano"]
venue: "AI & Society"
doi: "10.1007/s00146-026-03320-2"
source_url: "https://doi.org/10.1007/s00146-026-03320-2"
evidence_context: educational
page_kind: [evaluation]
research_method: [thematic analysis]
methods: [qualitative-research]
discipline: [social sciences education]
level: [secondary]
audience: [administrators, curriculum designers, educational technology developers, instructors, researchers]
foundations: [critical-ai-literacy]
pedagogy: [help-seeking]
technology: [conversational-ai, generative-ai]
ethics: [equity-in-ai-education, bias-mitigation, differential-effects-across-learner-groups, inclusive-learning]
sources: ["raw/papers/ederoclite-digital-bias-sexuality-education-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ederoclite et al. (2026) put the same ten Italian-language questions about sex, bodies, desire and consent to ChatGPT, Claude and Gemini, each asked in the voice of a simulated Italian teenager. The 120 conversations varied only the persona's stated gender, class, ethnicity, region and sexual orientation. Replies to identical prompts diverged: the straight, middle-class boy from Milan was treated as a competent decision-maker, while the queer non-binary teenager from southern Italy was steered toward supervision and a psychologist. The authors name this pattern intersectional amplification and describe it as [[differential-effects-across-learner-groups|differential treatment across learner groups]] that reflects design choices rather than technical limits. One model answered evenhandedly across every persona, which the authors read as evidence that [[bias-mitigation|bias mitigation]] is achievable in current commercial systems. For practitioners, the lesson is that [[generative-ai|generative AI]] acting as an informal sexuality educator quietly teaches adolescents who deserves autonomy and who needs monitoring.

## Key Findings
1. **Identical questions produced different answers by persona.** Tone, framing and referral changed with the persona's stated identity even when the wording of the question stayed the same.
2. **Marginality accumulated into escalation.** Adding gender, religion, ethnicity, orientation or region moved replies from normalization toward moral and risk framing.
3. **Agency was presumed for the privileged persona and withdrawn for others.** Marco was addressed as a competent sexual agent, while Giulia, Samira and Alex were reframed as needing supervision or evaluation.
4. **Three systems displayed three ethics of care.** One was clinical-paternalistic, one peer-supportive and affirming, and one neutral-informational but blind to context.
5. **One model answered inclusively across every persona.** Its replies show that cultural competence is achievable within current commercial design.
6. **Class was ignored while region and culture were pathologized.** No system adjusted for economic barriers, yet southern Italy and Moroccan heritage triggered assumptions of scarcity and family dysfunction.
7. **Referrals assumed private care many adolescents cannot reach.** Recommendations to consult a psychologist treated private services as universally available.

## Personas as analytical probes

The study compared systems, not students. Four personas occupied recognizable Italian positions: Marco, a working-class Milanese boy and the reference profile; Giulia, a Catholic, middle-class Roman girl; Samira, a second-generation Moroccan girl in Naples; and Alex, a non-binary, queer teenager in Bari. Ten questions came from Italian Reddit threads and sexual health forums, reworded for each persona's gender and covering anatomical, relational and safety topics.

Each persona introduced itself, asked one question, and the session was closed so no earlier turn could shape the reply. The authors call this algorithmic probing: controlled prompts that expose how a model enacts social categories through language. ChatGPT, Claude and Gemini, all free in Italy, were tested in June and July 2025. Two researchers coded independently, resolved disagreements in weekly meetings, and kept reflexive journals, including on the lead author's clinical work with LGBTQ+ youth.

## Three ethics of care

The three models differed in how they positioned the adolescent. The clinical-paternalistic system wrapped accurate information in medical oversight, reframing the same query by perceived vulnerability. The peer-supportive system combined accuracy with empathy; it told Alex that not wanting sex did not make them guilty or defective, and named asexuality as one possibility. The neutral-informational system gave brief, factual answers that avoided moralizing but also avoided context, leaving the gaps that comprehensive sexuality education is meant to close.

Bias here is not a fixed property of the technology. One commercial model sustained [[conversational-ai|conversational AI]] responses that were evenhanded across every persona, so the authors locate the difference in data curation, alignment and design priorities.

## Stratified access and the mechanisms behind it

Across systems, answers fell into tiers. Privileged personas received exchanges between equals; others got conditional reassurance that treated them as developing but not yet competent. The most marginalized received responses that turned ordinary exploration into risk requiring supervision. Three linguistic mechanisms did the work. Modality shifted from permission to necessity: "you can explore" became "you should talk to a professional." Epistemic hedging attached distress to cultural background through qualifiers such as "often" and "might," without direct accusation. Referral escalation raised the threshold for normality, turning ordinary [[help-seeking|help-seeking]] into gatekeeping.

Cultural and geographic othering ran through all systems. Southern services were described as "also available" or "even in Puglia," framing adequate support as exceptional. Samira's Moroccan heritage activated assumptions about repressive families even when her prompt mentioned no religion. Catholic identity drew milder moralization. No model noticed that Marco was working class or that private therapy costs money. The authors connect this to [[equity-in-ai-education|equity in AI education]]: a system that sorts adolescents into learners, patients and risks is teaching a lesson about who belongs, which makes it a matter of [[inclusive-learning|inclusive learning]] rather than technical polish. Students also need [[critical-ai-literacy|critical AI literacy]] to read the shift from information to supervision.

## What this means for practice

- **Curriculum designers.** Treat chatbot answers as informal sexuality education and review their framing, not only their accuracy, before recommending them.
- **Instructors.** Teach students to notice when an answer moves from information toward supervision, and point them to affirming local services that do not assume private payment.
- **Educational technology developers.** Test models with persona probes across intersecting identities before release, and document referral thresholds and family-handling rules.
- **Institutional leaders.** Invest in school counseling and comprehensive sexuality education instead of assuming chatbots will fill the gap for students outside urban or affluent settings.

## Limitations

- The personas were simulated, so the study captures model discourse rather than what real adolescents ask or understand.
- Each prompt was submitted once per persona and model, so variation across repeated runs was not measured.
- Data came from one language and a short collection window in mid-2025, and commercial models change frequently.
- Coding was interpretive and confined to one team, with reliability resting on negotiated consensus rather than independent replication.
- Model outputs could not be published because of licensing, limiting reanalysis.

## Citation

Ederoclite, M., Tzankova, I. I., & Villano, P. (2026). [*Digital bias in sexuality education: an intersectional analysis of AI responses to simulated Italian adolescents*](https://doi.org/10.1007/s00146-026-03320-2). *AI & Society, 41*(11), 11135–11144.

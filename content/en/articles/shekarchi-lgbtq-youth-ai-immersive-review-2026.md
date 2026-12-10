---
title: "Artificial intelligence and immersive technologies for LGBTQ+ youth: a narrative review"
created: "2026-11-04T09:20:30-05:00"
updated: "2026-12-10T07:18:37-05:00"
type: article
technology: [conversational-ai, virtual-and-augmented-reality, llm]
pedagogy: [well-being, social-emotional-learning]
ethics: [equity-in-ai-education, bias-mitigation, inclusive-learning, privacy]
methods: [meta-analysis-systematic-review]
research_method: [literature review]
level: [k 12, higher ed]
audience: [instructors, researchers, software developers]
sources: ['raw/papers/shekarchi-lgbtq-youth-ai-immersive-review-2026.md']
source_url: "https://doi.org/10.3389/fpsyg.2026.2002054"
doi: "10.3389/fpsyg.2026.2002054"
confidence: high
page_kind: [synthesis]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Shekarchi and colleagues (2026) review two literatures that have grown up apart — [[conversational-ai|AI chatbots]] and [[virtual-and-augmented-reality|VR and metaverse]] environments — and read both against one population: LGBTQ+ youth, who report elevated distress and real barriers to affirming care. From 367 records plus a supplementary search of 180, they retained 67 sources, of which only 12 provide direct evidence from LGBTQ+ young people; empirical studies were appraised with the [[mixed-methods-research|Mixed Methods Appraisal Tool]]. Four themes organize the field: chatbots, immersive environments, algorithmic bias and safety, and identity affirmation. The findings converge — anonymity is what young people value most, [[llm|LLM]]-based tools answer generically and adapt poorly across cultures, and avatars support identity work that text cannot — but the designs are thin, so the review offers [[inclusive-learning|inclusive design]] guidance and [[bias-mitigation|bias mitigation]] priorities rather than claims of effectiveness.

## Key Findings

1. Anonymity is the attribute young people name first. Rural LGBTQ+ youth and adult users described chatbots as lowering the [[anxiety-and-stress|anxiety]] of disclosure and easing [[help-seeking|help-seeking]]; in a KwaZulu-Natal pilot, [[privacy|privacy]] was valued but responses were slow and repetitive.
2. Chatbot output is supportive but generic. Evaluating eight large language models against hundreds of Reddit posts from queer adolescents, one team found the models inclusive and rated above the human comments they were benchmarked against, yet thin on cultural context, especially for youth in conservative settings.
3. Feasibility is not efficacy. In a week-long pilot with 20 rural LGBTQ+ youth, participants sent an average of 49.3 messages but showed no significant change in isolation or depressive symptoms.
4. Avatars carry identity work that text cannot. In a Japanese metaverse support group, 79.2% of 53 LGBTQ+ youth chose avatars aligned with their gender identity and described the choice as self-expression and psychological safety.
5. Bias is documented, not hypothesized. Content moderation, facial recognition and language-model outputs all fail LGBTQ+ users in measurable ways, and in a nationally representative survey of 3,466 US youth, nearly half reported exposure to at least one chatbot-related harm.
6. Co-design surfaces what developers miss, but no study has tested whether it produces a better tool. Fifteen LGBTQ+ teenagers working with Planned Parenthood found gaps in tone, transgender-specific content and inclusivity; in a separate text-message study, 19 of 20 young people preferred a fully or partially automated design, most of them with handover to a human.
7. One adequately powered trial exists, and it is not about a chatbot. A preregistered randomized trial with 153 LGBTQ+ youth found a socially assistive robot reduced emotion-regulation difficulties and lowered anxiety and depression, with no effect on self-harm itself.

## What the review could see, and what it could not

The design is a narrative review, chosen because the evidence is too heterogeneous for pooling, and the authors say plainly that it should not be read as a [[meta-analysis-systematic-review|systematic review]]. What they add is discipline about evidence strength: every source is assigned to a tier — direct evidence from LGBTQ+ young people aged 13 to 24, indirect evidence departing on one dimension, or background — and conclusions about youth are drawn only from the first. Of 67 sources, 12 are direct, 34 indirect and 21 background. Of the 46 empirical studies, 45 were appraised with the MMAT; 20 met all five criteria and all 20 were qualitative, while 11 met three or four and 14 met two or fewer. That distribution is the review's most useful methodological finding: the field's confidence rests on small qualitative studies that describe experience well and cannot estimate effect, and the ratings weight claims rather than exclude studies.

## Anonymity is the affordance and the liability

Anonymity runs through every theme, and it cuts both ways. It is why the tools are acceptable: for youth who fear a non-affirming clinician, a system that cannot judge them lowers the cost of asking. In interviews with 31 adults using LLM-based companions, 18 of them LGBTQ+, participants described turning to chatbots precisely to avoid that risk, and valued a private space that offered unconditional acceptance. But the same property raises the stakes of design. A pilot in Nigeria found transgender men describing a PrEP chatbot as safer than staff because it could not judge them; a week-long US pilot found heavy but highly variable engagement; a survey of 675 university students found LGBQ+ and non-binary students over-represented among those who had never used generative AI at all, which complicates the assumption that this population are early adopters. An affirming interface does not equalize access inside a marginalized group either: in the Brazilian PrEP chatbot study, acceptability was highest among those with more schooling and lighter skin color, an [[equity-in-ai-education|equity]] problem that inclusive language does not fix. A proposed gamified chatbot for India went further, describing a parental alert as a safety feature, which for a young person who is not out at home is the harm the tool was built to prevent. One co-design team built procedures against outing into every stage of its study; that is the standard, not an add-on.

## Avatars do work that text cannot

The immersive studies converge on embodiment, and the clinical rationale is concrete: for some transgender and gender expansive youth, video-based telehealth can trigger gender dysphoria by forcing them to see themselves on camera, whereas an avatar sidesteps it. An eight-week VR support group with 10 such youth drew feedback centered on gender joy and community connection rather than symptom relief, and demand was strong enough that the format moved to peer-to-peer. The Japanese metaverse group ran 90-minute sessions across a year and reported gains in perceived safety, self-confidence and avatar-based self-expression, in a non-Western setting where in-person affirming services were hard to reach. Adults using a multi-user VR therapy platform said avatars gave them confidence to speak and that voice mattered as much as appearance, while the same anonymity made it harder to trust others' self-presentation. None of this is measured well, and the costs are documented: a review of 85 studies published between 2017 and 2025 found LGBTQ+ people among the groups facing disproportionate harassment in VR, and the immersion that makes an avatar affirming also makes identity-based harassment feel more threatening than its text equivalent.

## What gets measured decides what counts as working

The sharpest analytical move in the review is about outcome selection rather than technology. Deficit-framed studies measure depressive symptoms, anxiety, isolation and self-harm ideation; affirmation-framed studies measure recognition, safety, confidence and joy. The two sets barely overlap, and validated instruments for the second do not yet exist — several studies rely on single items or study-specific measures. A field that measures only symptoms cannot register an intervention whose main effect is that participants felt recognized, and a literature of small single-arm pilots cannot attribute any change to the technology rather than to attention and inclusion. That is why the review's practical recommendations are mostly about design and governance: participatory development, human escalation, data minimization, and comparison against human-facilitated support, which no study has yet run. Co-design studies show that young people identify problems developers miss; they do not show that the resulting tools work better, and the authors are careful to keep those claims apart.

## What this means for practice

- **Instructors.** Assume some LGBTQ+ students already use these tools, and teach their limits explicitly: generic advice, cultural mismatch, and no evidence that any chatbot outperforms a facilitated human space.
- **Instructional designers.** Build escalation to human care, minimal data collection and outing-risk review into the design from the first prototype, because the pilot evidence shows these are the features that determine whether a tool helps or harms.
- **Administrators.** Make human escalation, data minimization and outing risk procurement conditions rather than later features, and do not accept feasibility data as evidence of impact.
- **Researchers.** Stop adding pilots: add affirmation-relevant outcomes alongside symptom measures, run powered designs with longer follow-up, and compare co-designed tools against conventionally developed ones.

## Limitations

- **Evidence base.** Only 12 of 67 sources provide direct evidence from LGBTQ+ youth; much of the synthesis rests on adult or mixed-age samples, youth samples not specific to LGBTQ+ people, or adjacent technologies such as games and social robots.
- **Search protocol.** As a narrative review it does not follow an exhaustive systematic protocol, and the selection of studies reflects the authors' judgments about relevance.
- **Language and geography.** All included studies were in English, and most came from the United States, United Kingdom, Canada, Australia and Germany, so legally hostile contexts are the least visible where they matter most.
- **Methodological quality.** Of 45 appraised studies, 14 met two or fewer MMAT criteria, mainly through convenience samples, incomplete outcome data and unvalidated measures; coding and initial theme development were done by one author.
- **Currency.** Both AI and VR are moving fast enough that some findings may already be outdated, a limitation the authors name themselves.

## Citation

Shekarchi, R., Eleuteri, S., Saladino, V., Calaresi, D., Giordano, F., & Prunas, A. (2026). [*Artificial intelligence and immersive technologies for LGBTQ+ youth: a narrative review*](https://doi.org/10.3389/fpsyg.2026.2002054). Frontiers in Psychology, 17.

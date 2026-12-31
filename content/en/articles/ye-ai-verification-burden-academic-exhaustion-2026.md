---
title: "When AI knows more than the student: information expansiveness, verification burden, and academic exhaustion in AI-assisted learning"
created: "2026-12-16T11:55:00-05:00"
updated: "2026-12-31T14:25:00-05:00"
type: article
published: "2026-12-11"
authors: ["Ye, T.", "Zhao, Z."]
venue: "Frontiers in Psychology, 17, Article 2047718"
doi: "10.3389/fpsyg.2026.2047718"
source_url: "https://doi.org/10.3389/fpsyg.2026.2047718"
sources: ['raw/papers/ye-ai-verification-burden-academic-exhaustion-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, longitudinal study, structural equation modeling]
audience: [instructors, administrators, instructional designers, educational technology developers, researchers]
level: [higher ed, undergraduate, graduate]
discipline: []
foundations: [critical-thinking]
pedagogy: [cognitive-load-theory, student-ai-interaction, prior-knowledge]
technology: [generative-ai]
assessment: []
methods: []
institutions: []
ethics: [hallucination-risk]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-31"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Ye and Zhao (2026) ask what it costs students to check what [[generative-ai|generative AI]] tells them. Using a three-wave survey of 538 university students in China and partial least squares structural equation modeling, they separate three features of AI output (breadth of perspectives, depth of explanation, and contradiction between claims) from two processing burdens: [[productivity-and-workload|verification burden]], the perceived time and effort needed to establish credibility, and interaction fragmentation, the disruption of task continuity across successive interactions. All three output features were associated with both burdens, and contradiction showed the strongest associations. Verification burden was more strongly associated with cognitive overload than fragmentation was, and emotional exhaustion had the strongest direct association with academic disengagement. Perceived domain knowledge buffered these paths only slightly, while feeling academically inferior to AI strengthened the link from exhaustion to disengagement. The authors read the pattern as a case for supporting efficient verification, not for discouraging critical engagement with AI.

## Key Findings

1. **Every information feature added checking work.** Breadth of perspectives, depth of explanation, and contradiction between claims were all associated with greater verification burden and more fragmented learning interactions in the survey.
2. **Contradiction carried the strongest association.** AI output that contradicted itself showed the largest estimated links to both verification burden and interaction fragmentation, ahead of breadth and depth.
3. **Checking weighed more on overload than fragmentation did.** Verification burden had a stronger association with cognitive overload than disrupted task continuity had, pointing to credibility work as a distinct processing cost.
4. **Exhaustion was the closest predictor of disengagement.** Emotional exhaustion showed the largest direct association with academic disengagement of the four antecedents tested, although the study cannot establish causal priority.
5. **Domain knowledge buffered only a little.** Students who felt more knowledgeable about their subject reported slightly weaker links from verification burden and fragmentation to overload, a small and qualified buffering effect.
6. **Feeling inferior to AI deepened withdrawal.** Students who saw themselves as academically inadequate next to AI showed a stronger link from exhaustion to disengagement, though not from overload to exhaustion.
7. **The full chains were real but tiny.** All six sequential indirect pathways from information features to disengagement were statistically significant, yet their magnitudes were very small, and the model explained 26.1% of disengagement variance.

## How the study was built

The authors surveyed undergraduate, master's, and doctoral students at nine university sites across six provincial-level regions of China. All had used generative AI for academic learning, and postgraduate students were deliberately oversampled. Students answered three online questionnaires two weeks apart: the first wave covered the characteristics of AI output and two moderators, the second covered the two processing burdens and cognitive overload, and the third covered emotional exhaustion and behavioral disengagement. The final measurement model retained 35 indicators across ten constructs. Analysis used partial least squares structural equation modeling with 10,000 bootstrap resamples. Of 750 students who began, 538 (71.7%) formed the matched analytical sample. Students rated their [[student-ai-interaction|interactions with AI]] in a selected course, so the processing measures concern AI-assisted study rather than general AI use. The authors describe the sample as purposive, not nationally representative, and note that the design cannot establish causality.

## Contradiction carried more cost than breadth or depth

All three features of AI output were positively associated with both verification burden and interaction fragmentation, but their magnitudes differed. Output contradiction produced the largest estimates: 0.300 for verification burden and 0.273 for interaction fragmentation. Breadth followed at 0.256 and 0.175, and depth was smallest at 0.163 and 0.117. The authors note that these differences between coefficients were not formally tested, so the ordering is suggestive. It is nonetheless the study's central distinction: information richness is not the same as reliability. Detailed explanations can help when their reasoning is accessible, and the authors cite evidence that they can lower perceived load. The costly feature is incompatibility that students must resolve. The premise echoes work on [[hallucination-risk|fabricated references]], where Franzoni Velázquez et al. (2024) found that 52% of 50 ChatGPT-generated references were fabricated. The argument is not that AI output is corrosive, but that establishing credibility has a price.

## From checking to overload to withdrawal

Drawing on [[cognitive-load-theory|cognitive load theory]], the authors treat overload as demands exceeding available processing capacity rather than effort as such. Verification burden showed the stronger association with overload (0.329) than interaction fragmentation did (0.226). Overload in turn was associated with emotional exhaustion (0.282). All four antecedents had positive direct associations with disengagement, and exhaustion was strongest (0.286), against 0.139 to 0.154 for the others. The model explained 26.1% of the variance in disengagement and 14.4% in exhaustion. Because verification burden and overload were measured in the same wave, as were exhaustion and disengagement, the sequence is theoretically ordered rather than demonstrated. The authors also stress that verification and careful exploration are not inherently harmful; the concern is when the demands of accountability outrun students' capacity to meet them. The results therefore do not support a verdict against [[critical-thinking|critical thinking]] with AI, only against leaving its costs unmanaged.

## Modest buffers and small chains

Two boundary conditions were tested. Perceived [[prior-knowledge|prior knowledge]] slightly weakened the paths from verification burden (−0.093) and fragmentation (−0.071) to overload, a buffering effect the authors call limited; self-reported familiarity also cannot show whether objective knowledge would do more. Perceived inadequacy relative to AI did not moderate the overload-to-exhaustion path (0.027, p = 0.204) but did strengthen the exhaustion-to-disengagement path (0.115). The asymmetry suggests that feeling intellectually outmatched matters more for whether exhausted students withdraw than for whether they become exhausted. All six sequential indirect effects were significant under the study's one-tailed criterion, yet their estimates ranged only from 0.002 to 0.008. The authors read these as small associations, not a substantial cumulative process, and they note that predictive performance for disengagement was modest.

## What this means for practice

- **Instructors.** Teach verification as a skill: show students how to triage AI claims, starting with unsupported references, contradictory statements, and claims central to the argument, and give feedback on the quality of checking rather than the number of prompts.
- **Assessment designers.** Require a verification trail and reward accuracy, evidence integration, identification of contradictions, and independent reasoning; do not reward volume of AI-generated material or frequency of chatbot use.
- **Administrators.** Pair responsible-use expectations with practical support: risk-prioritized verification guidance, access to original sources, and clear rules about which claims students must check independently.
- **Educational technology developers.** Design contradiction alerts, accessible source comparisons, and structured records of unresolved claims, and preserve the task, checked evidence, and open questions across sessions so students need not rebuild context.

## Limitations

- The design is observational. Verification burden and cognitive overload were measured in the same wave, as were emotional exhaustion and disengagement, so the causal sequence is not established.
- All measures are self-reports, some from the same wave; shared-source bias cannot be ruled out, and the study did not assess verification accuracy, evaluative competence, or objective domain knowledge.
- The moderation and sequential indirect effects are small (the latter 0.002 to 0.008), so the pathways should not be treated as substantial; predictive performance for disengagement was modest.
- The sample is a non-probability sample of 538 Chinese university students, with postgraduates deliberately oversampled, and is not nationally representative.
- The model explained 26.1% of disengagement variance, leaving most of the outcome unexplained; motivation, self-regulation, workload, and AI literacy were not modeled.
- Several constructs were developed for this study, and statistical adequacy does not establish their content validity.

## Citation

Ye, T., & Zhao, Z. (2026). [*When AI knows more than the student: information expansiveness, verification burden, and academic exhaustion in AI-assisted learning*](https://doi.org/10.3389/fpsyg.2026.2047718). Frontiers in Psychology, 17, Article 2047718.

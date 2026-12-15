---
title: "“They Have to be More Specific, or AI isn't Gonna Get What You Are Saying”: Exploring AI with Children in an Online AI Literacy Workshop"
created: "2026-12-03T06:18:50-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026"
doi: "10.22318/icls2026.497466"
sources: ['raw/papers/famaye-children-ai-literacy-online-workshop-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
discipline: []
level: [k 12, primary education]
audience: [curriculum designers, instructors]
pedagogy: [sociocultural-learning, constructivist, student-engagement]
technology: []
assessment: []
methods: [qualitative-research]
institutions: []
ethics: [bias-mitigation, explainable-ai]
foundations: [ai-literacy, computational-thinking]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Famaye et al. (2026) report that Seven children aged 7 to 12, all Black and living in the United States, spent five days on Zoom working out what AI is and how it behaves, with the AI4K12 Five Big Ideas as the spine and Day of AI materials as [[curriculum-design|curriculum]]. They trained cat-and-dog image classifiers in Teachable Machine, generated story illustrations in Canva, and argued over what counts as AI, why a model trained on one picture per class fails, and who is left out when AI is expensive. The authors read the week as evidence that [[ai-literacy|AI literacy]] at this age grows from handling the tools and talking about them with peers, with the clearest gains in children's judgments about data and about generated images.

## Key Findings

1. **AI, for these children, meant a system that learns from data.** "The difference between AI and non-AI is that AI is not programmed to do a specific thing. It learns over time with the information it's fed." Another described it as "a type of generating machine that is used to do a lot of different stuff."
2. **Category membership was argued out, not defined for them.** Debating whether Alexa qualified, the group concluded that it did: "Alexa can access and learn from the newest information, so it is AI." They tested the device against attributes already assigned to AI: that it learns, communicates, and follows orders.
3. **Training a classifier taught them what data does.** A child found that "one picture each didn't work," then added "four more pictures to each category," including "different pictures of cats and dogs," and the model improved. With more images, the model "keeps the traits in mind," another said.
4. **They reasoned about generalization, not just their own model.** "I didn't add all types of dogs, so [the model] probably won't recognize all types [of dogs]." Another required a test image "completely different" from the training set, or the model would only recognize what it had seen.
5. **Prompt specificity came from comparing outputs across groups.** Reviewing another group's story, whose characters drifted in skin color and hairstyle, one child diagnosed the cause: "They have to be more specific, or the AI isn't gonna get what you're saying … you also have to pick the same … picture. At least try to have like a girl with the same skin color … I feel like making it more specific will make it more clear and less fleeting."
6. **Societal critique ran to cost, labor, and [[ai-avatars-and-synthetic-instructors|synthetic media]].** Children warned that being "too reliant" on AI makes people "super lazy," that self-driving cars are "really expensive," that automation amounts to an "assassination on jobs," and that AI-altered media leave society in "dangerous times."

## What the study actually measured

Seven children took part, five girls and two boys, ages 7 to 12, all Black and resident in the US, recruited through flyers their [[parents-and-families|parents]] saw on social media. The workshop met five times on Zoom for 60 to 70 minutes. Two of the three researchers facilitated, using open-access Day of AI curriculum; parents gave written consent and children gave verbal assent.

The design is [[constructivist|constructivist]], grounded in [[sociocultural-learning|socio-constructivist theory]], with every session pairing a hands-on task and facilitated peer talk. Session one explored AI tools and perception; two covered [[machine-learning|machine learning]] and writing instructions; three had children collect data, train, and test a model; four refined models and raised bias; five built a collaborative Canva picture story.

Data were video of all five sessions, audio of interviews with the four children who attended everything and finished a project, the artifacts, and observation notes. Corrected Zoom transcripts were coded in MAXQDA against the Five Big Ideas, with two researchers coding independently and all three meeting to reconcile the codebook. The result is a thematic account of what children said and made. There is no [[student-engagement|engagement]] measure, no pre- or post-test, and no comparison group.

## What the "be more specific" lesson reveals

The authors read the [[prompt-engineering|prompting]] episode as understanding in use, not a phrasing tip: iterating prompts until the output matched the group's idea, then inspecting other groups' results, showed both effective use of the tools and critical assessment of their output.

The rule was derived, not transmitted. The child's evidence was continuity — one girl's skin color and hair across panels — because the story stopped making sense once they drifted. She converted a representational problem into an instruction: name the features, reuse the reference, and the output becomes "more clear and less fleeting." It is a repair heuristic, not a model of the system, but it was built from the artifact and defended with a reason. The authors locate the capacity socially, arguing that young children grapple with AI's complexity when their engagement is "grounded in social and real-world contexts" that surface issues from their own lives.

## Why the Alexa argument is the real finding

A definition recited back is a phrase; a criterion defended against a counterexample is a concept in use. The children had to place a device most of them owned inside a category they were building; they did it by testing Alexa against attributes already assigned to AI and citing evidence: "Alexa can access and learn from the newest information." The authors call these socially negotiated ideas and treat the negotiation itself as the finding — an emerging capacity to judge whether a system adapts rather than merely responds. That work happened in talk, which is what the design was built for.

## Why this is weaker evidence than it looks

Seven children, four interviews, one workshop, no baseline: a child who already used [[generative-ai|ChatGPT]] with a parent and one who learned the vocabulary on day two are indistinguishable here. The facilitators also wrote the analysis; the authors' mitigation is that the non-teaching researcher led the coding, which reduces but does not remove the risk.

The activity list outruns the evidence. Sessions three and four were built around testing models for [[bias-mitigation|bias mitigation]], yet no finding reports what children learned about bias as a mechanism; the ethical material is the children's own talk about cost, jobs, and fake media, which the authors read as the children's "ability to articulate widespread societal [[misconceptions]] and anxieties" — a claim about fluency in adult discourse, not understanding. The instruction-writing session sits near [[computational-thinking|computational thinking]] but is never assessed as such, and no child was asked to give an [[explainable-ai|explanation]] of a decision to someone who had not seen the model. The prompt lesson itself rests on one child's account of another group's images; the prompts are not reported, so the reader cannot check what changed between attempts.

## What this means for practice

- **Workshop facilitators.** Schedule cross-group review of outputs. The sharpest reasoning came from a child diagnosing another group's broken continuity, not her own group's success.
- **Curriculum designers.** Engineer the failure: one image per class produces a visible collapse children can then fix with more varied data.
- **Teachers.** Let the definition of AI be argued rather than issued. The Alexa debate did more conceptual work than a slide on the Five Big Ideas.
- **Facilitators using generative media.** Use character consistency as the entry point to specificity: it gives children a reason to name features and reuse references rather than a rule to memorize.
- **Program leads.** A bias session in the outline is not bias learning; decide in advance what evidence would count.

## Limitations

- **Seven participants, one workshop.** No comparison condition and no pre-workshop measure, so gains cannot be attributed to the design.
- **Four interviews, chosen for full attendance and project completion**, which biases reflection toward the most engaged families.
- **Researchers were facilitators.** Two of the three taught the sessions and all three shaped the analysis.
- **No reliability statistics.** Independent coding, memoing, and consensus are described, but no agreement coefficients are reported.
- **Self-selected sample.** Social media flyers produced seven Black children in the US, with no information on prior AI instruction or home resources beyond the tools named.

## Citation

Famaye, T., Abimbade, O., & Adisa, I. O. (2026). [*“They Have to be More Specific, or AI isn't Gonna Get What You Are Saying”: Exploring AI with Children in an Online AI Literacy Workshop*](https://doi.org/10.22318/icls2026.497466). *Proceedings of the 20th International Conference of the Learning Sciences (ICLS 2026)*, 1228–1232.

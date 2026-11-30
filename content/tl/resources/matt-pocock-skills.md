---
title: "Mga Kasanayan para sa Tunay na Inhinyero (Skills for Real Engineers)"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Ang open-source na koleksyon ni Matt Pocock ng maliliit at komposableng agent skill, kabilang ang isang multi-session na teaching skill, isang walang puknat na questioning skill, at gabay sa pagsulat ng mga dokumentong masusunod ng isang agent."
url: https://github.com/mattpocock/skills
source_code: https://github.com/mattpocock/skills
author: "Matt Pocock"
author_url: https://github.com/mattpocock
resource_type: [agent skill, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, human-ai-collaboration, teacher-ai-competency]
pedagogy: [self-directed-learning, metacognition, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
audience: [instructors, learners, software developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [clarity, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [socratic-method, self-directed-learning, metacognition, prompt-engineering, generative-ai, pedagogical-agent, ai-literacy, human-ai-collaboration, open-source, teacher-ai-competency]
translation_of: "resources/matt-pocock-skills"
source_updated: "2026-11-12T16:55:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **Skills for Real Engineers** ay ang inilathalang direktoryo ng agent skill ni Matt Pocock: maliliit at komposableng instruction file na naka-install sa Claude Code, Codex o iba pang agent, na isinulat upang iangkop kaysa tanggapin nang buo. Karamihan sa koleksyon ay naglilingkod sa gawaing software, ngunit ilang skill ay instrumentong pang-edukasyon na ginawa para sa pagtuturo at pagtatanong kaysa sa code.

Ang pinakamalinaw na halimbawa ay ang `teach`, na tumatakbo sa maraming sesyon at itinuturing ang working directory bilang isang stateful na workspace ng pagtuturo, kaya nagpapatuloy sa pagitan ng mga usapan ang progreso at bukas na tanong ng isang mag-aaral sa halip na magsimula muli sa bawat pagkakataon. Iniinterbyu ng `grill-me` at ng pinagbabatayan nitong primitive na `grilling` ang user nang walang puknat tungkol sa isang plano hanggang sa maresolba ang bawat sangay, na siyang [[socratic-method|Socratic questioning]] bilang magagamit muli na pamamaraan kaysa sa isang mood sa usapan. Tumutugon agad ang `wait-what` kapag may mensaheng hindi nakuha, sa pamamagitan ng muling paglalahad nito sa simpleng wika kasama ang nawawalang konteksto, isang hakbang na nakikilala ng sinumang guro mula sa panonood ng isang paliwanag na hindi nakuha sa unang subok. Sinasaklaw ng `writing-for-agents` kung paano sumulat ng mga dokumentong masusunod ng isang [[prompt-engineering|agent]], na siyang praktikal na anyo ngayon ng pagsulat ng instruksyon para sa [[pedagogical-agent|AI]] na materyal ng kurso. Ginagawang questionnaire ng `to-questionnaire` ang isang desisyon para sa sinumang makakasagot nito, ginagawang siksik na dokumento ng `handoff` ang isang usapan upang maipagpatuloy ito ng ibang agent, at lumilikha ang `wizard` ng interaktibong walkthrough para sa mga hakbang na tao lamang ang makagagawa. Kung ang nais mo ay ang tutoring loop lamang kaysa sa isang direktoryong aangkinin, naglalathala ang Jane Street ng isang iisang-layuning [`socratic-tutor` skill](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) na nagpapatakbo ng diagnostic, nagmamapa ng bawat subskill sa antas 0-5, nag-iiskedyul ng spaced review at nagtatapos sa isang pagtatasa, nang walang balangkas ng inhinyero at may proteksyon laban sa pagbibigay ng pagsusulit sa isang mag-aaral na mabilisang sagot lamang ang nais.

## Ano ang dapat malaman bago ito angkinin

[[open-source|Open source]] ang lahat sa ilalim ng MIT at libreng gawing panimulang punto para sa lokal na [[ai-literacy|AI literacy]] o [[self-directed-learning|sariling pag-aaral]]. Malaki at mabilis magbago ang pag-adopt: humigit-kumulang 270,000 stars at 23,000 fork nang suriin noong Setyembre 2026, at ang pinakahuling commit ay noong Setyembre 18, 2026. Ang pag-iingat ay ang saklaw. Ipinapalagay ng mga skill ang [[human-ai-collaboration|kontekstong pangtrabaho ng isang inhinyero]], nakaayos sila sa mga bucket na engineering, productivity, deprecated at in-progress, kaya ang ilang entry ay tahasang hindi pa tapos o retirado, at ang README ay nagsisilbing sign-up sa newsletter. Ituring na ang mga skill sa pagtuturo at pagtatanong ang naipapasa, at asahan ang muling pagsulat ng alinman sa mga ito bago ilagay sa harap ng mga mag-aaral.

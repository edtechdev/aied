---
title: "Clarity"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang open-source na Agent Skill at pribadong browser editor na gumagawang draft, rewrite at review mode para sa prosa ang labing-walong tuntunin para sa mas malinaw na pagsulat."
url: https://clarity.addy.ie/
source_code: https://github.com/addyosmani/clarity
author: "Addy Osmani"
author_url: https://addyosmani.com/
resource_type: [agent skill, application]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai, prompt-engineering, open-source]
assessment: [feedback]
discipline: [writing education]
audience: [instructors, learners, researchers, instructional designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [education-agent-skills, id-toolbox]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, generative-ai, prompt-engineering, feedback, assessment, writing-education]
translation_of: "resources/clarity"
source_updated: "2026-09-24T05:29:55-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Pinapares ng **Clarity** ang isang Agent Skill sa isang browser editor, na kapwa itinayo sa paligid ng labing-walong tuntunin para sa pagsulat na "karapat-dapat sa kanyang mambabasa." Nai-install ang skill sa mga coding agent tulad ng Claude Code at Codex sa pamamagitan ng `npx skills add addyosmani/clarity`, at pagkatapos ay gumagana ito sa tatlong mode: sinusuri ng review mode ang isang draft at hinahayaang hindi ginalaw ang file, binabago ng rewrite mode ang isang draft sa mismong lugar, at nagtatanong muna ang interview mode sa manunulat at kasamang sumusulat mula sa mga sagot. Ang [[feedback|feedback]] na natatanggap ng manunulat ay nakatuon sa nilalaman bago ang estilo. Itinatanong ng mga tuntunin kung para kanino ang akda at ano ang alam na nila, hinihikayat ang mga pahayag kaysa mga paksa at ang mga partikular kaysa mga abstraksyon, at itinuturing ang palamuti bilang suliranin ng hindi pag-alam kung para saan ang akda kaysa suliranin ng bokabularyo.

Tumatakbo ang browser editor nang lokal sa pahina at hindi nag-a-upload ng draft. Iniuulat nito ang mga palatandaan ng prose na isinulat ng makina, ang readability, at ang mga puwang sa nilalaman, kaya nagiging kapaki-pakinabang ito sa pagsusuri ng tekstong ginawa ng isang [[generative-ai|generative AI]] bago ito makarating sa mambabasa. Tahasan ang proyekto na ang layunin ay pagsulat na nananatiling makikilalang sarili ng may-akda kaysa prosa na ininhinyero upang pumasa sa [[ai-detection|AI detection]], isang pagkakaibang makikilala ng mga instruktor kapag nagtatakda sila ng patakaran sa [[writing-education|pagsulat]] na may tulong ng AI.

## Mga dapat malaman bago ito gamitin

Naglalathala ang repositoryo ng isang protocol sa ebalwasyon, mga sample na bago-at-pagkatapos sa `samples/`, at mga reference file sa likod ng skill, kaya masusuri ng isang tagasuri kung paano kumikilos ang mga tuntunin kaysa maniwala sa isang pahayag; hindi inuulit ng pahinang ito ang anumang nasukat na resulta. Ang may-akda ay si Addy Osmani, MIT ang lisensiya, at independiyente ang gawain kaysa produkto ng anumang institusyon. Bata at aktibo ito: ginawa noong Agosto 2026, 54 commit, tatlong release na ang pinakabago ay bersyon 0.2.1 noong Setyembre, at humigit-kumulang 250 star nang suriin noong Setyembre 2026. Tatlong contributor ang naghatid ng mga pagbabago. Naglo-load ang mga instruksyon ng skill sa isang agent na pinapatakbo na ng mambabasa, kaya naaangkop ang karaniwang mga paalala sa [[prompt-engineering|prompt engineering]]: nakadepende ang kalidad ng kritisismo sa draft na ibinigay dito.

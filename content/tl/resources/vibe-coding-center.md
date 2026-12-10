---
title: "Vibe-Coding Center"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang field guide para sa edukador sa pagbuo ng isang static na pang-edukasyong website sa tulong ng isang AI coding assistant: apat na Markdown instruction file para sa disenyo, seguridad, privacy ng mag-aaral at pagkukumpuni, kasama ang isang aklatan ng mga kasanayang handa para sa agent at isang mada-download na bundle."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
translation_of: "resources/vibe-coding-center"
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **The Vibe-Coding Center** ang libreng field guide ni Miguel Guhlin para sa isang [[teacher-role|guro]] na gustong gumawa, sa pamamagitan ng [[vibe-coding|vibe coding]], ng isang maliit na static na pang-edukasyong site sa tulong ng isang AI coding assistant — isang exit ticket, isang quiz, isang portfolio ng klase — nang hindi naipapadala kasama nito ang nakalantad na API key o datos ng mag-aaral.

## Ano ang magagawa mo rito

Apat na instruction file ang nagdadala ng patnubay: ang `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, at isang mas bagong ikaapat na gabay, ang Vibe-Code Rescue, para sa pagpapatatag ng isang proyektong patuloy na nasisira. I-download ang mga iyon sa project root kasama ang nakumpletong `PROJECT_BRIEF.md` na nagtatala kung ano ang ginagawa mo at sino ang pinaglilingkuran nito, pagkatapos ay hilingin sa assistant na basahin at ilapat ang apat; tahasan ang gabay na ang presensiya ay hindi activation, kaya kailangang pangalanan ang mga file sa kahilingan. Ipinapaliwanag ng mga nababasang gabay ang bawat isa, kasama ang isang walkthrough ng apat na pagsusuri bago magbahagi: mangolekta ng mas kaunting datos ng mag-aaral, siyasatin ang nakalantad na API key, iangkop ang disenyo ng kasangkapan sa gawaing pagkatuto nito, at i-reproduce at ayusin ang isang bug bago magtiwala sa pagwawasto.

Sa tabi ng mga gabay ay may aklatan ng 25 na magagamit-muling kasanayan na sumasaklaw sa mga workflow ng pagkatuto, pagsulat, ebidensiya at pagpapaunlad ng app, at ang bawat isa ay ibinigay bilang Markdown na may setup prompt at use prompt, kasama ang mga concept sketch at hero illustration na nagmumungkahi lamang, hindi nagbibigay, ng tapos nang app. Maaari ring likhain ang bawat kasanayan sa loob ng isang proyekto bilang agent skill. Naglalaman ang kumpletong bundle ng apat na featured na gabay, 29 na agent-ready skill file na binibilang ang mga gabay mismo, ang SecureVCC reference at provenance file, mga halimbawa ng pointer para sa AGENTS.md at CLAUDE.md, hero art at ang dalawang visual explainer, at ang source ng site kasama ang mga script sa resource review at rebuild. May kasamang SHA-256 manifest sa tabi ng download, at walang account na kailangan sa pagbabasa.

Ipinapakita ng kasamang pahina ng [EduSynth Hub examples](https://mguhlin.github.io/funquiz/examples.html) ang mga resulta bilang gumaganang static na kasangkapan, hindi bilang screenshot: isang exit ticket generator na nagsusulat ng tanong sa piniling antas ng SOLO Taxonomy, isang portfolio ng mag-aaral na isang HTML file sa GitHub Pages, at isang searchable na aklatan ng mapagkukunan sa propesyonal na pag-unlad, na tumatakbo lahat client-side nang walang LMS login.

## Para kanino ito

Para sa mga guro at [[learning-design|tagadisenyo ng pagkatuto]] sa [[k-12|K-12]] at [[higher-ed|mas mataas na edukasyon]] na kayang ilarawan ang kasangkapan na gusto nila at handang suriin ang ginawa ng assistant. Angkop din ito sa isang departamentong gusto ng isang pinagsasaluhang checklist bago maglathala ang sinuman ng kasangkapan para sa mag-aaral, at sa mga instruktor na nagtuturo ng [[ai-literacy|AI literacy]] sa pamamagitan ng pagbuo, hindi ng kritisismo.

## Mga Tala at Paalala

Patnubay ang center na ito, hindi isang produktong pang-compliance: inihihiwalay ng gabay sa edukasyon ang engineering safeguard mula sa legal review at sa awtorisasyon ng paaralan, kaya hindi pinapalitan ng engineering review ang alinman sa dalawa. Hinihingi ng gabay sa seguridad ang ebidensiya mula sa source at ligtas na synthetic test sa halip na ituring ang isang nakatagong button, gumaganang login o malinis na scanner report bilang patunay na protektado ang pribadong impormasyon. Ang muling pagbuo ng mga nailathalang HTML page ay nangangailangan ng Python at ng dependency na nakalista sa `requirements.txt`, na isang build dependency at hindi dependency ng bisita. MIT-licensed ang repository, samantalang ang third-party na artwork at ang mga naka-link na proyekto ay may sariling termino, na naidokumento sa `CREDITS.md`; kinikilala ng site ang design refinement sa unslop ni Damir Sokolovsky sa ilalim ng CC BY 4.0.

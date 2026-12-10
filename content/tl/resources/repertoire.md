---
title: "Repertoire"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang web application para sa pagbuo ng sunod-sunod na takdang-aralin na may AI, kung saan ang instruktor ang nagtatakda ng papel ng modelo at ng mga hadlang sa paggamit ng mag-aaral, at ang pagkakakilanlan ng mag-aaral ay hindi isinasama sa konteksto ng modelo."
url: https://repertoirebuilder.org/
author: "Joseph Slade"
author_url: https://repertoirebuilder.org/overview
resource_type: [custom app builder, application]
access: [free with account]
last_verified: "2026-11-19"
foundations: [learning-design]
technology: [llm]
ethics: [privacy, ai-use-disclosure]
audience: [instructors, instructional designers]
level: [higher ed]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, guardrails, ai-use-disclosure]
translation_of: "resources/repertoire"
source_updated: "2026-11-19T10:52:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Isang tagabuo ng mga takdang-aralin na may integrasyong AI, ginawa ni Joseph Slade sa Oregon State University at pinapatakbo ng AI Education Labs, Inc. Ang saligan ay hindi pagbabawal ang alternatibo sa walang-habas na [[conversational-ai|chatbot]] kundi estruktura: tinutukoy ng instruktor ang mga hakbang na dinaraanan ng mag-aaral, pinagpapasyahan kung anong papel ang gagampanan ng modelo sa bawat hakbang, at itinatakda kung hanggang saan maaaring sumandig ang mag-aaral dito. Pagkatapos, inilalathala ang takdang-aralin bilang join link kaysa ipamahagi bilang dokumento ng prompt.

## Ano ang magagawa mo rito

- **Itakda ang papel ng modelo sa bawat takdang-aralin.** Nag-aalok ang tagabuo ng mga preset na tutor, [[socratic-method|Socratic]] questioner, feedback provider at research assistant, bukod pa sa custom na prompt, kaya kumikilos ang assistant ayon sa pangangailangan ng gawain.
- **Maglagay ng hadlang sa pagitan ng mga hakbang.** Maaaring hilingin ng isang hakbang na ipaliwanag ng mag-aaral ang kanyang pangangatwiran bago magpatuloy, at maaaring takdaan ng limitasyon ang tulong ng AI sa bawat hakbang — ipinapakita ng interface ang natitirang bilang kaysa bukas na akses.
- **Piliin ang pinagtatrabahuhan.** Nagsusulat ang mga mag-aaral sa isang pahina ng dokumento na may mga komento sa gilid, na may mga layout ng chat at notebook kapag mas bagay sa gawain kaysa sa isang pahina.
- **Ilathala at panoorin ang pangangatwiran, hindi lamang ang output.** Ineenrol ng join link ang mga mag-aaral, awtomatikong nai-save ang progreso habang tumatakbo, at mababasa ng instruktor ang transcript ng bawat mag-aaral at mai-export ito bilang CSV o Markdown.
- **Mag-draft gamit ang AI, pagkatapos ay pinuhin.** Maaaring magsimula ang setup sa ilang tanong, sa na-upload na umiiral na takdang-aralin o sa nauna, habang pinupunan ng assistant sa panig ng instruktor ang unang draft.

Iminumungkahi ng mga nailathalang halimbawa ang inaasahang saklaw: isang gawaing ebidensiya-at-testimonya sa pisika, isang ehersisyo sa [[biology-education|biyolohiya]] na nagdiyagnos ng kamalian sa pangangatwiran sa paliwanag ng isang AI intern, at isang gawain sa sikolohiya na sumusuri kung inilalarawan ng isang balita ang disenyo ng isang pag-aaral.

## Para kanino ito

Para sa mga instruktor sa [[higher-ed|mas mataas na edukasyon]] na gustong ang [[learning-design|learning design]] ang magdala ng [[educational-policy-ai|patakaran sa AI]] — ibig sabihin, ang mas gustong takdaan kung paano magagamit ang modelo sa loob ng isang gawain kaysa bantayan kung ginamit ito. Ang mga hadlang at setting ng papel ay pagpapahayag sa panahon ng disenyo ng [[guardrails|guardrails]], at ang app ay nakatuon sa gawaing kurso kaysa sa deployment ng chat sa institusyon.

## Mga tala at pag-iingat

- **Yugto ng pilot.** Sinasabi ng mga tuntunin na kasalukuyang ibinibigay ang serbisyo nang walang bayad para sa mga pilot at maaaring ipakilala ang mga bayad na plano nang may abiso, at maaaring magbago o bawiin ang mga tampok. Walang pampublikong pahina ng presyo; maaabot mo ang presyo lamang pagkatapos mag-sign in.
- **Arkitektural ang pahayag sa pribasiya, at sulit itong basahin nang mabuti.** Bawat mag-aaral ay may random na session identifier sa bawat takdang-aralin, nananatili sa server ng Repertoire ang pagmamapa mula sa account ng mag-aaral tungo sa session, at natatanggap ng modelo ang anonymous na session, ang konteksto ng takdang-aralin at ang sinusulat ng mag-aaral. Nasa patakaran mismo ang pag-iingat: ang tekstong itinatype ng mag-aaral na nagpapakilala sa kanya ay ipinapadala tulad ng alinmang teksto, at mababasa ng instruktor ng kurso ang mga transcript.
- **Inference ng third-party.** Nalilikha ang mga tugon sa pamamagitan ng Claude API ng Anthropic na may OpenAI API bilang backup, sa ilalim ng mga komersyal na tuntuning sinasabi ng patakaran na hindi kasama ang pagsasanay sa mga input at output ng API hanggang Setyembre 2026. Dapat kumpirmahin ito ng isang institusyon sa sarili nitong kasunduan kaysa sa isang web page.
- **Hindi ito tagamarka.** Inilalarawan ng patakaran at mga tuntunin ang mga paghuhusga ng assistant gaya ng "nakamit ang layunin" bilang tulong sa instruktor; nananatili sa instruktor at institusyon ang mga marka at desisyong pang-akademiko, at iniiwan sa instruktor ang mga desisyon tungkol sa [[ai-use-disclosure|pagsisiwalat ng paggamit ng AI]] sa mga mag-aaral.
- **Naka-host sa US.** Nasa Google Cloud Firestore ang datos na may hosting na Vercel, at tinutugunan ng patakaran ang mga obligasyon sa FERPA kung saan hinahawakan ng serbisyo ang mga rekord ng edukasyon; sinasabihan ang mga user sa labas ng Estados Unidos na doon pinoproseso ang kanilang datos.

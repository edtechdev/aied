---
title: "Primer"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang open-source na sistemang pampagsulat mula sa Generative AI Labs ng Wharton na ginagawang tumatakbo at adaptive na simulasyon ng pagkatuto — na may sariling mentor, practice at feedback agent — ang isang nakaayos na pakikipanayam sa isang tagapagturo."
url: https://gail.wharton.upenn.edu/primer/
source_code: https://github.com/wharton-generative-ai-labs/primer
author: "Wharton Generative AI Labs, University of Pennsylvania"
author_url: https://gail.wharton.upenn.edu/
resource_type: [custom app builder, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-11-13"
foundations: [learning-design, agentic-ai]
pedagogy: [scaffolding]
technology: [generative-ai, simulation]
audience: [instructors, instructional designers, faculty developers, researchers, software developers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [simulation, open-source, agentic-ai, learning-design, scaffolding, teacher-role]
translation_of: "resources/primer"
source_updated: "2026-11-13T17:40:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang Primer ay isang [[open-source|open-source na sistema]] para sa pagbuo ng pang-edukasyong [[simulation|simulasyon]] sa pamamagitan ng paglalarawan ng aralin sa isang AI kaysa sa pagprograma nito. Ang paghuhusga ng tagapagturo ang nagtatakda kung ano ang itinuturo ng simulasyon: inilalabas ng pakikipanayam ang alam ng instruktor tungkol sa aralin at sa mga mag-aaral, ginagawang masusuri ang kaalamang iyon ng isang dokumento ng disenyo, at walang nabubuo hangga't hindi ito inaprubahan ng tagapagturo.

## Ano ang magagawa mo rito

Isang tanong sa isang pagkakataon ang takbo ng pakikipanayam: ang aralin, ang antas at [[prior-knowledge|dating kaalaman]] ng mga mag-aaral, ang mga karaniwang [[misconceptions|maling pag-unawa]], ang paraan ng instruktor, at kung paano tatayahin ang tagumpay. Maaaring magsalita o mag-type ang mga tagapagturo, at makapag-upload ng mga syllabus, plano ng aralin o [[rubrics|rubrik]]. Ang ibinabalik ay isang dokumento ng disenyo na sumasaklaw sa mga layunin, takbo ng senaryo, mga tauhan, taya at lohika ng pag-angkop, na binabago at inaprubahan ng tagapagturo tulad ng ginagawa nila sa isang plano ng aralin. Limang agent ang bubuo nito: Intake, Design, Casting Director, Image Generation, at Experience Builder, na siyang nagbubuo ng resulta para sa isang mag-aaral o sa buong klase.

Sa oras ng pagpapatakbo, tatlong agent ang humaharap sa mag-aaral. Binubuhay ng isang mentor ang dating kaalaman at inilalabas ang mga maling pag-unawa. Naglalaro ang isang practice agent bilang katapat sa roleplay o bilang tutee sa teachback, kung saan ipinapaliwanag ng mag-aaral ang isang konsepto at binabago ang paliwanag kapag tinanong. Nagtatrabaho ang isang feedback agent mula sa transcript, tinatalakay ang mga tiyak na sandali at kung paano tumatagal ang pagkatuto lampas sa senaryo. Bawat agent ay may tauhan sa loob ng mundo ng senaryo at isang instructional layer na sumusubaybay sa mga layunin at nangongolekta ng ebidensiya, at nakakatanggap ang tagapagturo ng indibidwal at pinagsama-samang mga ulat.

## Para kanino ito

Maaaring ilarawan nang detalyado ng mga instruktor, instructional designer at faculty developer ang isang aralin nang hindi nagnanais magsulat ng code para dito. Ang mga mananaliksik na nag-aaral ng educator-in-the-loop na pagsusulat o ng [[agentic-ai|mga multi-agent workflow]] ay makakakuha ng gumaganang sistema na masusuri, at maaaring palawakin ito ng mga developer, dahil open source ang mga prompt, template, checklist, pattern ng orkestrasyon at code na TypeScript.

## Mga tala at pag-iingat

Tinatawag ng mga may-akda ang Primer na eksperimental na prototype kaysa isang nasuring produkto para sa silid-aralan. Hindi pa ito nasusuri bilang interbensiyong pangkatuto sa mga silid-aralan, at walang nagsuri nito para sa FERPA, COPPA, batas ng estado sa pribasiya ng mag-aaral o patakaran ng distrito, kaya ang institusyong gagamit nito sa mga mag-aaral ang may pananagutan sa pagsusuring iyon. MIT-licensed at libre ang software, ngunit ang pagpapatakbo ng simulasyon ay nangangailangan ng akses sa modelo, na may gastos. Dahil model-agnostic ito at tumatakbo sa lokal o open-weight na mga modelo, maaari itong i-deploy kung saan mas mahigpit ang mga tuntunin sa pribasiya. May naka-link na white paper tungkol sa arkitektura at mga prompt sa pahina ng proyekto. May 98 star at 16 fork ang repositoryo nang suriin ito noong Nobyembre 2026.

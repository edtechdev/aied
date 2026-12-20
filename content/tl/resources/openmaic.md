---
title: "OpenMAIC"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ang open-source na release ng MAIC: isang multi-agent na silid-aralan na gumagawa ng paksa o dokumento tungo sa slide, quiz, interaktibong simulation at project-based na gawain, na ihinahatid ng mga AI teacher at kaklase."
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **OpenMAIC** ay ang open-source na release ng multi-agent na silid-aralan ng MAIC na inilarawan sa [[intelligent-tutoring|pag-aaral ng MAIC]]: ilarawan ang isang paksa o maglakip ng sariling materyal at bubuo ito ng buong aralin — slide, quiz, interaktibong HTML simulation at project-based na gawain — at pagkatapos ay ihahatid ito sa pamamagitan ng mga AI teacher at AI kaklase na nagsasalita, gumuguhit sa whiteboard at nakikibahagi sa talakayan. Ito ang code sa likod ng isang silid-aralan na maaaring patakbuhin kaysa basahin lamang.

## Ano ang magagawa mo rito

Ang one-click generation ay gumagawa ng aralin sa loob ng ilang minuto mula sa isang prompt o inupload na dokumento, audio o video. Nagdaragdag ang multi-agent layer ng talakayan sa silid-aralan na maaaring salihan o tawagin ang mag-aaral, roundtable debates sa pagitan ng mga persona na may ilustrasyon sa whiteboard, at malayang Q&A kung saan sumasagot ang guro gamit ang slide o diagram. Sinusuportahan ng mga sesyon ang slide deck, quiz, interaktibong simulation at PBL, at nag-e-export bilang nae-edit na `.pptx` o interaktibong `.html`. Nagdagdag ang bersyon 1.0.0 (Agosto 2026) ng agent workbench: isang chat-first na workspace na nagpaplano at nagrerebisyon ng buong kurso, matibay na sesyong naka-back sa server na maaaring kanselahin, ipagpatuloy o gabayan, at 24 na built-in na kasanayan na sumasaklaw sa slide, quiz, interactive, larawan, video at boses. Isang `SKILL.md` package ang nagpapahintulot sa isang agent harness na bumuo ng silid-aralan mula sa isang messaging app.

## Para kanino ito

Para sa mga instruktor at course team na nais ng nalikhang materyal na maaari pa nilang i-edit, sa mga instructional designer na nagpoprototype ng multi-agent na gawain, at sa mga developer na nangangailangan ng self-hostable na silid-aralan kaysa hosted na produkto. Maaaring i-deploy ito ng mga paaralan sa Vercel o sa Docker, at may kasamang hosted demo ang proyekto sa open.maic.chat.

## Mga Tala

Lisensiyado sa MIT, may gabay sa gumagamit sa Ingles at Tsino at aktibong komunidad sa Discord at Feishu. Model-neutral ito: magbibigay ka ng hindi bababa sa isang LLM provider key, at ang opsyonal na lokal na bahagi (Lemonade para sa lokal na modelo, FunASR para sa speech recognition) ay nagpapahintulot sa iyo na patakbuhin ang mas marami sa stack offline — kaya inilalarawan ng "libre" ang software, hindi ang singil sa inference. Ang papel sa likod nito ay lumitaw sa *Journal of Computer Science and Technology* (2026, DOI 10.1007/s11390-025-6000-0), at may mahigit 38,000 star ang repository noong Setyembre 2026.

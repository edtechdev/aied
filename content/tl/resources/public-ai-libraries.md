---
title: "Public AI Libraries"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang pambansang pilot noong 2025–2026 na naglalagay ng pinagsasaluhang Public AI workstation sa mga pampublikong aklatan sa Estados Unidos — chat, pagbuo ng larawan, musika at video, isang code IDE at isang gabay na pang-edukasyon — na may pribadong account para sa bawat patron."
url: https://libraries.publicai.co/
source_code: https://github.com/forpublicai/libraries-kiosk
author: "Public AI"
author_url: https://libraries.publicai.co/
resource_type: [application, collection of tools]
access: [freemium]
license: "GPL-3.0 (kiosk site); MIT (inference utility)"
last_verified: "2026-11-05"
foundations: [ai-literacy]
technology: [llm, generative-ai]
ethics: [digital-divide, equity-in-ai-education]
level: [adult learning]
audience: [librarians, administrators, learners]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [libraries, digital-divide, ai-literacy, equity-in-ai-education, open-source, lifelong-learning, llm]
translation_of: "resources/public-ai-libraries"
source_updated: "2026-11-05T07:06:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **Public AI Libraries** ay isang pambansang pilot noong 2025–2026 na naglalagay ng pinagsasaluhang AI workstation, na tinatawag na kiosk, sa [[libraries|mga pampublikong aklatan]] sa buong Estados Unidos. Isa itong pakikipagtulungan ng Library of Congress, Metagov at Public Knowledge, na sinamahan ng mga aklatan ng estado ng Utah at New Jersey; walong aklatan sa limang estado ang may kiosk nang huling basahin ang pahina ng programa. Ang saligan ay pagbibigay kaysa pagsasanay: ang [[digital-divide|aklatan ang nagbibigay ng akses]] na hindi kayang bilhin ng indibidwal na patron, sa isang lugar na may tauhan kung saan may makakatulong.

## Ano ang magagawa mo rito

Ang bawat kiosk ay isang cloud-hosted na workstation na tumatakbo sa kompyuter na pag-aari na ng aklatan. Nag-aalok ito ng chat assistant para sa pananaliksik, pagkatuto at pangkalahatang mga tanong; pagbuo ng larawan, musika at video; isang online na IDE para sa coding at maliliit na proyekto ng app; at isang bahaging pang-edukasyon na may interaktibong gabay sa pagkatuto at materyal na sinuri ng aklatan. Bawat patron ay may hiwalay na account, kaya pribado ang gawain at kasaysayan kahit sa pinagsasaluhang makina — sinasabi ng programa na hindi nito iniimbak sa sariling platform ang mga usapan o nilikhang nilalaman ng mga patron.

## Para kanino ito

Para sa mga pampublikong aklatang gustong mag-host ng kiosk (tumatanggap ng aplikasyon ang programa para sa mga pilot site), at sa mga tauhang sumusuporta sa mga patron na gumagamit nito. Ang mga nailathalang kaso ng paggamit ay mga aplikasyon sa trabaho, plano sa negosyo, gawaing kurso at malikhaing proyekto. Sulit ding basahin ang code para sa sinumang bumubuo ng mga serbisyo ng AI para sa pampublikong kapakanan: ang site ng programa at ang front end ng kiosk ay GPL-3.0 sa [libraries-kiosk](https://github.com/forpublicai/libraries-kiosk), at ang serbisyo ng chat ay ang [[open-source|open-source]] na Public AI Inference Utility (MIT) sa [chat.publicai.co](https://github.com/forpublicai/chat.publicai.co), isang deployment ng Open WebUI na magagamit ng kahit sino sa isang libreng account.

## Mga tala at pag-iingat

- Nag-aambag ang mga kalahok na aklatan ng **\$1,000 kada deployment ng kiosk kada taon**; limitado ang pilot mismo sa mga site na nag-aplay.
- Ang pahayag sa pribasiya ay pag-aangkin ng programa, hindi natukoy ng audit; dapat kumpirmahin ng aklatan ang mga tuntunin sa pagpapanatili at kaligtasan ng bata sa sarili nitong kasunduan sa pagpoproseso ng datos.
- Ang ikalawa at ikatlong yugto ng roadmap — na hayaang mag-ingest ang mga aklatan ng lokal na archive at pamahalaan ang mga resultang sistema — ay pinlano kaysa nailabas.

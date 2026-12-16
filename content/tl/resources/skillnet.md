---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Open source at self-hosted na tagabuo ng kurso na ginagawang mga aralin, pagsasanay, isang tutor na nakaangkla sa pinagmulan at mga interface na ginagawa agad gamit ang OpenUI ang isang paksa o mga na-upload na dokumento."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**SkillNet** ay isang [[open-source|open source]] na adaptive na sistema ng kurso mula sa proyektong ANFAIA, inilabas sa ilalim ng Apache 2.0 at tumatakbo sa sarili mong imprastruktura gamit ang Docker. Binibigyan mo ito ng isang paksa o nag-a-upload ka ng PDF, DOCX, Markdown o TXT na materyal; gumagawa ito ng kursong may mga aralin at pagsasanay, binibigyan ito ng tutor na kumukuha ng mga nakaenrol na pinagmulan at nagbabalik ng pinagmulan, at nagtatala ng mga enrolment, pagtatangka at mastery. Inilalagay ng site ang release sa ilalim ng label na nasa pagbuo pa.

## Ano ang magagawa mo rito

Ang nagpapaiba ay ang interface. Binubuo ng SkillNet ang bawat karanasan sa pagkatuto gamit ang [OpenUI](https://github.com/thesysdev/openui), isang generative na balangkas ng UI na ang OpenUI Lang ay isang siksik at streaming-first na format para sa markup ng interface na inilalabas ng modelo; nagiging mga instruksyon sa prompt ang isang aklatan ng komponent, at iginuguhit ng renderer ang resulta habang dumarating ang mga token. Ipinipin ng SkillNet ang tunay na mga pakete, `@openuidev/react-lang@0.2.9` at `@openuidev/lang-core@0.2.10`, sa eksaktong mga bersyon, binubuo ang prompt mula sa sarili nitong katalogo ng frontend na komponent sa isang hakbang ng build, at ini-render ang ibinalik na diyalekto sa mga komponent na sarili nitong nirerehistro. Pinapanatili ng dokumento ng adaptation nito na patay ang reactive na layer: walang tool provider, walang aksyon, walang state update na dumadaloy pabalik sa modelo, kaya nag-iiba ang interface sa bawat mag-aaral ngunit hindi ito nakikipag-usap sa isa't isa. Nagmumula ang mga komponent ng pagkatuto sa isang nakapirming subset ng Didact, isang aklatan ng komponent na React na ginawa para sa pagtuturo. Kapag na-configure ang mga provider, gumagawa rin ito ng podcast, infographic, slide deck at may salitang video, at ang isang REST API kasama ang opsyonal na A2A at MCP adapter ay nagpapahintulot sa ibang kasangkapan na patakbuhin ito.

## Para kanino ito

Mga pangkat ng [[adaptive-learning|adaptive learning]] na gustong suriin at i-host ang buong stack kaysa tumawag sa isang API; mga instruktor at taga-disenyo ng kurso na mas gustong mag-upload ng sarili nilang materyal kaysa magsimula sa blangkong modelo; at mga developer na interesado sa [[generative-ai|generative UI]] bilang gumaganang huwaran, dahil ito ay isang inilabas na produktong pang-edukasyon na nagre-render ng interface na ginawa ng modelo kaysa teksto na ginawa ng modelo. Angkop din ito sa onboarding ng organisasyon, na inililista ng site kasama ng mga silid-aralan at indibidwal na pag-aaral.

## Mga tala at babala

Ang self-hosting ang modelo ng pag-access: libre ang software, ngunit ang inference ng modelo ang iyong babayaran, sa pamamagitan ng provider na compatible sa OpenAI o isang lokal na modelo. Ang OpenUI ay nasa 0.2.x na API na inaasahan ng sarili nitong mga integrator na masisira, kaya ipinipin ng SkillNet ang eksaktong mga bersyon at nagpapanatili ng drift test. Ang pagpapatay sa reactive na layer ay tunay na limitasyon sa [[personalized-learning|personalization]]: mababago ng sistema kung aling interface ang nakikita ng isang mag-aaral, ngunit hindi nito pinapayagan siyang kumilos sa pamamagitan nito at ibalik ang resulta. Ang sariling balangkas ng site ay ang paggawa ng mga interaktibong karanasan nang maayos ay mahal at mabagal pa rin, at ang pinakaunang mga halimbawa ay demonstrasyon kaysa pangkalahatang kakayahan.

## Mga Kaugnay na Konsepto

- [[generative-ai|generative AI]]
- [[adaptive-learning|adaptive learning]]
- [[personalized-learning|personalized learning]]
- [[open-source|open source]]

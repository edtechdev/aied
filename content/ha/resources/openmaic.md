---
title: "OpenMAIC"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Sakin buɗaɗɗen tushen MAIC: aji mai wakilai da yawa wanda ke juya wani batu ko daftarin aiki zuwa faifai, tambayoyi, kwaikwayo masu muʼamala da ayyukan da suka dogara kan aiki, wanda malamai na AI da abokan karatu ke gabatarwa."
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
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**OpenMAIC** ita ce sakin buɗaɗɗen tushen ajin MAIC mai wakilai da yawa da aka bayyana a [[intelligent-tutoring|binciken MAIC]]: bayyana wani batu ko haɗa naka kayan aiki, sannan yana ƙirƙirar cikakken darasi — faifai, tambayoyi, kwaikwayo na HTML masu muʼamala da ayyukan da suka dogara kan aiki — sannan yana gabatar da shi ta hannun malamai na AI da abokan karatu na AI waɗanda suke magana, zana a kan farin allo kuma suna shiga tattaunawa. Shi ne lambar da ke bayan aji da za a iya tafiyar da shi maimakon karanta labarinsa kawai.

## Abin da za ka iya yi da shi

Ƙirƙira ta danna ɗaya tana samar da darasi cikin mintuna kaɗan daga prompt ko daftarin aiki da aka ɗora, sauti ko bidiyo. Layer ɗin wakilai da yawa yana ƙara tattaunawar aji da ɗalibi zai iya shiga ko a kira shi, muhawara ta zagaye teburi tsakanin halaye daban-daban tare da zanen farin allo, da tambaya da amsa cikin walwala inda malami ke amsawa da faifai ko zane. Zaman darasi suna tallafa wa faifai, tambayoyi, kwaikwayo masu muʼamala da PBL, kuma ana fitar da su a matsayin `.pptx` da za a iya gyara ko `.html` mai muʼamala. Sigar 1.0.0 (Agusta 2026) ta ƙara benci na wakili: wurin aiki da tattaunawa ke kan gaba wanda ke tsara da sake duba dukan kwasa-kwasai, zama masu ɗorewa da sabar ke goyan bayansu waɗanda za ka iya soke, ci gaba ko jagoranta, da ƙwarewar da aka gina 24 da suka shafi faifai, tambayoyi, abubuwa masu muʼamala, hotuna, bidiyo da muryoyi. Kunshin `SKILL.md` yana barin kayan aikin wakili ya gina ajujuwa daga manhajar saƙonni.

## Ga wa aka yi shi

Malamai da ƙungiyoyin kwas waɗanda suke son kayan da aka ƙirƙira amma har yanzu za su iya gyara su, masu ƙirƙirar tsarin koyarwa da ke yin samfurin ayyukan wakilai da yawa, da masu ƙirƙira da ke buƙatar aji da za a girka da kansu maimakon samfur da aka ɗauki bakuncin. Makarantu na iya tura shi a Vercel ko da Docker, kuma aikin yana ɗauke da demo da aka ɗauki bakuncin a open.maic.chat.

## Bayanai

An ba da lasisi a ƙarƙashin MIT, tare da jagorar mai amfani na Turanci da Sinanci da alʼumma mai aiki a Discord da Feishu. Ba ya dogara da wani samfurin: kai ne ke bayar da aƙalla maɓallin mai bayar da LLM guda ɗaya, kuma ɓangarori na gida na zaɓi (Lemonade don samfuran gida, FunASR don gane magana) suna barin ka gudanar da ƙarin ɓangaren tsarin ba tare da intanet ba — don haka "free" yana bayyana manhajar, ba kuɗin inference ba. Takardar da ke bayansa ta bayyana a *Journal of Computer Science and Technology* (2026, DOI 10.1007/s11390-025-6000-0), kuma ajiyar tana da fiye da taurari 38,000 ya zuwa Satumba 2026.

---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Walat ce ta buɗaɗɗen tushe, SDK da cibiya don W3C Verifiable Credentials, tare da CLI da ƙwarewar wakili don bayar da baj, da mai haɗawa na MCP wanda ke barin Claude ko ChatGPT su karanta takardun shaidar ɗalibi sannan su ajiye taƙaitaccen zama a matsayin rikodin da ake iya tabbatarwa."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**LearnCard** ƙoƙarin buɗaɗɗen tushe ne na Gidauniyar Learning Economy don [[learner-identity|rikodin koyo]] da ke tallafawa [[lifelong-learning|koyo na rayuwa baki ɗaya]], wanda ɗalibin kansa ke riƙe maimakon cibiyar: manhajar walat a yanar gizo, iOS da Android tare da SDK da cibiya don bayar da W3C Verifiable Credentials, yawanci Open Badges 3.0, don haka baj da aka karɓa a wani tsari za a iya tabbatar da shi a wani ba tare da kiran wanda ya bayar ba.

## Abin da za ka iya yi da shi

**Bayar da takardar shaida ga duk wanda ke da adireshin imel.** Hanyar ita ce mai bayarwa → takarda → mai riƙe → mai tabbatarwa. `send()` yana isarwa zuwa wani bayanin martaba, DID, ko imel ko waya ta hanyar Akwatin Shiga na Duniya wanda ke ba mai karɓa hanyar haɗin da'awa; idan an karɓa, ana adana takardar a ɓoye ƙarƙashin DID da mai riƙe ke sarrafawa. Mai bayarwa zai iya sanya matsayin takarda amma ba zai iya shiga kwafin bayanan mai riƙe ba.

**Ba wa mataimakin AI ainihin rikodin ɗalibin.** Mai haɗawa na MCP a `https://mcp.learncard.ai/` yana barin Claude (Pro ko sama) ko ChatGPT (Plus ko sama) su karanta takardun shaidar ɗalibi da izini, don haka koyarwa za ta iya dogara kan abin da mutum ya tabbatar ya yi — sannan ya ajiye taƙaitaccen zama a matsayin takardar shaida da ake iya tabbatarwa. Ɗalibin ne ke amincewa da shiga lokacin haɗawa kuma zai iya cire haɗin.

**Gina da shi daga wakili.** `npx @learncard/cli skill install` yana rubuta ƙwarewar LearnCard cikin aikin Claude Code, Cursor ko Codex, kuma takardun suna wallafa `llms.txt`, `llms-full.txt` da kowane shafi a matsayin `.md`. CLI yana mayar da layin JSON ɗaya ga kowace umarni, yana ƙin rubutu ba tare da `--write` ba, kuma jagorar wakilin ba ta da ruɗani: ka tsaya kan `--network staging`, kada ka taɓa yin tambaya, kada ka taɓa buga seed ɗin.

**Yi amfani da sassan [[open-source|buɗaɗɗen tushe]] ba tare da waɗanda ake shiryawa a sabar ba.** Walat, SDK da sassan cibiyar suna cikin maʼajin MIT guda ɗaya; dandalin ɗanʼuwa, LearnCloud, sabis ne na LER da wani ke gudanarwa.

## Ga wa aka yi shi

Masu rijista, masu ƙirar shirye-shirye da ƙungiyoyin [[edtech-platform|dandali]] waɗanda ke son ƙananan takardun shaida da ake iya ɗauka; masu haɓakawa da ke gina masu koyarwa ko allunan kulawa kan rikodin ɗalibai; ɗalibai waɗanda ke son walat ɗaya a duk makarantu, ƙungiyoyi da maʼaikata.

## Bayanai da gargadi

Fasalolin da ke fuskantar AI sun dogara kan matakan tattaunawa na biyan kuɗi, kuma mai haɗawar yana karanta walat ne kawai idan ɗalibin ya ba da izini. Bayar da takarda na gaske aiki ne na ainihi: takardun wakili sun ce ba za a iya dawo da abin da aka aika ba, kuma seed ɗin da ke cikin `.env` na wani babban fayil shi ne dukan ikon mai bayarwa, don haka dokar CLI ta fara da staging ba bikin addini ba ce. Baj ɗin dijital yana da dogon tarihin ƙarancin karɓuwa, kuma tsarin maʼauni yana warware tabbatarwa, ba ko wani ya tabbatar ba.

Gidauniyar ɗaya ce ke gudanar da LearnCloud, ScoutPass (walat ɗin World Scouting, wanda ta ce ya bayar da fiye da baj 70,000 a makon farko), SuperSkills! tare da LEGO Foundation, Metaversity, Skills Bridge, da Internet of Education.

## Raʼayoyin da ke da alaƙa

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

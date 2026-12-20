---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Pochi ya chanzo huria, SDK na mtandao kwa W3C Verifiable Credentials, pamoja na CLI na ujuzi wa wakala kwa kutoa beji na kiunganishi cha MCP kinachomruhusu Claude au ChatGPT kusoma sifa za mwanafunzi na kuhifadhi muhtasari wa vikao kama rekodi zinazothibitishika."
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
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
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

*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**LearnCard** ni jaribio la chanzo huria la Learning Economy Foundation la [[learner-identity|rekodi ya kujifunza ya maisha yote]] inayounga mkono [[lifelong-learning|kujifunza kwa maisha yote]], ambayo mwanafunzi anaimiliki badala ya taasisi: programu ya pochi kwenye wavuti, iOS na Android pamoja na SDK na mtandao wa kutoa W3C Verifiable Credentials, kwa kawaida Open Badges 3.0, ili beji iliyodaiwa katika mfumo mmoja iweze kuthibitishwa katika mwingine bila kumpigia mtoaji.

## Unachoweza kufanya nacho

**Toa sifa kwa yeyote mwenye anwani ya barua pepe.** Mtiririko ni mtoaji → sifa → mmiliki → mthibitishaji. `send()` huwasilisha kwa wasifu, DID, au barua pepe au simu kupitia Universal Inbox inayompa mpokeaji kiungo cha kudai; anapodai, sifa huhifadhiwa kwa usimbaji fiche chini ya DID anayodhibiti mmiliki. Mtoaji anaweza kuweka alama ya hali ya sifa lakini hawezi kufikia nakala ya data ya mmiliki.

**Mpe msaidizi wa AI rekodi halisi ya mwanafunzi.** Kiunganishi cha MCP katika `https://mcp.learncard.ai/` kinamruhusu Claude (Pro au zaidi) au ChatGPT (Plus au zaidi) kusoma sifa za mwanafunzi kwa idhini, hivyo mafunzo yanaweza kujengwa juu ya kile mtu amefanya kwa uthibitisho — na kuhifadhi muhtasari wa kikao kama sifa inayothibitishika. Mwanafunzi hukubali ufikiaji wakati wa kuunganisha na anaweza kujitenga.

**Jenga nayo kutoka kwa wakala.** `npx @learncard/cli skill install` huandika ujuzi wa LearnCard katika mradi wa Claude Code, Cursor au Codex, na nyaraka huchapisha `llms.txt`, `llms-full.txt` na ukurasa wowote kama `.md`. CLI hurudisha mstari mmoja wa JSON kwa kila amri, hukataa uandishi bila `--write`, na mwongozo wa wakala hauna utata: baki kwenye `--network staging`, usiulize kamwe, usichapishe seed.

**Tumia sehemu za [[open-source|chanzo huria]] bila zile zinazowekwa kwenye seva.** Pochi, SDK na vipengele vya mtandao viko katika hazina moja ya MIT; jukwaa jirani, LearnCloud, ni huduma ya LER inayowekwa kwenye seva.

## Ni kwa nani

Maafisa wa usajili, wabunifu wa programu na [[edtech-platform|timu za jukwaa]] wanaotaka mikopo inayobebeka; wasanidi programu wanaojenga wakufunzi au dashibodi juu ya rekodi za wanafunzi; wanafunzi wanaotaka pochi moja kwa shule, klabu na waajiri.

## Vidokezo na tahadhari

Vipengele vinavyokabiliana na AI vinategemea viwango vya malipo vya mazungumzo, na kiunganishi husoma pochi tu ikiwa mwanafunzi amekiruhusu. Utoaji wa uzalishaji ni tendo la ulimwengu halisi: nyaraka za wakala zinasema kutuma hakuwezi kurejeshwa, na seed katika `.env` ya folda ni mamlaka yote ya mtoaji, hivyo kanuni ya CLI ya staging kwanza si sherehe. Beji za kidijitali zina historia ndefu ya matumizi kidogo, na muundo wa kawaida hutatua uthibitishaji, si kama mtu yeyote anathibitisha.

Shirika hilo hilo linaendesha LearnCloud, ScoutPass (pochi ya World Scouting, ambayo inasema ilitoa zaidi ya beji 70,000 katika wiki yake ya kwanza), SuperSkills! pamoja na LEGO Foundation, Metaversity, Skills Bridge na Internet of Education.

## Dhana Zilizounganishwa

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

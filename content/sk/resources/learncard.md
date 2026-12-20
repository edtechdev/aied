---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Open-source peňaženka, SDK a sieť pre W3C Verifiable Credentials, s CLI a zručnosťou agenta na vydávanie odznakov a MCP konektorom, ktorý umožňuje Claude alebo ChatGPT čítať preukazy študenta a ukladať zhrnutia relácií späť ako overiteľné záznamy."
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
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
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

*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**LearnCard** je open-source pokus Learning Economy Foundation o [[learner-identity|záznam]] o [[lifelong-learning|celoživotnom učení]], ktorý drží študent, nie inštitúcia: peňaženková aplikácia na webe, iOS a Androide plus SDK a sieť na vydávanie W3C Verifiable Credentials, zvyčajne Open Badges 3.0, takže odznak uplatnený v jednom systéme sa dá overiť v inom bez volania vydavateľa.

## Čo s tým môžete robiť

**Vydajte preukaz komukoľvek s e-mailovou adresou.** Tok je vydavateľ → preukaz → držiteľ → overovateľ. `send()` doručí na profil, DID alebo na e-mail či telefón cez Universal Inbox, ktorá príjemcovi odovzdá odkaz na uplatnenie; pri uplatnení sa preukaz uloží zašifrovaný pod DID, ktorý drží držiteľ. Vydavateľ môže označiť stav preukazu, ale nedostane sa do kópie dát u držiteľa.

**Dajte AI asistentovi skutočný záznam študenta.** MCP konektor na `https://mcp.learncard.ai/` umožňuje Claude (Pro alebo vyšší) či ChatGPT (Plus alebo vyšší) čítať so súhlasom preukazy študenta, takže doučovanie môže stavať na tom, čo človek preukázateľne urobil — a uložiť zhrnutie relácie späť ako overiteľný preukaz. Študent schvaľuje prístup pri pripojení a môže sa odpojiť.

**Stavajte s ním z agenta.** `npx @learncard/cli skill install` zapíše zručnosť LearnCard do projektu Claude Code, Cursor alebo Codex a dokumentácia publikuje `llms.txt`, `llms-full.txt` a ktorúkoľvek stránku ako `.md`. CLI vracia jeden riadok JSON na príkaz, odmieta zápisy bez `--write` a usmernenie pre agenta je jednoznačné: zostaňte na `--network staging`, nikdy sa nepýtajte, nikdy nevypisujte seed.

**Používajte [[open-source|open-source]] časti bez tých hostovaných.** Komponenty peňaženky, SDK a siete sú v jednom repozitári MIT; sesterská platforma LearnCloud je hostovaná služba LER.

## Pre koho je to určené

Pre študijných referentov, tvorcov programov a tímy [[edtech-platform|platformy]], ktoré chcú prenosné mikrocertifikáty; vývojárov, ktorí stavajú tútorov alebo prehľady na záznamoch študentov; študentov, ktorí chcú jednu peňaženku naprieč školami, krúžkami a zamestnávateľmi.

## Poznámky a výhrady

Funkcie orientované na AI stoja na platených úrovniach chatu a konektor číta peňaženku len vtedy, ak to študent povolí. Vydávanie v ostrom režime je krok v reálnom svete: dokumentácia pre agenta hovorí, že odoslanie sa nedá vziať späť, a seed v `.env` priečinka je celá autorita vydavateľa, takže pravidlo CLI „najprv staging“ nie je formalita. Digitálne odznaky majú za sebou dlhú históriu nízkeho záujmu a štandardný formát rieši overiteľnosť, nie to, či niekto overovať bude.

Ten istý fond prevádzkuje LearnCloud, ScoutPass (peňaženku World Scouting, o ktorej tvrdí, že v prvom týždni vydala viac než 70,000 odznakov), SuperSkills! s LEGO Foundation, Metaversity, Skills Bridge a Internet of Education.

## Prepojené pojmy

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

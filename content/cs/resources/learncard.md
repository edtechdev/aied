---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Open-source peněženka, SDK a síť pro W3C Verifiable Credentials s CLI a agentním skillem pro vydávání odznaků a s MCP konektorem, který umožňuje Claude nebo ChatGPT číst žákovy kvalifikace a ukládat shrnutí sezení zpět jako ověřitelné záznamy."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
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

*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**LearnCard** je open-source pokus Learning Economy Foundation o [[learner-identity|přenosný záznam o učení]] podporující [[lifelong-learning|celoživotní učení]], který drží žák, ne instituce: peněženka na webu, iOS a Androidu plus SDK a síť pro vydávání W3C Verifiable Credentials, obvykle Open Badges 3.0, takže odznak uplatněný v jednom systému lze ověřit v jiném, aniž by se volal vydavatel.

## Co s ním můžete dělat

**Vydávejte kvalifikace komukoli s e-mailovou adresou.** Tok je vydavatel → kvalifikace → držitel → ověřovatel. `send()` doručí na profil, DID nebo e-mail či telefon přes Universal Inbox, který příjemci předá odkaz k uplatnění; po uplatnění se kvalifikace uloží šifrovaně pod DID, který držitel ovládá. Vydavatel může označit stav kvalifikace, ale nemůže zasáhnout do držitelovy kopie dat.

**Dejte AI asistentovi skutečný žákův záznam.** MCP konektor na `https://mcp.learncard.ai/` umožňuje Claude (Pro a výše) nebo ChatGPT (Plus a výše) číst žákovy kvalifikace se souhlasem, takže doučování může stavět na tom, co člověk prokazatelně udělal — a uložit shrnutí sezení zpět jako ověřitelnou kvalifikaci. Žák schvaluje přístup při připojení a může se odpojit.

**Stavějte s ním z agenta.** `npx @learncard/cli skill install` zapíše skill LearnCard do projektu Claude Code, Cursor nebo Codex a dokumentace publikuje `llms.txt`, `llms-full.txt` a jakoukoli stránku jako `.md`. CLI vrací jeden řádek JSON na příkaz, odmítá zápisy bez `--write` a agentní instrukce je jednoznačná: zůstaňte na `--network staging`, nikdy se neptejte, nikdy nevypisujte seed.

**Používejte [[open-source|open-source]] části bez hostovaných.** Peněženka, SDK a síťové komponenty jsou v jednom repozitáři MIT; sesterská platforma LearnCloud je hostovaná služba LER.

## Pro koho je určen

Pro matrikáře, návrháře programů a týmy [[edtech-platform|platform]], které chtějí přenosné mikrokvalifikace; vývojáře stavějící doučovací nástroje nebo dashboardy nad žákovskými záznamy; žáky, kteří chtějí jednu peněženku napříč školami, kroužky a zaměstnavateli.

## Poznámky a upozornění

Funkce obrácené k AI stojí na placených úrovních chatu a konektor čte peněženku jen tehdy, když to žák povolí. Vydávání v produkci je zásah do reálného světa: agentní dokumentace uvádí, že odeslání nelze vzít zpět, a seed v `.env` složky je veškerá autorita vydavatele, takže pravidlo CLI „nejdřív staging“ není formalita. Digitální odznaky mají dlouhou historii nízkého přijetí a standardní formát řeší ověřování, ne to, zda někdo ověřovat bude.

Stejná nadace provozuje LearnCloud, ScoutPass (peněženku World Scouting, která podle ní vydala přes 70,000 odznaků v prvním týdnu), SuperSkills! s LEGO Foundation, Metaversity, Skills Bridge a Internet of Education.

## Související pojmy

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

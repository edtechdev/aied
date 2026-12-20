---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Novčanik, SDK i mreža otvorenog koda za W3C Verifiable Credentials, s CLI-jem i vještinom za agente za izdavanje znački te MCP konektorom koji Claudeu ili ChatGPT-u omogućuje čitanje učeničkih vjerodajnica i spremanje sažetaka sesija natrag kao provjerljivih zapisa."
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
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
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

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**LearnCard** je pokušaj Learning Economy Foundation da otvorenim kodom izgradi [[learner-identity|zapis]] o [[lifelong-learning|cjeloživotnom učenju]] koji drži učenik, a ne ustanova: novčanik na webu, iOS-u i Androidu te SDK i mreža za izdavanje W3C Verifiable Credentials, obično Open Badges 3.0, tako da se značka preuzeta u jednom sustavu može provjeriti u drugom bez pozivanja izdavatelja.

## Što možete raditi s tim

**Izdajte vjerodajnicu svakome s adresom e-pošte.** Tijek je izdavatelj → vjerodajnica → imatelj → provjeravatelj. `send()` dostavlja na profil, DID ili e-poštu odnosno telefon preko Universal Inboxa koji primatelju daje poveznicu za preuzimanje; pri preuzimanju vjerodajnica se pohranjuje šifrirana pod DID-om koji imatelj kontrolira. Izdavatelj može označiti status vjerodajnice, ali ne može zadirati u imateljev primjerak podataka.

**Dajte AI asistentu stvarni učenikov zapis.** MCP konektor na `https://mcp.learncard.ai/` omogućuje Claudeu (Pro ili viši) ili ChatGPT-u (Plus ili viši) čitanje učeničkih vjerodajnica uz privolu, pa se poučavanje može nadograđivati na ono što je osoba dokazivo učinila — i spremiti sažetak sesije natrag kao provjerljivu vjerodajnicu. Učenik odobrava pristup pri povezivanju i može se odspojiti.

**Gradite s njim iz agenta.** `npx @learncard/cli skill install` upisuje LearnCard vještinu u projekt Claude Code, Cursor ili Codex, a dokumentacija objavljuje `llms.txt`, `llms-full.txt` i svaku stranicu kao `.md`. CLI vraća jedan JSON redak po naredbi, odbija upise bez `--write`, a uputa za agente je nedvosmislena: ostanite na `--network staging`, nikad ne tražite unos, nikad ne ispisujte seed.

**Rabite [[open-source|dijelove otvorenog koda]] bez hostanih.** Novčanik, SDK i mrežne komponente u jednom su MIT repozitoriju; srodna platforma LearnCloud hostana je LER usluga.

## Za koga je

Referenti za studentske evidencije, dizajneri programa i [[edtech-platform|platformski]] timovi koji žele prenosive mikro-vjerodajnice; razvijatelji koji grade tutore ili nadzorne ploče na učeničkim zapisima; učenici koji žele jedan novčanik kroz škole, klubove i poslodavce.

## Napomene i upozorenja

Značajke okrenute AI-u počivaju na plaćenim razinama razgovora, a konektor čita novčanik samo ako mu učenik to odobri. Izdavanje u produkciji stvarna je radnja: dokumentacija za agente kaže da se poslano ne može opozvati, a seed u `.env` datoteci mape izdavateljeva je cijela ovlast, pa CLI-jevo pravilo da se prvo ide na staging nije ceremonija. Digitalne značke imaju dugu povijest slabog prihvaćanja, a standardni format rješava provjeru, ne to provjerava li je ikto.

Ista zaklada vodi LearnCloud, ScoutPass (novčanik World Scoutinga, za koji kaže da je u prvom tjednu izdao više od 70,000 znački), SuperSkills! s LEGO Foundation, Metaversity, Skills Bridge i Internet of Education.

## Povezani pojmovi

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

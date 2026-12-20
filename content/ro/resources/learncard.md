---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Un portofel open-source, un SDK și o rețea pentru W3C Verifiable Credentials, cu un CLI și o abilitate de agent pentru emiterea de insigne, plus un conector MCP care îi permite lui Claude sau ChatGPT să citească credențialele unui cursant și să salveze rezumatele sesiunilor înapoi ca înregistrări verificabile."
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
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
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

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**LearnCard** este încercarea open-source a Learning Economy Foundation de a crea o [[learner-identity|evidență a învățării]] care sprijină [[lifelong-learning|învățarea pe tot parcursul vieții]], una pe care o deține cursantul, nu instituția: o aplicație de tip portofel pe web, iOS și Android, plus un SDK și o rețea pentru emiterea de W3C Verifiable Credentials, de obicei Open Badges 3.0, astfel încât o insignă revendicată într-un sistem să poată fi verificată în altul fără a apela emitentul.

## Ce poți face cu el

**Emite un credențial oricui are o adresă de e-mail.** Fluxul este emitent → credențial → deținător → verificator. `send()` livrează către un profil, un DID sau un e-mail ori telefon printr-o Universal Inbox care îi dă destinatarului un link de revendicare; la revendicare, credențialul este stocat criptat sub un DID controlat de deținător. Emitentul poate marca starea unui credențial, dar nu poate intra în copia deținătorului asupra datelor.

**Dă unui asistent IA evidența reală a cursantului.** Conectorul MCP de la `https://mcp.learncard.ai/` le permite lui Claude (Pro sau superior) sau ChatGPT (Plus sau superior) să citească credențialele unui cursant cu consimțământ, astfel încât tutoratul să se poată construi pe ceea ce persoana a făcut în mod demonstrabil — și să salveze un rezumat al sesiunii înapoi ca credențial verificabil. Cursantul aprobă accesul la conectare și se poate deconecta.

**Construiește cu el dintr-un agent.** `npx @learncard/cli skill install` scrie o abilitate LearnCard într-un proiect Claude Code, Cursor sau Codex, iar documentația publică `llms.txt`, `llms-full.txt` și orice pagină ca `.md`. CLI-ul returnează o singură linie JSON pe comandă, refuză scrierile fără `--write`, iar îndrumarea pentru agent este fără echivoc: rămâi pe `--network staging`, nu cere niciodată input, nu afișa niciodată seed-ul.

**Folosește părțile [[open-source|open-source]] fără cele găzduite.** Componentele de portofel, SDK și rețea sunt într-un singur depozit MIT; platforma soră, LearnCloud, este un serviciu LER găzduit.

## Pentru cine este

Registratori, designeri de programe și echipe de [[edtech-platform|platformă]] care vor micro-credențiale portabile; dezvoltatori care construiesc tutori sau panouri de bord pe evidențele cursanților; cursanți care vor un singur portofel între școli, cluburi și angajatori.

## Note și precauții

Funcțiile orientate spre IA se bazează pe niveluri plătite de chat, iar conectorul citește un portofel doar dacă cursantul îi acordă acest drept. Emiterea în producție este o acțiune în lumea reală: documentația agentului spune că un send nu poate fi rechemat, iar seed-ul din `.env`-ul unui dosar este întreaga autoritate a emitentului, așa că regula CLI-ului de a începe cu staging nu este ceremonie. Insignele digitale au o istorie lungă de adoptare scăzută, iar un format standard rezolvă verificarea, nu dacă cineva verifică.

Aceeași fundație administrează LearnCloud, ScoutPass (portofelul World Scouting, despre care spune că a emis peste 70,000 de insigne în prima săptămână), SuperSkills! cu LEGO Foundation, Metaversity, Skills Bridge și Internet of Education.

## Concepte conexe

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

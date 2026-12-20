---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Ein quelloffenes Wallet, SDK und Netzwerk für W3C Verifiable Credentials, mit einer CLI und einem Agent-Skill zum Ausstellen von Badges sowie einem MCP-Konnektor, der Claude oder ChatGPT die Credentials einer lernenden Person lesen und Sitzungszusammenfassungen als verifizierbare Einträge zurückschreiben lässt."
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
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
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

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**LearnCard** ist der quelloffene Versuch der Learning Economy Foundation, eine [[learner-identity|lebenslange Lernakte]] für [[lifelong-learning|lebenslanges Lernen]] zu schaffen, die die lernende Person hält und nicht die Institution: eine Wallet-App für Web, iOS und Android plus ein SDK und ein Netzwerk zum Ausstellen von W3C Verifiable Credentials, meist Open Badges 3.0, sodass ein in einem System eingelöstes Badge in einem anderen verifiziert werden kann, ohne beim Aussteller nachzufragen.

## Was man damit tun kann

**Eine Credential an alle mit einer E-Mail-Adresse ausstellen.** Der Ablauf ist Aussteller → Credential → Inhaber → Prüfer. `send()` liefert an ein Profil, eine DID oder per E-Mail oder Telefon über eine Universal Inbox, die der empfangenden Person einen Claim-Link gibt; beim Einlösen wird die Credential verschlüsselt unter einer DID gespeichert, die der Inhaber kontrolliert. Der Aussteller kann den Status einer Credential markieren, kommt aber nicht an die Kopie der Daten beim Inhaber.

**Einem KI-Assistenten die tatsächliche Akte der lernenden Person geben.** Der MCP-Konnektor unter `https://mcp.learncard.ai/` lässt Claude (Pro oder höher) oder ChatGPT (Plus oder höher) die Credentials einer lernenden Person mit Einwilligung lesen, sodass Tutoring auf dem aufbauen kann, was die Person nachweislich getan hat – und eine Sitzungszusammenfassung als verifizierbare Credential zurückspeichern. Die lernende Person genehmigt den Zugriff beim Verbinden und kann die Verbindung trennen.

**Mit einem Agenten darauf aufbauen.** `npx @learncard/cli skill install` schreibt einen LearnCard-Skill in ein Claude-Code-, Cursor- oder Codex-Projekt, und die Dokumentation veröffentlicht `llms.txt`, `llms-full.txt` und jede Seite als `.md`. Die CLI gibt pro Befehl eine JSON-Zeile zurück, verweigert Schreibvorgänge ohne `--write`, und die Agenten-Anleitung ist eindeutig: bei `--network staging` bleiben, nie nachfragen, den Seed nie ausgeben.

**Die [[open-source|Open-Source]]-Teile ohne die gehosteten nutzen.** Wallet, SDK und Netzwerkkomponenten liegen in einem MIT-Repository; die Schwesterplattform LearnCloud ist ein gehosteter LER-Dienst.

## Für wen es gedacht ist

Registrare, Programmdesigner und [[edtech-platform|Plattform]]-Teams, die portable micro-credentials wollen; Entwickler, die Tutoren oder Dashboards auf Lernakten bauen; Lernende, die eine Wallet über Schulen, Clubs und Arbeitgeber hinweg wollen.

## Anmerkungen und Vorbehalte

Die KI-nahen Funktionen beruhen auf bezahlten Chat-Stufen, und der Konnektor liest eine Wallet nur, wenn die lernende Person es erlaubt. Produktiv ausstellen ist eine Handlung in der realen Welt: Die Agenten-Dokumentation sagt, ein Versand lasse sich nicht zurückrufen, und der Seed in der `.env` eines Ordners ist die gesamte Autorität des Ausstellers, die Staging-Regel der CLI ist also keine Zeremonie. Digitale Badges haben eine lange Geschichte geringer Annahme, und ein Standardformat löst die Verifikation, nicht die Frage, ob jemand verifiziert.

Dieselbe Stiftung betreibt LearnCloud, ScoutPass (die Wallet der World Scouting, die nach eigenen Angaben in der ersten Woche über 70,000 Badges ausgestellt hat), SuperSkills! mit der LEGO Foundation, Metaversity, die Skills Bridge und das Internet of Education.

## Verbundene Konzepte

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]

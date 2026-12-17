---
title: "MyEssayFeedback"
created: "2026-11-12T11:35:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "En underviserstyrt plattform for AI-tilbakemelding på høgskoleessay: tilbakemeldingsprompts hentet fra et OER-bibliotek med 200+ typer, strukturerte studentrefleksjoner over hvert AI-forslag, et underviserdashbord med et AI-generert klassesammendrag og LTI-integrasjon med Canvas, Blackboard og Moodle."
url: https://myessayfeedback.ai/
author: "Eric Kean"
resource_type: [assessment instrument, application, prompt or gem library]
access: [freemium]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [metacognition, self-regulated-learning]
assessment: [ai-feedback-quality, feedback-literacy, formative-assessment]
ethics: [ai-use-disclosure]
audience: [instructors, learners, faculty developers]
level: [higher ed]
translation_of: resources/my-essay-feedback
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, feedback-literacy, formative-assessment, metacognition, self-regulated-learning, ai-literacy]

---


*Automatisk maskinoversettelse av denne engelske siden, ennå ikke korrekturlest av en morsmålstalare.*

MyEssayFeedback setter underviseren mellom studenten og modellen. I stedet for å gi studentene en generell [[conversational-ai|chatbot]], setter en underviser en oppgave, velger hvilke typer tilbakemelding AI-en får gi, og leser deretter både utkastene og studentenes skriftlige refleksjoner over hva AI-en sa. Designet satser på at verdien av [[ai-feedback-quality|AI-tilbakemelding]] ligger i revisjonssamtalen den starter, ikke i mengden kommentarer den produserer.

## Hva du kan gjøre med den

Opprett en oppgave og velg tilbakemeldingstyper fra plattformens [OER-bibliotek med 200+ delte prompts](https://myessayfeedback.ai/oer/types-of-feedback-library) – teseutvikling, argumentstruktur, evidens, grammatikk, stil – eller skriv dine egne. Studentene leverer et utkast via LMS-et eller en tilgangskode, får tilbakemelding på aspektene du valgte, og fullfører deretter en strukturert [[reflection|refleksjon]]: hva de aksepterer, hva de stiller spørsmål ved, hva de vil endre. Underviserdashbordet viser hvert essay ved siden av tilbakemeldingen og refleksjonen, og et AI-generert klassesammendrag rapporterer kohortens gjentakende styrker og svakheter slik at neste økt kan rettes mot dem. [[peer-review|Fagfellevurdering]] ligger ved siden av AI-løkken, og integrasjonen går via LTI til Canvas, Blackboard og Moodle.

Refleksjonstrinnet er den delen som er verdt å studere: det er et uttalt forsøk på å gjøre [[ai-feedback-quality|AI-tilbakemelding]] til et objekt for vurdering i stedet for en fasit, og det ligger nærmest det forskningen om [[feedback-literacy|tilbakemeldingskompetanse]] beskriver som ferdigheten som avgjør om kommentarer i det hele tatt endrer et utkast. Fordi løkken er bygget rundt revisjon snarere enn karakter, fungerer den også som infrastruktur for [[formative-assessment|formativ vurdering]] – selv om plattformen selv ikke setter karakter.

## Hvem den er for

Undervisere i førsteårs skrivekurs og engelskinstitutter som vil ha AI-tilbakemelding uten å gi fra seg kontrollen over hva den sier; skrivesentre som supplerer menneskelig veiledning; enkeltstudenter som vil ha strukturert tilbakemelding på et utkast uten en kurs; og hjemmeundervisende [[parents-and-families|foreldre]]. Grunnleggeren Eric Kean har undervist ved Western Washington University i to tiår og utvikler åpen utdanningsteknologi; Anna Mills, en skriveunderviser hvis arbeid om AI-skriving er mye sitert, er rådgiver for prosjektet og skrev refleksjonsmalene.

## Merknader og forbehold

Nettstedet rapporterer 12 000+ studenter, 700+ kurs og 41 000+ gjennomgåtte essay – tall fra leverandøren, ikke en uavhengig revisjon. FERPA-samsvar, GDPR-beredskap og tilgjengelighet er likeledes leverandørens egne påstander; essay går via Azure OpenAI, og nettstedet oppgir at de ikke brukes til å trene modeller, noe et distrikt bør bekrefte i databehandleravtalen i stedet for å ta fra markedsføringssiden. Prisingen er freemium og varierer etter målgruppe: et gratis første semester for nye undervisere (på forespørsel, begrenset til tre per skole), rundt \$12–15 per student per semester etterpå, og et betalt nivå per gjennomgang for enkeltstudenter med den første gjennomgangen gratis. Sammenligningstabellen mot [[generative-ai|ChatGPT]] Plus, Packback og Grammarly er leverandørens egen. Et partnerskap med UC Davis i PAIRR-prosjektet er et forskningssamarbeid, ikke publiserte bevis for at plattformen forbedrer skriving.

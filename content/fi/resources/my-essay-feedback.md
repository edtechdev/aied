---
title: "MyEssayFeedback"
created: "2026-11-12T20:19:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Opettajan hallitsema tekoälypalautteen alusta korkeakouluesseille: palautekehotukset 200+ tyypin OER-kirjastosta, jäsennellyt opiskelijoiden refleksiot jokaisesta tekoälyehdotuksesta, opettajan kojelauta tekoälyn luomalla luokkayhteenvedolla ja LTI-integraatio Canvasin, Blackboardin ja Moodlen kanssa."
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
source_updated: "2026-12-16T03:20:22-05:00"
translation_of: resources/my-essay-feedback
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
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


*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

MyEssayFeedback asettaa opettajan opiskelijan ja mallin väliin. Sen sijaan että opiskelijalle annettaisiin yleinen [[conversational-ai|chatbotti]], opettaja asettaa tehtävän, valitsee, millaista palautetta tekoäly saa antaa, ja lukee sitten sekä luonnokset että opiskelijoiden kirjalliset refleksiot siitä, mitä tekoäly sanoi. Suunnittelu lyö vetoa siitä, että [[ai-feedback-quality|tekoälypalautteen]] arvo on muokkauskeskustelussa, jonka se aloittaa, ei sen tuottamien kommenttien määrässä.

## Mitä sillä voi tehdä

Luo tehtävä ja valitse palautetyypit alustan [200+ jaetun kehotteen OER-kirjastosta](https://myessayfeedback.ai/oer/types-of-feedback-library) – väitteen kehittely, argumentin rakenne, evidenssi, kielioppi, tyyli – tai kirjoita omasi. Opiskelijat palauttavat luonnoksen LMS:n kautta tai käyttökoodilla, saavat palautetta valitsemistasi näkökohdista ja täyttävät sitten jäsennellyn [[reflection|refleksion]]: mitä he hyväksyvät, mitä kyseenalaistavat, mitä muuttavat. Opettajan kojelauta näyttää jokaisen esseen palautteen ja refleksion vieressä, ja tekoälyn luoma luokkayhteenveto raportoi kohortin toistuvat vahvuudet ja heikkoudet, jotta seuraava tapaaminen voi kohdistua niihin. [[peer-review|Vertaisarviointi]] istuu tekoälysilmukan rinnalla, ja integraatio kulkee LTI:n kautta Canvasiin, Blackboardiin ja Moodleen.

Refleksiovaihe on osa, jota kannattaa tutkia: se on eksplisiittinen yritys tehdä [[ai-feedback-quality|tekoälypalautteesta]] arvioinnin kohde vastausavaimen sijaan, ja se on lähimpänä sitä, mitä [[feedback-literacy|palautelukutaidon]] tutkimus kuvaa taitona, joka ratkaisee, muuttavatko kommentit luonnosta lainkaan. Koska silmukka rakentuu muokkauksen eikä arvosanan ympärille, se toimii myös [[formative-assessment|formatiivisen arvioinnin]] infrastruktuurina – vaikka alusta itse ei arvostele.

## Kenelle se on tarkoitettu

Ensimmäisen vuoden kirjoittamisen opettajille ja englannin laitoksille, jotka haluavat tekoälypalautetta luopumatta vallasta siihen, mitä se sanoo; kirjoituskeskuksille, jotka täydentävät ihmisohjausta; yksittäisille opiskelijoille, jotka haluavat jäsenneltyä palautetta luonnoksesta ilman kurssia; ja [[parents-and-families|kotikoulujen vanhemmille]]. Perustaja Eric Kean on opettanut Western Washingtonin yliopistossa kaksi vuosikymmentä ja kehittää avointa opetusteknologiaa; Anna Mills, kirjoituksen opettaja, jonka tekoälykirjoittamista koskevaa työtä siteerataan laajasti, neuvoo hanketta ja kirjoitti sen refleksiomallit.

## Huomioita ja varauksia

Sivusto raportoi 12,000+ opiskelijaa, 700+ kurssia ja 41,000+ arvioitua esseetä – toimittajan ilmoittamia lukuja, ei riippumatonta auditointia. FERPA-vaatimustenmukaisuus, GDPR-valmius ja saavutettavuus ovat niin ikään toimittajan omia väitteitä; esseet kulkevat Azure OpenAI:n kautta, ja sivusto ilmoittaa, ettei niitä käytetä mallien kouluttamiseen, minkä koulupiirin pitäisi vahvistaa tietojenkäsittelysopimuksesta eikä ottaa markkinointisivulta. Hinnoittelu on freemium ja vaihtelee kohderyhmittäin: ilmainen ensimmäinen lukukausi uusille opettajille (pyynnöstä, enintään kolme koulua kohden), sen jälkeen noin \$12–15 opiskelijaa kohden lukukaudessa, ja maksullinen arvostelukohtainen taso yksittäisille opiskelijoille ensimmäisen arvostelun ollessa ilmainen. Vertailutaulukko [[generative-ai|ChatGPT]] Plusiin, Packbackiin ja Grammarlyyn on toimittajan oma. Yhteistyö UC Davisin kanssa PAIRR-hankkeessa on tutkimusyhteistyötä, ei julkaistua näyttöä siitä, että alusta parantaa kirjoittamista.

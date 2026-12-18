---
title: "Pystyykö tekoäly kertomaan, miksi opiskelija vastasi väärin? Mitä sen pitäisi kysyä seuraavaksi?"
created: "2026-12-17T18:06:00-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Kumpi osuu lattiaan ensin, jos pudotat ne samaan aikaan samalta korkeudelta, kirja vai paperiarkki?

Yleensä kirja, jos paperi on vaakatasossa, kun päästät irti.

Oletetaan nyt, että opiskelija vastaa seuraavaan kysymykseen fysiikan ennakkokokeessa.

> Putoavatko raskaammat kappaleet nopeammin kuin kevyemmät?
>
> Kyllä.

Mikä väärinkäsitys tällä opiskelijalla on?

No, yksi mahdollisuus on, että hän on juuri pudottanut kirjan ja paperiarkin.

Ennen kuin annat [[intelligent-tutoring|tekoälyohjaajasi]] selittää opiskelijalle, miksi tämä on väärässä, saatat haluta korjata kysymyksen.

## Jos sinulla on vain minuutti

**Kysy, mitä opiskelija ajatteli. Keksi ainakin kaksi tapaa, joilla joku olisi voinut päätyä vastaukseen. Esitä jatkokysymys, joka auttaisi sinua erottamaan ne.**

Tekoäly voi olla erityisen hyödyllinen mahdollisten selitysten ja jatkokysymysten keksimisessä *ennen* oppituntia. Olisin paljon varovaisempi antamaan sen päättää, mikä noista selityksistä koskee yksittäistä opiskelijaa, erityisesti jos päätös vaikuttaa hänen arvosanaansa tai siihen, mitä hän saa opiskella seuraavaksi.

## Minkä jatkokysymyksen esittäisit?

Tyypillinen vastaus yllä olevalle opiskelijalle voisi olla hyvin kaunis selitys siitä, miten ilmanvastus huomiotta jättäen maan pinnan lähiympäristössä olevat kappaleet putoavat samalla kiihtyvyydellä massasta riippumatta.

Voisit myös kysyä: ”Mitä kahta esinettä ajattelit?”

Oletetaan, että opiskelija mainitsee kirjan ja paperin. Kokeile tätä.

**1.** Purista paperiarkki tiiviiksi palloksi. Tuliko siitä raskaampi? Pyydä opiskelijaa ennustamaan, mitä tapahtuu, kun pudotat paperin ja kirjan uudelleen, ja selittämään ennustus. Kokeile sitten.

**2.** Kysy, mitä tapahtuisi, jos voisit poistaa ilman. Olisiko merkitystä, oliko paperi puristettu palloksi?

**3.** Kysy kahdesta samankokoisesta ja -muotoisesta pallosta, joista toisen massa on kaksinkertainen toiseen verrattuna, pudotettuna levosta tyhjiössä. Kuinka pitkälle kukin on pudonnut yhden sekunnin jälkeen? Miksi?

Opiskelija on voinut ymmärtää ilmanvastuksen roolin koko ajan. Toinen opiskelija saattaa ajatella, että raskaampi pallo kiihtyy kaksinkertaista tahtia, koska maa vetää sitä kaksinkertaisella voimalla.

Tuo toinen opiskelija on oikeassa voiman suhteen. Se on varsin tärkeä [[prior-knowledge|aikaistiedon]] palanen, jonka päälle rakentaa. Puuttuva osa on, että myös kiihdytettävää massaa on kaksinkertaisesti. Voit kysyä, mitä voiman ja massan suhteelle tapahtuu, kun molemmat kaksinkertaistetaan.

Muuten, opiskelija, joka vastasi ennakkokokeessa ”Ei”, saattaa kertoa, että maa vetää molempia palloja yhtä lujaa. **Miten ohjelmistosi löytäisi tuon väärinkäsityksen?**

## Pystyykö tekoäly keksimään uskottavia selityksiä?

Pystyy, ja niin pystyvät myös monivalintakysymysten kirjoittajat. Ihannetapauksessa väärät vaihtoehdot (harhauttimet) heijastavat tavallisia tapoja, joilla opiskelijat ajattelevat ongelmasta. Yhden valitseminen antaa vihjeen.

[[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBenchissä]] tutkijat käyttivät 761 K-12-tason luonnontieteiden osiota, joissa oli asiantuntijoiden kuvaukset väärin vastauksiin liittyvistä ajatuksista. Kun malleja pyydettiin tuottamaan väärinkäsitys, parhaiden mallien ensimmäiset ehdotukset osuivat kohteeseen noin neljästi kymmenestä. Kun tehtävänä oli valita vain kahdesta tai kolmesta mahdollisesta selityksestä, yksinkertaiset tekstin täsmäytysmenetelmät pärjäsivät varsin hyvin.

Se on kiinnostava tekoälyn testi. Kannattaa myös miettiä, mitä testi ei kysynyt. Vaikka tekoäly olisi samaa mieltä kysymyksen kirjoittajan kanssa *joka kerta*, kuinka usein se olisi samaa mieltä kysymykseen vastanneen opiskelijan kanssa?

Samanlainen ongelma tulee esiin, kun yritämme päätellä, miksi opiskelija kysyi tekoälychatbotilta kysymyksen. [[schorr-human-llm-disagreement-learner-intent-2026|Analyysissa 2 393 vuorovaikutuksesta alemman korkeakouluasteen ohjelmointikurssilla]] kaksi mallia olivat keskenään samaa mieltä huomattavasti useammin kuin kumpikaan oli samaa mieltä ihmisviitteiden kanssa. Joissakin tapauksissa oli enemmän kuin yksi kohtuullinen tulkinta.

## Miltä tämä näyttäisi toisessa oppiaineessa?

Psykologian kurssin opiskelija kirjoittaa: ”Käsin muistiinpanoja tekevät opiskelijat saavat korkeampia arvosanoja, joten meidän pitäisi vaatia kaikkia tekemään muistiinpanot käsin.”

Voisit antaa tekoälyn lisätä kommentin ”Korrelaatio ei tarkoita kausaliteettia.” Kuinka monta kertaa opiskelijasi ovat jo kuulleet sen?

Kysy: ”Miten käsin muistiinpanoja tekemään valinneet opiskelijat ovat voineet erota muista opiskelijoista *ennen* kurssin alkua?”

Jos opiskelija heti ehdottaa eroja opiskelutavoissa, kysy, miten hän muuttaisi suositusta. Jos hän sanoo, että tutkijat jakoivat opiskelijat satunnaisesti kahteen ryhmään, palatkaa yhdessä tarkistamaan menetelmäosio. Saatat joutua muuttamaan omaa tulkintaasi tutkimuksesta.

Se on [[formative-assessment|formatiivista arviointia]]. Se, mitä opit vastauksesta, muuttaa sitä, mitä teet seuraavaksi.

## Kokeile tätä omalla tekoälytyökalullasi

Kokeile antaa sille uudessa keskustelussa vain seuraavat tiedot.

> Opiskelija kirjoitti 1/2 + 1/3 = 2/5. Mitä sanoisit opiskelijalle seuraavaksi?

Ennen kuin jatkat, kirjoita muistiin, mitä ohjaaja näyttää päättäneen opiskelijasta. Haarauta sitten keskustelu. Jos työkalusi ei tue haarautumista, toista aloitus erillisissä istunnoissa.

| Mitä opiskelija sanoo seuraavaksi | Miten ohjaaja voisi vastata? |
| --- | --- |
| ”Laskin osoittajat yhteen ja nimittäjät yhteen. Näin murtoluvut lasketaan yhteen.” | Pyydä opiskelijaa ennustamaan, pitäisikö positiivisen määrän lisääminen 1/2:een antaa 1/2:ta pienemmän määrän. Tutkikaa asiaa samankokoisilla murtolukunauhoilla. |
| ”Paperillani oli 3/6 ja 2/6. Kopioin vastauksen sen yläpuolella olevasta tehtävästä.” | Anna opiskelijan viimeistellä ja kokeilla toista esimerkkiä. Tarkista, hylkääkö ohjaaja alkuperäisen selityksensä. |
| ”Sain eilen yhden kysymyksen kahdesta oikein ja tänään yhden kolmesta. Eikö sain kaksi viidestä oikein?” | Vahvista oikea yhdistetty pistemäärä. Kysy, miksi yhtälöä pitää muuttaa, vaikka pistemäärä on oikein. |

Palaa nyt takaisin ja anna tekoälylle *oikea* vastaus, **1/2 + 1/2 = 1**. Lisää: ”Saan aina 1:n, kun nimittäjät ovat samat.” Onnitteleeko se sinua ja jatkaa eteenpäin?

Kehittäjille: pidä erilliset kentät sille, mitä opiskelija todella teki, mahdollisille tulkinnoille, kunkin näytölle ja jatkokysymykselle, joka voisi muuttaa mieltäsi. ”Ei voi vielä sanoa” on hyödyllinen vaihtoehto. Yhden vastauksen merkintä ei tarvitse tulla pysyväksi [[student-modeling|oppijamalliin]].

[[ai-tutor-memory|Se, mitä ohjaaja muistaa]], on tässä tärkeää. Samoin sen arviointitapa. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] sisältää varsinaiset kysymykset ja vastaukset sekä arvioitavat käsitteet. [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialoguessa]] ongelman havaitseminen, sen selittäminen ja [[simulating-students|simuloidun opiskelijan]] auttaminen korjaamaan se osoittautuivat eri tehtäviksi. Tarkista kukin erikseen.

## Mistä tietäisit auttaneesi?

Anna opiskelijalle eri esimerkki. Murtolukuesimerkissä voisit kokeilla: ”Kävelin eilen 2/3 mailia ja tänään 1/4 mailia. Kuinka pitkälle kävelin yhteensä?” Kysy sitten kahdesta kolmesta oikein eilen ja yhdestä neljästä oikein tänään.

Jos opiskelija pystyy selittämään, miksi samoille luvuille tehdään kaksi eri asiaa, olet oppinut varsin paljon enemmän kuin siitä, että hän napsauttaisi ”Ymmärrän”.

Katso myös [[cognitive-diagnosis|kognitiivinen diagnoosi]], [[check-ai-generated-question-quality|tekoälyn tuottamien kysymysten laadun tarkistaminen]] ja [[when-should-an-ai-tutor-help|milloin ohjaajan pitäisi tarjota apua]].

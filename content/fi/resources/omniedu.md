---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Avoimet K–12-perusmallit 4B:n, 9B:n ja 27B:n koossa, julkaistu yhdessä ohjeaineksen, dataputken, hienosäätöasetusten ja arviointityökalupakin kanssa."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**OmniEdu** on [[omniedu-open-educational-foundation-models-2026|OmniEdu-artikkelin]] julkaistu puoli: kolme K–12-mallia 4B:n, 9B:n ja 27B:n koossa Qwen-perustamalleilla, julkaistuna yhdessä 69 999 esimerkin ohjeaineksen, sen tuottaneen kuusivaiheisen putken, hienosäätöasetusten ja arviointityökalupakin kanssa. Artikkeli raportoi, mitä mallit saavat pisteiksi; repositorio on se, jonka ansiosta laboratorio tai koulupiiri voi isännöidä niitä itse ja kouluttaa ne uudelleen.

## Mitä sillä voi tehdä

Aja mikä tahansa kolmesta koosta itse. BF16-painot ovat safetensors-muodossa yhteensä 8,46, 17,53 ja 50,96 GiB, ja FP8-versiot leikkaavat latausta 37–44 % (5,14, 11,09 ja 28,30 GiB), kun taas marraskuun 2026 Pro-julkaisu lisää GGUF-versiot paikalliseen inferenssiin. Repositorio toimittaa vLLM-reseptin OpenAI-yhteensopivaan päätepisteeseen 32 768 tokenin kontekstilla ja thinking pois päältä, koska koulutuksessa käytettiin mallipohjaa ilman thinkingiä. `omniedu`-Python-paketti käärii alleen chatin, kuvasyötteen, tehtäväkohtaiset opetusohjeet, JSONL-eräajot ja kahdentoista koulutuksellisen ja yleisen vertailumittarin arviointisarjan, jossa myös avoimet vastaukset pisteytetään. Ohjeaines ladataan Hugging Facesta nimellä `core_v6_full_system_prompted`, ja `data_preparation/` sekä `training/` sisältävät putken ja LLaMA-Factory-asetukset täysparametrisen [[llm-training-and-fine-tuning|hienosäädön]] takana.

## Kenelle se on tarkoitettu

Opettajille ja tutkijoille, jotka haluavat toistettavan K–12-perustason, jonka voi itse tarkastaa API-kutsun sijaan; kehittäjille, jotka rakentavat [[intelligent-tutoring|älykkään tutoroinnin]] tai [[scaffolding|tukemisen]] kerrosta itse isännöimilleen painoille; ja ryhmille, jotka tutkivat ohjauksen suunnittelua, koska jokainen ohjeaineksen esimerkki on merkitty kyvykkyyden eikä oppiaineen tai lähteen mukaan.

## Huomioita ja varauksia

Koodi on Apache-2.0-lisensoitu; painot sekä jokainen kolmannen osapuolen tietoaineisto ja vertailumittari säilyttävät omat lisenssinsä, joten kaupallinen käyttöönotto vaatii oman tarkastuksensa. Pienempi FP8-lataus ei takaa pienempää palvelinmuistia – Transformers voi purkaa lohkokohtaiset FP8-painot latauksen yhteydessä, minkä vuoksi repositorio viittaa kyseisen formaatin osalta vLLM:ään, ja näkötorni pysyy kvantisoimattomana. Tekijät toteavat, että [[benchmark|vertailumittareiden]] pisteet eivät osoita luokkahuoneessa syntyviä [[learning-gains|oppimisvoittoja]] ja että tuotokset vaativat opettajan tarkistuksen ennen seurauksellista käyttöä. Heidän omat tuloksensa ovat epätasaisia: kaupallinen malli johtaa edelleen tukemisen voittoprosenttia, ja tietotilan diagnoosi yltää korkeintaan noin 54 %:iin.

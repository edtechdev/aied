---
title: "conText"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang libreng tutor sa browser na nagbabasa ng litrato ng kuwaderno, ng PDF o ng teksto, at pagkatapos ay tinatalakay ito sa mag-aaral nang Sokratiko sa Ingles o Espanyol habang iginuguhit ang live na graph ng mga ideyang ikinokonekta niya habang nagsasalita."
url: https://context.aideatext.ai/?lang=en
author: "AIdeaText"
author_url: https://aideatext.ai/
resource_type: [custom app builder, ai tutor, application]
access: [free]
last_verified: "2026-11-12"
pedagogy: [socratic-method, metacognition, scaffolding]
technology: [conversational-ai, knowledge-graph, speech-and-voice-technologies]
assessment: [formative-assessment]
audience: [learners, instructors, faculty developers]
level: [k 12, higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [socratic-method, knowledge-graph, metacognition, scaffolding, formative-assessment, speech-and-voice-technologies]
translation_of: "resources/context-aideatext"
source_updated: "2026-11-13T12:50:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang conText ang pinakamalinis na maliit na demonstrasyon ng isang direksyong madalas lamang pag-usapan at bihirang ipatupad ng [[intelligent-tutoring|AI tutoring]]: hindi sinasagot ng modelo ang tanong ng mag-aaral, itinatanong nito ang susunod, at iginuguhit ang mga ideya ng mag-aaral bilang isang graph habang nagsasalita siya. Mag-upload ng litrato ng isang pahina ng kuwaderno, ng isang PDF o ng isang teksto, at sasabihin muna ng kasangkapan kung ano ang naunawaan nito, pagkatapos ay magsisimula ng isang pasalitang [[socratic-method|Sokratikong]] diyalogo. Bawat ideyang pinangalanan ng mag-aaral ay lumilitaw bilang isang node sa isang live na [[knowledge-graph|knowledge graph]]; lumilitaw ang mga edge habang ikinokonekta ng pag-uusap ang mga ito, at iniuulat ng panel kung ilang ideya ang nananatiling hindi konektado.

## Ano ang magagawa mo rito

Sadyang maikli ang loop. Pumapasok ang materyal (hanggang 10 MB, walong pahina ng PDF o 15,000 karakter ng teksto), binabasa ito pabalik ng tutor, at pasalita ang pag-uusap, at sinasabi ng site na hindi naggagrado ang tutor at hindi nagsusulat para sa mag-aaral. Ang graph ang artifact na nagbibigay-halaga sa sesyon pagkatapos: ipinapakita nito kung aling mga ideya ang aktuwal na inilagay ng mag-aaral sa relasyon at alin ang nanatiling maluwag, na isang lubhang mas partikular na bagay na masusuri kaysa isang chat transcript. Maaaring i-export ang sesyon bilang graph XML file at i-upload muli sa ibang araw upang ipagpatuloy, at agad na binubura ito ng delete button; kung hindi, ibinababa ito ng server pagkatapos ng isang oras.

Ang kombinasyong iyon, isang tutor na nagtatanggi sa sagot at isang biswal na talaan ng pangangatwiran, ay nasa loob ng sinusubukang makamit ng [[scaffolding|scaffolding]] at ng [[metacognition|metakognitibong]] pagninilay, at nagbibigay ito sa [[teacher-role|guro]] ng isang kongkretong matatanong kaysa isang natapos na sanaysay o tamang bilang. Ang sariling balangkas ng site ay hindi na nagpapatunay ng pag-unawa ang isang tamang resulta kapag kayang gawin ito ng [[generative-ai|generative AI]], kaya kailangang makita ang proseso.

## Para kanino ito

Para sa mga mag-aaral na nag-aaral ng isang babasahin o problem set na gustong tanungin kaysa sagutin para sa kanila, sa mga guro na gusto ng mababang-taya na pagsusuri kung kayang ikonekta ng mag-aaral ang mga ideya, at sa mga tagapagpaunlad ng fakulti na naghahanap ng kongkretong halimbawa ng ebidensya ng proseso. May gabay ang mga guro na naaayon sa [[curriculum-design|kurikulum]] sa Ingles, Espanyol, Portuges at Pranses; tumatakbo ang kasangkapan mismo sa Ingles at Espanyol, at ang walkthrough video ay sa Espanyol.

## Mga Tala at Paalala

Walang presyo o account na inilathala para sa kasangkapan na nakaharap sa mag-aaral, samantalang ang deployment sa institusyon (cloud, on-premises o hybrid) ay iniaalok sa pamamagitan ng pasadyang proposal at isang pagpupulong; ituring ang "libre" bilang kalagayan ng pampublikong demo noong Nobyembre 2026, hindi isang garantiya. Napupunta ang teksto at mga larawan sa isang hosted service na pinapagana ng Claude, at sinasabi mismo ng site sa mga gumagamit na alisin ang mga pangalan, halaga, address at pangalan ng kumpanya bago mag-upload, na naglilipat ng pasanin ng de-identification sa taong nag-a-upload kaysa sa plataporma. Kusang nabubura ang mga sesyon pagkatapos ng isang oras maliban kung ini-export. Nagbebenta rin ang kumpanyang nasa likod nito ng mas malawak na plataporma ng pagtatasa sa pamamagitan ng reasoning graph sa mga institusyon, at ang mga pahayag nito tungkol sa pagkilala sa deduktibo, induktibo, abduktibo at analohikal na graph ay mula sa apat na reference text. Tinatawag ng site na demonstrasyon iyon, at ang balidasyon sa malaking saklaw ay darating pa lamang.

---
title: "Code Viva"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang libreng browser tool na nagpapatakbo ng nakasulat at may-takdang oras na bersyon ng oral code defense para sa bawat mag-aaral sa isang kursong programming, na nagmumungkahi ng iskor na may siniping ebidensya para aprubahan ng instruktor."
url: https://code-viva.pisan.me/
author: "Code Viva"
author_url: https://code-viva.pisan.me/
resource_type: [assessment instrument, application]
access: [free]
last_verified: "2026-11-04"
foundations: [academic-integrity]
assessment: [oral-assessment, process-oriented-assessment]
discipline: [cs education]
audience: [instructors]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [oral-assessment, process-oriented-assessment, academic-integrity, cs-education]
translation_of: "resources/code-viva"
source_updated: "2026-11-04T17:55:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Nagpapatakbo ang Code Viva ng isang nakasulat at may-takdang oras na bersyon ng [[oral-assessment|viva]] para sa bawat mag-aaral sa isang kursong programming, mga labinlima hanggang dalawampung minuto bawat isa, nang walang instruktor sa silid. Binabasa nito ang isinumiteng code at commit history ng mag-aaral, nagsusulat ng apat hanggang anim na tanong tungkol sa sariling mga function, pangalan at commit ng mag-aaral na iyon, at nagbibigay sa bawat mag-aaral ng personal na link na sasagutan.

## Ano ang magagawa mo rito

Dumarating ang mga pagsusumite mula sa isang Gradescope export, isang Canvas download zip, isang zip na isang folder bawat mag-aaral, o GitHub Classroom na may read token. Itinatakda ng instruktor ang haba ng sesyon, bilang ng tanong at deadline, nagmamarka ng extended time sa 1.25x hanggang 3x, at nagbabasa, nag-e-edit o pumapalit sa mga nagawang tanong bago magpadala ng link. Sinasaklaw ng mga tanong ang mga base case ng recursion, edge guard, pagpili ng data structure, malabong pangalan ng variable, scale at tracing, mga pangungusap mula sa spec ng takdang-aralin, at mga huwaran ng commit tulad ng isang bulk o hatinggabi na commit. Bumabalik ang mga sagot bilang response code, at ipinapakita ng review screen ang bawat transcript sa tabi ng iminumungkahing iskor na 0 hanggang 3 kasama ang mga pangungusap na pinagbatayan nito, at isang flag queue na inayos ayon sa kung gaano kahalaga ang isang pag-uusap. Nag-e-export ang mga resulta sa CSV, at labing-isang demo course ang nagpapahintulot sa mambabasa na subukan ang buong loop sa gawa-gawang datos.

## Para kanino ito

Para sa mga instruktor ng kursong programming na gusto ng ebidensyang kayang ipaliwanag ng mag-aaral ang sarili niyang code, at mas gustong makipag-usap sa isang maikling listahan ng mag-aaral kaysa sa lahat sila; ginagawang isang anyo ng [[process-oriented-assessment|pagtatasa na nakatuon sa proseso]] ng mga tanong sa commit.

## Mga Tala at Paalala

Tumatakbo ang lahat sa browser: nasa local storage ang kurso na may JSON export, naglalakbay ang mga tanong sa bahagi ng link na hindi ipinapadala ng mga browser sa mga server, at bumabalik ang mga sagot bilang mga code lamang na pinipiling ipadala ng mga mag-aaral, kaya walang datos ng mag-aaral na nakakarating sa third party. Hindi pinapatakbo ng modelo kundi batay sa tuntunin ang tagagawa ng tanong. Ayon sa sariling salaysay ng kasangkapan, heuristic ang code reader nito, kaya ang di-karaniwang formatting o macro ay maaaring magtago ng isang function, at ang isang iskor ay maaaring gantimpalaan ang pag-alam sa bokabularyo kaysa pag-unawa sa code, kaya ang mga iskor ay mungkahing inaaprubahan ng instruktor at kaya nirerekomenda nitong panatilihing mababa ang taya. Walang lisensiya at walang source repository na inilathala, at dahil dinadala ng mga link ang mga tanong, umaabot ang mga ito sa ilang kilobyte, sapat ang haba upang mailagay sa isang message box ng learning management system.

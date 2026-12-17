---
title: "GradeBench"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang pampublikong leaderboard para sa mga frontier model na nagmamarka ng totoong sulat-kamay na sagot sa STEM sa unibersidad laban sa mga aytem ng rubrik na pinili ng guro."
url: https://gradebench.com/
author: "Yoonseok Yang, Hayoung Lim, Minjune Kim (Pensive)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [automated-assessment]
technology: [generative-ai]
audience: [instructors, assessment professionals, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [automated-assessment, assessment-validity, benchmark]
translation_of: "resources/gradebench"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Nagtatanya ang GradeBench ng isang makitid at kapaki-pakinabang na tanong tungkol sa [[automated-assessment|automated assessment]]: ibinigay ang sulat-kamay na sagot ng isang mag-aaral, ang [[rubrics|rubrik]] ng guro, isang reference solution at ang mga aytem ng rubrik na aktuwal na pinili ng guro, pipiliin ba ng isang frontier model ang parehong mga aytem? Ang mga gold label ay totoong pagpili ng rubrik ng guro at TA mula sa mga exam at quiz, hindi muling namarkahang output ng modelo.

## Ano ang magagawa mo rito

Basahin ang leaderboard bago paniwalaan ang pag-aangkin sa kawastuhan ng alinmang vendor ng pagmamarka, at basahin ang pagbuo ng gawain bago paniwalaan ang leaderboard. Taglay ng [[benchmark]] ang 464 gawaing hinango mula sa 125 tanong sa 45 kurso sa [[higher-ed|unibersidad]] sa mahigit sampung institusyon, na limitado sa free-response na aytem sa exam at quiz na sinuri ng isang propesor o TA nang linya-linya, at nakatagilid sa partial credit — ang mga gawaing may buong marka at walang marka ay nililimitahan sa 5% bawat isa dahil madali itong makita ng mga modelo.

Ang kasalukuyang leaderboard ay humihinto nang malayo sa ibaba ng kasunduan ng tao: umaabot ang pinakamahusay na modelo sa 57.3% na eksaktong tugma sa rubrik, at inilalagay ng site ang kawastuhan laban sa gastos bawat 1,000 sagot, kung saan ang isang modelong 0.8 puntos ang lamang ay nagkakahalaga ng halos ikapito ng halaga. Ang axis na iyon ng gastos ang praktikal na kapaki-pakinabang na bahagi, dahil operasyon ng dami ang pagmamarka.

Para sa ikalawa, independiyenteng ginawang instrumento, tingnan ang [AI Grading Benchmark](https://github.com/Learning-Design-Alliance/ai-grading-benchmark) mula sa Learning Design Alliance, na nakapakete bilang isang open repository kaysa isang hosted leaderboard at binuod sa [[porcaro-ai-grading-benchmark-2026|pag-aaral ni Porcaro]].

## Para kanino ito

Mga guro na nagpapasya kung hahayaang maglabas ng marka nang walang pagsusuri ang isang kasangkapan sa pagmamarka, mga propesyonal sa pagtatasa na nagsusulat ng mga pangangailangan sa procurement, at mga mananaliksik na nangangailangan ng target sa antas ng rubrik kaysa isang ugnayan sa pagmamarka ng sanaysay.

## Mga tala at pag-iingat

Inilalathala ang GradeBench ng Pensive, isang komersyal na platform ng AI grading, kaya may isang may-ari ang benchmark at ang produkto; dokumentado at maipagtatanggol ang pagbuo ng gawain, ngunit ituring na balangkas ng vendor ang paglalahad. Sinasaklaw nito ang mga exam sa STEM na may rubrik na may hindi bababa sa apat na aytem, na hindi kasama ang mga sanaysay, maikling sagot at post sa talakayan — ang mga format kung saan nangyayari ang karamihan ng pagmamarka sa [[humanities-education|humanities]]. Ang eksaktong tugma sa rubrik ay isang mahigpit na sukatan: maaaring magkaiba ang dalawang tagamarka sa isang aytem at tama silang dalawa tungkol sa mag-aaral. Inilalarawan ng mga iskor ang mga bersyon ng modelong available noong Nobyembre 2026 at magbabago ang mga ito.

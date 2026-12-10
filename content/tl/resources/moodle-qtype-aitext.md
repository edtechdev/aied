---
title: "Uri ng Tanong na AI Text ng Moodle (Moodle AI Text Question Type)"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang open-source na uri ng tanong sa Moodle (GPL v3) na nagmamarka ng free-text na sagot gamit ang isang malaking modelo ng wika laban sa prompt ng bawat tanong at opsyonal na marking scheme, gamit ang OpenAI, Azure o self-hosted na Ollama na modelo at ipinapakita ang feedback ng AI sa isang taong tagapagmarka."
url: https://github.com/marcusgreen/moodle-qtype_aitext
source_code: https://github.com/marcusgreen/moodle-qtype_aitext
author: "Marcus Green"
resource_type: [developer tool]
access: [free]
license: "GPL v3 or later"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
assessment: [automated-essay-scoring, ai-feedback-quality, formative-assessment]
foundations: [academic-integrity]
audience: [instructors, educational technology developers, administrators]
level: [higher ed, k 12]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, ai-feedback-quality, formative-assessment, assessment-validity, open-source, academic-integrity]
translation_of: "resources/moodle-qtype-aitext"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Karamihan sa mga integrasyon ng AI sa pagsusulit ay nagpapadala ng bawat sagot sa isang nakapirming grading call. Ang uri ng tanong sa Moodle na ito ay kabaligtaran: ang instruktor ang nagsusulat ng [[rubrics|rubric]]. Bawat tanong ay may **prompt** na nagsasabi sa modelo kung paano suriin ang tugon at opsyonal na **marking scheme** na naglalarawan kung paano ibinibigay ang mga marka, kaya ang isang aytem na "magsulat ng pangungusap sa past tense" ay maaaring tumukoy ng sampung marka para sa walang pagkakamali, sero para sa sira ang gramatika, at isang markang ibinabawas sa bawat maling baybay. Nagbabalik ang modelo ng marka at [[feedback|feedback]], at nakikita ng instruktor ang feedback na iyon sa tabi ng tugon kapag nagmamarka nang manu-mano.

## Ano ang magagawa mo rito

Magdagdag ng AIText na tanong sa alinmang Moodle quiz, isulat ang prompt at marking scheme, at subukan ang mga prompt gamit ang AJAX na **prompt tester** sa editing form sa halip na paikot-ikot sa mga preview attempt. Dumadaan ang grading sa dalawang kasamang question behavior (immediate at deferred) na dapat i-install kasama ng uri ng tanong, na naghihiwalay sa AI marking mula sa mga core behavior ng Moodle; ang mga umiiral nang attempt na gumamit ng legacy na `interactivecountback` behavior ay lumilipat sa upgrade. Kung hindi maabot ang modelo, bumababa ang kalidad ng grading kaysa mag-error, kaya hindi nawawala ang isang attempt. Dahil native quiz type ang tanong, dumarating ang mga resulta sa gradebook tulad ng ibang aytem, na siyang kailangan ng isang course team bago ituring ang [[automated-assessment|automated scoring]] bilang pilot kaysa demo.

Inilalagay rin ng disenyo ang rubric kung saan napagpapasyahan ang [[ai-feedback-quality|kalidad ng feedback]]: sa prompt na isinulat ng instruktor, kaysa sa default ng vendor. Masusuri at mababago ang mga pamantayan, bagaman ang kisame ng kalidad ay ang rubric mismo, at ang malabong prompt ay gumagawa ng malabong pagmamarka. Ginagamit ito ng mga institusyon para sa madalas at mababang-taya na pagsusuri na pinagkakatiwalaan ng [[formative-assessment|formative assessment]], kung saan kung hindi ay may isang taong magbabasa ng apatnapung maiikling sagot sa isang gabi.

## Para kanino ito

Para sa mga administrator at developer ng Moodle na nagpapatakbo na ng site, sa mga instruktor na nais ng AI marking nang walang hiwalay na plataporma o komersiyal na lisensiya, at sa mga mananaliksik na nangangailangan ng makokontrol na grading pipeline na mapag-aaralan. Nangangailangan ito ng Moodle 4.5 o mas bago at API access sa isang modelo, alinman sa OpenAI o Azure sa pamamagitan ng AI subsystem ng Moodle, o isang self-hosted na Ollama instance sa pamamagitan ng Local AI Manager, na nagpapanatili ng teksto ng mag-aaral sa lokal na imprastruktura. Pinapanatili ito ni Marcus Green, nasa Moodle plugins marketplace, at may 33 star at 36 fork noong panahon ng pagsulat.

## Mga Tala at Paalala

[[open-source|Open source]] sa ilalim ng GPL v3 o mas bago, ngunit ang libre ay hindi nangangahulugang libreng patakbuhin: may nagbabayad para sa model API, at ang kalidad ng pagmamarka ay nakasalalay sa pagpili ng modelo at [[prompt-engineering|disenyo ng prompt]]. Lumalabas ang mga sagot na free-text mula sa Moodle server kapag gumamit ng remote provider, kaya pinamamahalaan ng data agreement ng institusyon kung ano ang maaaring ipadala; may rutang self-hosted na Ollama para sa mga site na hindi maaaring magpadala ng gawain ng mag-aaral palabas. Walang nakasaad na publikadong pag-aaral sa accuracy o agreement sa repository, kaya hindi dapat tanggapin ang plugin sa pag-aakalang katumbas ng pagmamarka ng tao ang pagmamarka ng [[llm|LLM]]. Kailangang patunayan nang lokal ang [[assessment-validity|Balididad]] laban sa marka ng tao bago magkaroon ng bigat ang anumang grado. Mahigpit na dependency ang mga kasamang behavior: ang pag-install lamang ng uri ng tanong ay nag-iiwan ng mga tanong na hindi namamarkahan.

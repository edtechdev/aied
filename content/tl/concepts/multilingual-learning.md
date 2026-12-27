---
connected_resources: [mglearn]
title: "Pagkatutong Multilingguwal (Multilingual Learning)"
created: "2026-12-14T14:30:00-05:00"
updated: "2026-12-14T14:30:00-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
translation_of: "concepts/multilingual-learning"
source_updated: "2026-12-13T10:20:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> Ang pagkatutong multilingguwal sa AI sa edukasyon ay tungkol sa kung paano sinusuportahan ng mga [[ai-technologies|teknolohiyang]] pang-edukasyon at ng mga sistemang nakabatay sa LLM ang mga mag-aaral sa iba't ibang wika, diyalekto, at kontekstong lingguwistikong kulang sa mapagkukunan — at ang mga panganib ng lingguwistikong pagbubukod kapag ang mga sistemang AI ay itinayo pangunahin para sa nangingibabaw na mga wika.

## Mga Tanong na Dapat Isaalang-alang

- Karamihan sa mga modelong AI ay sinanay pangunahin sa mga wikang may mataas na mapagkukunan tulad ng Ingles. Kung nag-iisip, nag-aaral, o tinatasa ka sa ibang wika, paano kaya sistematikong pinapabayaan ka nito — kahit tila 'gumagana' ang kasangkapan sa Ingles?
- Ano ang tunay na hinihingi ng katarungan nang higit pa sa simpleng pagsasalin ng nilalamang AI sa ibang wika?
- Maaaring magpakita ng bias sa wika ang awtomatikong pagtatasa, na pinaparusahan ang mga hindi katutubong nagsasalita kahit para sa parehong pangangatwiran. Kung ikaw ang magpapatupad ng pag-iskor ng AI, ano ang titingnan mo upang matiyak na patas ito sa lahat ng wika kaysa tumpak lamang sa isa?
- Kayang pagsilbihan ng [[llm-training-and-fine-tuning|fine-tuning]] ang mga wikang kulang sa mapagkukunan sa pamamagitan ng mga curate na korpus, kahit sa ilalim ng praktikal na limitasyon sa hardware. Anong mga trade-off ang inaasahan mo sa pagitan ng kahusayan at ng katapatan ng modelo sa isang wikang kulang sa mapagkukunan?
- Dapat lumampas ang multilingguwal na AI sa pagsasalin upang maipakita ang kulturang may kaugnayan sa pedagohiya — nilalamang angkop sa wika *at* sa konteksto. Paano kaya nabibigo ang isang mag-aaral sa nilalamang perpektong isinalin ngunit walang konteksto at kultura?

## Panimula

Ang pagkatutong multilingguwal ay tungkol sa edukasyon para sa mga mag-aaral na nag-aaral o nag-iisip sa mga wikang iba sa nangingibabaw, at ito ay isang pangunahing dimensyon ng katarungan sa AI sa edukasyon: ang [[generative-ai|generative AI]] ay napakalaking sinanay at ini-tune sa mga wikang may mataas na mapagkukunan, na maaaring sistematikong makapinsala sa lahat ng iba. Sinasaklaw ng tema ang teknikal na gawain (pag-adapt ng mga modelo sa mga wikang kulang sa mapagkukunan at diyalektal na korpus, [[rag|retrieval]] sa mga wikang hindi nangingibabaw), mga alalahanin sa pedagohiya ([[culturally-relevant-pedagogy|lokal na nakaugat na pagtuturo]]), at estrukturang katarungan (sino ang kayang mag-access ng kapaki-pakinabang na AI sa edukasyon) — kaya hindi ito maihihiwalay sa [[digital-divide|digital divide]] at [[equity-in-ai-education|katarungan]].

## Pangkalahatang-tanaw

Ang pagkatutong multilingguwal ay isang pangunahing dimensyon ng katarungan ng [[ai-education|AI sa edukasyon]]. Ang generative AI at [[llm|LLM]] ay napakalaking sinanay at ini-tune sa mga wikang may mataas na mapagkukunan, na maaaring sistematikong makapinsala sa mga mag-aaral na nag-aaral o nag-iisip sa ibang wika. Sinasaklaw ng tema ang teknikal na mga hamon (pag-adapt ng mga modelo sa mga wikang kulang sa mapagkukunan, diyalektal na korpus, [[rag|RAG]] sa mga wikang hindi nangingibabaw), [[pedagogy|pedagohikal]] na mga alalahanin (kulturang may kaugnayan at lokal na nakaugat na pagtuturo), at estrukturang katarungan (sino ang nakakakuha ng access sa kapaki-pakinabang na AI sa edukasyon).

## Mga teknikal na dulog

- **Fine-tuning para sa mga wikang kulang sa mapagkukunan:** [[multilingual-adaptive-learning-nigeria-2026|ni-fine-tune nina Nwogo et al. (2026) ang isang instruction-tuned na LLM sa isang curate na korpus ng Nigerian Pidgin]] sa loob ng isang [[adaptive-learning|adaptibong pagkatutong]] plataporma, at sistematikong sinuri ang mga trade-off ng quantization (4/5/8-bit) sa pagitan ng semantikong katapatan at kalkulasyonal na kahusayan — na nagpapakita na kayang pagsilbihan ang mga wikang kulang sa mapagkukunan sa praktikal na limitasyon sa hardware. Tingnan din ang [[bilingual-llm-lecture-companion-srl-2026|bilingual na LLM lecture companion]] para sa [[self-regulated-learning|pagkatutong may sariling regulasyon]].
- **Katarungan sa korpus at datos:** ang pagbuo ng mga curate na korpus (hal., Nigerian Pidgin, Indian knowledge systems sa pamamagitan ng [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) ay paulit-ulit na estratehiya upang magawa ang output ng modelo sa sariling wika ng mga mag-aaral.
- **[[speech-and-voice-technologies|Voice-first]] at oral na konteksto:** tinutugunan ng [[kutti-ai-voice-first-learning-companion|voice-first na mga kasama]] at ng [[structural-silence-underrepresented-language-ai-2026|mga pagsusuri ng structural silence]] ang mga kontekstong nabibigo ang AI na nakabatay sa teksto para sa mga nagsasalita ng kulang na kinakatawang wika.

## Katarungan at pedagohiya

Dapat lumampas ang multilingguwal na AI sa pagsasalin upang maipakita ang [[culturally-relevant-pedagogy|pedagohiyang may kaugnayan sa kultura]] — paglikha ng nilalamang angkop sa wika at konteksto. Ipinapakita ng mga pag-aaral ng [[llm-cultural-relevance-k12|kultural na kaugnayan ng LLM sa K-12]] at ng [[scaffolding-critical-engagement-genai-minority-students|kritikal na pakikipag-ugnayan sa GenAI ng mga mag-aaral na minorya]] na hinuhubog ng lingguwistiko at kultural na pagtutugma kung tunay bang nakikinabang ang mga mag-aaral. Kung hindi ito tugunan, pinapalalim ng monolingguwal na bias sa AI ang [[digital-divide|digital divide]] at sinisira ang [[equity-in-ai-education|Katarungan]] sa buong [[global-south|Global South]].

Natuklasan ng isang audit ng mga prinsipyong AI kaugnay ng edukasyon ng 28 unibersidad sa Australia na wala sa 28 ang tumatalakay sa mga mag-aaral na mula sa mga background na hindi nagsasalita ng Ingles. Ang tanging pagbanggit sa wika ay isang pinahihintulutang paggamit sa Edith Cowan at isang pagbabawal sa pagsasalin ng AI sa Bond, na iniiwan ang tanong sa indibidwal na kurso kaysa sa institusyonal na prinsipyo ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

Ang translanguaging ay isang affordance na idinadagdag ng generative [[conversational-ai|chatbot]] na wala sa mga naunang kasangkapan sa wika. Sa isang [[meta-analysis-systematic-review|systematic review]] ng 24 na pag-aaral, humingi ang mga mag-aaral ng kontekstuwalisadong parirala at paliwanag sa kanilang sariling wika bilang tulay tungo sa target na wika — isang gamit na inuuri ng mga rebyuwer bilang bagong sub-affordance kaysa repackaged ([[genai-chatbots-language-learning-affordances-review-2026|Lopez at Arabadzhy (2026)]]).

Masusukat ang gastos sa wika ng onboarding sa kasangkapan: natuklasan nina [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] na ang mga English learner ay gumugol ng makabuluhang mas mahabang oras sa isang scaffolded na tutorial sa pagbuo ng ahente kaysa sa mga katutubong nagsasalita, samantalang walang ipinakitang pagkakaiba ang open-ended na gawaing disenyo.

Nangingibabaw ang Ingles kahit apat na wika ang ginagamit araw-araw. Sa 42 mag-aaral sa Curaçao at Aruba, dalawang-katlo ang pinangalanan ang Ingles bilang kanilang gustong wika para sa AI, at tanging ang mga sesyon ng GPT ang lumipat tungo sa Papiamentu nang maging lokal ang usapan ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Ang mga hindi sinusuportahang wika ay estrukturang harang, hindi problemang prompt.** Sa mga interbyu sa 30 guro ng K-12 sa Timog Aprika, Taiwan at Estados Unidos, walo ang hindi nakakuha ng magagamit na output sa Sepedi, Sesotho o Afrikaans, at isang guro sa Taiwan ang hindi nakakuha ng alinman sa dalawang lokal na wika ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao et al. (2026)]]). Tinatawag ng mga may-akda ang agwat sa pagitan ng default na kultural na repertoire ng isang modelo at ng hinihingi ng silid-aralan na **cultural distance** at binibigyan ito ng grado batay sa pagsisikap ng guro at kung nagbubunga ng magagamit na output ang pagsisikap na iyon. Ang mga maliliit na edit ay tanda ng mababang distansya, ang patuloy na muling pag-prompt ay tanda ng katamtamang distansya, at ang nawawalang wika, hindi nadidigital na kaalaman at content filter ay tanda ng mataas na distansya, na walang pagsisikap ng guro ang nakakasara. Nakakabit ang distansya sa isang gawain kaysa sa isang kasangkapan o kultura, kaya ang parehong guro ay nasa ilang antas.

## Pagkiling sa pagtatasa

Nakakaapekto rin ang multilingguwal na alalahanin sa [[automated-assessment|awtomatikong pagtatasa]]: [[ai-scoring-language-bias-physics|maaaring magpakita ng bias sa wika ang pag-iskor ng AI]] (hal., sa [[physics-education|pisika]]), na pinaparusahan ang mga hindi katutubong nagsasalita. Bahagi ng [[assessment-validity|bisa ng pagtatasa]] ang pagtiyak na patas ang mga kasangkapan sa pagtatasa sa lahat ng wika.

Ang comparative judgment na nakabatay sa LLM ay isang kaso kung saan sumunod ang bias sa human baseline kaysa sa modelo: ang mga iskor para sa impormatibong pagsulat ng Baitang 3–6 ay nagtagpo sa [[rubrics|rubrics]] ng mananaliksik (r = .59–.73) at nagpakita ng mga padron ng predictive bias para sa mga mag-aaral na multilingguwal na katulad ng pag-iskor ng tao, na walang ebidensya na pinabuti ng mas malaking kakayahan o gastos ng modelo ang bisa ([[llm-comparative-judgment-writing-screening-2026|Mercer at Reed (2026)]]).

## Mga implikasyon para sa mga guro sa kontekstong multilingguwal

- **Palawakin ang AI sa sariling wika ng mga mag-aaral, hindi lamang Ingles.** I-fine-tune o i-configure ang mga modelo para sa mga wikang kulang sa mapagkukunan at hindi nangingibabaw ([[multilingual-adaptive-learning-nigeria-2026|Nigerian Pidgin na plataporma]]) kaysa pilitin ang Ingles-lamang na mga kasangkapan; ipares ang AI sa [[rag|RAG]] at lokal na korpus kung posible.
- **Bantayan ang pagtatasa laban sa bias sa wika.** Maaaring parusahan ng [[ai-scoring-language-bias-physics|pag-iskor ng AI]] ang mga hindi katutubong nagsasalita — gumamit ng evaluasyong may kamalayan sa wika o pinamamahalaan ng tao upang protektahan ang [[assessment-validity|bisa ng pagtatasa]] at [[equity-in-ai-education|pagiging patas]].
- **Ipakita ang kultura at konteksto, hindi lamang pagsasalin.** Dapat lumampas ang multilingguwal na AI sa pagsasalin tungo sa [[culturally-relevant-pedagogy|pedagohiyang may kaugnayan sa kultura]] — lumikha ng nilalamang angkop sa wika at konteksto ([[llm-cultural-relevance-k12|kultural na kaugnayan sa K-12]]).
- **Ipares ang AI sa mga estrukturang sumusuporta sa multilingguwalismo.** Gamitin ang voice-first at oral na mode ([[kutti-ai-voice-first-learning-companion|voice-first na mga kasama]]) kung saan nabibigo ang AI na nakabatay sa teksto, at suportahan ang [[self-regulated-learning|regulasyon sa sarili]] sa mga kontekstong bilingual ([[bilingual-llm-lecture-companion-srl-2026|bilingual na lecture companion]]).
- **Bantayan ang digital divide.** Pinapalalim ng monolingguwal na bias sa AI ang [[digital-divide|digital divide]] at sinisira ang access sa buong [[global-south]] — magplano para sa patas na imprastruktura at access kasabay ng pagpili ng kasangkapan.

- **Nasa guro ang adaptive na paggawa.** Natuklasan nina [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding at Liu (2026)]] na ang mga guro sa unibersidad ng mga wikang iba sa Ingles ay nag-aadapt ng prompt, nagwawasto ng wika ng modelo, nagre-recontextualize ng nilalaman nang kultural, at nagpapalit ng kasangkapan bilang bahagi ng normal na gawain. Ang gawain ay ipinapataw ng lingguwistikong herarkiya kaysa ng mahinang digital na kompetensya, at hindi ito nakikita sa mga estadistika ng adopsyon na binibilang lamang kung ginamit ang kasangkapan.

## Mga karaniwang maling kuru-kuro

- **"Dapat mangibabaw ang target na wika mula sa unang araw."** Sa isang **systematic review ng 24 na pag-aaral**, humingi ang mga mag-aaral ng **kontekstuwalisadong parirala at paliwanag sa kanilang sariling wika bilang tulay tungo sa target na wika** — isang gamit na inuuri ng mga rebyuwer bilang tunay na bagong sub-affordance kaysa isang paikot na paraan. Nagsilbing [[scaffolding|iskapolda]] ang suporta sa wikang pantahanan, hindi pag-iwas.
- **"Ang pagtatasa ng wika ng AI ay may bias laban sa mga multilingguwal na manunulat."** Dito sumunod ang bias sa **human baseline kaysa sa modelo**: ang comparative judgment na nakabatay sa LLM sa **impormatibong pagsulat ng Baitang 3-6 ay nagtagpo sa mga rubric ng mananaliksik (r = .59-.73)** at nagpakita ng parehong padron ng mga human rater. Hindi ito ebidensya ng pagiging patas sa absolute na termino — ebidensya ito na hindi nagpasok ang modelo ng bagong distorsyon sa ibabaw ng umiiral na.
- **"Ang kalidad ng pagsasalin ang kapaki-pakinabang na bahagi."** Ang gamit bilang tulay ay paliwanag at situwado, hindi substitusyon. Ang kasangkapang pumapalit sa sariling produksyon ng mag-aaral ay nag-aalis ng praktikang dapat sanang pinapagana ng pagtulay.

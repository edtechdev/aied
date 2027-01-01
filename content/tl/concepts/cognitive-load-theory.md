---
title: "Teorya ng Kognitibong Karga (Cognitive Load Theory)"
created: "2026-12-14T13:40:31-05:00"
updated: "2026-12-14T13:40:31-05:00"
source_updated: "2026-12-13T11:40:00-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
translation_of: "concepts/cognitive-load-theory"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Teorya ng kognitibong karga** — isang paglalahad ng instruksyon na nakabatay sa isang hadlang: ang working memory ay may hawak lamang na ilang bagong elemento sa isang pagkakataon, samantalang ang pangmatagalang memorya ay may hawak na mga schema na nagpapahintulot sa isang eksperto na ituring ang maraming elemento bilang isa. Ang instruksyong nag-o-overload sa working memory ay pumipigil sa mismong konstruksyon ng schema na sinusubukan nitong likhain. Mahalaga ang teorya sa edukasyon sa AI dahil hinihiwalay nito ang dalawang bagay na kayang gawin ng isang kasangkapan nang sabay: alisin ang gawaing nasa daan, at alisin ang gawaing siyang layunin.

> **Isang babala tungkol sa base ng ebidensya.** Ang teorya ng kognitibong karga ay binatikos sa konseptwal at metodolohikal na batayan. Hindi kayang makilala ang tatlong uri ng karga bago ang instruksyon, na nagpapahintulot na maipaliwanag ang anumang resulta pagkatapos ng pangyayari, at ang mga palagay nito sa additivity at pagsukat ay walang suporta. Karamihan sa mga pag-aaral ay nagsusukat ng karga gamit ang isang solong self-rating. Ang mga gawaing laboratoryo sa likod ng teorya ay maikli, at ilan sa mga natuklasan nito ay lumiliit o bumabaligtad sa mga silid-aralan ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Mga Tanong na Dapat Isaalang-alang

- Kapag pinababa ng isang kasangkapan ang kahirapan ng isang gawain, aling bahagi ng kahirapan ang inalis nito — ang bahaging nasa daan, o ang bahaging siyang pagkatuto?
- Ang isang worked example ay nakakatulong sa isang nobisyo at kayang makasama sa isang eksperto. Ano sa iyong kurso ang nagsasabi kung alin sa dalawa ang isang partikular na mag-aaral, sa sandaling iyon, para sa gawaing iyon?
- Kayang itaas ng feedback ng AI ang pagsisikap sa materyal kaysa ibaba ito. Mapapansin ba ng iyong ebalwasyon ang pagkakaiba, o ang satisfaction rating lamang?
- Kung ang karga ay hawak nang magkasama ng isang tao at ng isang kasangkapan, ano ang ibig sabihin ng isang indibidwal na working-memory score?
- Alin sa mga load rating sa iyong institutional survey ang makakaligtas kapag tinanong ng "karga ng ano, para kanino"?

## Panimula

Ang paglalahad ni Sweller, na binuo mula noong 1980s, ay itinuturing ang pagkatuto bilang konstruksyon ng mga schema sa [[cognitive-psychology|pangmatagalang memorya]] sa ilalim ng makitid na bottleneck. Kayang iproseso ng working memory ang ilang elemento na magkakaugnay, at wala nang iba, ngunit ang isang schema ay binibilang bilang isang elemento kapag umiiral na ito. Bawat hula ng teorya tungkol sa instruksyon ay sumusunod sa asymmetry na iyon: ang nakakalula para sa isang nobisyo ay isang hakbang lamang para sa isang eksperto, at ang disenyong nagwawalang-bahala sa pagkakaiba ay kayang maging masyadong mahirap at masyadong madali sa iisang silid.

Sa edukasyon sa AI, dalawang trabaho ang ginagawa ng teorya. Ipinapaliwanag nito kung bakit ang tulong ay kayang tunay na makatulong — kayang hawakan ng isang kasangkapan ang mga bahagi ng problema na hindi pa kayang hawakan ng mag-aaral, na nag-iiwan ng atensyon para sa relasyong itinuturo. Ipinapaliwanag din nito kung bakit ang tulong ay kayang maging inert o mapaminsala: kung gagawin ng kasangkapan ang pagpoprosesong magbubuo sana ng schema, matatapos ang mag-aaral na may produkto at walang istruktura. Hindi retorikal ang pagkakaiba. Dalawang kamakailang pag-aaral ang nagsukat ng dalawang karga nang magkahiwalay sa parehong disenyo at natuklasan na pinagaan ng kasangkapan ang isa habang binago ang isa sa kabaligtaran ng direksyon. Hindi rin ito kapareho ng pag-aangkin ng [[cognitive-offloading|offloading]], na naglalarawan ng ibinibigay ng mag-aaral sa isang kasangkapan, o ng [[cognitive-surrender|pagsuko]], na nagtatanong kung pinapanatili ng mag-aaral ang paghuhusga.

## Ang arkitekturang ipinapalagay ng teorya

Tatlong pangako ang gumagawa ng karamihan sa trabaho. Ang working memory ay limitado sa bilang ng bagong, magkakaugnay na elemento na kayang hawakan, hindi sa dami ng oras na ginugugol. Ang pangmatagalang memorya ay epektibong walang limitasyon at nag-iimbak ng mga schema na nag-chunk sa mga elementong iyon. Ang kadalubhasaan ay samakatuwid ay isang pagbabago sa kung ano ang binibilang na elemento, na ginagawang kondisyonal sa [[prior-knowledge|paunang kaalaman]] ang mga preskripsyon sa instruksyon kaysa absolute.

Ang sentral na dami sa teorya ay *element interactivity*: kung ilang bahagi ng isang gawain ang dapat hawakan nang magkasama upang maunawaan ito. Ang isang vocabulary list ay may mababang interactivity dahil kayang matutunan ang mga aytem nang isa-isa. Ang isang equation ay may mataas na interactivity dahil ang mga termino nito ay may kahulugan lamang kapag magkasama. Ang kahirapang nagmumula sa interactivity ay hindi kayang alisin nang hindi inaalis ang nilalaman, kaya hinihiwalay ito ng teorya mula sa kahirapang nagmumula sa presentasyon.

Ang pagkakaibang iyon ang tagpuan ng [[worked-examples|mga worked example]], [[scaffolding|iskapolda]], [[desirable-difficulties|kanais-nais na kahirapan]] at [[retrieval-spacing-interleaving|pagsasanay sa pag-alala]]. Bawat isa ay magkaibang sagot sa parehong tanong: aling pagpoproseso ang dapat gawin ng [[learning-design|disenyo]], at alin ang dapat gawin ng mag-aaral?

## Tatlong karga, at isang rebisyon

Hinihiwalay ng pamilyar na taxonomy ang intrinsic load, na itinatakda ng element interactivity kaugnay ng mag-aaral; extraneous load, na ipinapataw ng paraan ng presentasyon at paghawak sa materyal; at germane load, ang pagsisikap ng pagbuo at pag-automate ng mga schema. Sumusunod ang tuntunin sa disenyo: bawasan ang extraneous, pamahalaan ang intrinsic, pangalagaan ang germane.

Nabago ang taxonomy na iyon. Isang 2019 restatement nina Sweller at mga kasamahan ang nag-alis sa germane load bilang independiyenteng pinagmulan at itinuring ito bilang ang mga working-memory resource na inilalaan ng mag-aaral sa intrinsic processing. Maraming empirical na papel, kabilang ang dalawa sa ibaba, ay nag-uulat pa rin ng tatlong magkahiwalay na sukatan, at mahalaga ang pagkakaiba kapag binabasa ang mga ito: ang pagtaas ng "germane load" ay kayang mangahulugan na mas nagpapagal ang mag-aaral sa materyal, hindi na may lumitaw na ikatlong uri ng karga.

Ang pinakamatalas na hula ng teorya ay ang expertise reversal effect: ang gabay na nakakatulong sa isang nobisyo ay kayang humadlang sa isang mayroon nang schema, dahil redundant na ang gabay at kailangan pa ring iproseso. Hula ito tungkol sa instruksyon, hindi tungkol sa mga mag-aaral, at nasusubok ito sa tulong ng isang kasangkapan sa loop.

## Ano ang ginagawa ng generative AI sa bawat karga

Tinanong nina [[wu-genai-use-patterns-knowledge-organization-2026|Wu at mga kasamahan (2026)]] ang 1,157 mag-aaral sa unibersidad ng China tungkol sa isang kamakailang gawain sa kurso at hinati ang dibisyon ng paggawa sa dalawang paraan. Ang substitutive na paggamit ay nag-iatas ng core analysis, pangangatwiran o pagbuo ng nilalaman sa kasangkapan; ang augmentative na paggamit ay kumuha ng mga paliwanag, hint at feedback habang nagpapatuloy ang mag-aaral sa gawain. Parehong binaba nito ang perceived overload (β = −0.159 at −0.252) at extraneous load (β = −0.223 at −0.227). Lampas sa puntong iyon, tiyak na naghiwalay sila.

Hinula ng substitution ang *mas kaunting* pagsisikap na ginugol sa pag-unawa at pag-integrate ng materyal (β = −0.228); hinula ng augmentation ang mas marami (β = 0.303). Ang pagsisikap na iyon ang pinakamalakas na prediktor ng kung gaano ka-organize ang kaalaman ng mga mag-aaral pagkatapos (β = 0.533, na may 38.9% ng variance na naipaliwanag), at ang mga mediated na ruta ay sumunod sa parehong paghahati: −0.121 sa pamamagitan ng investment para sa substitution laban sa 0.162 para sa augmentation. Magkaibang kinalabasan ang pagpapagaan ng karga at ang paggawa ng kognitibong trabaho, at kayang ibigay ng isang kasangkapan ang una habang inaalis ang pangalawa.

Inihiwalay nina [[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger at Liening (2026)]] ang access mula sa paggamit sa isang limang linggong business simulation na may 234 mag-aaral at 1,147 lingguhang obserbasyon. Ang pagbibigay lamang ng conversational AI feedback ay walang inilipat sa extraneous load (β = .071, p = .481) o germane load (β = .019, p = .807). Ang mga mag-aaral na regular na gumamit nito ay nag-ulat ng mas mataas na germane load kaysa sa mga di-gumamit (β = −.468, p < .001) at sa mga kontrol (β = −.253, p = .028), habang ang extraneous load ay hindi kailanman nababa ng access o ng paggamit.

Ang pattern sa loob ng pag-aaral na iyon ang pinaka-kawili-wili sa teorya. Ang intrinsic load ang nagtulak sa extraneous load (β = .647), ang [[metacognition|metakognitibong self-regulation]] ang nagtulak sa germane load (β = .363), at ang extraneous load ay negatibong nauugnay sa germane load (β = −.178), na siyang itinatakda ng teorya. Bumaba rin ang dalawang karga sa loob ng limang linggo (extraneous β = −.388), isang novelty effect na nakikita sa isang kognitibong sukatan kaysa sa isang engagement na sukatan.

## Kapag ang tulong ang nagiging karga

Nagsagawa sina [[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf at mga kasamahan (2026)]] ng apat na walong-linggong eksperimento sa Year 3 na [[cs-education|computer science]] na mag-aaral sa Saudi Arabia (88, 158, 172 at 165 mag-aaral), na nagsukat ng karga linggu-linggo at nagsubok ng pagganap pagkatapos bawiin ang suporta. Ang ikalawang eksperimento ang nagbunga ng crossover na hinula ng teorya: pinababa ng detalyadong gabay ang extraneous load at itinaas ang unsupported na iskor para sa mga mag-aaral na may mababang kadalubhasaan, ngunit itinaas ang extraneous load at pinababa ang iskor para sa mga mag-aaral na may mas mataas na kadalubhasaan.

Nililimitahan ng iba pang eksperimento ang epekto. Ang mas mahirap na gawain ay nagtaas ng intrinsic load at nagpahirap sa mga nobisyo nang halos doble, nang hindi binabaligtad ang halaga ng suporta. Ang personalized na access sa account ay nakatulong sa mahihinang mag-aaral at hindi nakasama sa mas malalakas. Ang lumiliit na benepisyo habang lumalaki ang kadalubhasaan ay hindi kapareho ng reversal, at ang kondisyon ng gabay lamang ang umabot sa ikalawang kaso.

Sinubok nina [[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn at mga kasamahan (2026)]] ang tanong ng delivery nang direkta. Walumpu't anim na undergraduate sa siyam na recitation group ang gumawa ng problema sa Gauss's law gamit ang isang chatbot-delivered na intelligent worked example, isang katugmang static na worked example, o isang lecture script. Bumuti ang lahat ng tatlo at hindi naghiwalay ang mga kondisyon. Makalipas ang apat na linggo, sa isang pinaikli at selektibong self-selected na sample, nalampasan ng static na halimbawa ang script at hindi pa rin nagkaiba ang dalawang kondisyon ng worked example. Sa free-choice na homework, 62–71% ng mga mag-aaral ang gumamit lamang ng static na halimbawa at hindi hihigit sa 8% ang gumamit lamang ng chatbot.

Isang quasi-experiment sa 86 senior na [[secondary-education|high school]] na mag-aaral sa Ghana ang umangkop sa parehong pattern: isang generative scaffold na binuo upang mag-prompt at magtanong kaysa lumutas ang nagtaas ng iskor sa geometry proof laban sa isang kontrol, at nanatili ang natamo pagkatapos i-adjust sa baseline ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). Ang [[visualization|visualisasyon]] lamang ay hindi bumuo ng kasanayan sa proof, kaya nagbigay ang scaffold ng gabay kaysa display.

Ang pagdidisenyo para sa karga, sa madaling salita, ay hindi nangangailangan ng pinakabagong delivery mechanism. Iniimplementa na ng static na worked example ang preskripsyon ng teorya, at ang conversational na bersyon ay walang naidagdag na masusukat na pagkatuto.

## Pagdidisenyo para sa karga gamit ang AI

Ang pinakamalinaw na positibong kaso ay isang kasangkapan na binuo upang mag-prompt kaysa lumutas. Sa isang quasi-experimental na pag-aaral ng 86 Ghanaian senior high school na mag-aaral, isang generative AI scaffold na lumikha ng mga representasyon at nagtanong ng justifying question ang nagtaas ng iskor sa geometry reasoning at proof mula 12.37 tungo 21.74, laban sa mas maliit na natamo ng kontrol, at nanatili ang kalamangan sa ilalim ng ANCOVA. Dinala ng kasangkapan ang representational load habang iniiwan ang argumento sa mag-aaral.

Ang tuntunin sa disenyo na sumusunod ay makitid at nasusubok. Alisin ang extraneous load — malabong instruksyon, split attention, redundant na paliwanag, ang paghahanap ng nawawalang file. Pangalagaan ang pagpoprosesong bumubuo ng schema, kahit kayang gawin ito ng isang kasangkapan nang mas mabilis. I-calibrate sa kadalubhasaan, dahil ang parehong gabay ay iskapolda para sa isang mag-aaral at buwis para sa iba.

Ang paglalahad ni [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] sa self-paced na AI environment ay nagdaragdag ng regulatory na bersyon ng parehong punto: ang mga mag-aaral na nahihirapan sa self-paced na format ay naiiba sa [[self-regulated-learning|pagpaplano at pagsubaybay]], hindi lamang sa motibasyon, kaya kailangang i-target ng iskapolda ang regulasyon kaysa sa paghahatid ng nilalaman.

## Saan pinagtatalunan ang teorya

**Pagsukat.** Karaniwang self-reported ang karga, at mahirap paghiwalayin ang tatlong kategorya sa praktika. Nangangatwiran ang mga may-akda ng pag-aaral ni Yusuf na sukatin ang mga ito nang magkahiwalay dahil mismong kakaiba ang inasal ng mga ito: sinubaybayan ng extraneous load kung naging redundant na ang suporta, samantalang sinubaybayan ng intrinsic load ang mga demand ng gawain. Ang isang solong "difficulty" rating ay pinagsama sana ang dalawa.

**Katayuan ng konstrukto.** Ang pagbaba ng germane load noong 2019 ay nag-alis ng isa sa tatlong headline na kategorya ng teorya mula sa arkitektura. Ang mga pag-aaral na nag-uulat pa rin nito ay hindi laging mali, ngunit dapat suriin ng mambabasa kung aling bersyon ng teorya ang ginagamit ng isang papel bago ihambing ang mga coefficient.

**Falsifiability.** Kadalasang iniaalok ang mga paliwanag sa karga pagkatapos ng resulta: sinasabing pinamahalaan ng isang gawaing gumanana ang karga, at sinasabing in-overload ito ng isang nabigo. Nasusubok ang teorya kapag gumagawa ito ng directional na hula nang maaga, tulad ng ginagawa ng expertise reversal, at humihina ito kapag ginagamit upang ilarawan muli ang isang kinalabasan.

**Yunit ng pagsusuri.** Nangangatwiran ang [[distributed-cognition|distributed cognition]] at ang [[sidorkin-extended-executive-cognition-2025|extended executive cognition ni Sidorkin (2025)]] na sa tool-rich na trabaho, ang karga ay hawak nang magkasama ng tao at ng sistema. Ang teorya ng kognitibong karga ay nagmomodelo ng isang working memory; ang isang mag-aaral kasama ang isang ahente ay hindi isang working memory, at walang maayos na paglalahad ang teorya tungkol sa pares.

**Oras.** Pinangalanan nina [[critical-thinking-paradox-genai-learning-2026|Lin at Al-Hada (2026)]] ang *cognitive debt*: isang posibleng cumulative na pagbaba ng pagganap na walang tulong na lumalampas sa assisted na episode. Hindi ito nakikita ng single-session na sukatan ng karga, at ang konstrukto ang pangunahing dahilan upang ituring ang isang komportableng sesyon bilang mahinang ebidensya ng pagkatuto.

**Nakikita ng isang randomized trial ang pagbaba ng karga kapag opsyonal ang tulong at nakaangkla sa itinakdang teksto.** Binigyan nina [[cognitive-load-genai-reading-rct-2027|Veng at Rutherford (2026)]] ang 92 English language learner ng opsyonal na access sa isang chatbot habang nagbabasa ng statistics text, laban sa isang active control na sumagot sa parehong pop-up load survey at sa isang business-as-usual na grupo. Lumampas ang comprehension sa dalawa, at ang extraneous-load pathway lamang ang may makabuluhang indirect effect: bumaba ang extraneous load, tumaas ang germane load, at hindi gumalaw ang intrinsic load. Ang disenyo ang pagkakaiba: opsyonal ang access at nakaangkla sa itinakdang teksto, kaya dumating ang tulong sa mismong lugar kung saan natigil ang pagbasa kaysa sa pumalit sa pagbasa.
## Mga implikasyon para sa praktika

- **Isulat ang load budget bago pumili ng kasangkapan.** Pangalanan kung aling pagpoproseso ang dapat buuin ng gawain, pagkatapos ay magpasya kung ano ang kayang gawin ng kasangkapan. Kung ang gawain ay bumuo ng argumento, inalis na ng isang kasangkapan na gumagawa nito ang gawain.
- **Bawasan muna ang extraneous load, at suriin kung bumaba ito.** Parehong natuklasan ng dalawang pag-aaral na nagsukat nito na hindi ibinaba ng kasangkapan ang extraneous load nang mag-isa. Ang access ay hindi treatment: lumitaw ang epekto lamang sa mga mag-aaral na regular na gumamit ng feedback.
- **I-calibrate ang gabay sa kadalubhasaan, at asahan ang crossover.** Nakatulong ang mataas na gabay sa mga nobisyo at nagtaas ng extraneous load para sa mas may kaalaman na mag-aaral sa parehong eksperimento. Ang isang default na setting ay mali para sa isa sa mga grupong iyon.
- **Piliin ang mas simpleng delivery na nagpapatupad ng disenyo.** Nakipantay ang isang static na worked example sa isang chatbot-delivered, at pinili ito ng mga mag-aaral nang bigyan ng pagpipilian.
- **Sukatin ang pagganap na walang tulong, hindi ang kaginhawahan ng sesyon.** Ang kargang mahalaga ay ang nananatili kapag bawiin ang suporta.
- **Huwag ituring na tagumpay ang mas mababang kahirapan.** Ang substitutive na paggamit ay nagbaba sa parehong sukatan ng karga at naghula ng mas kaunting investment; ang augmentative na paggamit ay nagbaba sa mga ito at naghula ng mas marami.

## Mga karaniwang maling kuru-kuro

- **"Sinasabi ng teorya ng kognitibong karga na gawing madali ang pagkatuto."** Sinasabi nito na alisin ang kargang walang layuning pang-edukasyon at pangalagaan ang kargang mayroon. Ang [[desirable-difficulties|kanais-nais na kahirapan]] ang sinadyang paglabag sa madaling bersyon, at sinusuportahan ito ng teorya.
- **"Kung binababa ng AI ang karga, pinapabuti nito ang pagkatuto."** Ang substitutive na paggamit ay nagbaba sa overload at extraneous load at naghula ng mas kaunting pagsisikap sa materyal, na naghula naman ng mas ka-organize na kaalaman.
- **"Laging mas ligtas ang mas maraming gabay."** Ang gabay na redundant para sa isang eksperto ay nagiging bagong karga, na siyang crossover na naobserbahan nina Yusuf at mga kasamahan sa isang GenAI tutor.
- **"Mababasa ang karga mula sa satisfaction survey."** Mapaghihiwalay ang dalawa: sa pag-aaral ng simulation, bumaba ang mga karga sa loob ng limang linggo habang hindi nagbago ang kuwento ng engagement ng interbensyon, at ang access lamang ay walang inilipat kahit isang sukatan ng karga.
- **"Tungkol sa indibidwal na working memory ang teorya ng kognitibong karga, kaya hindi nito kayang ilarawan ang paggamit ng AI."** Mahusay nitong inilalarawan ang indibidwal na kalahati; ang pares ay isang bukas na teoretikal na problema, na siyang pinagtatalunan ng distributed at extended cognition na mga paglalahad.

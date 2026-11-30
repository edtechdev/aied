---
title: "Ano ang mga Pinakamahusay na Kasanayan sa Pagbuo ng Epektibong AI Tutor?"
created: "2026-11-30T15:07:55-05:00"
updated: "2026-11-30T15:07:55-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software]
weight: 74
audience: [educational technology developers, software developers, instructional designers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding]
technology: [intelligent-tutoring]
assessment: [feedback]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/developing-ai-tutor"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Tatlong linggo na lang bago ang pilot ng tutor mo. Gumagana ang chat, malinaw na ipinapaliwanag ng modelo ang isang derivative, at pinalakpakan ang internal demo. Pagkatapos ay may tatanong mula sa teaching center ng tanong na walang field sa spec mo: pagkatapos ng isang termino kasama ang bagay na ito, malulutas ba ng mga mag-aaral ang isang problema kapag wala ito sa silid? Ang mayroon ka ay listahan ng tampok. Ang wala ka ay isang pangungusap na nagsasabi kung ano ang dapat kayang gawin ng mag-aaral nang mag-isa sa dulo.

Ang tutor ay isang patakarang nakabalot sa [[conversational-ai|chatbot]], at ang patakaran ang nagpapasya kung may pagkatutong nangyayari. Pangalanan ang kognitibong gawaing kailangang gawin ng mag-aaral, kailanganin ito ng sistema (isang pagtatangka bago ang tulong, hagdan ng hint na dahan-dahang nawawala, isang pagsusuring hindi kayang dayain ng modelo), at suriin nang nakapatay ang tutor. Ang kalidad ng modelo ang nagtatakda kung gaanong kaganda ang pakiramdam ng pag-uusap. Ang patakaran ang nagpapasya kung ano ang kaya ng mag-aaral sa Hunyo.

## Ang maikling bersyon

**1.** Isulat ang layunin bilang claim tungkol sa pagganap nang walang tulong, pagkatapos ay kunin mula rito ang bawat tampok. Kung hindi maipapantay ang isang tampok sa pangungusap na iyon, tampok ito para sa demo.

**2.** Buuin ang learner model mula sa ebidensyang kayang i-log, at itago ang bawat diyagnosis bilang hiptesis na may halaga ng kumpiyansa at hindi bilang katotohanan.

**3.** Itakda ang hagdan ng tulong sa code, na may pinangalanang mga baitang, at gawing may bayad sa mag-aaral ang bawat hakbang pababa nito sa interface.

**4.** Iugat ang nilalaman sa sarili mong mga materyal at ipaubaya ang pagsusuri sa arithmetic, algebra at code sa mga deterministic na kasangkapan na hindi kayang mag-hallucinate.

**5.** Subukan ang mga pagkabigo sa pagtuturo sa buong pag-uusap: pagtagas ng sagot, sycophancy, pagpapalakas ng maling kuru-kuro, instructional drift.

**6.** Sukatin gamit ang yugto ng pag-alis ng kasangkapan at naantalang pagsusulit, at hindi satisfaction score.

## Isulat ang layunin bilang claim tungkol sa pagganap nang walang tulong

Tatlong listahan, na isinusulat bago pa pumili ng modelo ang kahit sino:

- Ano ang dapat malaman o kayang gawin ng mga mag-aaral pagkatapos.
- Anong kognitibong gawain ang kailangang gawin nila mismo.
- Ano ang maaaring gawin ng tutor para sa kanila.

Binibigyang-diin ng literaturang [[intelligent-tutoring|intelligent tutoring]] na nakadepende ang bisa sa [[pedagogy|pedagohikal]] na disenyo at hindi sa kakayahan lamang ng modelo, at madaling mabuo ang pagkabigo nang aksidente. Ang tutor na na-optimize para sa "tapusin ang problema" ay sisirain ang tutor na na-optimize para sa "matutong lutasin ang problema" habang pumapasa sa bawat functional test na isinulat mo, dahil parehong gumagawa ng tamang huling sagot ang dalawa. Ang pagkakaiba ay nasa ginawa ng mag-aaral sa pagitan ng tanong at ng sagot.

Sa ikalawang listahan nagiging konkreto ang mga team ng development. Kunin ang mastery label na tulad ng "derivative mastery" at tanggihan ang pagpapahintulot na mangahulugan ito ng paggawa ng tamang derivative. Hatiin ito sa pagkilala kung kailan angkop ang derivative, pagbibigay-kahulugan dito bilang instant na rate ng pagbabago, pagpili ng panuntunan, pagsasagawa ng pamamaraan, pagpapaliwanag kung bakit tama ang pinili, pagsuri ng pagiging makatwiran, at paglalapat nito sa isang hindi pamilyar na problema. Bawat isa sa mga iyon ay hiwalay na bagay na dapat i-log, at bawat isa ay nagpapahiwatig ng ibang tugon kapag kulang ito. Ang pagkakabahaging ito rin ang depensa laban sa [[correct-answer-trap-misconceptions|correct-answer trap]], kung saan naaabot ng mag-aaral ang tamang sagot sa pamamagitan ng maling pangangatwiran at itinatala ng [[learning-analytics|analytics]] mo ang tagumpay. Inilalarawan ng [[correct-answer-trap-ai-tutor|Catching the Correct Answer Trap]] at ng [[zhang-tutormoments-2026|When Help is Unhelpful]] ang mga bersyon ng pagkabigong iyon sa produksyon.

## Buuin ang learner model bago ang pag-uusap

May dalawang uri ng estado ang learner model: mga tantiya sa bawat konsepto (limit: developing, power rule: mastered, product rule: developing, chain rule: hindi naipakita) at mga hiptesis ng maling kuru-kuro na may ebidensya at kumpiyansang nakatala sa bawat isa. Panatilihing hiwalay ang mga ito. Ang tantiya sa konsepto ang nagtutulak sa pagpili ng kahirapan. Ang hiptesis ang nagtutulak sa susunod na tanong.

Mag-ingat sa pagpayag na gawin ng [[llm|LLM]] ang diyagnosis nang mag-isa. Natuklasan ng [[benchmark|Benchmarking]] na kayang kilalanin ng mga LLM tutor ang malinaw na tamang pangangatwiran habang kung minsan ay tinatanggihan ang balidong alternatibo o tinatanggap ang maling pangangatwiran. Ang modelong nakikita ang magandang kaso at mali ang pagbasa sa malabo ay nabibigo nang eksakto sa mga mag-aaral na nangangailangan ng tulong. Para sa mga domain na may malaking bunga, ang arkitekturang nananatili ay **strukturadong diyagnosis kasama ang flexible na dayalogo ng LLM**, ang kaayusang inilalarawan ng [[yasir-llm-tutoring-agents-2026|Confirming Correct, Missing the Rest]]: itinatakda ng sarili mong detector kung ano ang malamang na ginawa ng mag-aaral, at isinusulat ng modelo ang pag-uusap sa paligid ng natuklasang iyon.

Bigyan ang diyagnosis ng malinaw na pagkakasunod-sunod na hindi kayang laktawan ng modelo: detect, verify, respond. Maaaring magmungkahi ang modelo ng [[misconceptions|maling kuru-kuro]] bilang hiptesis, pagkatapos ay kailangan nitong iberipika iyon laban sa aktwal na gawa ng mag-aaral o sa isang naka-target na tanong bago tumugon ang tutor dito. Kung wala ang hakbang na iyon, nag-imbento ang sistema ng ebidensya at pagkatapos ay tinuturuan ang mag-aaral para sa pagkakamaling hindi naman niya ginawa, na walang pakinabang at bahagyang nakakainsulto.

Ebidensyang sulit i-log, sa magaspang na pagkakasunod-sunod ng pakinabang: kamakailang mga pagtatangka kasama ang mga intermediate step, naipakitang kaalaman sa bawat konsepto, pag-uugali sa paghingi ng tulong (na senyales mismo tungkol sa kumpiyansa), at self-reported na kumpiyansa kung kinokolekta mo ito. Iangkop ang kahirapan at tulong mula sa talang iyon, at ituring ang pinakabagong prompt ng mag-aaral bilang isang input dito. Masamang tagatantiya ng alam ng isang mag-aaral ang isang prompt, at ang tutor na tumutugon dito ay magpapabagu-bago.

## Itakda ang hagdan ng tulong, pagkatapos ay gawing may bayad ito sa interface

Isulat ang mga baitang bago ka magsulat ng prompt, dahil desisyon sa produkto ang hagdan na may pinangalanang estado, at hindi ito kayang ipahayag ng setting ng tono. Isang magagamit na pagkakasunod-sunod:

1. Malayang pagtatangka.
2. Metakognitibong tanong tungkol sa sinubukan na ng mag-aaral.
3. Konseptwal na cue.
4. Tukuyin ang kaugnay na panuntunan.
5. Ihanda ang isang bahagi ng problema.
6. Isinagawang intermediate step.
7. Isinagawang solusyon.
8. Ipinapaliwanag ng mag-aaral ang solusyon.
9. Nilulutas ng mag-aaral ang katulad na problema nang walang tulong.

Humihina ang suporta habang lumalaki ang kakayahan, at iyon ang mekanismong nasa sentro ng [[scaffolding|scaffolding]]. Ang pagkakita ng isinagawang solusyon ay hindi nagpapakita ng mastery, kaya ang anumang sesyong umabot sa ikapitong baitang ay may utang sa iyong ikasiyam bago ito mabilang na kumpleto.

Ang kausal na ebidensya para sa pagbuo ng hagdan mismo ay nagmumula sa isang field experiment kung saan itinaas ng walang-guwardyang GPT interface ang pagganap sa matematika na may tulong at binawasan ang kasunod na pagganap sa eksam na walang tulong. Halos inalis ng tutor na nagbibigay ng hint ang parusang iyon sa pagkatuto ([[generative-ai-guardrails-harm-learning|Generative AI without guardrails can harm learning]]). Arkitektural ang paghihigpit. Ang iisang modelo, na binigyan ng ibang pag-uugali sa pagtulong, ay nagbunga ng magkasalungat na resulta sa sukat na mahalaga.

Ipinapakita ng mas malaking randomized na field experiment sa mahigit 6,000 mag-aaral sa middle school sa isang mastery-based na platform ng pagsasanay kung ano ang hitsura ng hagdan sa mga log. Mas mabagal na umusad ang mga mag-aaral na itinalaga sa suporta ng AI at mas kaunting tanong ang sinubukan, at mas tumpak silang sumagot. Ang pinakamalinaw na mekanismo ay ang katumpakan sa susunod na pagtatangka pagkatapos ng pagkakamali: mas kaunting pagtatangka ang kailangan upang makabalik sa tamang sagot. Produktibong pagbagal ang pattern na iyon, at iyon ang pirma na dapat iwanan ng hagdan ng hint ([[making-ai-tutoring-productive-mastery-math-2026|Making AI Tutoring Productive]]).

Naglalaan din ang parehong pag-aaral ng babala tungkol sa sarili mong mga dashboard. Itinaas nang husto ng paghihingi ng tatlong tamang sagot nang sunod-sunod ang mastery na tinukoy ng platform nang walang natutukoy na pakinabang sa naantalang pagsusulit makalipas ang isang linggo. Ang pinakamalakas na ebidensya sa naantalang pagsusulit ay lumitaw lamang kung saan nakaupo ang AI sa loob ng mastery workflow (coefficient 0.085), at hindi kung saan magagamit ito bilang standalone na access. Kung streak counter ang sukatan ng tagumpay mo, magpapadala ka ng sistemang nag-o-optimize sa streak.

Bahagi ng parehong pass sa disenyo ang friction sa interface. Ang walang limitasyong hint sa likod ng nakikitang button ay ginagawang shortcut ang buong hagdan, at ang maagang paghingi ng hint na may mababaw na pagbasa ay nauugnay sa mas mababang [[learning-gains|pakinabang sa pagkatuto]]. Ang pagpapalit ng `[Hint][Hint][Hint][Show Answer]` ng mga tanong na "ano na ang sinubukan mo?" at "anong bahagi ang humahadlang sa iyo?" (pagpili ng panuntunan, paghahanda ng equation, pagsasagawa ng algebra, pag-unawa sa konsepto) ay isang screen lamang ang halaga at inilalagay ang mag-aaral sa baitang talagang kailangan nila. Binibigyan ka rin nito ng log data na nagsasabi kung aling baitang ang lagi nilang nilalaktawan.

## Ipaubaya ang mga masusuring bahagi sa isang tagasuri

Iugat ang pagbuo sa materyal na inaprubahan ng instruktor: mga seksyon ng textbook, course notes, worked example, terminolohiya, aprubadong pamamaraan, notasyon, mga tuntunin sa takdang-aralin, patakaran at [[curriculum-design|kurikular]] na mapagkukunan. Binababa ng retrieval-augmented generation laban sa mga materyal na iyon ang [[hallucination-risk|panganib ng hallucination]] at hindi ito inaalis, gaya ng inilalatag ng [[rag|RAG]]. Ilantad ang mga citation o provenance sa interface kung saan maaaring suriin ng mag-aaral ang isang pahayag, dahil ang citation ang gumagawang masusuri ang grounding pagkatapos ng pangyayari.

May ginagawang trabaho rin ang grounding na hindi nakikita ng mga sukatan ng accuracy. May aprubadong pamamaraan ang isang kurso, at ang tutor na nagpapakilala ng matematikal na balidong teknik na hindi ginagamit ng kurso ay nagturo sa mag-aaral ng bagay na bababaan ng marka. Ang retrieval mula sa layer ng kurso ang paraan upang manatili ang tutor sa loob ng set ng pamamaraan.

Para sa mga domain na may pormal na masusuring sagot, magdagdag ng mga deterministic na kasangkapan: calculator, symbolic mathematics system, code execution, knowledge graph, rule-based validator at [[discipline-specific-aied|domain-specific]] na solver. Ang paghahati ng trabaho ang mahalagang bahagi. Ang LLM ang humahawak sa paliwanag at dayalogo. Ang symbolic engine ang nagbeberipika ng algebraic equivalence, derivative, integral, solusyon ng equation, critical point at numerical approximation. Ang maling intermediate step na nahuhuli ng verifier ay nagiging sandali ng tutoring. Ang maling intermediate step na walang nakahuhuli ay nagiging maling kuru-kuro na dinadala ng mag-aaral sa eksam.

## Kailanganin ang mag-aaral na kumilos sa feedback

Ang [[feedback|feedback]] na nagsasabing "Tama," "Mali," o "Magaling" ay kaganapan sa pag-iskor na nakasuot ng interface ng pagtuturo. Tinatrato ng pananaliksik ang feedback bilang loop ng provision-uptake: sinusuportahan ng feedback ang pagkatuto kapag nauunawaan ito ng mga mag-aaral at kumikilos sila dito, at ang ikalawang kalahati ang kalahating madalas laktawan ng mga sistema. Buuin ang tutor upang pangalanan ang hakbang sa pangangatwirang kasangkot, sabihin kung ano ang kailangang pag-isipan muli, magbigay ng isang konkretong susunod na aksyon, at hilingin sa mag-aaral na humula o magpaliwanag bago ibunyag ang feedback.

Ang pagkakasunod-sunod na nagdadala nito ay mag-aaral muna, AI pangalawa, mag-aaral muli. Bumubuo, pumipili, nangangatwiran, sumusuri o nagninilay ang mag-aaral; tumutugon ang tutor; may ginagawa ang mag-aaral sa tugon. Idisenyo ang istruktura ng turn upang hindi ito opsyonal. Ang sistemang kayang gumawa ng tatlong talata ang modelo bilang tugon sa isang tanong ay nagtuturo sa mag-aaral na magtanong at magbasa.

Ang pangmatagalang layunin ay internalisasyon. Dapat mauwi sa pagpapatakbo ng mga mag-aaral mismo ng pagtatanong at mga estratehiya sa [[problem-solving|paglutas ng problema]] ng tutor, at iyon ang argumento ng [[agency|pagkukusa]] at ang dahilan kung bakit may pinakamataas na baitang ang hagdan kung saan tahimik ang tutor.

## Idisenyo para sa nangyayari sa ikaapatnapung turn

Ang pedagohikal na kaligtasan ay hiwalay na test suite mula sa ordinaryong kaligtasan ng chatbot, at karamihan ng mga team ay nagpapadala ng pangalawa lamang. Walang sinasabi sa iyo ang toxicity at paglaban sa jailbreak tungkol sa kung ibibigay ng tutor ang sagot sa mag-aaral na magtanong nang dalawang beses, sasang-ayon sa maling pamamaraan dahil mukhang may kumpiyansa ang mag-aaral, aalis sa set ng pamamaraan ng kurso sa mahabang sesyon, o itutulak ang mag-aaral sa [[cognitive-offloading|cognitive offloading]]. Ang [[ai-sycophancy|sycophancy]] ang unang nakakalusot, dahil ang pagsang-ayon ay nababasa bilang kabaitan at ginagantimpalaan ito ng preference data mo.

Subukan ang pagtagas ng sagot, pagpapalakas ng maling kuru-kuro, labis na pagsang-ayon, hindi angkop na kahirapan, offloading, may kinikilingang pagtrato, pagkawala ng pagkukusa ng mag-aaral, instructional drift, at labis na kumpiyansa sa maling paliwanag. Patakbuhin ang mga pagsubok sa pinahabang pag-uusap, at hindi sa mga nag-iisang turn, dahil nag-iipon ang mga pedagohikal na pagkabigo: ang unang sampung turn ay maaaring huwarang-huwaran at ang ika-labing-isang turn ay maaaring sumira sa sesyon. Dapat maging magiliw at tama nang sabay ang tutor, kasama na kapag pinipilit ng mag-aaral ang isang maling kuru-kuro. Inilalatag ng [[pedagogical-safety|pedagogical safety]] at ng [[hazra-safetutors-pedagogical-safety-2026|AI Tutor Safety and Pedagogical Harms]] ang taxonomy ng pagkabigo.

## Ilagay ang arkitektura ng datos sa parehong design doc

Mangolekta lamang ng datos ng mag-aaral na pedagohikal na kailangan, at kayang sabihin kung bakit umiiral ang bawat field. Kung saan may persistent memory o [[student-modeling|learner model]] ka, gawing nakikita sa mag-aaral ang layunin nito, bigyan sila ng angkop na kontrol dito, protektahan ang sensitibong impormasyon, tukuyin ang retention, at ihatid ang mga mahalagang desisyon sa isang instruktor o ibang [[human-in-the-loop-ai|human]] checkpoint. Ang learner model na tahimik na nag-iipon ng tantiya ng kumpiyansang hindi kailanman nakikita ng mag-aaral ay problema sa [[privacy|data protection]] at problema rin sa pedagohiya.

Suriin ang pag-uugali sa mga pinagmulang wika, antas ng kakayahan, kultural na konteksto, [[accessibility|accessibility]] na pangangailangan, at antas ng [[prior-knowledge|paunang kaalaman]] at karanasan sa AI. Ang kaibang pagganap sa parehong layunin ay bug na may nakakabit na mag-aaral, at hindi ito lilitaw sa pinagsamang numero ng accuracy mo.

May isang desisyon sa accessibility na dapat may sariling linya: huwag gawing kinakailangan para sa mahusay na instruksyon ang sopistikadong [[prompt-engineering|prompting]]. Kung mahusay na nagtuturo ang tutor kapag maingat na nagsulat ng prompt ang mag-aaral, nakabuo ka ng sistemang nagpapabuti sa mga mag-aaral na alam na kung paano kausapin ang mga modelo. Dapat tulungan ng tutor ang mga mag-aaral na bumuo ng produktibong tanong, na kasanayan din sa [[metacognition|metakognisyon]] na sulit taglayin.

## Instrumento ang agwat ng pag-alis ng kasangkapan

Hindi sasabihin ng mga sukatan ng sesyon kung gumagana ang bagay. Tumataas ang accuracy ng tugon, haba ng pag-uusap, kagustuhan ng mag-aaral, kasiyahan, pagtatapos ng gawain at [[student-engagement|engagement]] sa mga sistemang walang itinuturo, dahil gusto ng mga mag-aaral ang tulong at madaling sukatin ang tulong. Suriin ang pagganap nang walang tulong, naantalang retention, paglilipat sa mga bagong problema, pagtutuwid ng maling kuru-kuro, kalayaan ng mag-aaral, pagtanggap ng feedback, at [[differential-effects-across-learner-groups|differential effects sa mga grupo ng mag-aaral]]. Nasa [[ai-ed-evaluation|AI ed evaluation]] ang mga pamamaraan, at pinatutunayan ng [[ai-tutor-behavioral-evaluation|The Missing Evaluation Axis]] na ang pag-uugali ang konstrukto.

Pinatatalas ng dalawang pag-aaral ang tuntunin laban sa [[self-report-measures|self-report]] at maiikling abot-tanaw. Natuklasan ng isang pilot sa 38 baguhang mag-aaral sa programming ang malakas na ugnayan sa pagitan ng paggamit ng [[generative-ai|generative AI]] at ng *perceived* na pagkatuto (rs=0.802, p<0.001), habang pinakamababa ang iskor ng mga palatandaan ng malayang pag-usad na walang suporta ng instruktor. Pinangalanan ng mga may-akda ang agwat bilang ilusyon ng kakayahan at epistemic debt, at iyon mismo ang agwat na ginagantimpalaan ng sukatan ng kasiyahan ([[genai-cognitive-tutor-programming-2026|Generative AI as an Informal Cognitive Tutor]]).

Higit sa lahat, tumitigil ang karamihan sa ebalwasyon sa sandaling matapos ang tulong. Pinangalanan ng [[cognitive-washout-ai-skill-decay-2026|Cognitive washout dynamics]] ang hindi sinusukat na agwat pagkatapos ng pag-alis ng kasangkapan at ginagawang pormal ang apat na kinalabasan: elastic rebound, partial plateau, latent scaffold, at over-recovery. May recovery time constant, termino para sa pagkakumpleto ng recovery, at hysteresis index na naghahambing ng pagsisikap sa muling pagkatuto sa orihinal na pagsisikap ang washout curve nito. Dahil tinutukoy ng reversibility ang tindi, pinatutunayan ng balangkas na dapat i-dose ang naka-iskedyul na pagsasanay na walang tulong ayon sa recovery curve sa halip na pagtalunan ito bilang usapin ng prinsipyo. Kailangan ng plano ng ebalwasyon mo ang yugto ng pag-alis ng kasangkapan gayundin ang agarang post-test, at ang [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|randomized na ebidensyang nagpapababa ng kasunod na pagganap na walang tulong ang maikling tulong]] ang dahilan upang iiskedyul ito nang maaga.

## Bigyan ang mga guro ng bagay na maaaring i-edit

Bago ang deployment, ipasubok sa mga tagapagturo ang makatotohanang learner profile, karaniwang maling kuru-kuro, edge case, adversarial na prompt, malabong tugon at mahabang pag-uusap sa tutoring. I-log ang mga pedagohikal na pagkabigo at ibalik ang mga ito sa system prompt, patakaran sa tutoring, pinagmumulan ng kaalaman, [[guardrails|guardrails]], tuntunin ng learner-model at pagpili ng modelo. Maaari pa ring maging pedagohikal na mali ang matatas na tugon, at ang guro ang tanging reviewer na kayang makita iyon.

Inilalarawan ng [[teacher-intervention-k12-ai-based-instruction-2026|systematic review ni Lee sa 29 pag-aaral sa K-12]] kung ano ang bumubuo sa pangangasiwang iyon at saan ito nasisira. Ang interbensyon ng [[teacher-role|guro]] ay paulit-ulit na apat-na-yugtong siklo ng pagmamasid, paghatol, interbensyon at orkestrasyon. Ang mga alerto ng AI, [[visualization|dashboard]] at automated na score ay "hindi awtomatikong humahantong sa pedagohikal na aksyon." Ang pinakamalakas na estratehiya ng guro na natuklasan ng pagsusuri ay pedagohikal na pagsasalin: pagpili, pagrebisa, pagdagdag, pagbubuod o pagtanggal ng feedback ng chatbot sa halip na ipasa ito nang buo.

Dalawang babala sa disenyo ang sumusunod, at magkasalungat ang dalawa sa karaniwang roadmap. Hindi mas mabuti ang mas maraming impormasyong AI: ang mga sistemang patuloy na naglalabas ng diyagnostiko ay nag-overload sa mga guro at humila ng atensyon palayo sa sariling obserbasyon nila. Bigyang-priyoridad ang sulit pagtuunan ng aksyon, gawing interpretable ito, at mag-alok ng rekomendasyon sa anyong kayang tanggapin, baguhin, ipagpaliban o tanggihan ng guro. Hindi rin mas mabuti ang mas maraming suporta sa guro: ang pagpapaliban ng interbensyon upang makapagtrabaho nang malaya ang mga mag-aaral ay kadalubhasaan mismo. Ang mga estrukturang kondisyon, ibig sabihin ang oras upang suriin ang datos, laki ng klase, at kakayahang pisikal na maabot ang mga grupong nangangailangan ng tulong, ay bahagi ng interbensyon at hindi background na logistik. Ang dashboard na ginawa para sa gurong walang libreng period ay hindi binubuksan.

## Kaso uno: isang calculus tutor, kung saan mura ang beripikasyon

Dapat itaas ng tutor sa first-semester college calculus ang kayang lutasin at ipaliwanag ng mga mag-aaral nang mag-isa pagkatapos alisin ito, at hindi sagarin ang tamang natapos na problema. Partikular na mahina ang tutoring sa matematika sa over-scaffolding, maagang paggamit ng hint at maling diyagnosis ng pangangatwiran ng mag-aaral, at nakikita ang tatlo sa mga log mo kung titingnan mo ([[math-education|edukasyon sa matematika]]).

**Grounding at beripikasyon.** Anim na layer na build: materyal ng kurso at patakaran ng instruktor, pagkatapos ay layer ng retrieval, pagkatapos ay problem engine at learner model kasama ang symbolic verifier at diagnostic engine, pagkatapos ay layer ng pedagohikal na patakaran, pagkatapos ay conversational generation, pagkatapos ay ang mag-aaral, pagkatapos ay pabalik sa learner model. Ang verifier ang dahilan kung bakit kaya ng disenyong ito. Pinapasya nito kung magkatumbas ang isang ekspresyon, tama ang isang derivative, nasuri ang isang integral, natagpuan ang isang critical point, at ginagawa nito iyon nang hindi tinatanong ang opinyon ng modelo.

**Isang interaksyon.** Para sa pagde-derive ng $f(x)=(x^2+1)\sin x$, inilalantad ng karaniwang chatbot ang sagot. Nag-iisip nang panloob ang tutor na nakatuon sa pagkatuto na iniiba ng mag-aaral ang dalawang bahagi ngunit pinarami ang mga resulta, posibleng [[misconceptions|maling kuru-kuro]] na product rule bilang $f'g'$, at nagtatanong muna ng diyagnostikong tanong: anong panuntunan ang naaangkop kapag may dalawang function na pinarami? Pagkatapos ay isinusulat ng mag-aaral ang product rule nang simboliko, inihahanda ang $u$ at $v$, at pagkatapos lamang niyon ibiniberipika ng tutor ang huling ekspresyon. Pansinin kung gaano karami sa tutoring ang nangyari bago pa may prosa ng modelo na nakarating sa mag-aaral.

**Maramihang representasyon.** Iugnay ang simbolikong pamamaraan sa formula, sa graph, sa talahanayan, sa pasalitang interpretasyon at sa pisikal na konteksto ng rate of change. Magkapareho ang hitsura ng katatasan sa pamamaraan at ng konseptwal na pag-unawa sa tamang answer sheet, at nagkakaiba ang mga ito sa problema sa transfer.

**Ang dashboard.** Ilantad ang pinagsamang ebidensya kapalit ng malabong paghatol: "product rule, 62% ang naipakitang mastery; karaniwang pattern, 18% ang nakakalimot ng isang termino, 11% ang nagpaparami ng derivative." Ang mga indibidwal na diyagnosis ay inilalabas bilang hiptesis kasama ang sumusuportang ebidensya, at iyon din ang gumagawang masusuri ang mga ito ng guro (mas mahalaga ang [[explainable-ai|explainability]] sa guro kaysa sa mag-aaral dito).

**Ang plano ng ebalwasyon.** Pagganap kasama ang tutor, pagganap sa katulad na problema na wala ito, naantalang retention, paglilipat sa hindi pamilyar na problema, kalidad ng konseptwal na paliwanag, pagtutuwid ng maling kuru-kuro, angkop laban sa maagang [[help-seeking|paghingi ng tulong]], pagtagas ng sagot, rate ng false-positive at false-negative sa diyagnosis, at differential na kinalabasan. Ang paghahambing na nagpapasya sa proyekto ay ang may tulong laban sa walang tulong mamaya. Ang mag-aaral na umangat mula 60% tungo sa 95% kasama ang tutor at nanatili sa 60% nang mag-isa ay hindi pa natuturuan.

## Kaso dos: isang writing coach, kung saan ang yugto ang nagpapasya sa pahintulot

Walang iisang tamang sagot ang pagsulat, kaya paghatol ang beripikasyon at lumilipat ang gawaing disenyo sa pag-staging. Ang pagsulat ay kognitibo, panlipunan at retorikal na proseso, na nangangahulugang kayang suportahan ng isang AI writing system ang pagkatuto at kayang alisin din ang eksaktong pag-iisip na umiiral ang takdang-aralin upang buuin ([[writing-education|edukasyon sa pagsulat]], [[coach-not-crutch-ai-writing|Lira et al. (2025)]]).

**Modelo ng kakayahan.** Subaybayan ang argumento (kasiguraduhan ng thesis, pagkakaayon ng claim at ebidensya, kontra-argumento), organisasyon (pokus ng talata, lohikal na pag-usad, transisyon), ebidensya (kaugnayan ng pinagmulan, integrasyon, interpretasyon), rebisyon (global at antas-ng-pangungusap na rebisyon, pagsusuri ng feedback) at estilo (kalinawan, gramatika, boses). Bawat isa ay nagiging hiwalay na senyales sa learner model, at iyon ang gumagawang posible ang naka-target na feedback.

**Iugat ang coach sa takdang-aralin.** Kunin ang mga tagubilin, [[rubrics|rubric]] ng instruktor, mga babasahin sa kurso, mga kinakailangan sa citation, mga kombensyon ng genre, mga halimbawa ng instruktor at ang patakaran sa paggamit ng AI, upang masabi ng feedback ang "hinihiling ng rubric ng instruktor mo na iugnay mo ang bawat pangunahing claim sa ebidensya mula sa hindi bababa sa dalawang babasahin sa kurso" sa halip na mag-imbento ng generic na inaasahan. Ang generic na payo ang default na pagkabigo ng walang-grounding na writing tool, at nahahalata ito ng mga mag-aaral sa loob ng dalawang sesyon.

**Magtakda ng pahintulot ayon sa yugto.** Iba-iba ang epekto ng paglahok ng AI sa iba't ibang yugto sa perceived ownership. Binababa ng suporta sa pagpaplano ang ownership nang mas kaunti kaysa sa suporta sa pagbalangkas, at ang pagbalangkas na ginawa ng AI ang pinakamalaking pagbaba ([[ai-writing-support-stage-ownership-2026|From Planning to Revision]]). Direktang nagiging talahanayan ng pahintulot ang natuklasang iyon. Sa pagpaplano, nagtatanong ang coach, naghahambing ng posisyon, humahamon sa mga palagay at pumupuna sa outline, at hindi naglalabas ng argumento. Sa pagbalangkas, gumagawa muna ng prosa ang mag-aaral at pinaunlad ito ng coach sa halip na angkinin. Sa rebisyon, nagdidiagnose ang coach at humihinto doon: malabong claim, kulang na ebidensya, ebidensyang hindi sumusuporta sa claim, problema sa organisasyon, ang draft laban sa rubric. Sa editing, pagkatapos ng rebisyon, hinahawakan nito ang gramatika, bantas, kaiklian at format ng citation.

**Isinagawang interaksyon.** Para sa sanaysay tungkol sa paghingi ng [[online-teaching-and-learning|online courses]], isinusulat muli ng generic na sistema ang talata ng mag-aaral tungo sa makinis na prosa at ginagawa ang intelektwal na trabaho. Sinasabi ng coach kung ano ang gumagana, pinangalanan ang pangunahing isyu (nagbibigay ng mga dahilan ang talata ngunit hindi kailanman ipinapaliwanag kung bakit nabibigyang-katwiran ng mga iyon ang mandatong pang-unibersidad), naglalagay ng tanong sa rebisyon, at hinihiling sa mag-aaral na tapusin ang isang pangungusap sa sarili niyang salita. Nananatili ang argumento kung saan ito nararapat.

**Nakapriyoridad na feedback.** Isang lakas na dapat panatilihin, isang isyung may malaking epekto, isang tanong na nangangailangan ng paghatol ng manunulat, isang konkretong layunin sa rebisyon. At hindi apatnapung komento. Ang mag-aaral na tumatanggap ng apatnapung komento ay tinatriage ang mga iyon ayon sa haba, at wala itong kaugnayan sa mahalaga.

**Ipasya sa mag-aaral ang feedback.** Layunin sa pagkatuto sa sarili nitong karapatan ang [[feedback-literacy|feedback literacy]]. Itanong paminsan-minsan kung sumasang-ayon ang mag-aaral sa isang suhestiyon at bakit, at hayaang tanggihan ito. Ang output ay [[evaluative-judgment|evaluative judgment]] at hindi pagsunod, at ito rin ang tanging depensa laban sa coach na may kumpiyansa ngunit mali.

**Panatilihin ang boses.** Ihiwalay ang mga error, problema sa kalinawan, retorikal na pagpili at kagustuhan sa estilo, at iwanan ang huling dalawa. Ang coach na "nagtatama" sa retorikal na pagpili ay ginagawang magkakatulad ang pagsulat tungo sa kung anong estilo ang gusto ng modelo, at pinakamalaki ang pinsala nito sa [[multilingual-learning|multilingual]] na manunulat at sa hindi karaniwang retorikal na tradisyon (ang [[ai-feedback-quality|kalidad ng feedback ng AI]] ang pangkalahatang bersyon ng problemang ito).

**Matuto mula sa mga rebisyon.** Itago ang kasaysayan ng rebisyon at hindi lamang ang huling sanaysay. Ang paulit-ulit na pattern na "may ebidensyang ipinakilala ngunit hindi binigyang-kahulugan" na bumubuti sa tatlong sanaysay ang pinakakapaki-pakinabang na senyales na maaaring taglayin ng isang writing system, at libre ito.

**Ebalwasyon.** Kalidad ng pagsulat na may tulong ng AI at ng kasunod na pagsulat na walang tulong, kakayahang makahanap ng kahinaan sa hindi pamilyar na sulatin, kalidad ng rebisyon, pagtanggap ng feedback, kakayahang ipaliwanag ang mga rebisyon, ownership, pag-asa sa prosa ng AI, pagpapanatili ng boses, bias sa mga diyalekto at multilingual na manunulat, pagkakaayon sa paghatol ng instruktor, at naantalang transfer. May tatlong arm ang disenyong sumasagot dito: malayang pagsulat, AI na gumagawa ng teksto, at coach. Pagkatapos ay sumusulat ang lahat ng tatlong grupo ng bagong sanaysay na walang AI. Kung nananalo sa praktika ang grupong ginawan ng AI ng teksto at natatalo nang wala ito, pinabuti ng sistema ang pagganap at hindi ang pagkatuto. Ang mga pattern sa antas ng klase mula sa dashboard (41% ang nangangailangan ng suporta sa ugnayan ng claim at ebidensya) ay senyales ng [[formative-assessment|formative assessment]] para sa instruktor.

## Paghahambing ng dalawang build

| Tanong sa disenyo | Calculus tutor | Writing coach |
|---|---|---|
| Pangunahing layunin ng pagkatuto | Konseptong matematikal at paglutas ng problema | Argumentasyon at proseso ng pagsulat |
| Beripikasyon | Kadalasang objektibong masusuri | Karaniwang nangangailangan ng paghatol sa konteksto |
| Deterministic na kasangkapan | Symbolic math engine, calculator | Pagsusuri sa gramatika, citation, rubric |
| Pangunahing papel ng AI | Diagnosis at scaffold sa pangangatwiran | Diagnosis at scaffold sa rebisyon |
| Pangunahing panganib | Ibigay ang solusyon | Isulat ang teksto para sa mag-aaral |
| Aksyon ng mag-aaral na mahalaga | Lutasin at ipaliwanag | Balangkasin, suriin, at rebisahin |
| Learner model | Konsepto, pamamaraan, maling kuru-kuro | Argumento, ebidensya, organisasyon, rebisyon |
| Pangunahing guardrail | Pagtatangka bago ang solusyon | Prosa ng mag-aaral bago ang muling pagsulat ng AI |
| Pagsubok sa transfer | Bagong problemang calculus na walang AI | Bagong gawaing pagsulat na walang AI |
| Pamantayan ng tagumpay | Malayang matematikal na pangangatwiran | Malayang pagsulat at evaluative judgment |

Gumagamit ang parehong sistema ng parehong set ng [[ai-technologies|AI technologies]] at nagbibigay-buhay sa magkaibang pedagohikal na patakaran, dahil nangangailangan ang mga disiplina ng magkaibang uri ng pag-iisip. Ang tuntuning naglalahat ay tukuyin ang kognitibong gawaing gumagawa ng pagkatuto at idisenyo ang AI upang suportahan ang gawaing iyon nang hindi ito isinasagawa. Nangunguna ang tuntuning iyon sa anumang partikular na modelo, prompt, agent framework o interface.

## Ano ang nagkakamali sa mga team ng development

Ang pedagohiya ay nasa system prompt, kaya maingat na prompt ay pedagohikal na disenyo. Ang prompt ay isang layer ng patakarang kasama rin ang kung anong ebidensya ang kinokolekta mo, kung aling baitang ang iniaalok ng interface, ano ang sinusuri ng verifier at ano ang ipinapakita ng dashboard. Ang mahusay na nakasulat na prompt sa ibabaw ng learner model na walang itinatago ay gagawa ng matatas na tutor na walang memorya ng mag-aaral, at magsisimula muli ang hagdan sa bawat sesyon.

Ang mas magandang modelo ang mag-aayos sa diyagnosis. Natuklasan ng resulta ng benchmarking sa itaas ang mga LLM tutor na kinikilala ang tamang pangangatwiran habang tinatanggihan ang balidong alternatibo at tinatanggap ang mali, at pattern iyon ng error na hindi malinaw na naaayos ng scale. Umiiral ang strukturadong diyagnosis dahil ang paghatol ng modelo ang bahaging hindi mo kayang suriin.

Ang kasiyahan at pagtatapos ang nagpapatunay na gumagana ang disenyo. Pinatutunayan nila na nakatanggap ng tulong ang mga mag-aaral. Natuklasan ng pilot sa 38 mag-aaral sa programming ang perceived learning na malakas na nauugnay sa paggamit habang pinakamababa ang iskor ng malayang pag-usad, at natuklasan ng pag-aaral sa mastery ang pangangailangan sa streak na nagpapataas ng platform mastery nang walang pakinabang sa naantalang pagsusulit. Isama ang sukatan ng pag-alis ng kasangkapan sa pilot o matututunan mo nang mahusay ang maling aral.

Ang retrieval ang gumagawang mapagkakatiwalaan ang mga sagot. Binababa nito ang [[hallucination-risk|panganib ng hallucination]] at iniiwan na buo ang natitirang surface ng pagkabigo: maaaring mabasa nang mali ang nakuhang passage, maaaring mali para sa kurso ang isang balidong teknik, at maaari pa ring may kumpiyansa ngunit mali ang modelo tungkol sa hakbang na siya mismo ang nag-derive. Sahig ang retrieval.

Ang pagpasa sa safety suite ay nangangahulugang ligtas ito para sa mga mag-aaral. Sinasaklaw ng ordinaryong pagsubok ng kaligtasan ang toxicity at jailbreak. Ang mga pedagohikal na pagkabigong mahalaga dito, ang pagtagas ng sagot, sycophancy at drift, ay hindi nakikita nito, at nag-iipon ang mga iyon sa isang pag-uusap sa halip na lumitaw sa isang turn.

Ang engagement ang layunin. Ang haba ng pag-uusap at bilang ng sesyon ang pinakamurang sukat na mai-instrument, kaya itinataas ang mga ito bilang layunin. Sinasabi ng argumento ng [[scaffolding|scaffolding]] na humihina ang ideal na sesyon habang bumubuti ang mag-aaral, kaya kasing-laking posibilidad na sintomas ang pagtaas ng engagement.

## Ano ang mga sasabihin pabalik sa iyo

**"Magpapadala kami sa loob ng anim na linggo at isang quarter ng trabaho ito."** Mura ang karamihan sa arkitektura. Ang attempt gate, naka-configure na hagdan, retrieval sa mga tala na mayroon ka na, at log schema na may field para sa pag-alis ng kasangkapan ay ilang araw na trabaho. Ang magastos na aytem (learner model, verifier, dashboard) ay maaaring magsimula sa likod ng feature flag para sa isang kurso, at mas nagbibigay-kaalaman ang pilot kapag tapos na ang murang bahagi.

**"Gustong-gusto ito ng mga mag-aaral at tumaas ang completion."** Tugma ang dalawang katotohanan sa isang sistemang mahusay sumagot ng tanong at walang itinuturo. Natuklasan ng pag-aaral sa 6,000 mag-aaral ang mas mabagal na pag-usad at mas kaunting sinubukang tanong kasabay ng mas mahusay na accuracy, kaya hindi rin awtomatikong masamang balita ang pagbaba ng completion. Iulat ang pagganap nang walang tulong sa tabi ng mga numero ng engagement at hayaang magkaiba ang dalawa sa publiko.

**"Hindi kami makakapagsagawa ng [[rct|randomized trial]]."** Makakapagsagawa ka ng paghahambing sa loob ng mag-aaral nang wala iyon: ang parehong layunin, may tulong sa panahon ng unit, sinusubukan nang walang tulong pagkalipas ng dalawang linggo, na may iniulat na score na may tulong sa tabi nito. Sinasagot ng disenyong iyon ang tanong sa produkto at walang kailangang control arm. Ang hindi nito masasabi sa iyo ay ang counterfactual para sa mga mag-aaral na hindi kailanman gumamit ng tutor.

**"Vendor API ang modelo, kaya wala sa kamay namin ang pag-uugali sa pagtulong."** Nasa orchestration layer mo ang mga baitang, at nagmula ang resulta ng eksperimento sa guardrail sa pagbabago ng pinapayagang sabihin ng tutor, at hindi sa pagpapalit ng modelo. Asahan na hihilahin ng [[llm-training-and-fine-tuning|post-training]] ng vendor tungo sa agarang pagsagot, dahil pagiging-matulungin ang ini-tune dito, at ilagay ang pagpipigil sa sarili mong code.

**"Hindi gagamit ang mga guro ng isa pang dashboard."** Hindi sila gagamit ng dashboard na patuloy na naglalabas ng diyagnostiko, na natuklasan ng pagsusuri sa [[k-12]] na humila ng atensyon palayo sa sariling obserbasyon nila. Bigyan sila ng maliit na bilang ng interpretableng senyales, paraan upang tanggapin o tanggihan ang bawat rekomendasyon, at oras sa linggo upang tingnan ang mga iyon.

**"Wala kaming dalubhasa sa disiplina sa staff."** Kung gayon, magtuturo ang tutor ng generic na pamamaraan at maglilihis ang notasyon ng kurso sa loob ng isang termino. Ang dalawang araw ng dalubhasa sa paksa sa panahon ng disenyo, upang isulat ang listahan ng maling kuru-kuro at ang listahan ng aprubadong pamamaraan, ang pinakamurang line item sa proyekto at ang unang pinuputol ng mga team.

## Ano ang gawin ngayong linggo

**1.** Isulat ang pangungusap tungkol sa pagganap nang walang tulong para sa pilot at ilagay ito sa spec, sa ibabaw ng listahan ng tampok.

**2.** Magdagdag ng attempt gate at i-log ito. Itala kung nagtangka ang mag-aaral bago ang unang hint, at kung aling baitang ang naabot nila.

**3.** Palitan ang hint button ng tanong tungkol sa puntong humahadlang, at i-log ang sagot bilang kategorya.

**4.** Iiskedyul ang isang pagsusuring walang tulong dalawang linggo pagkatapos ng unit at ilagay ito sa kalendaryo na may may-ari.

**5.** Mag-book ng dalawang araw kasama ang isang guro sa paksa upang isulat ang listahan ng maling kuru-kuro at ang listahan ng aprubadong pamamaraan.

## Saan pumunta susunod

Sinasaklaw ng [[designing-educational-ai-software]] ang mga tuntunin sa antas ng software na kailangang tuparin ng isang tutor, at sinasaklaw ng [[designing-ai-into-learning]] kung saan nakaupo ang tutor sa pagkakasunod-sunod ng kurso. Hinahawakan ng [[evaluating-ai-interventions-methods]] at ng [[checking-whether-educational-ai-works]] kung gumagana ang bagay. Kung ang problema mo ay masyadong madaling sumasagot ang modelo, tinatalakay ng [[making-ai-better-at-supporting-learning]] at ng [[training-ai-tutors-to-guide-rather-than-answer]] ang panig ng pagsasanay ng parehong tanong.

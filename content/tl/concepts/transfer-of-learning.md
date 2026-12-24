---
title: "Paglipat ng Pagkatuto (Transfer of Learning)"
created: "2026-12-14T13:07:46-05:00"
updated: "2026-12-14T13:07:46-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
translation_of: "concepts/transfer-of-learning"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Paglipat ng pagkatuto (Transfer of Learning)** — ang lawak kung saan ang kaalaman o kasanayang natamo sa isang konteksto (hal., pagsasanay gamit ang isang kasangkapan ng AI) ay nananatili at naiaaplay sa ibang konteksto (hal., malayang pagganap nang wala ang kasangkapan). Sa [[ai-education|AI sa edukasyon]], ang transfer ang sentral na bukas na tanong: kung ang mga natamo sa pagganap na ipinapakita ng mga mag-aaral *kasama* ang AI ay nagiging matatag na pagkatuto na kaya nilang ipakita *nang wala* ito.

## Mga Tanong na Dapat Isaalang-alang

- Narito ang isang kapansin-pansing pattern: madalas na nagpapakita ng agarang natamo ang mga mag-aaral sa mga gawaing tinulungan ng AI, ngunit ang mga natamong iyon ay maaaring maglaho — o kahit mabaliktad — kapag inalis ang AI. Bago basahin ang mga paliwanag, bakit sa palagay mo ang isang kasangkapan na malinaw na tumutulong sa sandali ay maaaring mag-iwan sa mga mag-aaral na mas masama ang kalagayan nang wala ito?
- Alalahanin ang isang bagay na natutunan mong gawin kasama ang isang tutor, calculator, o assistant at pagkatapos ay kinailangan mong gawin nang mag-isa. Nailipat ba ang kasanayan, o nakadamang umaasa ka sa tulong? Ano ang kaiba sa mga karanasang mahusay na nailipat kumpara sa mga hindi?
- Isang karaniwang intuwisyon na ang 'practice ay practice' — na ang paggawa ng isang gawain na may tulong ay bumubuo ng parehong kasanayan sa paggawa nito nang mag-isa. Saan maaaring magligaw ang intuwisyong iyon, lalo na kapag ang tulong ay isang AI na nagtatapos ng pangangatwiran para sa iyo kaysa gumagabay sa iyo dito?
- Ang pagkakaiba ay sa pagitan ng 'effects with' ng isang teknolohiya at 'effects of' nito: mas mahusay na pagganap habang ginagamit ang kasangkapan kumpara sa pagiging mas may kakayahan nang wala ito. Kung ikaw ay isang instruktor, taga-disenyo, o mag-aaral, alin sa mga ito ang tunay mong layunin, at paano mo malalaman na naabot mo ito?
- Iminumungkahi ng ebidensya na mahalaga kung gaano karaming kognitibong gawain ang idelegar mo: ang pag-alis ng karga sa mga surface na gawain gaya ng grammar ay mas kaunti ang pinsala sa transfer kaysa sa pag-alis ng karga sa malalim na pangangatwiran at istruktura. Isipin ang huling pagkakataon na gumamit ka ng AI sa isang takdang-aralin. Aling 'layer' ang idelegar mo, at ano ang hinuhulaan ng iyong pinili tungkol sa matatandaan mo?
- Ilang kundisyon ang maaaring sumuporta sa positibong transfer: [[pedagogy|pedagogikal]] na [[guardrails|guardrails]], unti-unting paglalaho ng suporta, kalibrasyon sa kahandaan ng mag-aaral. Kung ikaw ang nagdidisenyo (o gumagamit) ng isang kasangkapang pang-aaral na AI, ano ang igigiit mo upang ang mga natamo habang ginagamit ito ay maging matatag na kakayahan nang wala ito?

## Panimula

Ang transfer of learning ay isang pundasyong usapin sa [[research-methods-aied|pananaliksik]] sa edukasyon, at ginawa itong apurahan ng mga kasangkapan ng AI. Ang tumutukoy na empirikal na pattern na naidokumento sa mga pag-aaral ng AI sa edukasyon ay isang **transfer paradox**: ang mga mag-aaral na gumagamit ng AI ay karaniwang nagpapakita ng agarang, masusukat na natamo sa mga gawaing available ang AI, ngunit ang mga natamong iyon ay madalas na hindi nananatili — o kahit nabaliktad — kapag inalis ang AI at kailangang ipakita ng mga mag-aaral ang pag-unawa nang mag-isa. Ang pattern na ito ay nagtuturo sa [[cognitive-offloading|Over-Reliance]], Cognitive Load Theory, at [[metacognition|metakognisyon]] bilang mga mekanismong gumagana, at direktang umuugnay sa mga debate tungkol sa disenyo ng [[intelligent-tutoring|AI Tutoring]].

Ang kahandaan ay hindi transfer: ang AI-assisted na pagsasanay sa pagsasalita ay nakaugnay sa mas mababang [[anxiety-and-stress|pagkabalisa]] sa pagsasalita at mas mataas na willingness to communicate sa mga tao, gayunman wala sa dalawang pag-aaral ang nag-obserba ng pagsasalita ng tao, na nag-iiwan sa ruta mula sa AI rehearsal tungo sa kakayahang makipag-usap ng tao bilang isang hindi pa nasusubok na pedagohikal na panukala ([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### Ang transfer paradox

Ang mga mag-aaral na gumagamit ng AI ay karaniwang nagpapakita ng **agarang, masusukat na natamo** sa mga gawaing available ang AI. Ngunit kapag inalis ang AI:

- Nagiging **halo-halo o negatibo** ang mga epekto
- Madalas na **hindi naililipat** ang mga natamo sa mga setting na hindi tinatasa
- Maaaring maging **depende ang mga mag-aaral sa kasangkapan** sa kapinsalaan ng malayang pangangatwiran

Ang base ng ebidensya, na sinintesisa sa pagsusuring [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]], ay pare-pareho sa mga domain:

| Pag-aaral | Konteksto | Agarang Epekto | Epekto sa Transfer | Mekanismo |
|---|---|---|---|---|
| Bastani et al. (2025) | Matematika sa high school | Mas mataas na grade sa pagsasanay | **~17% na mas malala** sa closed-book finals | Ginawa ng general-purpose chatbot ang gawain |
| Chen et al. (2025) | Takdang-aralin sa programming | Mas mataas na iskor sa takdang-aralin | **Walang pagbuti** sa mga eksamen na walang tulong | Nilutas ng [[llm|LLM]]-Tutor ang mga problema para sa mga mag-aaral |
| Lehmann et al. (2025) | Programming | Mas maraming paksang natakpan | **Napinsala ang pag-unawa**; lumawak ang agwat | General AI para sa mga mag-aaral na mababa ang prior knowledge |
| Stadler et al. (2024) | Akademikong pananaliksik | Mas mabilis na pagkumpleto ng gawain | **Mas mababang kalidad ng pangangatwiran** kumpara sa paghahanap | Nabawasang kognitibong [[student-engagement|engagement]] |
| Kosmyna et al. (2025) | Pagsulat ng sanaysay | Mas mataas na kalidad ng sanaysay | **83% ang nabigong matandaan** ang sarili nilang mga sipi | Inoutsource ang pagiging may-akda |

Lahat ng limang pag-aaral ay nagpapakita ng **negatibo o null na transfer** na pattern kapag general-purpose AI ang interbensyon.

### Mga mekanismong nagpapahina sa transfer

**Metakognitibong displacement.** Ang AI na nagtatapos ng pangangatwiran ay nagpapababa ng oportunidad para sa mga mag-aaral na subaybayan ang sariling pag-unawa at pumili ng mga estratehiya. Ang mga mag-aaral na gumamit ng AI ay hindi gaanong kayang ipaliwanag ang kanilang mga sagot kapag tinanong. Umuugnay ito sa [[metacognition|pananaliksik sa metakognisyon]] tungkol sa self-monitoring at sa [[vibe-compiler-metacognition-genai-agency-2026|ebidensya na pinapataas ng mga istrukturadong kurso ang metakognitibong kompetensya samantalang hindi ito ginagawa ng mga raw LLM assistant]].

**Pagpigil sa germane load.** Binababa ng general-purpose AI hindi lamang ang extraneous (nakakagambala) na cognitive load kundi pati ang *germane* load — ang produktibong mental na pagsisikap na nag-e-encode ng matatag na kaalaman. Mas maganda ang pakiramdam ng mas madaling pagsasanay ngunit mas mahina ang naitatagong mga trace. Tingnan ang Cognitive Load Theory at ang pagkakaiba ng [[stanford-evidence-base-ai-k12-2026|tutoring-specific laban sa general AI]].

**Over-reliance / expertise reversal.** Ang mga baguhang binibigyan ng sagot ay hindi nakakabuo ng schema. Ang general AI ay nagbibigay ng sagot; ang epektibong tutoring ay nagbibigay ng istrukturadong gabay. Kapag binibigyan ang mga baguhan ng expert-level na shortcut, nasisira ang pagkatuto — ang [[desirable-difficulties|prinsipyo ng desirable difficulties]] sa baliktad.

**Pagganap na nakadepende sa kasangkapan.** Maaaring mag-optimize ang mga mag-aaral para sa mga tiyak na affordance ng kasangkapang AI ([[prompt-engineering|prompt engineering]], pag-asa sa istruktura ng generated na code) kaysa bumuo ng generalization sa domain — isang anyo ng [[cognitive-offloading-speedup-illusion|cognitive offloading]] na pakiramdam ay produktibo ngunit pinapalitan ang matatag na pagkatuto.

Maaari ring magturo ng maling gawi ang isang protektadong silid-aralan: nagbabala sina [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]] na ang [[simulation|mga simulasyon]] na may mga tuntuning nakatakda nang maaga ay nagsasala ng kawalan ng katiyakan at nagpapatibay sa pagsunod sa tuntunin, kaya ang mga gawi sa pagpapasyang nabuo sa loob nito ay maaaring maging kognitibong liability kapag nakaharap na ang mga mag-aaral sa magkakasalungat na interes at hindi kumpletong impormasyon sa totoong setting.
**Layer-sensitive na offloading at transfer.** Direktang sinusubok ni [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] ang pagkakaibang "effects with vs. effects of technology" nina Salomon, Perkins at Globerson sa [[generative-ai|GenAI]]-assisted na pagsulat: natuklasan ng walong-linggong quasi-eksperimento na naabot ng open AI collaboration ang pinakamataas na supported-writing performance ngunit nagbunga ito ng *pinakamababa* sa malayang no-AI na near-transfer na kinalabasan, samantalang pinanatili ng bounded na suporta na may repleksyon ang malayang kompetensya. Ang mas malalim na layer ng offloading (pangangatwiran, istruktura) ay humula ng mas masamang transfer kaysa sa surface na layer (grammar). Ito ay direktang ebidensya sa silid-aralan na ang *with*-support na mga natamo sa pagganap ng AI ay hindi naililipat sa *of*-support na malayang pagganap — at na ang lalim ng delegasyon, hindi lamang kung gumagamit ng AI, ang humuhubog sa transfer.

May komplementaryo, bagaman confounded, na halimbawa mula sa [[physics-education|pisika]]: ang redesign ng Ruhr University Bochum ng isang introduktoryong kursong nuclear at particle physics ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) ay may mga mag-aaral na matagumpay na nakakumpleto ng kolaboratibong, sagana sa mapagkukunang mga problema sa pananaliksik nang may tulong ng AI, gayunman ang parehong mga mag-aaral ay may average na 20.6/80 sa isang konbensyonal na nakasulat na eksamen na walang tulong, at ilang seryosong pagtatangka ang hindi nakakumpleto ng karaniwang kalkulasyon. Binasa ito ng mga may-akda bilang ebidensya na ang tinulungang pagganap ay hindi awtomatikong naililipat sa pagganap na walang prompt, at ang kanilang lunas ay sadyang disenyo: ginawang tanging determinant ng grade ang nakasulat na eksamen, inilabas nang maaga ang mga tutorial problem upang maging inihandang talakayan ang oras ng klase, at nagdagdag ng paghahanda sa prerequisite, worked example at konsolidasyon sa paligid ng exploratory na AI-permitted na gawain.

Ang salamin nito ay ang [[deskilling|deskilling]], kung saan ang isang kakayahan ay hindi kailanman nabuo o kumupas dahil sa kawalan ng gamit.

## Mga kundisyong sumusuporta sa positibong transfer

Iminumungkahi ng limitadong ebidensya na posible ang transfer kapag:

- **May mga pedagohikal na guardrail** — sunud-sunod na hint, pag-target sa [[misconceptions|maling kuru-kuro]], [[socratic-method|Sokratikong pagtatanong]] (Bastani et al., 2025 tutoring variant)
- **Pinapanatili ang mga tradisyonal na estratehiya** — ang pagkuha ng tala na ipinares sa paggamit ng AI ay nagpabuti sa retention (Kreijkes et al., 2026)
- **Ginagamit ang AI para sa [[formative-assessment|pormatibo]], hindi [[summative-assessment|summatibo]], na pagsasanay** — iskapolda habang nag-aaral, hindi habang tinatasa
- **Itinutugma ang format ng pagsasanay sa kaalamang inililipat.** Natuklasan nina [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger at Carvalho (2025)]] na ang mga natamo sa retrieval practice ay madalas na hindi naililipat sa hindi pamilyar na mga problema — pinapalakas nito ang memorya para sa isang pamamaraan nang hindi pinapagana ang paggamit nito sa mga bagong konteksto — at na ang matatag na generalization sa mga bagong aplikasyon ay nangangailangan ng pagpapares ng pagsasanay sa mga worked example na sumusuporta sa skill induction; kaya ang optimal na example–problem ratio ay nakasalalay sa kung ang nilalaman ay verbatim na katotohanan o generalisable na kasanayan.
- **Nakalibrate ang kadalubhasaan ng mag-aaral** — iniaangkop ng kasangkapan ang suporta sa kahandaan kaysa mag-default sa buong tulong

- **Transfer bilang pamantayang naghihiwalay sa pagkatuto mula sa tulong.** Itinatayo nina [[yan-agentivism-learning-theory-ai-2026|Yan at Gašević (2026)]] ang kanilang teorya ng human-AI learning sa palibot ng transfer sa ilalim ng pinababang suporta: ang tinulungang pagganap ay maituturing na pagkatuto lamang kung nananatili ang kakayahan kapag inalis ang suporta, na ginagawang pagsubok ang transfer kaysa isa sa mga kinalabasan. Ang kanilang proposisyon ay may direksyon, na ang paghiling ng source checking o justipikasyon habang tinulungan ng AI ay dapat magpabuti sa naantalang pagganap, samantalang ang paulit-ulit na low-friction na delegasyon na walang rekonstruksyon ay dapat magpahina sa kalibrasyon ng mga mag-aaral sa sarili nilang kompetensya.

- **Kasama ng gawain ang gabay.** Laban sa negatibong-transfer na pattern sa talahanayan sa itaas, natuklasan ng isang paghahambing na may 36 kalahok na ang mga mag-aaral na tinulungan ng isang desk robot ay nanatili sa 7.0/10 na iskor kapag inalis ang tulong samantalang ang mga mag-aaral na tinulungan ng ChatGPT ay bumagsak sa 4.4/10, isang 60% na mas mataas na short-term transfer score ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). Ang resulta ay short-term transfer na sinusukat mga 35 minuto pagkatapos ng gawain, na walang naantalang retention test, sa 36 kalahok sa isang kampus.

Umaayon ito sa pananaliksik sa [[intelligent-tutoring|AI Tutoring]] na nagpapakita na ang tutoring-specific na mga kasangkapan na may pedagohikal na guardrail ay nakahihigit sa general-purpose na [[conversational-ai|chatbot]], at sa mga prinsipyo ng [[scaffolding|iskapolda]] tungkol sa unti-unting paglalaho ng suporta habang lumalaki ang kompetensya.

### Mga hindi nasasagot na tanong

1. **Sukat ng panahon:** Bumubuti ba ang transfer sa loob ng mga linggo/buwan ng paggamit, o lumalalim ang pagdepende?
2. **Mga pagkakaiba sa domain:** Mas mahusay ba ang transfer sa well-structured na mga domain (matematika) kaysa sa ill-structured na mga domain (pagsulat)?
3. **Mga indibidwal na pagkakaiba:** Mas kaunti ba ang pagkalugi sa transfer ng mga mag-aaral na mataas ang [[prior-knowledge|prior knowledge]] kaysa sa mga baguhan?
4. **Remediation ng kasanayan:** Kayang baliktarin ng tahasang "AI-off" na mga sesyon ng pagsasanay ang pagdepende sa kasangkapan?

Ang tanong sa time scale ay may pormalisasyon na ngayon. Pinangalanan ni [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] ang interbal na kasunod ng pag-alis ng tulong bilang cognitive washout at binibigyan ito ng apat na kandidatong kinalabasan: elastic rebound, partial plateau, latent scaffold at over-recovery. Ang reversibility, ayon sa papel, ang tumutukoy sa kalubhaan, at nagmumungkahi ito ng preregistrable na three-arm, twenty-two-week na protocol upang sukatin ito. Sinubok ng mga pag-aaral sa itaas ang transfer ilang oras pagkatapos ng tulong, kaya ang mga linggong sumunod ang bahagi ng unang bukas na tanong na nananatiling tunay na hindi nasusukat.

Hindi rin limitado ang puwang sa mga pag-aaral sa itaas. Natuklasan ng isang pagsusuri ng 41 ESL/EFL na pag-aaral ng GenAI-assisted na akademikong pagsulat ang isa, si Tekir, na gumamit ng naantalang post-testing upang tingnan kung nananatili ang reflective na natamo, at wala ni isang nagpapakita ng mga natamong nakaligtas sa pag-alis ng kasangkapan. Walang ibang kasamang pag-aaral ang bumabalik sa parehong mga manunulat kapag wala na ang modelo, kaya sa domain na ito ang interbal pagkatapos ng pag-alis ay hindi manipis na sinusukat kundi hindi sinusukat ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo at Ithindi, 2026]]).

**Binabago ng pag-alis ng kasangkapan ang mga kundisyon kaysa sa gawain, kaya ang retest sa parehong gawain ay sumusukat ng kalayaan at hindi ng transfer.** Iminumungkahi ni [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] na iskoran ang AI-mediated learning sa pamamagitan ng residual competence: malayang pagganap pagkatapos alisin ang AI, na nire-reference sa isang baseline at iniuulat sa isa sa apat na antas. Tanging ang panlabas na dalawa, near at far transfer, ang transfer sa mahigpit na kahulugan, samantalang sinusubok ng unang dalawa ang pag-alis at pagkaantala. Ginagawang masusukat ng parehong accounting ang pagdepende, dahil dalawang mag-aaral ang maaaring magpakita ng parehong pagbaba mula sa tinulungan tungo sa malaya habang ang isa ay mas malaki ang natamo sa walang-tulong sukat. Ito ay isang teoretikal na papel na walang datos, at ang kontribusyon nito ay ang bookkeeping kaysa ebidensya na may programang gumagawa ng residual competence.

Ang transfer sa mga wika ang pinakamanipis na anyo sa talaan. Sa isang labinlimang-linggong pag-aaral sa [[english-education|EAP]] sa Saudi Arabia, ang claim na nailipat ang mga estratehiya sa argumento tungo sa Arabic ay nakasalalay sa 18 self-reported na segment sa 330 na na-code na repleksyon, at walang argumentation task na isinagawa sa unang wika upang suriin ito; ang parehong log na nagbigay ng ebidensya ay nagbigay din ng instruksyon na mag-repleksyon. Ang self-reported transfer ay pahayag tungkol sa pinaniniwalaan ng mga mag-aaral na ginawa nila, at hindi nito kayang ihiwalay ang generalization mula sa isang mag-aaral na natututo kung ano ang dapat laman ng isang repleksyon ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**Ang tulong na nagpapataas ng iskor ay maaaring hindi makaligtas sa sarili nitong pag-alis.** Pinagsama ni [[wan-ai-radiology-education-meta-analysis-2026|Wan et al. (2026)]] ang 23 randomized trial ng AI-supported na pagtuturo sa radiology at natuklasan ang malaking natamo sa short-term test performance (g = 0.96, 95% CI 0.75–1.16), ngunit apat na trial lamang na may 252 mag-aaral ang sumukat ng interpretasyon nang wala ang kasangkapan, at masyado silang heterogenous upang pagsamahin (I² = 89.5%; prediction interval −0.60 hanggang 3.07). Pinangalanan ng mga may-akda ang retention at unaided transfer bilang kinalabasang hindi pa sinusukat ng larangan.

### Mga koneksyon sa kaugnay na mga konsepto

Umuugnay ang transfer of learning sa [[metacognition|metakognisyon]] (self-monitoring ng pag-unawa), Cognitive Load Theory (germane laban sa extraneous load), [[desirable-difficulties|desirable difficulties]] (produktibong pakikibaka), [[scaffolding|iskapolda]] (paglalaho ng suporta), [[cognitive-offloading|Over-Reliance]] (pagdepende sa kasangkapan), at [[sociocultural-learning|sociocultural learning]] (ang general-purpose AI ay gumagana sa labas ng ZPD sa pamamagitan ng pagtatapos ng gawain para sa mga mag-aaral). Ito ang tulay sa pagitan ng tinulungang pagganap at tunay na pagkatuto — ang pagkakaiba ng [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] at ang sentral na tanong para sa bisa ng [[intelligent-tutoring|AI Tutoring]].

**Ang ikalawang AI-free na pagsubok ay nagmula sa isang pag-aaral sa silid-aralan, hindi sa isang pagsusuri.** Sinukat nina [[error-based-instruction-challenge-ai-stem-2026|Agastine at Badhri Narayanaa (2026)]] ang naantalang transfer nang wala ang AI sa 12 na paunang itinalagang silid-aralan ng pisika: 459 sa 480 mag-aaral ang nakumpleto ang AI-free na pagsubok, at ang error-critique na kondisyon ay nagpanatili ng kalamangan sa antas ng silid-aralan na nanatili kahit isang silid-aralan ang ibinukod. Hindi randomized ang disenyo, kaya ang estima ay nakasandal sa baseline adjustment at classroom-level modeling, ngunit isa ito sa kakaunting pagtatangka na subukan kung ang error-critique na gawain ay lumalampas sa kasangkapan.
## Mga karaniwang maling kuru-kuro

**"Ang mga natamo sa AI-assisted na gawain ay nagpapakita ng naililipat na pagkatuto."** Kabaligtaran ang pattern na natuklasan ng ebidensya: **lahat ng limang pag-aaral** sa sintesis na iniuulat dito ay nagpapakita ng **negatibo o null na transfer** kapag general-purpose AI ang interbensyon — ang mga mag-aaral ng matematika sa high school na may mas mataas na grade sa pagsasanay ay **mga 17% na mas malala** sa closed-book finals, at isang pag-aaral sa pagsulat ng sanaysay kung saan **83% ang nabigong matandaan ang sarili nilang mga sipi**. Ang agarang tinulungang pagganap ang pinakamahirap na maipasang sukat na available.

**"Kung kaya ng isang mag-aaral na gawin ito kasama ang AI, kaya na niya itong gawin."** Iyon ang depinisyon ng mismong kabiguan kaysa kawalan nito. Ang transfer ay nangangailangan na ang kakayahan ay makaligtas sa pag-alis ng suporta, at natuklasan ng mga pag-aaral na sumusubok sa pag-alis na nasa kasangkapan ang kakayahan. Ang isang mag-aaral na kayang gumawa ng artefakto habang ang pangangatwiran ay isinasagawa sa ibang lugar ay sinanay sa ibang kasanayan: ang pagpapatakbo ng kasangkapan.

**"Ang transfer ay nagmumula sa mas may kakayahang mga modelo."** Ang transfer ay nagmumula sa mga kundisyong gumagawa nito — ang generality ng pagsasanay, ang variability ng mga konteksto, at ang lawak kung saan ang mag-aaral mismo ang gumawa ng pangangatwiran. Ang kakayahan ng modelo ay nagtataas ng kisame sa tinulungang pagganap at walang partikular na ginagawa para sa natitira kapag wala na ang modelo.

**"Laging sinusuportahan ng gabay ang transfer, kaya mas maraming gabay ang mas mabuti."** Ang gabay na nagsasagawa ng pangangatwiran ay pumapalit sa prosesong nakasalalay ang transfer. Ang pagkakaiba ay sa pagitan ng tulong na nagpapanatili sa mag-aaral na gumagawa ng susunod na hakbang at ng tulong na gumagawa nito para sa kanila — at tanging ang una ang nasa panig ng transfer ng linyang iyon.

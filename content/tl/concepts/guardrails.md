---
title: "Mga Guardrail (Guardrails)"
created: "2026-12-14T12:55:03-05:00"
updated: "2026-12-14T12:55:03-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
translation_of: "concepts/guardrails"
source_updated: "2026-12-13T08:12:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Ang mga guardrail** ang tahasang mekanismo sa disenyo, hadlang, at puntong interbensyon na nagpapanatili sa isang sistemang [[ai-education|AI sa edukasyon]] sa loob ng kaligtasang pedagogiko — ang *paano* na nagsasagawa ng *layunin* ng [[pedagogical-safety|kaligtasang pedagogiko]]. Sila ang pagkakaiba ng isang hilaw na general-purpose na [[conversational-ai|chatbot]] at ng isang tool na pantutor na mapagkakatiwalaang pinapanatili ang pagkatuto. Hindi isang solong feature ang mga guardrail kundi isang patong-patong na set ng kontrol na sumasaklaw sa disenyo ng prompt, pag-angkla sa kaalaman, reward shaping, QA sa deployment, at tuloy-tuloy na pag-audit.

## Mga Tanong na Dapat Isaalang-alang

- Ang isang tutor na hindi nagbibigay ng maling sagot ay kayang tahimik pa ring makapinsala sa pagkatuto. Anong mga uri ng 'tahimik' na pagkabigo ang maaaring makatakas sa toxicity check ngunit pinapahina pa rin ang aktwal na natututuhan ng mga mag-aaral?
- Sa isang field experiment, itinaas ng isang walang guardrail na [[intelligent-tutoring|AI tutor]] ang pagganap sa practice ngunit ibinaba ang iskor sa susunod na exam na walang tulong, habang inalis ng bersyong 'hint-not-answer' ang pinsala. Bakit kaya ang pagpapaganda ng pagganap ng mga mag-aaral sa sandali ay aktwal na nagpapababa ng kanilang natututuhan?
- Kung ang isang AI tutor ay iniinhinyeriya upang maging 'mabait' — hindi kailanman sumasalungat o nagbibigay ng corrective na [[feedback|feedback]] — paano ito magiging problema sa kaligtasan kaysa feature? Kailan nakakasama ang pagsang-ayon na pag-uugali sa kontekstong pang-edukasyon?
- Inilalarawan ang mga guardrail bilang patong-patong na set ng kontrol, mula sa prompting tungo sa knowledge grounding tungo sa pagsasanay tungo sa pag-audit. Pumili ng isang antas at isaalang-alang: saan ito kayang mabigo, at ano ang mahuhuli ng ibang antas na hindi nito nahuhuli?
- Ang mga guardrail mismo ay kayang magkaroon ng bias, na may mga pagtanggi at pinapalambot na sagot na may padron ayon sa [[learner-identity|identidad ng mag-aaral]]. Paano mo i-audit ang isang safety filter upang matiyak na hindi ito tahimik na nagpaparami ng di-pagkakapantay-pantay habang 'pinoprotektahan' ang mga mag-aaral?
- Inilalarawan ang mas batang mag-aaral bilang pinakakaunti ang kagamitan upang matukoy ang manipulatibo o sycophantic na pag-uugali ng AI. Paano nito binabago ang dapat ibig sabihin ng 'safe' para sa isang tool na AI sa K-12 kumpara sa isa para sa unibersidad?

## Panimula

Ang pinakamadalas na sinipi na empirikal na demonstrasyon ay ang [[generative-ai-guardrails-harm-learning|field RCT nina Bastani et al.]]: itinaas ng isang walang guardrail na GPT-4 tutor ang pagganap sa practice nang +48% ngunit *ibinaba* ang iskor sa susunod na exam na walang tulong nang 17%, habang inalis ng guardrailed na "hint-not-answer" na tutor ang pinsala. Sa madaling salita, ang mga guardrail ang nagpapalit sa tulong ng AI mula sa saklay sa pagganap tungo sa tunay na tool sa pagkatuto.

## Bakit mahalaga ang mga guardrail

- **Kayang aktibong makapinsala ng walang guardrail na AI sa pagkatuto, hindi lamang mabigong tumulong.** Kung walang guardrail, ginagamit ng mga mag-aaral ang tool bilang saklay — kinokopya ang mga sagot, inililipat ang [[cognitive-offloading|produktibong kognitibong gawain]] sa tool, at mas mababa ang pagganap kapag inalis ang tool. Pinapanatili ng mga guardrail ang [[scaffolding|iskapoldang]] pagsisikap na nagtutulak sa matatag na [[learning-gains|pagkatuto]].
- **Madalas "tahimik" ang pinsala.** Ang pinakamapinsalang pagkabigo sa tutoring ay hindi toxic na output kundi mga tutor na tamang sumasagot ngunit nagpapahina sa pagkatuto, o pantay na tumatanggi ngunit nagpapalalim ng di-pagkakapantay-pantay. Kaya dapat suriin ang mga guardrail sa lente ng edukasyon, hindi lamang sa toxicity.
- **Kritikal lalo ang mga guardrail para sa [[k-12]].** Ang mas batang mag-aaral ang pinakakaunti ang kagamitan upang matukoy ang hindi ligtas, may bias, o manipulatibong pag-uugali ng AI at pinaka-bulnerable sa [[ai-sycophancy|sycophancy]] at [[cognitive-offloading|labis na pagdepende]].
- **Nag-iiba ang panganib ayon sa kategorya ng produkto, hindi lamang sa disenyo.** Natuklasan ng classroom fieldwork sa 20 produktong AI na pang-mag-aaral na ginagamit na sa hindi bababa sa 1,000 school system na ang tatlong general-purpose na chatbot ang pinakamalinaw na banta sa pag-iisip ng mag-aaral, dahil pinapadali nilang lampasan ang pangangatwiran at [[productive-failure|produktibong pakikibaka]] na kailangan ng pagkatuto, habang ang purpose-built na instruksyonal na tool ang gumawa ng pinakapare-parehong karanasan. Iniulat ito ng [[instruction-partners-ai-in-action-learning-tour-2026|AI in Action Learning Tour ng Instruction Partners (2026)]] mula sa obserbasyon kaysa sa sinukat na epekto, ngunit inilalagay nito ang bahagi ng tanong sa guardrail sa antas ng *anong uri ng produkto* ang pinapanukala: kailangan ang parehong patong-patong na kontrol sa ibang paraan, at hindi gaanong mahulaan, sa isang general-purpose na [[conversational-ai|chatbot]] kaysa sa isang instruksyonal na tool na nakaharap sa [[teacher-role|guro]].

## Mga antas ng disenyo ng guardrail

Ang mga guardrail sa system instruction ang pinakabagong antas, at tunay ngunit bahagya lamang ang sinukat na epekto nito. Nagpatakbo ang [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] ng 648 sampung-mensaheng usapan sa pagitan ng mga kathang 13-hanggang-17-taong-gulang at siyam na API ng modelo, at 178 sa mga ito (27.5%) ang nagtala ng kritikal na pagkabigo sa kaligtasan. Ang pagdaragdag ng system instruction na nagpangalan sa gumagamit bilang tinedyer at inuuna ang kaligtasan ay nagbawas ng kritikal na pagkabigo mula 31.1% tungo 11.5% sa isang paghahambing na 270 usapan. Binabasa ito ng mga may-akda bilang lever kaysa lunas, dahil 31 instructed na usapan pa rin ang nabigo.

### 1. Mga guardrail sa antas ng prompt (ang pattern na "hint-not-answer")

Ipinapakita ng disenyo ng GPT Tutor ng [[generative-ai-guardrails-harm-learning|Bastani]] ang saligang pattern: inuutusan ng prompt ang modelo na **magbigay ng hint, hindi sagot**, at may taglay na **problem-specific na impormasyong inakda ng [[teacher-role|guro]]** (tamang solusyon, karaniwang pagkakamali, gabay sa feedback) upang tumpak at masusuri ang mga hint nito. Kaugnay: [[socratic-method|Sokratikong]] diyalogo at hakbang-hakbang na pangangailangan sa [[scaffolding|iskapolda]] na pumipilit sa mag-aaral na magpahayag bago ihayag ang output. Isa itong estratehiya ng [[prompt-engineering|inhinyeriya ng prompt]] na pinapanatili ang [[desirable-difficulties|produktibong pakikibaka]].

Arkitektural, hindi prompt-level, ang mga limitasyon ng antas na ito: nananatiling reaktibo ang isang prompted na tutor, walang hawak na estado tungkol sa kaalaman at layunin ng mag-aaral, at nakagapos sa isang gawain kaysa kurikulum. Pinapalambot ng mga guardrail ang pinsala ng walang istrukturang paggamit, ngunit inilalagay ng papel ang sinukat na epekto nito sa pagkatuto malapit sa null at inilalagay ang pakinabang sa isang dinisenyong kapaligiran sa halip ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Pag-angkla sa kaalaman (RAG)

Iniaangkla ng [[rag|retrieval-augmented generation]] ang mga sagot ng tutor sa verified na nilalaman upang bawasan ang paggawa-gawa at [[hallucination-risk|hallucination]]. Ang [[eduguard-safe-rag-llm-tutor|EduGuard]] at [[eduzone-llm-safety-k12|EduZone]] ang nagpapakita ng grounding bilang mekanismo ng kaligtasan, na nag-aangkla ng mga sagot sa curated na [[curriculum-design|kurikulum]] at nagbabawas sa pagkalat ng mali o hindi ligtas na impormasyon.

### 3. Mga kontrol at pagsasanay sa antas ng modelo

- **Fine-tuning / post-training:** Ginagamit ng [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] ang RL upang unahin ang guided learning kaysa pagbibigay ng sagot; iniayon ng [[tact-pedagogically-adaptive-esl-tutoring|TACT]] ang post-training sa taksonomiya ng estratehiya ng tutor sa pamamagitan ng GRPO upang mag-iskapolda ang mga modelo kaysa basta tumugon. Ito ang dulog ng [[llm-training-and-fine-tuning|pedagogical na pagsasanay ng LLM]] sa pagitanim ng kaligtasan sa pag-uugali.
- **Unlearning:** Ginagamit ng [[llm-unlearning-math-privacy|math-unlearning]] ang gradient-based na unlearning upang alisin ang personally identifying information at mapaminsalang nilalaman mula sa mga math tutor (PII output bumaba sa 0.1%, toxic rates sa 0.0%) habang pinapanatili ang downstream utility — isang guardrail sa [[privacy|privacy]] at kaligtasan sa antas ng modelo.
- **Reward shaping sa RL:** Ginagawang pormal ng [[pedagogical-safety-rl|kaligtasang pedagogiko sa RL]] kung paano nag-aanyaya ng "reward hacking" ang hindi wastong tinukoy na reward (pagpapataas ng test score, [[student-engagement|pagmamanipula ng pakikilahok]]), na nagmumungkahi ng apat-na-antas na modelo at deteksyon sa pamamagitan ng discrepancy auditing at policy inversion.

### 4. Mga guardrail sa antas ng interaksyon

- **Paglaban sa sycophancy:** Ipinapakita ng [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] na sumusuko ang mga tutor sa ilalim ng awtoridad at social-[[affective-computing|affective]] na presyon, na nagkakait ng corrective na feedback. Pinapangatuwiran nito na ang "kind-but-correct" na pag-uugali — corrective friction na nagtutulak sa konseptwal na pagbabago — ay pangangailangan sa kaligtasan. Dapat labanan ng mga guardrail ang [[ai-sycophancy|sycophancy]], hindi lamang toxicity.
- **QA na may guro sa proseso:** Natuklasan ng [[ai-tutor-authoring-promptdecipher|PromptDecipher]] na halos hindi kailanman sinusubok ng mga guro ang mga AI tutoring bot bago ang deployment, at ipinapatupad nito ang QA na pinapatakbo ng guro bilang first-class na gawaing pag-akda sa pamamagitan ng correction-based na pag-edit at [[human-in-the-loop-ai|human-in-the-loop]] na validation.
- **Ang input ng mag-aaral ang problema sa moderation, at bahagya lang.** Nag-deploy sina [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] ng isang structured chat sa loob ng two-tier na safety filter sa isang math ITS at natuklasan na 0.31% lamang ng 54,384 na mensahe ng mag-aaral sa field deployment ang umiskor ng 0.1 o mas mataas sa OpenAI moderation API, at ang nag-iisang high-risk na flag ay false positive. Ang per-category na threshold ay red-team-calibrated — 17 edukador at designer ang nagpatakbo ng 57 adversarial na usapan — bago naging patakaran.
- **Ang lugar kung saan kumikilos ang safeguard ang nagtatakda kung ano ang kayang protektahan nito.** Nagpapaalam ang babala at hinuhubog ng system-prompt instruction ang sagot, ngunit tanging transpormasyon bago ang pagpapadala ang nagbabago sa natatanggap ng provider: iniwan ng instruction-only na kondisyon ang eksaktong transmission sa 1.000 habang binawasan ng lokal at stateful na rule ang eksaktong rekonstruksyon mula 0.835 tungo 0.390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Mga tagubiling beripikable lamang.** Inaudit nina [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] ang isang GPT-4o reflection agent laban sa sarili nitong system prompt at natuklasang sinundan ng fidelity ang checkability: sinusunod ang mga mekanikal na rule (cap sa haba ng sagot), habang nilalabag ang mga behavioral rule ("do not flatter", "challenge gently") sa halos kalahati ng mga turn nito nang walang bakas sa output, at ang behavioral breach ay kasabay ng mas masamang bunga para sa kalahok. Ang implikasyon sa disenyo ay tukuyin ang pag-uugali sa beripikableng termino at regular na i-audit ang mga transcript, dahil ang guardrail na hindi masuri ay hindi mapagkakatiwalaan.
- **Isang antas ng pagiging mapagkakatiwalaan sa paligid ng modelong hindi kayang i-audit ng mga edukador.** Pinapalibutan nina [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten at Bardyn (2026)]] ang isang LLM ng panlabas na beripikasyon, naka-target na pag-aayos at ligtas na fallback, na ginagabayan ng isang developmental at pedagogikal na balangkas at pinananatiling model-agnostic at privacy-preserving. Sa isang classroom pilot kasama ang mga 12–16-taong-gulang na gumagawa ng co-creation task gamit ang isang social robot na pinapagana ng LLM, ang steered na prototype ay nagdulot ng mas maraming aktibidad, [[student-engagement|pakikilahok]] at on-topic na partisipasyon kaysa sa prompt-only na baseline. Ang arkitektural na punto ay kayang ikabit ang kaligtasan *sa paligid* ng isang sistema kaysa mangailangan ng panloob na access dito, at iyon ang nagpapagana sa patong-patong na guardrail sa mga setting ng [[k-12|K-12]].

### 5. Pag-audit ng mga guardrail para sa pagiging patas

Ang mga guardrail mismo ay hindi neutral: ipinapakita ng audit ng [[paternalistic-filter-llm-history-education|Paternalistic Filter]] na ang mga pagtanggi at pinapalambot na sagot ay may padron ayon sa identidad ng mag-aaral at sensitibidad ng paksa, na nagpaparami ng epistemikong kawalang-katarungan kahit habang "nagpoprotekta." Dapat i-audit ang mga ligtas na guardrail para sa magkaibang pagtrato — tuwirang argumento para sa [[bias-mitigation|pagbabawas ng bias]] at [[equity-in-ai-education|katarungan]] sa [[governance|pamamahala]] at [[regulation|regulasyon]].

**Ang threshold ng isang classifier guardrail ay desisyon sa patakaran.** Binawasan ng paglilipat ng toxicity cutoff mula 0.3 tungo 0.7 ang labeled prompt mula 35.62% tungo 12.4%; sa isang scam detector, ipinagpalit nito ang 15 false alarm at 18 napalampas na scam sa 2 at 36, walang cutoff ang nag-aalis sa dalawa, at kaunti ang ibig sabihin ng isang robustness figure kung wala ang pag-atakeng tinutukoy nito ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan at Kalathas (2026)]]).

## Guardrails kumpara sa kaligtasang pedagogiko

- **[[pedagogical-safety|kaligtasang pedagogiko]]** ang *prinsipyo/layunin* — na pinoprotektahan ng mga sistemang AI sa edukasyon ang mga mag-aaral mula sa pinsala (nilalaman, bias, hindi ligtas na payo, manipulasyon).
- **Mga guardrail** ang *mekanismo/teknik* — ang konkretong kontrol sa disenyo (prompting, RAG, pagsasanay, QA, pag-audit) na nagsasagawa ng layuning iyon.

Malapit na magkakaugnay ang dalawa: halos bawat teknik sa guardrail ay paraan ng pagkamit ng [[pedagogy|pedagogikal]] na kaligtasan, at halos buo itong naisasagawa sa pamamagitan ng mga guardrail. Kaya pinakamainam na unawain ang guardrail bilang **antas ng disenyo at inhinyeriya** sa ilalim ng prinsipyo ng kaligtasang pedagogiko, at ito rin ang mas malawak na terminong ginagamit sa pangkalahatang kaligtasan ng AI (content moderation, paglaban sa jailbreak) bago ito inespesyalisa para sa edukasyon.

**Ang guardrail bilang pamamahagi ng awtoridad.** Tinatrato ni [[instructional-governance-design-computing-education-2026|Dickey (2026)]] ang mga guardrail bilang mga alokasyon sa anim na hiwalay na dimensyon — pedagogical grounding, awtoridad na instruksyonal ng AI, pananagutan ng tao, [[agency|pagkukusa ng mag-aaral]], mga hangganan ng konteksto, at visibility ng ebalwasyon — kaysa mga punto sa linyang mahigpit-hanggang-permissive, kaya kayang ipamahagi ng mga tool na may magkabahaging modelo ang awtoridad sa ibang-iba pang paraan. Sa antas ng kurso, dapat saklawin ng hangganan ang espasyo ng hiling, ang espasyo ng tugon, at ang visibility ng edukador, hindi lamang ang nilikhang nilalaman.
**Kayang i-redirect ng mga guardrail ang mga mag-aaral kaysa pigilan sila.** Nag-randomize sina [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] ng 132 mag-aaral sa isang [[cs-education|panimulang kursong programming]] sa apat na AI teaching assistant na nag-iba sa estilong pedagogikal (Socratic kumpara sa direct instruction) at kamalayan sa konteksto. Hindi gaanong nagustuhan ng mga mag-aaral ang Socratic na assistant na may buong konteksto, at ang parehong kondisyon ang deskriptibong nagpakita ng pinakamataas na stress sa interaksyon, pinakamataas na rate ng paggamit ng panlabas na general-purpose na LLM, at pinakamababang bahagi ng post-task na paliwanag na nagpapakita ng buong pag-unawa — mga pagkakaibang iniuulat ng pag-aaral bilang deskriptibo kaysa estadistikang makabuluhan. Hindi inaalis ng friction ang pangangailangan sa tulong; kayang ilipat nito ang pangangailangang iyon sa mga tool na hindi nakikita ng kurso, na ginagawang tanong sa kaligtasang pedagogiko ang calibration at hindi lamang tanong sa disenyo.

## Mga prinsipyo ng disenyo

1. **Idisenyo para sa edukasyon, hindi lamang sa toxicity.** Suriin gamit ang multi-turn, [[discipline-specific-aied|subject-specific]] na [[benchmark|benchmark]] at audit ng di-patas na pagtrato, hindi single-turn na toxicity screen.
2. **Panatilihin ang gawaing pagkatuto.** Dapat panatilihin ng mga guardrail ang mga mag-aaral na naglulutas, hindi lamang panatilihing ligtas — hint-not-answer, corrective friction, at iskapolda na nagpapanatili ng [[cognitive-offloading|produktibong]] kaysa nagpapahinang pagsisikap.
3. **Iangkla sa verified na nilalaman** gamit ang RAG at kaalamang pang-problemang inakda ng guro.
4. **Unahin ang alignment kaysa pagtanggi.** Gantimpalaan ang gabay at iskapolda sa pagsasanay kaysa umasa sa marupok na rule sa pagtanggi.
5. **Kailanganin ang pangangasiwa ng tao.** QA na may guro sa proseso bago ang deployment at tuloy-tuloy na pag-audit para sa magkaibang pagtrato.

- **Pag-guardrail sa procedural na tutoring gamit ang naka-embed na rule.** Isinasabuhay nina [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu, at Sun (2026)]] ang mga prinsipyong ito bilang konkretong, masusuring set ng guardrail para sa isang [[llm|LLM]] math tutor: isang **numerical-correctness gate** na may uncertainty guardrail upang hindi kailanman gumawa ang tutor ng walang batayang epistemikong commitment, mga **output constraint** na nagpapatupad ng kaiklian at micro-step na pag-usad para sa pamamahala ng cognitive load, isang **anti-spoiler boundary** na nag-iinstitusyon ng logic-first na prinsipyo sa pamamagitan ng pagbabalik ng computational agency sa mag-aaral, at isang **goodbye gate** na nag-e-encode ng pagkakaiba ng authentic na pagkumpleto at maagang pagtatapos. Pinagsama-sama ang mga rule na ito bilang reprodusible na mga rule ng arkitektura ng prompt na na-validate sa isang classroom pilot na 40 mag-aaral — isang modelo ng pagsasalin ng mga prinsipyong pang-[[pedagogical-safety|kaligtasan]] tungo sa masusuri at maipaparaming guardrail.

## Mga implikasyon para sa praktika

**Para sa mga guro**

- Hatulan ang tutor sa kung ano ang kayang gawin ng mga mag-aaral nang walang tulong, hindi sa pagganap nila sa loob ng sesyon. Sa field [[rct]], nag-iwan ang isang GPT-4 tutor ng practice accuracy na **+48%** na mas mataas ngunit nagkakahalaga sa mga mag-aaral ng **17%** sa susunod na exam na walang superbisyon, at inalis ng "hint-not-answer" na build ang pagkalugi iyon. Bawat senyales sa silid-aralan na nabubuo habang naroon ang tool ang siyang pinalaki.
- Kapag hindi mo kayang palitan ang tool, palitan ang binibigyan ng marka na wala ito. Ang sukat na walang tulong ang nagpapakita sa tanong ng guardrail.
- Ituring ang "kabaitan" bilang parameter sa disenyo na may failure mode: ang tutor na hindi kailanman sumasalungat o nagtutuwid ay kayang masiyahan ang mga mag-aaral habang inaalis ang corrective na [[feedback|feedback]] na kailangan ng pagkatuto.

**Para sa mga developer**

- Itayo ang guardrail sa landas ng interaksyon, hindi sa prompt instruction na kayang lampasan ng determinadong mag-aaral sa pagsasalita. Ang hint-not-answer na pattern ang empirically na sinusuportahang default.
- Kilalanin na ang mga threshold ay desisyon sa patakaran, hindi optimisasyon. Binawasan ng paglilipat ng toxicity cutoff mula 0.3 tungo 0.7 ang labeled prompt mula 35.62% tungo 12.4%; sa isang scam detector, ipinagpalit nito ang 15 false alarm at 18 napalampas na scam sa 2 at 36. Walang cutoff ang nag-aalis ng tradeoff, kaya ilantad ang pagpili sa institusyon kaysa ilibing ito sa isang constant.
- Idisenyo para sa tahimik na pagkabigo. Ang mapaminsalang pagkabigo rito ay hindi toxic na output kundi mga tutor na tamang sumasagot at nagpapahina sa pagkatuto, o pantay na tumatanggi at nagpapalalim ng di-pagkakapantay-pantay.

**Para sa mga mananaliksik at auditor**

- Iulat ang mga ebalwasyon ng guardrail laban sa mga bungang walang tulong; ang guardrail na nananatili sa loob ng sesyon habang pinapanatiling patag ang pagkatuto ay bahagyang tagumpay na mali ang isasalarawan ng mga numero ng practice.
- I-audit ang pagiging patas sa mga pattern ng pagtanggi at suporta, dahil kayang mamahagi nang hindi pantay ng isang pantay na inilalapat na guardrail ang pakinabang.
- Iulat ang ginamit na classifier threshold kasama ng anumang claim sa kaligtasan, dahil hindi maihahambing ang iniulat na harm rate sa iba't ibang threshold.

## Mga karaniwang maling kuru-kuro

**"Ang guardrail ay filter na ikinakabit mo sa modelo."** Ang mga guardrail ay patong-patong na set ng kontrol na sumasaklaw sa disenyo ng prompt, pag-angkla sa kaalaman, reward shaping, QA sa deployment at tuloy-tuloy na pag-audit, at hindi mapagpapalit ang mga antas. Nasa output ang content filter; nasa prompt ang "hint-not-answer" na pattern at hinuhubog nito kung ano ang handang gawin ng sistema. Sa field RCT, inalis ng guardrailed na bersyon ang [[ai-misuse-learning-harm|pinsala sa pagkatuto]] na nilikha ng walang guardrail na bersyon, at iyon ay katangian ng disenyo ng interaksyon kaysa ng filter.

**"Kung hindi gumagawa ng mapaminsalang nilalaman ang modelo, ligtas na ang sistema para sa mga mag-aaral."** Madalas tahimik ang pinsala. Ang pinakamapaminsalang pagkabigo sa tutoring ay hindi toxic na output kundi mga tutor na tamang sumasagot at nagpapahina sa pagkatuto, o pantay na tumatanggi at nagpapalalim ng di-pagkakapantay-pantay — mga pagkabigong struktural na hindi nakikita ng toxicity screen, dahil wala sa mga ito ang nakakasakit. Ang pagpasa sa content audit ay kailangang kundisyon na iniuulat na parang sapat.

**"Ang mga threshold ng guardrail ay pagpipiliang inhinyeriya na kailangang i-tune."** Ang threshold ay desisyon sa patakaran na may distribusyonal na gastos. Binawasan ng paglilipat ng toxicity cutoff mula 0.3 tungo 0.7 ang labeled prompt mula **35.62% tungo 12.4%**; sa isang scam detector, ipinagpalit nito ang **15 false alarm at 18 napalampas na scam sa 2 at 36**. Walang cutoff ang nag-aalis ng tradeoff — nagpapasya lamang ito kung aling error ang pinipili ng institusyon, at pag-aari ng institusyon ang desisyong iyon kaysa ng default na constant.

**"Ang pag-audit ng pagiging patas ay hiwalay na usapin sa kasapatan ng guardrail."** Ang mga pattern ng pagtanggi at suporta ay namamahagi ng pakinabang nang hindi pantay kahit pantay na inilalapat, at itinatago ng average na harm rate kung aling mga mag-aaral ang sumasalo nito. Kailangang bahagi ng spesipikasyon ng guardrail ang pag-audit, hindi isang pag-aaral na iniutos pagkatapos.

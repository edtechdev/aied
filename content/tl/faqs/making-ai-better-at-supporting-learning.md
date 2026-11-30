---
title: "Paano Natin Mapapahusay ang AI sa Pagsuporta sa Pagkatuto sa Sarili Nating Asignatura?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, developing-ai-tutor, designing-educational-ai-software]
weight: 74
type: faq
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [llm-training-and-fine-tuning, llm, rag, prompt-engineering, open-source, machine-learning]
assessment: [automated-assessment]
audience: [educational technology developers, software developers, instructional designers]
level: [higher ed, k 12]
discipline: [writing education]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/making-ai-better-at-supporting-learning"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Sinasabi ng ticket na "i-fine-tune ang modelo sa materyal ng ating kurso." Aprubado na ang badyet, may naka-book na GPU para sa susunod na buwan, at may graduate student na pinagbuo ng dataset. Walang sinuman sa tawag ang nagtanong kung ano ang iskor ng isang plain prompt, o ng isang keyword search, sa parehong mga tanong.

Itanong muna ang dalawang tanong na iyon. Ang agwat sa pagitan ng pangkalahatang modelo at ng modelong may kakayahan sa kurso ay pangunahing problema sa grounding at prompting, at ang ebidensya para sa pagkakasunud-sunod na iyon ay hindi pangkaraniwang direkta: natuklasan ng isang pag-aaral sa course assistant na ang retrieval, hindi ang modelo, ang first-order na desisyon, at ang pangkalahatang modelong walang grounding ay nakakuha ng iskor na *mababa* sa isang plain TF-IDF baseline.

Totoo at kung minsan kailangan ang pagsasanay. Ito ang ikatlo o ikaapat na bagay na susubukan, at inayos ang gawain sa ibaba para malaman mo kung aling baitang ang tunay mong kailangan bago mo gastusin ang compute ng quarter.

## Ang maikling bersyon

**1.** I-log kung ano ang iskor ng isang plain prompt, at kung ano ang iskor ng isang trivial na leksikal na pamamaraan, bago ka magbago ng anuman. Ang ikalawang bilang ang nagpapanatili sa iyong tapat.

**2.** Ilagay ang retrieval sa sarili mong materyal sa harap ng modelo. Ito ang pinakamalaking iisang pakinabang na iniulat dito para sa gastos, at nababaligtad ito.

**3.** I-engineer ang prompt laban sa iyong [[rubrics|rubrik]] at ulitin hanggang tumigil ang pagbuti. Ang plateau ang senyales na maaaring may maidaragdag ang pagsasanay.

**4.** Iangkop ang mga timbang gamit ang [[llm-training-and-fine-tuning|LoRA]] kapag matatag at makitid ang target: isang format, isang rubrik, isang antas ng pagbasa, isang bokabularyo ng domain.

**5.** Mag-post-train kapag pag-uugali kaysa nilalaman ang problema, at isulat ang reward laban sa isang benchmark na inaasahan mong lalaruin.

**6.** Buuin ang training set sa antas ng hakbang. Hindi nagtuturo ng misconception ang answer-only na datos.

## Kumuha ng baseline na tunay mong kayang lampasan

Bago magbago ng anuman, i-log kung ano ang ibinabalik ng isang plain prompt. Pagkatapos ay i-log kung ano ang ibinabalik ng isang trivial na pamamaraan.

Sulit basahin ang pag-aaral ng [[shen-sustainable-ai-knowledge-base-cs-education-2026|course knowledge-base assistant]] para dito lang. Isang lokal na [[llm|LLM]] na walang retrieval ang umabot sa **52.3%** accuracy. Isang TF-IDF baseline, isang leksikal na pamamaraang dekada na ang tanda, ay umabot sa **55.4%**. Mas mahina ang modelo kaysa sa klasikal na pamamaraan.

Laktawan mo ang hakbang na ito at hindi mo masasabi kung nakatulong ang fine-tune mo. Mas masama, maaari kang maglabas ng sistemang nalalampasan ng isang keyword search at malaman lang ito kapag may teaching assistant na bumanggit. Dalawang bilang sa spreadsheet, nakuha sa isang hapon, ang nagpoprotekta sa natitirang badyet.

## Iugat ang modelo sa sarili mong materyal

Ang pagdaragdag ng [[rag|retrieval-augmented generation]] sa materyal ng kurso, na walang anumang fine-tuning, ay nagtaas sa parehong sistema mula 52.3% tungo sa **66.6%**. Nagmula ang pakinabang na iyon sa isang index, at may kasama itong katangiang wala sa isang training run: kapag nagbago ang mga dokumento mo, nagre-re-index ka.

Dalawang iba pang resulta ang tumutukoy sa parehong direksyon. Natuklasan ng isang [[meta-analysis-systematic-review|PRISMA]] review ng 23 empirikal na pag-aaral sa pag-customize ng AI para sa [[writing-education|pagtuturo ng pagsulat]] na **nangingibabaw ang [[prompt-engineering|prompt engineering]] (N = 13), nauna sa fine-tuning (N = 7)** ([[customizing-ai-writing-pedagogy-systematic-review-2026|Luo, 2026]]). Kung saan kailangang manatiling atual ang mga source material, ang retrieval ang tanging lever na nananatiling atual nang hindi nagpapatakbo muli ng training job.

May [[pedagogy|pedagogikal]] na anyo rin ang retrieval. Ang pag-uugat ng modelo sa sarili mong worked example at rubrik ang paraan para manatili ito sa loob ng [[scaffolding|scaffold]] na dinisenyo mo, na sumasagot sa antas na itinakda mo kaysa lumihis tungo sa pangkalahatang payo. Ang paglihis na iyon ang pinakakaraniwang reklamo tungkol sa off-the-shelf na tutor, at mas madalas itong problema sa retrieval kaysa problema sa timbang.

## Isulat ang prompt laban sa iyong rubrik, at bantayan ang plateau

Ang gawain sa prompt ay hindi paunang gawain na ginagawa mo habang naghihintay ng GPU. Dalawang resulta ang nagpapakita kung ano ang nakakamit nito nang mag-isa:

- **Itinaas ng rubric-guided prompting, na paulit-ulit na co-refined, ang kasunduan ng LLM at tao sa disenyo ng mag-aaral mula 54.75% tungo sa 81.25%** (Cronbach's Alpha 0.393 tungo sa 0.798), na walang anumang fine-tuning ([[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al., 2026]]).
- Ang isang custom prompt na nakaugat sa literatura ay nakakuha ng target na mathematical na [[misconceptions|misconception]] sa **0.98** presence, kumpara sa **0.40** para sa isang malawak na prompt ([[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang et al., 2025]]).

Ang praktikal na senyales ay ang **plateau**. Sa pag-aaral sa item generation, tumigil sa pagbuti ang paulit-ulit na pagpipino ng prompt, at ang fine-tuning ng GPT-4.1 *sa na-optimize na prompt* ang nagdagdag ng natitirang pakinabang ([[gpt-item-generation-l2-listening-2026|Aryadoust et al., 2026]]). Ang plateau pagkatapos ng tunay na gawain sa prompt ay ebidensya na may espasyo ang pagsasanay para magdagdag ng isang bagay. Ang pag-abot sa pagsasanay bago ka makaabot sa isa ay hulaan lang, at ang hulaan ay nagkakahalaga ng isang buwan.

Tandaan kung ano ang ipinahihiwatig ng resulta sa item generation tungkol sa pagkakasunud-sunod. Ang fine-tune ay binuo sa na-optimize na prompt, kaya hindi nasayang ang gawain sa prompt nang magsanay din ang koponan. Ang murang baitang ang siya ring spesipikasyon para sa mamahaling baitang.

## Iangkop ang mga timbang kapag matatag at makitid ang target

Nagbabayad ang adaptasyon kapag kailangan mong hawakan ng modelo ang isang katangian nang mapagkakatiwalaan: isang antas ng pagbasa, isang format ng output, isang domain na kulang ito. Ang paulit-ulit na resulta ay **mas mahalaga ang pag-target kaysa laki**.

- Tatlong **8B** na modelong fine-tuned sa isang expert-designed na children's reading na [[curriculum-design|kurikulum]] ang lumampas sa zero-shot na GPT-4o at Llama 3.3 70B sa mga metrikang may kaugnayan sa kahirapan, na kakaunti ang isyu sa kaligtasan. Binabalangkas ito ng mga may-akda bilang **controllability kaysa scale** ([[llm-children-reading-story-generation|Shen et al. (2026)]]).
- Isang **24,795-example** na instruction dataset na nakaugat sa Indian Knowledge Systems ang gumawa ng **7B** fine-tune na may iskor na **6.39** sa isang limang-hukom na panlabas na panel, sa loob ng **0.15** ng isang malakas na pangkalahatang reference model sa isang maliit na bahagi ng gastos sa deployment. Ang parehong base model ay may iskor na **malapit sa zero sa mga domain-specific na dimensyon** nang walang fine-tune ([[iks-instruct-dataset-indian-knowledge|Singaravelu et al., 2026]]). Ang agwat sa pagitan ng pagiging may kakayahan sa pangkalahatan at may kakayahan dito ang buong kaso para sa domain adaptation.
- Isang [[llm-training-and-fine-tuning|LoRA]] adapter na sinanay sa humigit-kumulang **3,900** pooled graded na halimbawa ang nagdala ng limang maliit na [[open-source|open model]] (4B hanggang 30B) sa parity o mas mahusay pa kaysa sa isang taong tagapagmarka sa dalawang pagsusulit sa computer science ([[llm-graders-computer-science-exams-2026|Habibullah et al., 2026]]). Isang adapter, isang dataset, ilang base model: iyon ang hugis ng deployment na kayang patakbuhin ng isang maliit na koponan.

Ang salitang *stable* sa heading ang may bigat. Ang format, rubrik, antas ng pagbasa at bokabularyo ng domain ay matatag na target. Ang prosang puno ng paghuhusga ay walang gayong target, at doon nabibigo ang adaptasyon, gaya ng ipinapakita ng susunod na dalawang seksyon.

## Baguhin ang pag-uugali kapag ang mga sagot ang problema

Nagtuturo ang adaptasyon ng *ano ang gagawin* ng modelo. Ang post-training ay nagtuturo ng *paano ito kumilos*. Para sa tutoring, ang pagkakaibang iyon ang buong problema: ang mga pangkalahatang modelo ay post-trained sa kagustuhan ng tao para sa pagiging matulungin, na nangangahulugang pagsagot agad, at ang pagtuturo ay nangangailangan ng pagpipigil sa sagot.

Nanggagaling sa baitang na ito ang pinakamalakas na resulta sa edukasyon. Tahasang binigyang-priyoridad ng reward model ng EduQwen ang **mga gabay na tugon kaysa direktang sagot**, at ang tatlong-yugtong pipeline nito ay umabot sa **96.52%** sa CDPK benchmark kumpara sa **90.55%** ng Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]). Ang [[simulation|simulator]] sa pagsulat ng SWIM ay lumipat mula sa rubric-grounded prompting (pinakamahusay na QWK **0.577**) tungo sa supervised fine-tuning (**0.474 ± 0.023**) tungo sa [[reinforcement-learning|reinforcement learning]] (**0.618 ± 0.005**) sa bawat katangian at prompt ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Basahin nang mabuti ang mga bilang ng SWIM, dahil umurong ang gitnang hakbang. Ang supervised fine-tuning sa mga demonstrasyon ay nagpahina sa simulator kaysa sa prompt na pinagmulan nito, at ang reward signal lang ang nagbalik ng nawala at pagkatapos ay nalampasan ang baseline. Kung ang plano mo ay humihinto sa supervised fine-tuning, maaaring detour ang plano.

## Mangasiwa sa antas ng hakbang

Isang natuklasan dito ang madaling makaligtaan at mahal na balewalain: **mas mahalaga ang kalidad ng supervisyon kaysa dami nito**. Ang mga instruction-tuned na modelo ay natuto ng algebra misconception lamang nang sanayin sa **step-level na solution trace**. Nang sanayin sa mga pinal na sagot lang, nanatili ang accuracy na **mababa sa 30% sa bawat laki ng datos** ([[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]).

Kung ang mga halimbawa ng pagsasanay mo ay pares ng tanong at tamang sagot, mali ang sinasanay mo, at hindi ito maaayos ng pagdaragdag ng halimbawa. Ang kailangan mo ay ang intermediate na gawain: ang maling liko, ang hakbang kung saan naligaw ang mag-aaral, ang pagwawasto. Ang pagkolekta niyon ay problemang data engineering na may pedagogikal na hadlang, at kadalasan nangangahulugan ito ng pag-log ng mga sesyon kaysa pag-scrape ng answer key.

## Saan tahimik na nabibigo ang adaptasyon

Ito ang bahaging nilalaktawan ng sigasig.

**Prosan puno ng paghuhusga.** Sa WrAFT, ang parehong proyektong matagumpay na nag-fine-tune para sa *pagmamarka* ng mga sanaysay (QWK 0.84) ay gumawa ng putol at hindi ma-parse na output nang mag-fine-tune ito para sa *feedback*, habang ang direktang pag-prompt sa Claude 3.7 ay gumawa ng feedback na pinakamataas ang rating ng mga guro ([[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]). Tinuruan ng fine-tuning ang modelo na tumama sa isang iskor, at ang pagmamarka lang ang natutunan nito.

**Transfer sa pagitan ng mga modelo.** Hindi mapagkakatiwalaang predictor ang scale ng downstream na pagganap sa ilalim ng LoRA adaptation, at ang **magkaparehong hyperparameter ay gumawa ng qualitatively different na pag-uugali sa magkaibang arkitektura** ([[aiawe-automated-writing-evaluation|Gayed, 2026]]). Ang resipe na gumana sa isang modelo ay hindi resipe.

**Arkitektura kaysa bilang ng parameter.** Ang fine-tuning ng tatlong open text-to-image na modelo sa 1,000 captioned na nuclear-engineering na larawan ay malaking nagpabuti sa Stable Diffusion XL, nagbigay ng limitadong pakinabang sa SD-v3.5-Medium, at **walang masusukat na pagbuti sa Flux.1**. ([[nuclear-diffusion-text-to-image-learning-2026|Radaideh et al., 2026]]).

**Problema pala ang validation.** Isang frontier na hindi pa sinanay na GPT-4 ang gumawa ng humigit-kumulang **35%** na masyadong pangkalahatan, mali o naglalantad ng sagot na hint nang sumulat ito ng tutoring feedback, at ang sarili nitong automated na quality check ay hindi sumang-ayon sa paghuhusga ng tao ([[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]). Problema iyon sa pagsasala, at hindi ito aayusin ng isang LoRA.

Ang pattern sa lahat ng apat: mapagkakatiwalaang inilalapit ng adaptasyon ang isang modelo sa target na kayang tukuyin at iskor. Wala itong idinadagdag na paghuhusga, at ang pipeline na kulang sa pagsusuri ay maglalabas pa rin ng masamang output.

## Ilaan nang tapat ang badyet para sa adaptasyon

Para sa baitang ng adaptasyon, mas mababa ang hadlang kaysa akala ng karamihan ng koponan: **ilang daan hanggang ilang libong halimbawa at isang GPU**. Ang LoRA ay nagsasanay ng maliit na bilang ng idinagdag na parameter at hinahayaang nakapirme ang base weights, kaya maraming modelo ang maaaring ihain mula sa isang adapter.

Ang rank ay trade-off kaysa dial na i-maximize. Monotonikong bumaba ang pakinabang kada milyong adapter parameter habang tumataas ang rank, at ang pagtutugma sa antas ng kurso ay desisyon sa scale at rank kaysa libreng upgrade ([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]).

Ang mga layer na iangkop mo ay tunay ding pagpipilian. Ang pag-update sa **huling apat na Transformer layer** lang ng isang BERT-based na discourse analyzer ay lumampas sa parehong pag-angkop sa tuktok na layer lang at sa full-depth na fine-tuning ([[bert-discourse-english-teaching-2026|Wang et al., 2026]]). Tatlong konpigurasyon, tatlong magkaibang resulta, at ang pinakamura ang nanalo.

Ang gastos na madaling maliitin ay ang pagsusuri, na mas malaki kaysa sa singil sa compute. Tingnan ang [[checking-whether-educational-ai-works|Paano natin malalaman na gumagana nang tama ang isang edukasyonal na AI, hindi lang mahusay ang iskor?]]

## Ikalibrate ang inaasahan mo

Ang pagpili ng modelo at prompt nang magkasama ay bumubuo lamang ng humigit-kumulang **15%** ng misalignment sa pagitan ng mga LLM at ng [[learning-gains|learning gain]] ng mag-aaral, at sa pag-aaral na iyon ay ginawang *mas masama* ng benchmark-weighting at unanimous-voting ensemble ang alignment ([[educational-llm-alignment|Hardy et al. (2026)]]). Ang pretraining data ang nangingibabaw na lever sa kung paano kumilos ang isang modelo, at ito ang isang lever na hindi mo kayang hilahin.

Wala sa mga iyon ang kumukontra sa gawain sa itaas. Kumukontra ito sa pag-asang aayusin ng fine-tune ang problemang disenyo. Kung ang isyu ay sumasagot agad ang tutor mo, maaaring tugunan ito ng pagsasanay. Kung ang isyu ay hindi nakikisangkot ang mga mag-aaral mo rito, hindi ito gagawin ng pagsasanay, at sinasabi ng 15% na bilang na mas mabuting gastusin ang pera sa ibang lugar.

## Ano ang nagkakamali ng mga koponan

Ang fine-tuning ang paraan para ituro mo sa isang modelo ang kurso mo. Ang retrieval sa sarili mong materyal ay nagtaas sa parehong sistema mula 52.3% tungo sa 66.6% nang walang anumang pagsasanay, at ang prompt na pinino laban sa isang rubrik ay naggalaw ng kasunduan mula 54.75% tungo sa 81.25%. Mas mapagkakatiwalaang nagtuturo ng pag-uugali at format ang pagsasanay kaysa nilalaman.

Inaalis ng mas malaking base model ang pangangailangan sa lahat ng ito. Isang 8B na modelong fine-tuned sa children's reading curriculum ang lumampas sa zero-shot GPT-4o at Llama 3.3 70B sa mga metrika ng kahirapan, at isang 7B fine-tune ang lumapag sa loob ng 0.15 ng isang malakas na pangkalahatang reference sa maliit na bahagi ng gastos sa deployment. Magkaibang axis ang laki at angkop, at isa lang sa kanila ang ibinebenta kada token.

Aayusin ng mas maraming datos ang training set na binuo nang mali. Ang answer-only supervision ay nag-iwan ng accuracy na mababa sa 30% sa bawat laki ng datos sa pag-aaral ng misconception. Hindi naaayos ng scale ang target na kulang sa impormasyong kailangan ng modelo.

Gagana sa susunod ang resipe na gumana sa isang modelo. Ang magkaparehong hyperparameter ay gumawa ng qualitatively different na pag-uugali sa magkaibang arkitektura, at ang parehong paraan ng fine-tuning ay malaking nagpabuti sa isang image model at walang masusukat na ginawa sa isa pa. Patakbuhin muli ang resipe sa base model mo o naghuhula ka lang.

Ang supervised fine-tuning ang ligtas na gitnang hakbang bago ang reinforcement learning. Sa SWIM, ang supervised stage ay may iskor na 0.474 kumpara sa 0.577 ng prompt na pinalitan nito, at ang reward signal lang ang nagbalik nito. Ang gitnang hakbang ay maaaring magkakahalaga sa iyo ng isang buwan at isang regression.

## Ano ang mga sasabihin pabalik sa iyo

**"Aprubado ang badyet para sa fine-tuning, kaya mag-fine-tune tayo."** Gumugol muna ng isang linggo sa baseline at sa index. Kung inilipat ng retrieval ang bilang, ang fine-tune ay desisyong gagawin mamaya gamit ang mas mahusay na impormasyon, at magkakaroon ka ng mas matibay na kaso para dito o ng magandang dahilan para ibalik ang GPU.

**"Ang problema namin ay hindi ito ginagamit ng mga mag-aaral."** Binabago ng pagsasanay ang nililikha ng modelo. Inilalarawan ng 15% na bilang kung gaano kalaki ang bahagi ng pagpili ng modelo at prompt sa misalignment sa learning gain, at nasa labas nito ang engagement. Instrumentuhin kung saan bumabagsak ang mga mag-aaral bago ka bumili ng compute.

**"Hindi namin maipapadala ang gawa ng mag-aaral sa vendor API."** Ang pinakamalakas na resulta ng LoRA dito ay nagmula sa mga open model sa saklaw na 4B hanggang 30B, at isang adapter ang naghain sa ilan sa kanila. Ang hugis ng deployment na iyon ay makukuha ng koponang may isang GPU at walang data processing agreement.

**"Hack lang ang prompting; tunay na gawain ang pagsasanay."** Natuklasan ng review ng 23 pag-aaral sa pagtuturo ng pagsulat na prompting ang nangingibabaw na diskarte at nasa likod nito ang fine-tuning, at ang pinakamalaking iniulat na pakinabang ay nagmula sa isang index. Parehong inayos ng review at ng pag-aaral sa course assistant ang mga baitang na iyon ayon sa nasukat na pakinabang.

**"Sinubukan namin ang prompting at nag-plateau ito, kaya kailangan namin ng pagsasanay."** Iyon ang tamang pagbasa, at iyon ang isang kaso kung saan makatwiran ang pag-akyat. Dalhin ang na-optimize na prompt sa fine-tune gaya ng ginawa ng koponan sa item generation, at asahan na mas maliit ang pakinabang kaysa sa naging gawain sa prompt.

**"Hindi magkakatugma ang materyal ng kurso namin, kaya basura ang ibabalik ng retrieval."** Oo, at namamana ng retrieval ang kalidad ng source material. Mas mura ang linisin ang mga ito kaysa sanayin ang isang modelo para umiwas dito, at ang pakinabang mula 52.3% tungo sa 66.6% ay sinukat sa ordinaryong materyal ng kurso kaysa sa isang curated na set.

## Ano ang gawin ngayong linggo

**1.** Magpatakbo ng prompt-only baseline at keyword baseline sa 50 tunay na tanong mula sa kurso mo, at isulat ang dalawang bilang.

**2.** Ituro ang retrieval sa materyal na mayroon ka na at patakbuhin muli ang parehong 50, para masukat ang pakinabang laban sa sarili mong baseline.

**3.** Ilagay ang rubrik sa system prompt at ulitin sa loob ng isang linggo. Tumigil kapag walang naidagdag ang dalawang round.

**4.** I-audit ang training set mo para sa step-level na trace. Kung pares ito ng tanong at sagot, hindi pa handa ang dataset.

**5.** Isulat ang iisang katangiang kailangan mong hawakan nang mapagkakatiwalaan, at magpasya kung pag-uugali o nilalaman ito. Ang desisyong iyon ang pumipili ng baitang.

## Saan pumunta susunod

Sinasaklaw ng [[training-ai-tutors-to-guide-rather-than-answer|Paano natin sinasanay ang isang AI tutor na gabayan ang mga mag-aaral kaysa sagutin sila?]] ang kalahati ng post-training nang detalyado. Sinasaklaw ng [[checking-whether-educational-ai-works|Paano natin malalaman na gumagana nang tama ang isang edukasyonal na AI?]] kung paano malalaman kung may gumana sa alinman dito. Ang [[developing-ai-tutor|Ano ang mga pinakamahusay na kasanayan sa pagbuo ng mabisang AI tutor?]] ang panig ng disenyo ng interaksyon ng parehong layunin, at sinasaklaw ng [[designing-educational-ai-software|Ano ang mga pinakamahusay na kasanayan sa pagdidisenyo ng edukasyonal na AI software?]] ang nakapaligid na sistema. Ang buong concept page ay [[llm-training-and-fine-tuning|pagsasanay at fine-tuning ng LLM]].

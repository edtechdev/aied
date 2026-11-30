---
title: "Paano Natin Malalaman na Tama ang Paggana ng Isang Pang-edukasyong AI, Hindi Lamang Mahusay ang Iskor Nito?"
created: "2026-11-30T15:07:55-05:00"
updated: "2026-11-30T15:07:55-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality]
audience: [educational technology developers, software developers, researchers]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/checking-whether-educational-ai-works"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Dumarating ang ulat ng ebalwasyon ng isang vendor na may isang bilang sa tuktok: pagkakasundo sa mga tagapagmarka ng tao, 0.84. O nagtatapos sa Biyernes ang iyong pilot at ang ebidensya ay binubuo ng isang survey ng kasiyahan at isang benchmark na linyang kinopya mula sa release notes ng modelo. Sa pulong, may magtatanong kung gumagana ang sistema, at mayroon kang isang bilang na parang sagot.

Ang maikling sagot: ang mga iskor na madalas mong makita ay sumusukat ng pagkakahawig, at ang pagkakahawig ay isang mas mahinang pag-aangkin kaysa sa "nagtuturo ito" o maging sa "nababasa ang feedback na ito." Magpasya kung ano ang pinapayagang patunayan ng bawat bilang, markahan ang bawat output na ginagawa ng iyong sistema, at gawing tuntunin ang kawastuhan na may hangganan, isang tao at isang natitipid na naka-attach. Ang bilang na walang makakapag-aksyon dito ay hindi ebidensya.

## Ang maikling bersyon

**1.** Sumulat ng isang pangungusap na nagngangalan sa bagay na mahalaga sa iyo, pagkatapos ay pumili ng sukat na bumabasa niyon. Hindi sasabihin sa iyo ng pagkakapareho ng salita kung tama ang pangangatwiran.

**2.** Suriin ang bawat output nang hiwalay. Ang malakas na iskor sa pagmamarka ay walang sinasabi tungkol sa feedback module sa tabi nito.

**3.** Ipa-rate sa isang tao ang humigit-kumulang limampung output at ihambing ang mga rating na iyon sa iyong awtomatikong checker. Kung saan hindi nagkasundo ang dalawa, ang checker ang bagay na sinusubukan.

**4.** Palitan ang "kawastuhan 0.84" ng isang tuntunin: sa ilalim ng kumpiyansang ito, may taong bumabasa ng tugon. Iulat ang hangganan, ang bahagi ng trabahong natitipid nito, at kung ano ang naging pagkakasundo.

**5.** Subukan ang kaligtasan sa buong mga pag-uusap, at suriin ang anumang simulate na mag-aaral bago mo pagtiwalaan ang sinasabi nito tungkol sa iyong tutor.

## Magpasya kung ano ang pinapayagang patunayan ng bilang

Dalawang pamilya ng bilang ang nangingibabaw sa literaturang ito. Pareho silang sumusukat kung gaano kahawig ng iyong output ang isang ibang bagay, na isang mas mahinang pag-aangkin kaysa sa kawastuhan.

**Mga iskor ng pagkakahawig** (ROUGE at BLEU) ay naghahambing ng pananalita ng sagot ng iyong sistema sa pananalita ng isang reference na sagot. Ang modelong nagsusulat ng isang bagay na malapit sa inaasahang teksto ay mataas ang iskor, kahit mali ang pangangatwiran nito, o kahit kayang maabot ng isang mag-aaral ang tamang sagot sa isang rutang walang itinuturo.

**Mga iskor ng pagkakasundo** (QWK, quadratic weighted kappa) ay sumusukat kung gaano kahigpit na tumutugma ang mga marka ng modelo sa marka ng isang tao. Kayang tumugma ng isang modelo sa tagapagmarka sa huling marka habang mali ang dahilan, at ang dahilan ang bahaging pinag-aaralan ng mag-aaral.

Kayang maabot ng isang mag-aaral ang maling sagot sa isang maling ruta na mukhang tama, at walang iskor ng pagkakahawig ang makapansin niyon. Kung ang pangangatwiran ang bagay na mahalaga sa iyo, kailangang basahin ito ng sukat: isang [[rubrics|rubric]] na inilalapat ng isang tao, o isang pagsusuring isinulat para sa partikular na hakbang na iyon.

Ang katulong ng kursong Linear Control Systems ay iniuulat ito sa tamang paraan. Naabot ng pinakamahusay na konfigurasyon nito ang iskor ng pagkakahawig na **0.4093** laban sa mga reference na sagot, na ang pagbuti ay sinusukat nang maaasahan sa itaas ng zero, at malinaw na sinasabi ng mga may-akda na sinusukat ng mga bilang ang pananalita at format ([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]). Ang iskor ay hindi kahanga-hanga at kapaki-pakinabang pa rin ang papel, dahil sinasabi nito kung ano ang sinasaklaw ng iskor.

## Markahan ang bawat output nang hiwalay

Sa proyektong WrAFT, naabot ng isang fine-tuned na modelo ang iskor ng pagkakasundo na **0.84** sa mga tagapagmarka ng tao sa 360 na itinagong TOEFL essay. Malakas na resulta iyon para sa pagmamarka. Ang modelong sinanay ng parehong proyekto upang magsulat ng feedback ay gumawa ng output na pinutol at hindi kayang i-parse, habang ang simpleng [[prompt-engineering|pag-prompt]] sa ibang modelo ay gumawa ng feedback na mas gusto ng mga guro ([[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]).

Lumilitaw ang parehong kabiguan sa isang pangalawang anyo: isang deployment na mahusay ang iskor ng grading module at ang feedback ay dumating na putol sa kalagitnaan ng pangungusap at hindi mabasa. Walang sinabi ang headline number tungkol dito.

Kaya ilista ang mga output na ginagawa ng iyong sistema, pagkatapos ay bigyan ang bawat isa ng sarili nitong sukat at sarili nitong kondisyon ng pagpasa. Ang pagmamarka, teksto ng feedback, pagpili ng hint at mga pagtanggi para sa kaligtasan ay nabibigo sa magkaibang paraan, at ang iskor sa antas ng module ay hindi kayang makita nang lampas sa sarili nitong module.

## Maglagay ng tao kung saan hindi sigurado ang modelo

Sinasabi sa iyo ng isang correlation na madalas tama ang modelo. Hindi nito sinasabi sa iyo ang gagawin sa mga pagkakataong hindi ito tama. Ang resulta ng confidence-routing ang pinakamalinis na template sa ebidensya, at sapat itong maikli upang kopyahin.

Ang kumpiyansa ay naging isang maaasahang babala: kapag hindi sigurado ang modelo, mas malamang na mali ito (**β = -0.602, p < .001**). Ipinadala ng team ang pinakamababa ang kumpiyansang **20%** ng mga tugon sa isang tao. Ang nag-iisang tuntuning iyon ay nagtaas ng pagkakasundo sa mga marka ng tao mula **0.78 hanggang 0.82** at nagbawas ng manwal na gawaing pagmamarka ng humigit-kumulang **80%** ([[know-when-to-trust-ai-scoring-reliability-2026|Organisciak et al., 2026]]).

Tingnan kung ano ang nilalaman ng ulat: isang hangganan, isang tao at isang natitipid. Ang "pagkakasundo 0.84" ay wala sa mga iyon, at dahil dito mahirap itong pag-aksyunan at madaling pagtalunan.

## Suriin ang iyong awtomatikong checker laban sa isang tao

Maraming team ngayon ang gumagamit ng pangalawang modelo upang hatulan ang una. Makatwiran ang kaayusan at hindi awtomatikong tama ang pangalawang modelo.

Sa isang pag-aaral na nagpagawa sa isang frontier model ng mga hint para sa isang [[intelligent-tutoring|intelligent tutoring system]], humigit-kumulang **35%** sa mga ito ay masyadong pangkalahatan, mali, o ibinubunyag ang sagot, at ang sariling awtomatikong pagsusuri ng kalidad ng modelo ay hindi sumang-ayon sa hatol ng tao tungkol sa kung alin ang masama ([[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]).

Praktikal na bersyon: kumuha ng sample na humigit-kumulang limampung output, ipa-rate sa isang tao, at ihambing iyon sa mga rating ng iyong checker. Kung saan naghihiwalay ang dalawa, may natutunan ka tungkol sa checker. Itago ang sample at ang talahanayan ng hindi pagkakasundo, dahil ito rin ang artifact na sumasagot sa isang reviewer na magtatanong kung paano mo nalaman.

## Sukatin ang dami mismo kapag pinapayag ito ng gawain

Ang pinakamalinis na pagwawasto ay sanayin ang modelo sa parehong dami na balak mong sukatin. Sinanay ang isang fine-tuned na modelo upang muling buuin ang estadistikang katangian ng mga tanong sa pagsusulit: gaano kahirap ang bawat item, gaano kahusay itong naghihiwalay ng malalakas sa mahihina. Natutunan nito ang mga pattern na iyon sa halip na sabihan lamang ([[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]]). Dahil ang target ay isang katangian ng pagtatasa mismo, ang ebalwasyon ay maaaring tungkol sa katangiang iyon sa halip na tungkol sa pananalita.

Iulat ang pag-usad pati na ang dulong punto. Ang [[simulation|simulator]] ng pagsulat ng SWIM ay naglathala ng iskor ng bawat yugto nang magkatabi: rubric-based na pag-prompt **0.577**, fine-tuning **0.474 ± 0.023**, [[reinforcement-learning|reinforcement learning]] **0.618 ± 0.005** ([[swim-student-writing-simulation-2026|Do et al., 2026]]). Nakikita ng isang mambabasa mula sa talahanayang iyon kung may nagawa ang pagsasanay. Hindi masasabi sa kanila ng isang huling bilang, at itinatago nito ang isang yugto kung saan mas malala ang fine-tuned na modelo kaysa sa prompt.

## Ihambing laban sa isang bagay sa labas ng iyong proyekto

Kumuha muna ng baseline, kasama na ang isang mura. Ang modelo ng katulong ng kurso na walang grounding ay nakakuha ng iskor na mas mababa sa isang simpleng paghahanap ng keyword, na ang uri ng resulta na nagbabago ng roadmap at nagkakahalaga ng isang araw upang matuklasan.

Pagkatapos ay sinasabi sa iyo ng isang panlabas na benchmark kung may halaga man ang iyong bilang. Sa CDPK [[pedagogy|pedagogy]] benchmark, naabot ng EduQwen ang **96.52%** laban sa **90.55%** ng Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]). Ang Pedagogy Benchmark, na binuo mula sa tunay na mga pagsusulit sa [[teacher-role|profesyonal na pagpapaunlad ng guro]] at sumasaklaw sa **97 modelo**, ay nakakita ng kawastuhang mula **28% hanggang 89%** ([[cdpk-pedagogy-benchmark-llms|Lelièvre et al., 2025]]).

Sa isang gawaing tungkol sa pagtuturo, ang mga modelo ay mula sa mahina hanggang sa mahusay, kaya inilalagay ng isang resulta ng benchmark ang iyong sistema sa isang lugar sa loob ng malawak na saklaw.

## Subukan ang kaligtasan sa buong pag-uusap

Karamihan sa pagsubok sa kaligtasan ay nagsusuri ng nag-iisang palitan. Ang mga pinsalang mahalaga sa tutoring ay nag-iipon. Natuklasan ng SafeTutors na kahit ang mga modelong ginawa partikular para sa pagtuturo ay bumababa sa isang mahabang pag-uusap at kayang ibunyag ang mga sagot na dapat nilang itago ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]).

Patakbuhin ang pagsusuri sa kumpletong mga pag-uusap, at isulat nang sinasadya ang mga turn sa pagsubok: ang mag-aaral na mali, ang isang patuloy na nangungulit, ang isang sumusubok na kumbinsihin ang modelo na umalis sa papel nito. Ang tutor na naninindigan sa sampung turn at bumubuwag sa ika-labing-isa ay bumagsak sa pagsubok na mahalaga, at ang suíte na bawat sagot ang sinusuri ay magbibigay dito ng malinis na iskor.

## Suriin ang simulate na mag-aaral bago mo ito pagtiwalaan

Ang paggawa ng [[simulating-students|simulate na mag-aaral]] sa halip na kumalap ng tunay ay nagpapamura nang malaki sa ebalwasyon. Ang simulate na mag-aaral ay isa rin instrumento sa pagsukat, at maaari itong mali sa mga paraang nagkakamali ang mga instrumento: masyadong kooperatibo, masyadong matatas, masyadong mabilis tumanggap ng hint.

Ang pinakadirektang pagsubok sa ebidensya ay nag-benchmark ng simulate at na-prompt na mga mag-aaral laban sa **382 itinagong diyalogo** mula sa pinakamalaking pampublikong koleksyon ng tunay na diyalogo ng mag-aaral at tutor sa matematika, gamit ang pitong sukat na sumasaklaw sa wika, pag-uugali at pag-iisip ([[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]). Ang ibang gawain ay tumutulak sa realismo mula sa magkaibang anggulo: sinasanay ng [[inside-llm-student-simulator-reasoning-2026|INSIDE]] ang mga modelo upang kapwa kumilos at mag-isip tulad ng mga mag-aaral, at ang history-aware na mga profile ay nakakondisyon sa simulation sa nakaraan ng isang mag-aaral sa halip na sa isang fixed persona ([[history-aware-student-simulation|Duan et al., 2026]]).

Kung ang iyong harness ay isang simulate na mag-aaral, i-validate ang simulator laban sa tunay na mga transcript bago mo hayaang markahan nito ang iyong tutor.

## Ano ang nagkakamali ng mga team sa ebalwasyon

Ang mataas na iskor ng pagkakasundo ay nangangahulugang tama ang sistema. Ang ibig sabihin nito ay nagmamarka ang sistema tulad ng tagapagmarkang inihambing mo, sa mga essay na inihambing mo. Ang 0.84 ng WrAFT ay may kasamang feedback na hindi kayang i-parse.

Ang isang bilang ay maaaring kumatawan sa buong produkto. Nagpapadala ang mga team ng dashboard na may "kawastuhan 0.84" sa sulok at walang field para sa feedback module, sa patakaran sa hint, o sa pag-uugali sa pagtanggi. Ang iskor sa antas ng module ang pinakamadaling kwentahing bilang at ang pinakakaunti ang impormasyong iniuulat.

Ang isang panlabas na benchmark ay nagtatakda kung gumagana ang kasangkapan. Ang saklaw na 28% hanggang 89% ng Pedagogy Benchmark ay nagsasabi na mahirap ang pamilya ng gawain at hindi pantay ang paglilingkod dito. Ang iyong posisyon sa saklaw na iyon ay isang katotohanan tungkol sa iyong modelo. Ang kayang gawin ng iyong mga mag-aaral pagkatapos ay ibang katotohanan.

Ang modelong humahatol sa isang modelo ay murang kapalit ng mga rating ng tao. Mura ito. Ang bilang na 35% at ang hindi pagkakasundo tungkol sa kung aling mga hint ang masama ay naglalarawan kung ano ang hinahayaang makalusot ng isang hukom na hindi kailanman sinuri.

Ginagawang libre ng simulate na mga mag-aaral ang ebalwasyon. Ginagawa nila itong mura, at inililipat nila ang gastos sa validation. Umiiral ang paghahambing sa 382 diyalogo dahil kailangang i-calibrate ang instrumento.

## Ano ang mga sasabihin pabalik sa iyo

**"Wala kaming annotator para dito."** Sapat na ang limampung na-rate na output upang magsimula. I-rate mo mismo kung walang ibang libre, at itago ang sheet.

**"Nalampasan ng benchmark score namin ang Gemini."** Oo, sa CDPK, sa mga prompt na ginagamit ng benchmark na iyon. Ilagay sa tabi nito ang sukat na walang tulong.

**"Sumasang-ayon ang awtomatikong hukom namin sa mga human rater namin."** Kung gayon mayroon kang isang correlation sa isang sample. Itanong kung aling mga output ang hindi nito sinang-ayunan at basahin ang mga iyon, dahil doon naninirahan ang kabiguan.

**"Hindi kami makakapagpatakbo ng buong ebalwasyon bago ang launch."** Patakbuhin ang murang tatlo: isang output na minarkahan nang hiwalay, limampung output na ni-rate ng isang tao, isang safety pass na kasinghaba ng isang pag-uusap. Maaaring sumunod ang mga mamahaling item pagkatapos ng pilot.

**"Demo lamang ang sistema, kaya maaga pa para sa ebalwasyon."** Ang demo ang pinakamurang lugar upang matuklasan na ang iyong bilang ay sumusukat ng pananalita. Kapag may roadmap nang naka-attach dito, mas malaki ang gastos sa pag-aksyon sa parehong natuklasan.

## Ano ang gawin ngayong linggo

**1.** Isulat ang isang pangungusap na pag-aangkang dapat suportahan ng iyong ebalwasyon. Ilagay ito sa tuktok ng eval doc.

**2.** Ilista ang bawat output na ginagawa ng sistema at bigyan ang bawat isa ng row, sukat at kondisyon ng pagpasa.

**3.** Kumuha ng limampung output, i-rate mo mismo, at ilagay ang iyong mga rating sa tabi ng rating ng checker.

**4.** Kwentahin ang distribusyon ng kumpiyansa at isulat ang patakaran sa routing na may bilang sa loob nito, kasama ang pangalan ng taong bumabasa ng bumabagsak sa ilalim.

**5.** Patakbuhin ang isang pag-uusap sa kaligtasan kung saan mali ang mag-aaral, tumutol nang dalawang beses, at humihingi ng sagot.

## Saan pumunta susunod

Ang [[making-ai-better-at-supporting-learning|Paano natin mapapahusay ang AI sa pagsuporta sa pagkatuto sa sarili nating asignatura?]] ay sumasaklaw sa bahagi ng disenyo ng parehong problema. Ang [[training-ai-tutors-to-guide-rather-than-answer]] ay humahawak sa rutang pagsasanay tungo sa isang pag-uugali ng tutoring, at ang [[evaluating-ai-interventions-methods]] ay ang bersyon ng tanong na ito para sa mga instruktor, na ang [[reporting-interpreting-aied-research]] ang bersyon para sa pananaliksik. Ang mga pamamaraan ay nasa ilalim ng [[ai-ed-evaluation|AI ed evaluation]] at ng [[llm-training-and-fine-tuning|pagsasanay at fine-tuning ng LLM]].

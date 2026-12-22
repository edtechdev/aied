---
title: "Paano Natin Mapapakilos ang Isang Simulated na Mag-aaral na Parang Tunay na Mag-aaral?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
connected_resources: [es-llms-toolkit, learnoids]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/making-simulated-students-behave-like-learners"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

May demo ka sa Huwebes. Ang simulated na mag-aaral dito ay nagkamali sa isang problemang praksyon, nakatanggap ng isang hint, at pagkatapos ay gumawa ng tamang sagot na may tamang paliwanag. May nagtanong sa silid kung bakit ganoon ang gagawin ng isang mag-aaral na nahihirapan, at wala kang sagot.

Bago ang susunod na demo, kailangan mong maging tuwid ang ganito kalaking bagay: ang pag-prompt sa isang modelo na gumanap bilang mag-aaral ay gumagawa ng tunog ng isang mag-aaral. Ang gumagawa ng pag-uugali ay isang hadlang sa alam ng simulator, estruktura sa mga turn, at beripikasyon laban sa rekord ng tunay na mga mag-aaral. 3% lang ng mga pag-aaral na nagsi-simulate ng mga mag-aaral ang nagbeberipika sa kanilang simulator pagkatapos gamitin, kaya walang magsusuri nito para sa iyo.

## Ang maikling bersyon

**1.** Isulat kung aling mga mag-aaral ang hindi mo sinas simulate, at ilagay ang pangungusap na iyon kung saan ito mababasa ng mga user mo.

**2.** Subukan ang belief state, hindi ang prosa. Itanong kung ano ang sinasabi ng simulator pagkatapos ng isang pagwawasto.

**3.** Limitahan ang kaalaman nang sadya: tukuyin ang epistemic state, o alisin ang kaalaman.

**4.** I-script ang interaksyon turn by turn. Hindi naaayos ng mas mahusay na persona prompt ang drift.

**5.** Iskor ang behavioral fidelity at guidance responsiveness nang hiwalay, laban sa rekord ng tunay na mag-aaral.

## Magpasya kung anong tanong ang sinasagot ng simulator

Tatlong trabaho ang pinagsasama-sama sa ilalim ng "simulated student," at kailangan nila ng magkaibang makinarya. Ang pagsasanay sa isang [[teacher-role|guro]] o tutor ay nangangailangan ng katuwang na kumikilos nang kapani-paniwala sa ilalim ng pressure. Ang pag-audit kung paano tinatrato ng isang AI ang iba't ibang profile ng mag-aaral ay nangangailangan ng saklaw ng mga profile na mahalaga sa iyo. Ang paghula ng resulta para sa isang kurso ay nangangailangan ng distribusyon ng mga mag-aaral kaysa sa isang nakakukumbinsing indibidwal. Ang simulator na binuo para sa unang trabaho ay bibiguin ka sa ikatlo, at patuloy na pinaghihiwalay sila ng ebidensya sa ibaba.

## Pangalanan ang mga mag-aaral na hindi mo saklaw

Ang pinakakapaki-pakinabang na natuklasan para sa sinumang malapit nang magtiwala sa isang simulator ay tungkol sa saklaw. Labindalawang guro na nagtutor sa mga [[llm|LLM]] na mag-aaral ang nag-ulat ng sobrang komplikadong wika, nawawalang emosyon, hindi natural na pagkaatentibo, at hindi maipaliwanag na paglukso ng kaalaman, at ang [[simulation|simulation]] ay kumakatawan lamang sa isa sa apat na quadrant ng tunay na pag-uugali ng mag-aaral ([[llm-student-simulation-teacher-insights|Martynova et al., 2026]]). Ang quadrant na sinaklaw nila ang pinakamadaling i-simulate.

Mahalaga iyon dahil halos walang nagsusuri. 3% lang ng mga pag-aaral na nagsi-simulate ng mag-aaral ang nagbeberipika sa simulator pagkatapos gamitin. Kung gagawa ka ng isa at laktawan ang beripikasyon, kabilang ka sa napakalaking mayorya, at ikaw rin ang dahilan kung bakit nananatiling mabanggit ang estadistikang iyon.

## Limitahan ang alam ng simulator

Hindi madaling magpanggap ang isang may kakayahang modelo na bahagya lang ang alam. Tinatawag ng pananaliksik itong **competence paradox**: ang malawak na may kakayahang mga modelo na hinihilingang gayahin ang mga mag-aaral na bahagya lang ang kaalaman ay gumagawa ng hindi makatotohanang pattern ng pagkakamali at dinamika ng pagkatuto.

May direksyon ang drift, at tumuturo ito sa mga mag-aaral na pinakakailangang i-simulate. Laban sa mga ideya ng mag-aaral na hinango sa 49 NGSS-aligned na leksyon sa agham, anim na modelo ang nagpanatili ng karamihan ng ideya sa loob ng inaasahang saklaw ng kaalaman at halos dalawang-katlo sa o mas mababa pa sa target na antas ng pagbasa, pagkatapos ay lumampas nang eksakto kung saan pinakabata ang mag-aaral. Mas madalas lumampas ang mga ideya sa elementarya at middle school sa saklaw ng kaalaman at antas ng pagbasa ng target na baitang, at ang mga nalikhang ideya ay mas nakahilig sa mas malawak na pangangatwiran, mas teknikal na bokabularyo, at mas kaunting uncertainty marker ("siguro," "parang") kaysa sa tunay na mga ideya sa leksyon ([[llm-simulating-student-scientific-thinking-2026|Nguyen at Cao, 2026]]).

Dalawang tala mula sa pag-aaral na iyon. Hindi one-dimensional ang pagpili ng modelo, dahil ang sistemang malapit na tumutugma sa mga ideya sa leksyon ay maaari pa ring ilagay sila nang higit sa baitang. At kadalasan instructional ang lunas: ang isang tahasang grade-level na re-prompt ay nagbalik sa karamihan ng modelo pabalik sa saklaw.

## Tukuyin ang estado, o alisin ang kaalaman

Kung sobra ang alam ng modelo, maaari mong pangalanan ang estadong dapat nitong kalagyan o ibawas ang kaalamang hindi dapat taglayin nito.

**Ikondisyon sa isang epistemic state.** Isang training-free na balangkas ang nagtatayo ng cognitive prototype ng bawat mag-aaral mula sa isang [[knowledge-graph|knowledge graph]] at nag-iskor sa mga beam-search candidate laban dito, na nag-uulat ng 100% na pagbuti sa katumpakan ng simulation ([[simulating-students-diverse-cognitive-levels-2025|Wu et al., 2025]]). Tumataas ang kalidad nito kasabay ng cognitive level ng mag-aaral, kaya nananatiling mahirap na kaso ang mahihinang mag-aaral, na malas dahil sila kadalasan ang punto. Mas malayo ang pagmomodelo ng cognitive dynamics kaysa sa static na persona: ang [[icap-framework|ICAP]]-based na pag-update ng estado ng CogEvolution ay umabot sa R²LC = 0.92 kung saan ang static na agent ay umaabot sa 0.45, at bumagsak sa 0.58 nang wala ang ICAP module nito ([[cogevolution-student-cognitive-evolution-agent-2026|Zhang et al., 2026]]).

**Alisin ang kaalaman.** Ang pagsugpo sa 16 target na knowledge component sa Mistral-7B ay nagpababa ng accuracy mula humigit-kumulang 0.75 sa 10% forgetting ratio tungo sa mas mababa sa 0.5 sa 40%, habang ang base model ay nanatili malapit sa 0.85. Napatunayang mababawi ang sinupil na kaalaman sa pamamagitan ng supervised relearning at coach-guided na diyalogo ([[simulating-novice-students-machine-unlearning-2026|Song, Guo at Lin, 2026]]). Ito ang pinakamalapit sa direktang paggawa ng isang baguhan, at nagiging katangian ang pagiging mababawi kung gusto mong matuto ang simulator sa loob ng isang sesyon.

## I-script ang mga turn, hindi ang persona

Ang katatagan ng persona ay lumalabas na problemang interaction-design kaysa problemang model-choice. Sa pag-cross ng limang LLM sa tatlong disenyo ng prompt at apat na [[neurodiversity|ADHD]]-intensity na persona, inalis ng scripted task-anchored na interaksyon ang observer-rated behavioral drift, hanggang 97% laban sa unscripted na diyalogo. Nang walang tahasang persona instruction, ang baseline na representasyon ng mag-aaral ay nakiiling sa mataas na ADHD symptom ([[llm-educational-simulation-adhd|Gonnermann-Müller, Haase at Leins, 2026]]).

Kung nagd-drift ang simulator mo, tingnan ang hinihiling mong gawin nito turn by turn bago ka magpalit ng modelo o magsulat muli ng deskripsyon ng mag-aaral.

## Iskor ang dalawang bagay, hindi isa

Hinihingi ng StudentSim na magkasabay na manatili ang dalawang katangian: **behavioral fidelity**, kung gaano kahusay tumutugma ang simulator sa sariling tugon ng isang mag-aaral, at **guidance responsiveness**, kung gaano katiyak itong nag-a-update tungo sa pinatutunguhan ng gabay ng tutor. Isinasalin ng benchmark nito ang mga pampublikong learner data set (chess, second-language English writing, matematika) tungo sa per-student na protocol kung saan ang anumang simulator ay ini-fit at ini-iskor sa mga held-out na rekord. Mahina ang domain-specific state tracking sa responsiveness, at mahina ang prompt-only LLM role-play sa fidelity ([[studentsim-llm-student-simulators|Yang et al., 2026]]). Maaaring pumasa ang simulator sa isang test at bumagsak sa isa, kaya iulat ang dalawa.

Bilang proof of concept, ang isang frozen na StudentSim na ginamit bilang reward sa isang chess-tutor na [[reinforcement-learning|reinforcement learning]] loop ay gumawa ng mga tutor na itinuring ng mga eksperto na mas tumpak, mas mahusay maggabay, at mas personalisado kaysa sa mga sinanay laban sa frontier-LLM-simulator na reward o nang walang RL. Ang magandang simulator ay maaaring maging training signal kaysa panukat lamang.

May sariling limitasyon ang action-level fidelity. Ginagaya ng mga student simulator ang mga nakikitang aksyon nang wala ang latent na pangangatwirang nasa likod nito, at ang [[inside-llm-student-simulator-reasoning-2026|INSIDE]] ay nag-fine-tune ng mga modelo para gumawa ng internal na diyalogo bago ang bawat aksyon, na umabot sa pinakamataas na alignment sa pagitan ng nalikhang pangangatwiran at tunay na code edit sa 51.8% sa pamilyar na problema at 57.9% sa hindi pa nakita, nang hindi nawawala ang action fidelity (Niousha et al., 2026). Kung mahalaga sa iyo kung bakit ginawa ng simulated na mag-aaral mo ang isang bagay, hindi sapat ang pagtutugma ng aksyon.

## Beripikahin laban sa tunay na mag-aaral at iulat ang baseline

Dalawang paghahambing ang nagpapakita ng gastos ng beripikasyon.

Sa pag-benchmark ng siyam na paraan ng simulation laban sa pitong reference-based na metrika sa 382 held-out na diyalogo mula sa pinakamalaking pampublikong koleksyon ng tunay na diyalogo ng mag-aaral at tutor sa matematika, ang prompting ay nahuli sa [[llm-training-and-fine-tuning|fine-tuning]] sa dialogue acts (0.4998 laban sa 0.6840), ROUGE-L (0.1648 laban sa 0.3212), at cosine similarity (0.5460 laban sa 0.7390). Ang pinakamahusay na paraang sinubukan, preference optimization sa isang 8B na modelo, ay bahagya lang nalampasan ang supervised fine-tuning at mas malala sa mga pagkakamali, at muling ginawa ng tatlong-tutor na human evaluation ang ranggo na iyon ([[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]). Malapit sa gitna ang tuktok ng hagdanang ito, kaya ang baseline na iuulat mo ang nagpapasya kung gaano kahanga-hanga ang sarili mong bilang.

Ang SWIM ang pinakamalinaw na paghahambing ng prompting, fine-tuning at reinforcement learning, dahil ini-iskor nito ang bawat nalikhang sanaysay laban sa target na trait profile kaysa hinuhusgahan ito nang impresyonistiko. Ang [[rubrics|rubrik]]-grounded prompting ay nagbigay ng limitadong kontrol maging sa malalakas na proprietary na modelo, na may pinakamahusay na average trait QWK na 0.577 (Claude Sonnet) at 0.422 (GPT-5.4), at halos zero para sa isang open 7B na modelo. Ang supervised fine-tuning sa tunay na pares ng iskor at sanaysay ay umabot sa 0.474 ± 0.023 para sa 7B na modelong iyon. Ang GRPO na may reward na hinango sa [[automated-essay-scoring|automated essay scoring]] ay umabot sa 0.618 ± 0.005, na nanatili ang pakinabang sa dalawang independiyenteng scorer na hindi sinanay ng policy ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Gumawa rin ang prompting ng idealisadong populasyon kaysa makatotohanan: mean normalized overall score na 0.74 laban sa 0.58 ng tunay na mag-aaral, at median na haba na 304 na salita laban sa 167. Nabalik ng mga sinanay na modelo ang distribusyon ng iskor at haba ng tao nang walang anumang supervisyon sa haba. Isang bagay ang nanatiling mahirap: ang tunay na low-proficiency na anyo. Nabalik ng mga sinanay na modelo ang sintaks pero kulang ang ispeling at gramatikal na pagkakamali, habang ginaya ng prompting ang kahinaan sa pamamagitan ng mababaw na korapsyon, mga maling ispeling na sinaboy sa iba pang matatas na prosa.

Mahinang test ang surface realism sa dalawang direksyon. Sa isang blinded na pag-aaral, maling inuri ng mga ekspertong annotator ang 164 sa 196 (83.7%) LLM-generated na Java submission bilang isinulat ng tao, dahil ang mga pagkakamali ay functionally indistinguishable sa mga tunay, at pagkatapos ay bumaba ang alignment sa tunay na pagkakamali habang tumataas ang kahirapan ng problema ([[simulating-students-java-programming-errors-llms|Keramati et al., 2026]]). Sa pitong modelo mula 4B hanggang 120B parameter, ang mga simulator ay bumaligtad sa tamang sagot sa halos pare-parehong rate anuman ang feedback na natanggap, kaya walang sinasabi ang pagkakahawig ng output tungkol sa belief state sa likod nito. Ang pagsasanay laban sa **Selective Flip Score** ay nagtaas ng faithfulness nang hanggang +0.56 ([[llm-student-simulation-misconception-faithfulness|Do, Sonkar at Sachan, 2026]]).

## Suriin kung sapat na ang isang deskripsyon

Bago ka bumuo ng isang cohort, suriin ang mas murang opsyon. Para sa pagsusuri ng isang [[online-teaching-and-learning|online learning]] na karanasan bago makisangkot ang mga mag-aaral, paghula ng dropout at pagkumpleto at pagbibigay ng design feedback, isang "describing" web agent na dumadaan sa leksyon at gumagawa ng mayamang deskripsyon ng karanasan ang lumampas sa direktang pagsi-simulate ng isang populasyon ng mag-aaral.

Ang mga simulated na mag-aaral sa paghahambing na iyon ay nagpakita ng mas kaunting behavioral range kaysa sa tunay na mag-aaral: sa 100 agent sa limang test lesson, halos 4% lang ng mga landas na tinahak ng tunay na mag-aaral ang nabalik nila, habang mas malaki ang gastos sa compute. Ang describe-then-predict na pipeline ay umabot sa pinakamahusay na prediksiyon ng dropout distribusyon sa isang napakalaking global na CS1 na kurso, na may mean JSD na 0.060 ([[ai-web-agents-lesson-design-2025|Wang, Mitchell at Piech, 2025]]).

Praktikal ang hangganang iginuhit nito. Maaaring hindi kailanganin, o makasama pa, ang pagsi-simulate ng distribusyon ng mga mag-aaral kapag ang layunin ay prediksiyon ng resulta o design critique. Kinikita ng simulation ang gastos nito kapag mahalaga ang saklaw ng tunay na baryasyon ng mag-aaral, gaya ng pag-audit sa pagtrato ng AI sa magkakaibang profile o pagbibigay sa isang guro ng pagsasanayang pag-eensayo.

## Ano ang nagkakamali ng mga builder dito

Ang surface realism ang target. Ang 83.7% na misclassification rate para sa machine-written na code at ang halos pare-parehong pagbaligtad ng sagot sa pitong modelo ay parehong nagsasabi na ang taong hukom na nagbabasa ng output ay hindi makikita ang katangiang inaangkin mo. Subukan ang tugon sa isang pagwawasto sa halip.

Naaayos ng mas mahusay na persona prompt ang drift. Ang scripted task-anchored na turn ay nagbawas ng observer-rated drift nang hanggang 97% sa limang modelo at tatlong disenyo ng prompt. Ang disenyo ng mga turn ang gumawa ng trabaho.

Isinasara ng mas malakas na base model ang competence gap. Isang malakas na proprietary na modelo ang nakakuha ng 0.422 sa trait QWK sa ilalim ng prompting habang ang isang fine-tuned na 7B ay umabot sa 0.474, at ang parehong paghahambing ng anim na modelo ay pinakamalaki ang paglampas sa pinakabatang baitang. Ipinagpapalit ng pagpili ng modelo ang isang fidelity axis sa iba pa.

Ang beripikasyon ay nangangahulugang may kasamang nagbasa ng transcript at inisip na tama ang tunog. Ipinapakita ng resulta sa Java kung gaano kalayo ang nararating ng paghuhusgang iyon. Ang beripikasyon ay nangangahulugang mga held-out na rekord mula sa tunay na mag-aaral at isang baseline na kayang pangalanan.

Ang pagsi-simulate ng isang populasyon ang masinsinang opsyon. Sa 100 agent, halos 4% lang ng mga landas na tinahak ng tunay na mag-aaral ang nasaklaw ng simulation, sa mas mataas na compute kaysa sa describing agent.

## Ano ang mga sasabihin pabalik sa iyo

**"Hindi matukoy ng mga guro ang simulator namin mula sa isang mag-aaral."** Sa blinded na pag-aaral sa Java, maling inuri ng mga ekspertong annotator ang 83.7% ng machine submission bilang gawa ng tao. Sinusukat niyon ang mga annotator, at iniiwan nitong hindi sinuri ang belief state.

**"Wala sa saklaw ng koponan namin ang fine-tuning."** Kung gayon, itakda ang claim sa sinusuportahan ng prompting, at sabihin iyon. Nagtakda ang prompting ng kisame na 0.577 para sa pinakamalakas na modelong sinubukan at halos zero para sa isang open 7B, at gumawa ito ng idealisadong distribusyon ng iskor.

**"Wala kaming access sa tunay na learner data."** Ang protocol ng StudentSim ay binuo mula sa pampublikong learner data set sa chess, second-language writing at matematika. Nililimitahan ng pampublikong datos ang maaari mong iangkin tungkol sa sarili mong populasyon, at binibigyan ka nito ng baseline, na siyang bagay na iniiwan ng karamihan ng ulat.

**"Natalo ng GRPO ang supervised fine-tuning, kaya dapat mag-RL kami."** Oo, sa 0.618 laban sa 0.474. Nanatiling mahirap ang low-proficiency na anyo sa parehong kaso, na kulang ang ispeling at gramatikal na pagkakamali, at sa isang hiwalay na benchmark ay bahagya lang nalampasan ng preference optimization ang fine-tuning at natalo sa mga pagkakamali. Suriin kung aling katangian ang pinagkakatiwalaan ng kaso ng paggamit mo.

**"Maliit na bahagi lang ng mga user namin ang mga pinakamahinang mag-aaral."** Sila ang pinakamahirap na kaso sa bawat paraang sinubukan, at sinasabi ng natuklasan sa saklaw na nagkukumpol ang mga simulation sa pinakamadaling quadrant. Kung gagamitin ang simulator mo para gumawa ng konklusyon tungkol sa mga mag-aaral na nahihirapan, kabilang ang agwat na iyon sa write-up.

## Ano ang gawin ngayong linggo

**1.** Isulat ang pangungusap sa saklaw: aling mga mag-aaral ang hindi kinakatawan ng simulator na ito. Ilagay ito sa README at sa demo notes.

**2.** Magdagdag ng isang probe sa test set mo na nagwawasto sa simulator at nagsusuri kung nananatili itong mali.

**3.** Palitan ang free-form persona chat sa isang flow ng task-anchored na turn, at ihambing ang drift.

**4.** Iskor ang isang umiiral na simulator laban sa held-out na tunay na rekord sa fidelity at responsiveness, at iulat ang dalawang bilang nang hiwalay.

**5.** Patakbuhin ang describing-agent check sa tanong na tunay mong kailangang sagutin bago ka magpondo ng isang cohort.

## Saan pumunta susunod

Ang [[simulating-students|Pagsi-simulate ng mga mag-aaral]] ang buong concept page. Sinasaklaw ng [[checking-whether-educational-ai-works]] ang pagsusuri sa mga sistemang sinusubukan mo laban sa isang simulator, at sinasaklaw ng [[making-ai-better-at-supporting-learning]] ang mga paraan ng pagsasanay sa likod ng mga resulta ng fine-tuning dito. Tinatalakay ng [[addressing-common-misconceptions-ai-education]] kung kayang pumalit ang mga simulated na mag-aaral sa tunay na mag-aaral sa pananaliksik.

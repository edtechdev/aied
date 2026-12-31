---
title: "Imprastrukturang AI ng Institusyon (Institutional AI Infrastructure)"
connected_faqs: [future-directions-aied]
created: "2026-12-14T12:55:03-05:00"
updated: "2026-12-14T12:55:03-05:00"
translation_of: "concepts/institutional-ai-infrastructure"
source_updated: "2026-12-09T18:25:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Imprastrukturang AI ng institusyon** — ang antas ng kompyutasyon, paglilingkod, pagruruta at kontrol na pinapatakbo ng isang institusyon upang magamit ang mga modelo sa pagtuturo, pananaliksik at administrasyon sa ilalim ng sarili nitong mga tuntunin. Saklaw nito ang mga GPU at cluster na nagtataglay ng mga weight, ang mga inference server na sumasagot sa mga kahilingan, ang [[llm|gateway]] na nagsusukat at nagruruta sa mga ito, ang mga model card at audit log na nagpapasuri sa buong kaayusan, ang mga data pipeline na nag-uugnay ng mga talaan ng mag-aaral sa mga modelo, at ang mga kawani na nagpapatakbo sa lahat ng ito. Hindi ito katulad na bagay ng isang [[edtech-platform|platapormang pang-edukasyon]] (ang lalagyang nakaharap sa mag-aaral) o ng [[governance|pamamahala]] (ang patakarang naghihigpit sa pareho).

## Mga Tanong na Dapat Isaalang-alang

- Saan talaga tumatakbo ang modelo sa inyong institusyon, at may makapapangalan ba ng taong kayang sumagot niyan nang walang anumang konsulta?
- Alin sa anim na hugis ng adopsyon sa ibaba ang kinabibilangan na ninyo, at alin ang inakala ninyong kinabibilangan ninyo?
- Kung ang siyamnapung porsiyento ng paggamit ay nagmumula sa sampung porsiyento ng mga user, alin ang mas makabubuti sa inyong badyet — ang per-seat na lisensya o ang metered na gateway — at alam ba ninyo kung anong hugis ang mayroon ang inyong paggamit?
- Sinasabi ng isang dokumento ng patakaran na hindi dapat lumabas ng hurisdiksyon ang mga kahilingan. Ano sa inyong stack ang nagpapatupad niyon, kaysa umaasa na lang na maaalala ito ng mga tao?
- Sino ang may pananagutan kapag mali ang isang rekomendasyon sa course articulation, at nagtatala ba ang inyong imprastruktura ng sapat upang masagot iyon sa hinaharap?
- Para sa isang paaralang primarya, ano ang nagbabago kapag maliit lamang ang modelo at tumatakbo sa loob ng gusali kaysa frontier-scale at malayo?

## Panimula

Inubos ng mga institusyon ang mga unang taon ng [[generative-ai|generative AI]] sa pagbili ng access: isang lisensya ng [[conversational-ai|chatbot]] dito, isang writing assistant doon, bawat isa may sariling mga tuntunin at sariling data path. Ang bunga ay isang portfolio na walang makapaglalarawan sa isang pangungusap, at isang hanay ng mga tanong (saan napunta ang prompt na iyon, sino ang nag-apruba sa modelong ito, magkano ang ginastos namin) na walang iisang tanggapan na kayang sagutin. Ang argumentong namamagitan sa kahulugan ang antas na ito kaysa naghahatid lamang ng mga kasangkapan ay binuo sa ilalim ng [[critiques-of-ai-in-education|Mga Kritisismo sa AI sa Edukasyon]].

Ang pagtrato sa AI bilang imprastruktura ang tugon. Nangangahulugan ito ng pinagsasaluhang antas ng paglilingkod, isang gateway na naglalapat ng mga tuntunin ng institusyon sa bawat kahilingan, at sapat na telemetry upang makita ang gastos, karga at kabiguan. Ang pahayag sa literatura ay hindi ang pagiging mas mura nito. Ito ay ang ginagawa nitong ang institusyon ang partidong nagpapasya, na ibang uri ng pahayag at mas mahirap patunayan.

Sa panig ng pagtuturo, ang institusyonal na antas ay madalas na nakikita bilang sagabal. Sa 31 pag-aaral ng mga guro ng Ingles sa unibersidad, ang mga kakulangan ng institusyon ay nagdulot ng 68 nakodigong pagtukoy sa pagkabigo sa kompetensya laban sa 51 para sa mga mag-aaral. Ang suporta ng institusyon ay may 23 pagtukoy sa kasiyahan sa kompetensya at 5 para sa kaugnayan; ang [[educational-policy-ai|patakaran]] na malabo o wala ay isa sa apat na hadlang na pinangalanan ng review, kasama ng pagsasanay na huminto sa mga tungkulin ng kasangkapan at manipis na suporta ng kapwa. Ang isang institusyong hindi pa nagpapasya ay nararanasan bilang banta sa kompetensya kaysa pinagkait na pahintulot, na siyang panig-gastos ng pahayag na ginagawang ng imprastruktura ang institusyon na partidong nagpapasya. Ang mga bilang ay nagbibigay-timbang sa atensyon sa literatura, hindi sa mga guro ([[lin-contextual-factors-language-teachers-genai-2026|Lin et al., 2026]]).

Pinalalawak din ng mga papel na nakalap dito kung ano ang maituturing na imprastruktura. Dalawa ang tungkol sa inference para sa chat at pagtuturo, isa ang tungkol sa tanggapan ng registrar, at isa ang tungkol sa mga talaan ng pagtatasa. Kapag ang course articulation, [[learning-analytics|learning analytics]] ng workload at pag-iipon ng ebidensya ay umaasa na sa mga embedding at tawag sa modelo, ang back office ay bahagi na rin ng stack kasinghalaga ng rack ng GPU. Ang argumento ay nasaanman tahimik na ipinaubaya ng isang institusyon ang isang desisyon sa isang modelo, naroon ang imprastruktura.

## Ang aktwal na pinipili mo

Anim na hugis ang inilalarawan ng larangan, hindi dalawa. Nagkakaiba sila sa kung sino ang may hawak ng datos, sino ang kayang magpalit ng modelo, at sino ang sasalo ng kabiguan.

**Libreng outsourced na mga kasangkapan.** Gumagamit ang kawani o mag-aaral ng serbisyo ng vendor nang walang bayad. Ang [[intelligent-tutoring|AI Tutor]] Pro, mula sa Contact North sa Canada, ang pinakamalinaw na kaso: libre, anonymous, walang kailangang account, may mga mode para sa talakayan, [[self-assessment|pagsusuri sa sarili]] at pagbuo ng study guide. Nasa parehong hanay ang Playlab, na nagpapahintulot sa mga edukador na gumawa ng mga app na nakaugat sa sarili nilang [[curriculum-design|kurikulum]] habang ang vendor ang nagho-host ng mga modelo. Hindi zero ang gastos kundi naipagpaliban: walang institusyonal na audit trail, walang kontrol sa quota, at mga tuntuning kayang magbago nang walang abiso. Isang lugar na mapagtatanggol para sa pilot at mahinang lugar para magpirmi.

**Mga upuan sa isang komersyal na education tenant.** Bumibili ang isang distrito o unibersidad ng ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education o katulad na tenant. Mabilis ang procurement, kasama ang SSO at admin console, at pagmamay-ari ng vendor ang pagpili ng modelo at ang retention. Nakakakuha ang institusyon ng integrasyon ng identity at nawawala ang kakayahang lumibot sa isang provider.

**Isang platapormang ikaw ang nagho-host.** Nagde-deploy ang [Amplify GenAI](/aied/resources/amplify-genai/) sa sariling AWS account ng institusyon, kaya nananatili ang mga dokumento at usapan sa imprastrukturang kontrolado ng institusyon habang ang vendor ang nagbibigay ng aplikasyon. Iniulat ng pilot ng Vanderbilt ang halos \$3 kada user kada buwan sa 1,300 user, at kalahati sa kanila ay wala pang \$1 ang gastos sa token. Binibili ng hugis na ito ang kontrol sa datos nang hindi bumibili ng mga GPU.

**Isang gateway sa ibabaw ng magkakahalong provider.** Isang pintuan sa harap ng lokal at komersyal na mga backend, kalakip ang mga quota, SSO, logging at regional routing. Binubuo ito ng Fontys sa tatlong antas; nagpapatupad ng mga variant ang [MindRouter](/aied/resources/mindrouter/) at SPIN. Ito ang hugis na gumagawa sa isang dokumento ng patakaran bilang pinapatupad na hadlang, at ang isa na nangangailangan ng platform engineer kaysa procurement officer.

**Sarili mong inference.** Mga GPU, scheduler, model server at ang mga taong nagpapatakbo sa kanila. Ang MindRouter sa University of Idaho ang reference case; ang SPIN sa Georgia Tech ang parehong taya na ginawa sa loob ng isang HPC center. Ito ang tanging hugis kung saan kayang sagutin ng institusyon ang isang subpoena, isang regulator o isang pagbabago sa presyo ng vendor nang hindi humihingi ng pahintulot.

**AI sa loob ng mga kasangkapan na pinapatakbo mo na.** Isang uri ng tanong sa Moodle, isang AI partner ng plataporma ng talakayan, isang kasangkapan sa feedback sa sanaysay. Maliit ang organisasyonal na pagsisikap at dumarating ang pagbabago kurso kada kurso, na siya rin ang hangganan nito: walang natututuhan ang sentro mula rito.

Nagkakapatong-patong ang mga hugis na ito. Kayang harapin ng isang gateway ang isang hosted platform; kayang tumawag ng hosted platform sa isang lokal na modelo; kayang maging pilot ang isang libreng kasangkapan na hindi nagbibigay-katwiran sa alinman sa mga nabanggit. Ang kapaki-pakinabang na tanong ay hindi kung alin ang pinakamahusay na hugis kundi kung anong desisyon ang tahimik na ginagawa ng bawat hugis para sa iyo.

**Ang tunay na default ng sektor ay isang upuan sa tenant ng vendor.** Hindi sinasadya ng bawat institusyon ang pagpili. Sa pag-aaral ng [[making-ai-work-for-students-ofs-2026|OfS at Advance HE (2026)]] sa 127 institusyon, natuklasan nilang karamihan ay nagbibigay ng mga kasangkapan sa pamamagitan ng umiiral nang lisensya ng Microsoft 365, kadalasan ang Copilot Chat, na pinahahalagahan dahil pinananatili ng sarado nitong kapaligiran ang datos ng institusyon sa loob ng compliance envelope. Ang mga kawani sa mga institusyong walang lisensya ay gumamit ng mas malalakas na libreng kasangkapan, kung minsan may datos ng mag-aaral, at binanggit ng mga kalahok na ang libre o murang tier ngayon ay nagiging hindi nabadyet na pagtaas ng presyo bukas.

## Ang antas ng gateway

Tatlong implementasyon ang naglalarawan ngayon sa parehong arkitektural na hakbang nang hindi karaniwang konsistente.

Hinihiwalay nina [[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts at Suilen]] sa Fontys ICT ang isang frontend na tulad ng ChatGPT na nakatali sa institusyonal na identity, isang routing core na nagpapatupad ng mga badyet at regional constraint, at isang provider layer ng lokal at komersyal na mga modelo. Makalipas ang anim na buwan at 300 user, hindi pa nalalabag ang \$500 na buwanang cap, at bawat sesyon ay nagbubukas ng model card na nagsasaad ng mga kakayahan, hosting region, gastos at mga alternatibo.

Itinutulak ng [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] ang parehong ideya tungo sa scheduling. Binibigyang-timbang ang mga kahilingan ayon sa papel ([[administrator|administrador]] 10, fakultad 5, kawani 2, mag-aaral 1) sa pamamagitan ng Weighted Deficit Round Robin, at nagdaragdag ang pagpili ng backend ng malambot na iskor para sa latency, karga at kagustuhan ng administrador. Pinapanatili ng gateway ang audit log, at nagsusukat ito ng enerhiya gayundin ng mga token.

Ginagawang tahasan ng [[rahaman-soa-on-prem-ai-gateway-2026|SPIN sa Georgia Tech]] ang paghahati sa hangganan ng API: LiteLLM at PostgreSQL sa isang CPU-only na virtual machine, vLLM at Triton sa mga GPU node sa loob ng Slurm, habang ang backend host, port at key ay nireresolba mula sa database sa oras ng kahilingan. Ang pagpapalit ng modelo ay nagiging isang update sa database na hindi nakikita ng mga client.

Nagtuturo ang mga pagkakaiba. Pinamamahalaan ng Fontys ang isang multi-provider na portfolio, pinamamahalaan ng MindRouter ang kakapusang pinagsasaluhang kapasidad, at pinamamahalaan ng SPIN ang inference sa isang batch scheduler na dinisenyong tapusin ang mga job. Nagtatagpo ang tatlo sa isang pahayag: ang API surface ang kontrata, at ang modelong nasa likod nito ay mapapalitan.

## Ang paglilingkod ay patakaran, hindi benchmark

Naabot ng [[rodenbeck-purdue-on-prem-genai-inference-2025|dalawang serbisyo ng Purdue]] ang mahigit 1000 user sa 10+ [[open-source|open source]] na modelo sa halos \$100,000 na hardware, at mga 40% ang aktibo kada buwan. Ang mahalagang desisyon ay pinanatili ng team ang Ollama kaysa vLLM sa kabila ng 4-5x na kalamangan sa throughput ng vLLM, dahil mas mahalaga ang pagsuporta sa maraming modelo kaysa hilaw na bilis para sa isang komunidad na gustong sumubok ng mga bagay.

Ibinibigay ng load test ng SPIN ang kabilang kalahati ng larawan. Laban sa isang mocked engine sa 1000 sabay-sabay na kahilingan kada segundo, naabot ng isang 8-vCPU gateway VM ang 76% ng ideal na aggregate rate, samantalang naabot ng 8-worker bare metal ang 98%. Mura ang proxy tier hanggang sa hindi na, at nasusukat ang threshold kaysa misteryoso.

Ni isa sa mga resulta ay hindi nagiging pangkalahatang tuntunin. Itinatatag nila na ang throughput, lawak ng mga modelong sinusuportahan at pagiging simple ng operasyon ay nagpapalitan, at ang pagpapalitang iyon ay dapat gawin nang sinasadya kaysa manahin mula sa default ng vendor.

## Binabago ng edge ang argumento

Inilalarawan nina [[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar at Iqbal]] ang isang alternatibo sa laki ng paaralan: isang refurbished na desktop o mini PC na may entry-level na GPU, nagho-host ng modelong nasa pagitan ng 1B at 13B parameter, sa indikatibong ilang daan hanggang ilang libong Australian dollar kada server. Ang kanilang argumentong pang-ekonomiya ay isang paaralang may 400 mag-aaral na hindi kayang sipsipin ang nagtitipon-tipong gastos sa cloud API sa mga silid-aralan. Ang kanilang katapatan ay ang pag-amin na walang komprehensibong paghahambing ng lifecycle cost, kaya ang matitipid ay isang hypothesis kaysa natuklasan.

Sa laki ng kurso, ipinapakita ng [[on-premises-rag-tutoring-business-education-2026|CourseChat]] ang parehong lohika sa ilalim ng ibang hadlang: isang 8B na production model na pinanatili kaysa mas malalaking kandidatong nabigo sa classroom latency gate. Naabot nina [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón at Iza]] ang 5-segundong median na target sa 3.57 s ngunit nabigo ito sa p95 sa 6.47 s, at iniuugnay ang mga 96% ng end-to-end na oras sa generation.

Binabago ng pagtakbo nang lokal ang tanong sa privacy mula kontraktwal tungo pisikal, at hindi nito sinasagot iyon. Ang isang lokal na deployment na may buong prompt logging ay sistema pa rin ng retention; ang nagbabago ay kung sino ang kayang pilitin na ibigay ito.

## Imprastruktura rin ang back office

Ipinapangatuwiran nina [[pardos-borchers-institutional-workflows-oecd-2026|Pardos at Borchers]] na ang mahalagang lugar ng [[ai-education|AI sa edukasyon]] ay hindi ang chat window kundi ang registrar, ang advising office at ang curriculum committee. Mga embedding ang kanilang mga halimbawa, hindi mga usapan: mga course vector na natutuhan mula sa kasaysayan ng enrollment, machine translation sa pagitan ng vector space ng dalawang institusyon, at mga tagging pipeline na nagmamapa ng open resources sa isang pamantayan.

Espisipiko ang mga bilang. Ang embedding-based transfer prediction ay nagpatunay sa 65 umiiral na articulation at pilot na ngayon sa 59 institusyon at apat na sistema ng [[higher-ed|mas mataas na edukasyon]]. Ang credit hours ay nagpaliwanag lamang ng 6% ng variance sa perceived workload, samantalang ang mga feature ng aktibidad sa LMS ay nagpaliwanag ng 36%. Ang collaborative AI tagging ay nagbawas ng oras nang mga 50% ngunit nagbaba ng accuracy nang 35%.

Ang natuklasan sa adopsyon ang dapat tandaan ng mga nagpaplano ng imprastruktura. Sa isang 2×2 na eksperimento, ang pagtatago ng mga rekomendasyong low-confidence at outlier ay nagtaas ng pagtanggap at produktibidad ng administrador, samantalang ang paghiling sa mga user na i-flag ang mga rekomendasyon ay nagbaba ng pagtanggap maliban kung ipinakita ang mga outlier. Kayang mabigo pa rin ang isang mas tumpak na recommender dahil sa paraan ng pagpapakita ng output nito, na ginagawang bahagi ng imprastruktura ang disenyo ng interface kaysa huling pahid.

## Pagtatasa bilang problema sa plumbing

Ipinapangatuwiran ng [[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] na umiiral na ang ebidensyang kailangan upang bigyang-kahulugan ang pagkatuto ngunit nagkakawatak-watak ito sa mga sistemang hindi kayang bumasa sa isa't isa. Anim na functional layer ang balangkas nito, tatlong inferential boundary na naglilimita sa kayang suportahan ng isang snapshot, at pitong governance requirement kasama ang auditability, uncertainty estimation at human override. Balangkas ito kaysa deployment, at sinasabi iyon ng mga may-akda.

Nagbibigay ang [[lata-ferpa-compliant-local-llm-autograder|LaTA]] ng mas makitid na kaso: isang lokal na reasoning model na nag-aalis ng [[privacy|FERPA]] na tanong tungkol sa pagpapadala ng gawa ng mag-aaral sa isang vendor kaysa pamahalaan ito. Magkasama nilang iminumungkahi na ang assessment infrastructure ay hindi katangian ng isang learning platform kundi hiwalay na problema na may sariling data model at sariling failure mode. Ito ang antas ng imprastruktura ng [[learning-environments-as-systems|mga kapaligiran sa pagkatuto bilang mga sistema]]: ang antas na nagpapasya kung mapapanatili man lang ang isang kasangkapan sa antas ng kurso.

## Gastos, latency at ang problema sa visibility

Ang paulit-ulit na tema sa mga implementasyon ay nagiging nakikita lamang ang gastos at latency kapag may nag-instrument sa kanila. Ang \$100,000 na hardware figure ng Purdue ay capital number na may hindi isinaad na gastos sa kawani. Ang gateway benchmark ng SPIN ay naglilimita sa proxy overhead at walang sinasabi tungkol sa end-to-end latency. Ang energy accounting ng [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] ay nag-uulat ng mga 9.4 kW normal draw laban sa 14.1 kW na naobserbahang peak at 22.1 kW na teoretikal na maximum, at ang 872,997,430 token sa loob ng 17-araw na window ay nagpapahiwatig ng \$82,843 hanggang \$251,806 na taunang matitipid laban sa mga komersyal na katumbas sa mga rate ng papel.

Nag-uulat ang mga hosted platform sa laki ng distrito ng parehong uri ng aritmetika: inaangkin ng PSD401 AI Studio ang 67 hanggang 90% na mas mababang gastos kada token kaysa mga komersyal na alternatibo. Wala sa mga bilang na ito ang maihahambing sa mga institusyon nang walang parehong denominator. Ang maihahambing ay ang gawi ng pagsukat mismo.

## May dimensyon ng katarungan ang soberanya

Kayang magruta ang isang gateway tungo sa lokal na modelong mahinang humahawak sa wika ng institusyon, at ang resultang katahimikan ay hindi neutral. Nagtatagpo dito ang argumento ng imprastruktura at ang argumento ng [[digital-divide|digital divide]]: nakakakuha ng kakayahan ang mga institusyong may cluster at kawani, at ang mga wala ay tumatanggap ng anumang iniaalok ng vendor sa anumang presyong itinakda nito. Tunay na kapaki-pakinabang at tunay na marupok ang mga libreng tier, na ginagawang desisyon tungkol sa kung aling mga institusyon ang mapaglilingkuran ang pagtrato sa kanila bilang permanenteng estratehiya.

**Namamagitan din sa kahulugan ang imprastruktura.** Tinatrato nina [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner at Brezovec (2026)]] ang generative AI bilang imprastrukturang namamagitan sa kahulugan na nagbabago ng anyo ng mga prompt, [[rubrics|rubrik]], feedback at genre tungo sa komunikasyonal na kapani-paniwalang anyo, kaya kailangang itanong ng procurement at audit kung kaninong komunikasyonal na estilo ang kinikilala ng isang sistema, anong tulong ang ginagawang normal nito, at kung mas mabilis bang lumihis ang mga inaasahan sa bilis at kinis kaysa suporta.

## Mga implikasyon sa praktika

Kayang magsimula ang mga senior administrator sa pagpapangalan sa hugis na aktwal na kinabibilangan ng bawat unit. Nagkakaiba ang anim na hugis sa kung sino ang may hawak ng datos at sino ang sasalo ng kabiguan, at karamihan sa mga institusyon ay nasa ilan nang sabay: isang tenant para sa kawani, isang libreng kasangkapan sa isang departamento, isang hosted platform sa iba. Ang isang pahinang imbentaryo ng kung ano ang ginagamit, saan napupunta ang datos at sino ang kayang magpalit ng modelo ay mas kapaki-pakinabang kaysa isang dokumento ng estratehiya na naglalarawan sa isa lamang sa kanila.

Kayang gawin ng pamunuan ng IT at silid-aklatan ang gateway bilang lugar kung saan ipinapatupad ang patakaran. Nagtatagpo ang Fontys, MindRouter at SPIN sa parehong kontrata: isang API surface, mga quota kada user, integrasyon ng identity, regional routing at model card na ipinapakita bago lumabas ang kahilingan. Magkaibang bagay ang isang tuntuning naninirahan sa isang PDF at ang isang tuntuning naninirahan sa isang router, at ang pangalawa lamang ang nananatili kapag may lumitaw na bagong modelo.

Kayang mag-instrument ng gastos ang mga kawani ng pananalapi at procurement bago pumili ng supplier. Ang per-seat na lisensya, hosted platform at metered gateway ay nagbibigay-gantimpala sa magkaibang hugis ng paggamit, at ang tanging paraan upang malaman kung alin ang mas mura ay ang sukatin ang mga token, aktibong user at peak load. Naabot ng serbisyo ng Purdue ang mga 1000 user sa halos \$100,000 na hardware; isang hosted pilot ang nag-uulat ng mga \$3 kada user kada buwan. Hindi maihahambing ang mga bilang na iyon nang walang parehong denominator.

Kayang tratuhin ng mga sentro ng pagtuturo at pagkatuto ang mga pilot sa libreng tier bilang pilot. Ang mga libreng kasangkapan ang dahilan kung bakit maraming edukador ang nakakasubok ng kahit ano, at may kasama silang walang audit trail, walang quota at mga tuntuning kayang magbago. Ang pilot na nagtagumpay ay dapat lumipat sa hugis na kayang pamahalaan ng institusyon.

Kayang magpatakbo pa rin ng lokal na modelo ang mga namumuno sa paaralang walang data center. Isang refurbished na desktop na may entry-level na GPU ang nagho-host ng maliit na modelo para sa isang gusali, at ang pakinabang sa privacy ay pisikal kaysa kontraktwal. Sistema pa rin ito ng retention, kaya nananatiling desisyon sa disenyo ang logging at access.

Kayang tumingin ng mga puno ng departamento sa kabila ng chat window. Ang articulation, workload analytics, tagging at mga talaan ng pagtatasa ang lugar kung saan naipauubaya na ng mga institusyon ang mga desisyon sa isang modelo, at kailangan ng mga sistemang iyon ng parehong pamamahala ng isang chatbot, kadalasan may mas kaunting pagsisiyasat.

## Mga karaniwang maling kuru-kuro

**"Mas mura ang on-premises."** Nawawala ang bayad sa lisensya at lumilitaw ang hardware, kuryente, pagpapalamig at kawani. Ang serbisyo ng Purdue ay nagkakahalaga ng mga \$100,000 sa hardware bago pa may bayaran upang patakbuhin ito, at ang staffing ang bahaging hindi bumababa sa laki.

**"Proxy lang ang gateway."** Nagpapasa ang proxy. Nagpapasya ang gateway kung aling modelo, aling rehiyon, aling badyet, aling user, ano ang itatala, at ano ang sasabihin sa user bago niya pindutin ang send.

**"Lokal ibig sabihin pribado."** Binabago ng lokalidad kung sino ang kayang mag-subpoena sa datos, hindi kung ito itinatago. Ang audit logging, prompt storage at access ng administrador ay mga desisyon sa disenyo, at ang isang lokal na deployment na may buong logging ay surveillance surface pa rin.

**"Bumili ng GPU ang estratehiya."** Ang kapasidad na walang scheduling, quota at suporta ay nagiging pila. Inilalarawan ng mga matagumpay na kaso ang pamamahala at operasyon nang hindi bababa sa kasing dami ng hardware.

**"Ang chatbot ang problema sa AI."** Karamihan sa institusyonal na halaga na inilarawan sa literaturang ito ay nasa articulation, workload analytics, tagging at mga talaan ng pagtatasa, kung saan walang mag-aaral na kailanman nagbubukas ng chat window.

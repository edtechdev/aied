---
title: "Ano ang Pinakamahusay na Kasanayan sa Pag-uulat at Pagbibigay-kahulugan sa Pananaliksik Tungkol sa AI sa Edukasyon?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-16T21:11:41-05:00"
connected_faqs: [checking-whether-educational-ai-works, research-gaps-aied, evaluating-ai-interventions-methods, classroom-research-ai-sotl]
weight: 65
type: faq
foundations: [limitations-in-aied-research, interpreting-and-applying-aied-research]
assessment: [assessment-validity]
ethics: [ai-use-disclosure]
research_method: [literature review]
audience: [researchers]
page_kind: [evaluation]
methods: [ai-ed-evaluation, benchmark, meta-analysis-systematic-review, research-methods-aied]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
translation_of: "faqs/reporting-interpreting-aied-research"
source_updated: "2026-12-15T08:12:36-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

May headline number ang draft mo sa abstract, at tinanong ka lang ng reviewer kung ano talaga ang ginawa ng control group. O ikaw ang reviewer, may hawak na meta-analysis na ang pooled effect ay 0.67 at ang methods section ay mahigit isang pahina at kalahati. O nagsusulat ang departamento mo ng patnubay kung paano dapat iulat ng kawani ang mga pag-aaral sa AI at gusto ng mas tiyak kaysa sa "sundin ang mga pamantayan."

Anim na pagtatanggal ang nagpapasya sa karamihan ng mga kasong ito: aling sistema ng AI ang ginamit, ano ang naka-configure itong gawin, anong pedagogical na papel ang ginampanan nito, may mga taong nagdisenyo o sumuri ba ng output nito, ano talaga ang nahuli ng outcome measure, at ano ang ginawa ng mga may-akda sa bias, gastos at limitasyon. Ang "hindi masusuri" ang tapat na hatol kapag kulang ang mga ito, at ibang hatol iyon kaysa sa "pinabulaanan."

## Ang maikling bersyon

**1.** Ilarawan ang AI bilang treatment, hindi bilang vendor. Modelo, bersyon, configuration, prompt, papel, at kung sino ang nagdisenyo o sumuri ng output.

**2.** Pangalanan ang pedagogical na rationale at ang aktibong paghahambing. Hindi metodo ang pangalan ng produkto, at hindi patas na kontrol ang business-as-usual.

**3.** Itugma ang sukatan sa claim, kasama ang kung naantala at walang tulong ang kinalabasan.

**4.** Iulat ang kawalan ng katiyakan na aktwal na mayroon ang analisis: dependent effect, between-study variance, prediction interval, laki ng subgroup, publication bias.

**5.** I-validate ang bawat automated na paghuhusga, na may pinangalanang gold standard at pinangalanang tagahusga.

**6.** Iulat ang mga kontrabalanse: governance, compute cost, sarili mong paggamit ng AI, null na resulta, at mga sipi lamang na sinuri mo.

## Ilarawan ang AI bilang treatment na kayang muling likhain ng isang tao

Ito ang pagsuring binabagsak ng karamihan ng isinumite. Ang RAISE framework (*Reporting AI Studies in Education*, Allison 2026) ay 30-item na checklist sa sampung tematikong domain, at tiyak ang diagnostic na claim nito: regular na iniiwan ng mga isinumite kung aling modelo ang ginamit, paano ito naka-configure, anong papel ang ginampanan nito, at kung may mga taong nagdisenyo o sumuri ng output nito. Naiiwan tuloy ang mga reviewer na may apat na tanong na walang sagot. Ano talaga ang ginagawa ng AI? Kailangan ba ito? Nare-replicate ba ito? Kapani-paniwala ba ang mga claim sa pagkatuto?

Tumatakbo ang RAISE mula sa edukasyonal na pagbibigay-katwiran hanggang sa API-level na spesipikasyon, [[student-ai-interaction|interaksyon ng mag-aaral at AI]], accessibility at cultural fit, mga kalahok at setting, pakikisangkot ng tao, disenyo, etika, transparency at reproducibility, hanggang sa mga limitasyon. Sinasaklaw ng katuwang nitong Ethics and Risk Matrix ang mga panganib sa [[agency|ahensya]] ng mag-aaral, [[equity-in-ai-education|patas na pagkakataon]], data [[governance|governance]] at algorithmic transparency. Nag-aalok sina [[tep-aied-model-reporting-2026|Hwang, Xie, Wah at Gašević (2026)]] ng payak na alternatibo. Pinagsasama ng TEP-AIED ang Transparency, Ethics at Pedagogy sa isang magkaugnay na istruktura, nagbibigay ng guideline table na naimapa sa pitong seksyon ng papel, at hinihiling sa mga may-akda na magdagdag ng Method subsection na pinamagatang "Transparency, Ethics, and Pedagogy Considerations." Praktikal ang dahilan nila: komprehensibo ang RAISE at masyadong detalyado para sa routine na empirikal na paggamit. Nasa ilalim ng [[ai-use-disclosure|pagbubunyag ng paggamit ng AI]] ang paghahayag at ito ang nagpapasuri sa mga claim tungkol sa [[privacy|pribasiya]] at [[ethics|etika]].

Una sa RAISE ang edukasyonal na pagbibigay-katwiran dahil hindi neutral na kasangkapan ang AI. Nakasalalay ang halaga sa pagtutugma ng problema sa pagkatuto, teoretikal na rationale, at pagmamapa mula sa layunin tungo sa outcome measure. Natuklasan ni [[oneill-presumed-effective-meta-analysis-2026|O'Neill (2026)]] na tinukoy ng lahat maliban sa dalawa sa 14 na na-audit na meta-analysis ang treatment bilang kasangkapan, [[generative-ai|ChatGPT]] o GenAI o "AI" sa pangkalahatan. Hindi [[pedagogy|pedagogy]] ang pangalan ng produkto. Ang pagturing sa pagkakalantad sa ChatGPT bilang isang karaniwang interbensyon ay katulad ng meta-analysis sa epekto ng "papel."

Ginagawa rin nina [[weidlich-chatgpt-effect-search-cause-2025|Weidlich et al. (2025)]] ang parehong argumento para sa mga primary study. Sa pag-audit sa isang subset ng mga paghahambing sa likod ng isang kilalang meta-analysis, natuklasan nilang 21% lamang ang may mahusay na tinukoy na treatment, control group at balidong sukatan ng pagkatuto. Ang iniulat na effect size (g = 0.7) ay lumampas din sa mga purpose-built na [[intelligent-tutoring|intelligent tutoring system]] (0.66), at senyales ng babala ang agwat na iyon: ang treatment na lumalampas sa purpose-built na tutoring ay malamang bunton ng magkakaibang bagay na may isang label.

Ang pagsubok ay isang tanong: makakabuo ba ang isang kompetenteng mambabasa ng interbensyon mo mula sa method section lamang at makakakuha ng parehong bagay?

## Magpasya kung ano ang lisensyado ng sukatan mo na i-claim

Sa evidentiary audit ni O'Neill ng 46 random na piniling primary study, 28 (61%) ang nagpakita ng pag-aalala sa validity. Ang dependent-variable mismatch ang pinakakaraniwan (n = 15), sinusundan ng independent-variable mismatch (n = 11), problema sa experimental design (n = 7), problema sa data extraction (n = 6), kawalan ng control group (n = 6) at nonrandom na paglalagay sa grupo (n = 6). Regular na pinagsama-sama ang multidimensional na kinalabasan na parang mapagpapalit, kung saan pinagsama sa isang numerong "academic achievement" ang marka sa pagsusulit, kalidad ng homework, [[motivation|motibasyon]], [[self-efficacy|self-efficacy]], saloobin at [[student-engagement|pakikisangkot]].

Dalawang gawi sa pag-uulat ang pumipigil doon. Sabihin kung anong construct ang sinusukat ng instrumento at na na-validate ito para sa poplasyong iyon; ipinapakita ng [[self-report-measures|mga sukat na sariling-ulat]] kung saan lumilihis ang sukat batay sa persepsiyon mula sa pag-uugali, at sinasaklaw ng [[assessment-validity|validity ng pagtatasa]] ang construct validity. Pagkatapos, iulat ang kinalabasang hindi nakasalalay sa paniniwala ng mag-aaral tungkol sa tulong. Ang agarang pagganap sa gawain sa ilalim ng tulong ay hindi [[learning-gains|nakuha sa pagkatuto]], at ang [[cognitive-offloading|cognitive offloading]] ang mekanismong pinakamalamang na naghihiwalay sa dalawa. Natuklasan ng [[verification-quality-reliance-calibration-genai-2026|2026 mini review ng 493 record at 14 priority study]] na wala sa mga ito ang sumukat sa tagumpay ng beripikasyon at sa kasunod na pasya sa pag-asa nang magkasama laban sa independiyenteng hinatulang pamantayan ng kalidad ng output, at kakaunti ang tumingin lampas sa agarang pagganap tungo sa naantalang pagpapanatili o [[transfer-of-learning|paglipat]].

Sabihin nang tahasan ang kisame sa discussion. Ang pag-aaral na sumukat ng quiz na sinagot nang bukas ang kasangkapan ay makapagsusuporta ng claim tungkol sa tinulungang pagganap. Hindi ito makapagsusuporta ng claim tungkol sa natutunan ng mga mag-aaral, at isang linya lamang ang halaga ng pangungusap na iyon.

## Iulat ang kawalan ng katiyakan na aktwal na mayroon ang analisis mo

Para sa mga synthesis, iulat ang dependent-effect handling, between-study variance, prediction interval at pagtataya sa publication bias. Hindi sasapat ang I² lamang. Natuklasan ni O'Neill na malala ang iniulat na heterogeneity saanman ibinigay ito, mula 77.2% hanggang 94.4% sa 13 meta-analysis na may 12 na mahigit 80%, at hindi kailanman nalutas: walang moderator analysis ang umabot sa minimum na laki ng subgroup na sampung pag-aaral. Itinuring ng labindalawang meta-analysis na independiyente ang dependent effect size mula sa parehong pag-aaral, na nagpapalaki sa mukhain ng ebidensya. Apat lamang ang nag-ulat ng between-study variance (τ²) at dalawa lamang ang nag-ulat ng prediction interval, at kapwa interval ay may kasamang zero. Walang wastong pagtataya sa publication bias saanman sa set.

Kailangan ng mga pigura ng heterogeneity ng nakakabit na modelo, dahil nakasalalay sa precision ang I². Nagdodokumento ang [[limitations-in-aied-research|Limitations in AIEd Research]] ng isang synthesis sa I² = 82.98% sa ilalim ng fixed-effect model at 15.75% sa ilalim ng random effects. Hindi matukoy ng mambabasang binigyan lamang ng unang numero kung gaano kapare-pareho ang pinagsamang pag-aaral. Iulat ang τ² at prediction interval kasama nito, na siyang kombensyong hinihingi rin ng [[meta-analysis-systematic-review|literatura ng review]].

Pagkatapos, bawasan ang sarili mong headline. Pinagsama ni [[bartos-ai-learning-meta-meta-analysis-2026|Bartoš et al. (2026)]] ang 1,840 effect size mula sa 67 meta-analysis at natuklasang kapag namodelo ang publication bias, bumababa ang average na epekto sa halos isang-katlo ng nailathalang median (SMD = 0.196 laban sa 0.67), na may prediction interval mula -1.521 hanggang +1.908. Sinasaklaw ng interval na iyon ang malaking pinsala hanggang malaking pakinabang para sa isang hipotetikal na bagong pag-aaral. Iyon ang pinakakapaki-pakinabang na numero sa papel at ang pinakamalamang na maalis sa abstract.

## Sabihin kung gaano kalayo umaabot ang claim

Nabibigo ang patas at saklaw sa parehong paraan: malaking epekto na mas mababa ang ibig sabihin kaysa sa hitsura nito. Walang itinakdang hangganan ng populasyon ang labing-isa sa 14 na na-audit na meta-analysis, kaya sinaklaw ng "mga mag-aaral" ang mga bata hanggang sa mga medikal na trainee. Hindi lisensyado ng isang kurso, institusyon, disiplina o bansa ang pangkalahatang claim, at bihirang mailipat ang resulta ng isang kasangkapan sa iba.

May skew din ang saklaw ayon sa edad. Natuklasan ng mapa ng [Explore the Evidence](https://compass.gse.harvard.edu/explore-the-evidence/) ng Compass Collaborative sa 1,965 open-access na papel (2022 hanggang Disyembre 2026) na 80% ay may kasamang 18 hanggang 25 taong gulang at 8.5% lamang ang may kasamang mga batang wala pang 12 taong gulang. Kaya ang isang claim tungkol sa "mga mag-aaral" ay karaniwang nakabatay sa mga sample na nasa edad unibersidad.

Tatlong paliwanag ang sumasaklaw sa karamihan ng malalaking epekto, at naiuulat ang bawat isa. Isa ang novelty. Isa pa ang dagdag na oras sa gawain. Ang pangatlo ay kondisyon ng paghahambing na nakatanggap ng business-as-usual na pagtuturo sa halip na aktibong kontrol. Iulat kung ano talaga ang ginawa ng kontrol, gaano karaming oras ang ginugol ng bawat arm, at gaano ka-novel ang kasangkapan. Sabihin din ang hangganan ng populasyon, dahil nag-iiba ang epekto sa mga grupo ng mag-aaral at ang hindi binabanggit na hangganan ang nagpapahintulot sa isang pinagsamang numero na tumayo para sa lahat ng iyon; inilalahad ng [[differential-effects-across-learner-groups|Differential Effects Across Learner Groups]] ang pagkakaiba-iba.

Ituring na gumagalaw na target ang kasangkapan. Nagbabago ang proprietary na sistema nang walang abiso, kaya nakatali ang natuklasan sa isang bersyon ng modelo, at ang [[benchmark|benchmark]] na nagpasaya sa isang release ay maaaring hindi manatili sa susunod. Kaya nabibilang ang bersyon at petsa ng pag-access sa method section, hindi lamang para sa replicability.

## I-validate ang mga automated na paghuhusga

Lalong inililipat ng [[ai-ed-evaluation|AIED evaluation]] ang pagmamarka sa mga modelo, na ginagawang bahagi ng resulta ang pamamaraan ng validation sa halip na apendiks. Iniuulat ng ulat ng Khan Academy sa metrics ng [[intelligent-tutoring|AI tutor]] nito na minamarka ng isang [[llm|LLM]] judge ang cognitive engagement, na nakalibrate laban sa mga human pedagogical expert sa F1 0.83, at na nagmula ang mga paggalaw ng metric sa mahigit 40 live na eksperimento sa limang buwan sa halip na offline evaluation ([[ai-tutoring-quality-k12-methodologies-2026|Udeshi et al. 2026]]). Ipinapakita nina [[machines-misread-pedagogical-quality|Tseng et al. (2026)]] na sistematiko sa halip na random ang hindi pagkakasundo ng tao at makina sa kalidad ng [[formative-assessment|pretest question]], at mas mahalaga ang operationalisasyon ng [[rubrics|rubrik]] kaysa sa rationale-first na [[prompt-engineering|prompting]].

Ibang bagay ang pagkakasundo sa human coder at iba ang kalidad, at target ito ng reviewer kapag iniuulat na parang kalidad. Ipinahusga ni [[agreement-not-quality-llm-coding-verification|Liu et al. (2026)]] sa isang independiyenteng eksperto ang 855 pairwise code set na blind sa pinagmulan. Umabot sa mean Jaccard na 0.30 ang pagkakasundo ng tao at LLM laban sa 0.52 ng pagkakasundo ng tao at tao, habang pinili ng blind verifier ang coding ng tao at ng makina sa hindi mapagkaibang rate (51.5% laban sa 48.5%, p = 0.537). Iulat ang target ng kalibrasyon, ang gold standard, at kung sino ang humatol sa hindi pagkakasundo. Ang tatlong item na iyon ang nagpapahintulot sa mambabasa na magpasya kung gaano kabigat ang automated na marka.

## Ihayag ang mga gastos at ang sarili mong paggamit

Natuklasan ng review ng lahat ng papel sa AIED 2025 conference ang pattern ng pag-adopt ng LLM nang walang paghahayag: karamihan ng proyekto ay gumamit ng LLM, at wala pang kaunti ang nag-ulat ng resource consumption o carbon footprint. Nagbibigay ang papel na iyon ng [[open-source|open source]] na pamamaraan na may kasangkapang panukat para sa lokal at cloud hardware, kasama ang pormula sa pagtatantya ng computational expense ng mga frontier model na hindi isiniwalat ang bilang ng parameter. Ang argumento nito ay etikal na alalahanin mismo ang hindi pag-uulat ng mga gastos na ito. Nabibilang sa parehong talata ang data governance, consent, accessibility at cultural fit (mga item ng RAISE; [[universal-design-for-learning|universal design for learning]], [[accessibility|accessibility]]). Mas buo ang pagtalakay sa [[equity-ethics-pedagogical-safety-research]].

Kailangan din ng parehong paghahayag ang sarili mong paggamit ng AI sa proseso ng pananaliksik. Ipinapakita ng [[prisma-llm-ai-assisted-systematic-reviews-2026|analisis ng PRISMA-LLM nina Zabaleta at Lin]] sa 888 papel sa review-automation kung gaano kapantay-pantay ang pag-uulat na ito. Mula 2023, 38.0% ng mga papel sa software at produkto ang walang iniulat na ebalwasyon, laban sa 9.3% ng mga papel sa LLM. Ang mean reporting richness ay 6.3 para sa mga papel sa LLM at 3.3 para sa mga papel sa software at produkto. 84.1% ng paggamit ng LLM ay umasa sa proprietary o hosted na sistema, at 4.9% lamang ang open-weight. Hinihiwalay ng balangkas nila ang implementation disclosure sa consequence-sensitive evaluation sa limang disclosure tier, na magagamit na template sa paglalarawan kung ano ang ginawa ng kasangkapan sa loob ng isang review.

Idinaragdag nina [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai at Chan (2026)]] ang larawan sa panig ng may-akda. Sa 28 postgraduate researcher, 27 ang gumamit ng GenAI sa ideation, literature review, paliwanag, data processing, programming, [[writing-education|akademikong pagsulat]], editing at pagsasalin. Iniangkop nila ang paggamit sa taya at sa mga norm ng disiplina. Ang mga patakaran ng institusyon nila ay tumutukoy sa pagtuturo at pagtatasa sa halip na sa praktika ng pananaliksik, na nag-iiwan sa pasya sa pag-uulat sa may-akda.

## Ilathala ang null, at suriin ang bawat sipi

Sinuri nina [[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] ang 30 fabricated reference sa 14 papel, kung saan tumaas ang bilang sa isang technical symposium mula 3 noong 2025 tungo sa 17 noong 2026, o 2.3% ng mga papel sa proceedings ng taong iyon. Ginagawang mura ang paggawa ng makatotohanang inimbentong sipi ng LLM-assisted drafting, kaya kailangang mangyari ang pagsuri bago ang pagsusumite sa halip na pagkatapos ng pagtanggap.

Mahalaga ang mga kontrabalanse sa audit na iyon kapag sinipi mo ito. Malumanay ang karamihan ng na-flag na reference: 229 ang ACM metadata mismatch kung saan tama ang PDF, at 188 ang balidong bibliographic variant. Ang bilang ng fabricated ay sadyang lower bound, at hindi rounding error ang malumanay na mayorya. I-verify ang bawat entry na hindi mo personal na masuri.

Ang pag-uulat ng null at negatibong natuklasan ang kabilang kalahati ng tapat na base ng ebidensya. Natuklasan ni Bartoš et al. ang malakas na ebidensya ng pinigil na null na resulta (bawat Egger test p < .0001) at matinding heterogeneity (τ = 0.869), kung saan walang outcome, field, level o AI-role subgroup ang nagpakita ng pare-parehong nakuha. Natuklasan din nila ang walang pagkakaiba sa pagitan ng mga papel na nailathala bago at pagkatapos ng Enero 2023, na nagpapahina sa claim na ang makabagong generative tool ay partikular na gumagawa ng nakuha.

## Ano ang mali ng mga mananaliksik tungkol dito

**"Ang effect size ay katangian ng modality."** Walang epekto ng [[ai-education|AI sa edukasyon]] na maiuulat. Tinukoy ng lahat maliban sa dalawa sa na-audit na meta-analysis ang treatment bilang pangalan ng kasangkapan, 21% lamang ng na-audit na paghahambing ang may tinukoy na treatment, kontrol at balidong sukatan, at ang pinagsamang g = 0.7 ay umupo sa itaas ng purpose-built intelligent tutoring sa 0.66. Nabibilang ang effect size sa isang disenyo, populasyon at okasyon ng pagsukat.

**"Ang pooled mean ang mangyayari sa mga mag-aaral ko."** Inilalarawan ng mean ang set ng mga pag-aaral, at wala rito ang nagtatakda ng anumang solong silid-aralan. Ang bias-adjusted average ay SMD = 0.196 at tumatakbo ang prediction interval nito mula -1.521 hanggang +1.908. Nasa itaas ng 80% ang iniulat na heterogeneity sa 12 sa 13 meta-analysis, at walang subgroup sa mas malaking pool ang nagpakita ng pare-parehong nakuha. Hindi makikilala mula sa alinman sa dalawang numero ang pagbabago sa antas ng mag-aaral.

**"Ang null na resulta ay nangangahulugang hindi gumagana ang kasangkapan."** Ang null ay pahayag tungkol sa isang disenyo sa isang partikular na precision, at ang kawalan ng natutukoy na epekto sa isang pag-aaral ay katotohanan tungkol sa pag-aaral na iyon. Nagmula ang bias-adjusted SMD = 0.196 sa literaturang makabuluhan ang bawat Egger test, kaya ang maipagtatanggol na pagbasa ay maliit at hindi tiyak na average. Wala ring subgroup sa outcome, field, level o AI-role sa mas malaking pool ang nagpakita ng pare-parehong nakuha. Ang naidokumentong problema sa literaturang ito ay suppression.

**"Isang pag-aaral ang magtatapos nito."** Kabaligtaran ang sinasabi ng base rate. 61% ng sinuring primary study ang may pag-aalala sa validity, hindi lisensyado ng isang kurso o institusyon ang pangkalahatang claim, at gumagalaw na target ang proprietary na sistema na nakatali sa isang bersyon ng modelo. Ang isang pag-aaral ay isang data point na may nakakabit na disenyo.

**"Ang mataas na pagkakasundo sa human coder ay nangangahulugang tama ang minamarka ng modelo."** Ang pagkakasundo ng tao at LLM ay 0.30 laban sa 0.52 ng tao at tao, at hindi naipagkaiba ng blind verifier ang dalawang set ng coding sa 51.5% laban sa 48.5%. Sinusukat ng pagkakasundo ang konsistensya sa isang coder, at hiwalay na tanong ang kalidad na nangangailangan ng gold standard at tagahusga.

## Ang mga tututol na maririnig mo

**"Gusto ng mga reviewer ng novelty, hindi detalye ng metodo."** Kabaligtaran ang takbo ng mga journal. Nagbibigay ang RAISE at TEP-AIED sa editor ng construct na maaaring hingin, at ang Method subsection ng TEP-AIED ay mababang-friction na pasukan. Ang detalye ng metodo ang nagpapalit sa papel na hindi masusuri tungo sa papel na masisipi.

**"Wala kaming espasyo."** Mga antas ng pag-uulat, hindi antas ng panganib, ang limang disclosure tier, kaya maaaring isa o dalawang pangungusap lamang ang lalim ng ebalwasyon. Kasya sa maikling talata ang bersyon, prompt at papel. Kasya sa isang pangungusap ng limitasyon ang gastos at governance.

**"Ganito ang pag-uulat ng lahat."** Sinasabi ng mga numero na ang norm ang problema: 61% ng sinuring primary study na may pag-aalala sa validity, 12 sa 13 meta-analysis na mahigit 80% heterogeneity, 38.0% ng papel sa software at produkto na walang ebalwasyon.

**"Proprietary ang kasangkapan namin, kaya hindi namin maiuulat ang modelo."** Iulat ang bersyon, petsa ng pag-access, configuration, ang mga prompt na ibinigay mo, papel at [[guardrails|guardrails]]. Kung ayaw sabihin ng vendor, nabibilang ang hadlang na iyon sa mga limitasyon bilang hangganan ng claim.

**"Masasaktan kami sa pag-uulat ng null."** Ang pinigil na null ang naidokumentong mekanismo sa likod ng SMD = 0.196 na bias-adjusted average. Ang paglalathala ng mga ito ang nagpapanatili sa pagiging mababasa ng positibong resulta mo.

## Ano ang gagawin ngayong linggo

**1.** Basahin ang abstract mo laban sa method section mo at tanggalin ang bawat claim na hindi masusuportahan ng metodo. Sapat na karaniwan ang isang pangungusap tungkol sa kisame ng sukatan.

**2.** Idagdag ang talata ng spesipikasyon: modelo, bersyon, petsa ng pag-access, configuration, prompt, papel, at kung sino ang nagdisenyo o sumuri ng output.

**3.** Hilahin ang τ², ang prediction interval at ang pagtataya sa publication bias mula sa apendiks tungo sa resulta, o sabihin nang malinaw na hindi mo kinompute ang mga ito.

**4.** Isulat ang hangganan ng populasyon at kondisyon ng kontrol sa design statement, kasama ang gaano karaming oras ang ginugol ng bawat arm.

**5.** I-verify ang bawat reference na hindi mo personal na binasa, at suriin muna ang field ng may-akda.

## Saan pumunta susunod

Sinasaklaw ng [[research-methods-aied|Research Methods in AI in Education]] ang mga pasya sa disenyo sa ilalim ng mga desisyong ito sa pag-uulat, at ang [[limitations-in-aied-research|Limitations in AIEd Research]] ang katalogo ng mga failure mode na may nakakabit na numero. Ang [[interpreting-and-applying-aied-research|Interpreting and Applying AIEd Research]] ang panig ng mambabasa sa parehong problema, ang [[does-ai-help-students-learn|ebidensya sa matatag na pagkatuto]] ang sinusubukang abutin ng karamihan ng mga sukat na ito, sinasaklaw ng [[evaluating-ai-interventions-methods]] ang mga sukatan at disenyo ng paghahambing, at ang [[checking-whether-educational-ai-works]] ang mas maikling bersyon ng tanong. Para sa mga puwang na hindi pa napupuno ng literaturang ito, tingnan ang [[research-gaps-aied]].

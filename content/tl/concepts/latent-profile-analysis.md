---
title: "Analisis ng Latent na Profile (Latent Profile Analysis)"
created: "2026-12-14T14:30:21-05:00"
updated: "2026-12-14T14:30:21-05:00"
type: concept
methods: [quantitative-research, research-methods-aied]
confidence: high
connected_concepts: [quantitative-research, mixed-methods-research, research-methods-aied, machine-learning, learning-analytics, student-modeling, educational-measurement, self-report-measures, differential-effects-across-learner-groups, technology-acceptance-model]
connected_articles: [ai-attitude-latent-profiles-career-development-2026, wu-psychological-adaptation-ai-japanese-learning-2026, liang-ai-learning-motivation-sdt-2026, trust-in-ai-psychological-profiles-ml-2026, teachers-ai-belief-profiles-talis-2024-2026]
translation_of: "concepts/latent-profile-analysis"
source_updated: "2026-12-11T09:20:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Ang analisis ng latent na profile (LPA)** — isang pamamaraang nakasentro sa tao na nagsasaayos ng isang sample tungo sa mga hindi namamasdang subgroup (mga profile) kapag inilalarawan ang bawat kaso ng ilang baryabol nang sabay. Ito ang miyembrong may tuloy-tuloy na indicator ng pamilyang mixture-modeling; ang kapatid nitong **latent class analysis (LCA)** ay inilalapat ang parehong lohika sa mga categorical na indicator. Iba ang tanong na itinatanong ng dalawa kaysa sa mga [[quantitative-research|nakasentro sa variable]] na modelong nangingibabaw sa pananaliksik sa AI sa edukasyon. Sa halip na gaano kalaki ang hinuhulaan ng X sa Y sa average, tinatanong nila kung ilang iba't ibang uri ng mag-aaral, [[teacher-role|guro]], o manager ang nagtatago sa loob ng average na iyon. Ipinapakita ng pamamaraan na ibang-iba ang dating ng isang kasangkapang AI sa mga subgroup: limang ethical-awareness profile sa mga Ghanaian na [[undergraduate-education|undergraduate]], anim na readiness typology sa mga Ukrainian education manager, apat na [[generative-ai|generative-AI]]-acceptance profile sa mga Taiwanese pre-service teacher.

## Mga Tanong na Dapat Isaalang-alang

- Iniulat ng isang pag-aaral na ang average na kaginhawahan ng mga mag-aaral sa AI ay 3.8 sa 5. Ano ang maaaring itinatago ng average na iyon kung ang isang grupo ay masigasig at ang isa ay tahimik na lumalaban?
- Nagmomodelo ang LPA ng tuloy-tuloy na iskor; nagmomodelo ang LCA ng mga kategorya. Kung ikinokodigo mo ang mga tugon sa interbyu bilang "binabanggit ang [[cognitive-offloading|labis na pag-asa]]: oo/hindi," alin ang kailangan mo?
- Iniulat ng isang five-profile solution ang entropy na 0.816; ang four-profile na karibal nito ay may iskor na 0.929 ngunit hindi gaanong mayaman ang paglalarawan sa datos. Alin ang ipapalathala mo?
- Deskriptibo ang mga profile, hindi kausal. Kung ang isang "Resistant Skeptics" na profile ay nagpapakita ng mataas na ease of use ngunit mababang intention to adopt, ano ang sinusuportahan niyon, at ano ang hindi?

## Panimula

Karamihan ng ebidensya sa AI sa edukasyon ay variable-centered: tinataya nito ang mga average na ugnayan, at ipinapalagay ng mga average ang homogeneity. Ang mga pamamaraang nakasentro sa tao ay ginagawang unit ng analisis ang tao at tinatanong kung ilang natatanging configuration ng mga katangian ang umiiral sa sample. Kasama ang LPA sa pamilyang iyon, at ang kapakinabangan nito rito ay ginagawang masusukat na natuklasan ang dibersidad ng mag-aaral mula sa retorikal na claim: kapag ang mga ethical-awareness profile ay sumasaklaw mula 26.1 percent tungo sa 4.5 percent sa kabila ng komportableng sample mean, hindi na kagustuhan sa disenyo ang differentiation.

## Ano ang ginagawa ng pamamaraan, at kailan ito ang tamang kasangkapan

Ipinapalagay ng LPA na ang sample ay hinango mula sa isang mixture ng mga subgroup, bawat isa ay may sariling mean at variance sa mga indicator. Ang mananaliksik ang nagbibigay ng mga indicator at ng bilang ng grupo; tinataya ng algorithm ang probabilidad ng pagiging miyembro ng bawat kaso at nagtatalaga ayon sa pinakamataas na probabilidad, na ibinabalik ang mean profile kada grupo, isang sukat kada profile, at isang buod kung gaano kalinaw naghihiwalay ang mga kaso. Ang kung aling miyembro ng pamilya ang gagamitin ay sumusunod sa mga indicator, hindi sa tanong ng pananaliksik:

- **LCA — categorical na indicator.** Ginawang indicator variable ng mga kasamahan ni Becker ang mga naka-code na kategorya ng tugon mula sa bukas na sagot ng 1,189 na physics student at pinanatili ang dalawang klase: Pragmatic Users (70 percent) at Skeptical Non-Users (30 percent); dahil binibilang na "walang endorsement" ang isang hindi nabanggit na paksa, itinampok ng mga may-akda ang zero-inflation sa analysis dataframe.
- **LPA — tuloy-tuloy na indicator** gaya ng scale score at construct mean. Nag-profile ang mga kasamahan ni Chen ng 128 Taiwanese pre-service teacher sa limang [[technology-acceptance-model|TAM]]/UTAUT2 construct; nag-profile ang mga kasamahan ni Acquah ng 509 Ghanaian undergraduate sa tatlong ethical-awareness dimension; nag-profile ang mga kasamahan ni Schweder ng 2,464 na mag-aaral sa [[motivation|motibasyonal]] need satisfaction.
- **Latent (profile) transition analysis** — pinapalawak ang pamilya sa paglipas ng panahon, tinataya ang mga profile kada wave at ang probabilidad ng paglipat sa pagitan nila. Sinubaybayan ng mga kasamahan ni Liang ang AI learning motivation ng 2,086 na mag-aaral sa loob ng isang taon; sinundan ni [[wu-psychological-adaptation-ai-japanese-learning-2026|Wu (2026)]] ang 457 na mag-aaral ng wikang Hapon sa tatlong wave, at lumiit ang maladaptive profile mula 26.48 tungo sa 17.74 percent.

Tinutupad ng ordinaryong clustering ([[machine-learning|k-means]] at hierarchical) ang parehong intensyong nakasentro sa tao ngunit hinahati ang mga kaso ayon sa geometric na distansya kaysa sa pagtaya ng probabilidad na modelo. Gamitin ang LPA o LCA kapag ang tanong ay tungkol sa mga subgroup — kung kathang-isip ba ang "ang mag-aaral" sa antas ng aggregation ng iyong sample, at kung nagkakaiba ba ang mga subgroup sa hugis pati sa antas. Huwag itong gamitin kapag kailangan mo ng average treatment effect: ang isang five-profile solution sa loob ng isang [[rct|randomized trial]] ng isang [[intelligent-tutoring|adaptive tutor]] ay humula ng mga pagkakaiba sa posttest (partial η² = .27) ngunit walang natuklasang condition × profile interaction (ps ≥ .198).

## Paano ito ginagamit ng pananaliksik

Tatlong gamit ang paulit-ulit na lumilitaw.

- **Pagtatatag ng heterogeneity bago magdisenyo para rito.** Ginamit ng sarbey ng mga kasamahan ni Kremen sa 395 Ukrainian education manager ang person-centered na LCA upang ipakita na kathang-isip ang "ang manager": anim na typology ang mula sa Competency-constrained (25.6 percent, willing ngunit walang kasanayan) hanggang sa Barrier-free skeptics (pinakamataas ang readiness ngunit 74 percent ang AI distrust), at binasa ito ng mga may-akda bilang mandato para sa differentiated training.

- **Cross-system alignment bilang stability check.** Pinanatili nina [[teachers-ai-belief-profiles-talis-2024-2026|Fang and Jin (2026)]] ang apat na belief profile mula sa 40,680 na guro sa 49 na education system (Indifferent 6.13% hanggang Measured Endorsement 56.29%), at iniwan ng pagpapalit ng alignment reference ang classification agreement sa 99.62% — samantalang inayos ng utility ang mga profile nang magkapareho sa lahat ng 49 system at hindi nagawa ng risk.
- **Pagbawi sa mga subgroup na itinatago ng aggregate.** Pinanatili ng mga kasamahan ni Acquah ang limang ethical-awareness profile mula Comprehensive Very High (26.1 percent) hanggang Low Ethical Awareness (4.5 percent, beneficence 2.06), isang saklaw mula sa bahagyang mahigit sangkapat ng sample hanggang sa kulang sa ikadalawampu nito. Natuklasan ng mga kasamahan ni Chen na ang Resistant Skeptics ay nag-ulat ng mataas na perceived ease of use ngunit napakababang behavioral intention — ang pinakamalinaw na demonstrasyon na hindi nakikita ng mean-level na modelo ang paradox ng ease-of-use/intention.
- **Pag-profile ng calibration kaysa sa antas.** Inilapat ng pag-aaral sa AI-literacy ng guro ang LPA sa pagkakasundo ng [[self-report-measures|self-report]] at mga obhetibong sukat, na nagbunga ng anim na profile: overestimation, underestimation, alignment, at isang low/low na grupo na nakakumpol sa mga gurong walang naunang karanasan sa [[ai-literacy|literasiya sa AI]]. Dito, inilalarawan ng mga profile ang isang padron sa mga instrumento, hindi isang band ng iskor.

Pagkatapos, nagsisilbing independent variable ang mga profile: hinubog ng disiplina ang pagiging miyembro sa mga pre-service teacher (Cramér's V = 0.532, nakakumpol ang mga STEM student sa Technology Pioneers), at hinulaan ng pagiging miyembro ang mas huling [[self-efficacy|self-efficacy]], burnout, at [[anxiety-and-stress|pagkabalisa sa AI]] sa ibang bahagi ng literatura.

## Pagpili ng bilang ng mga profile

Walang iisang statistic ang pumipili ng solusyon; ang retention ay isang paghuhusgang ginagawa mula sa ilang criterion nang sabay.

- **Information criteria (BIC, AIC).** Karaniwang mas mabuti ang mas mababa, ngunit ang monotonic na pagbaba ay senyales ng problema kaysa ng panalo. Sa pag-aaral sa Ukrainian manager, monotonikong bumaba ang BIC sa saklaw ng dalawa hanggang anim na klase na walang malinaw na minimum, at tinawag ng mga may-akda na exploratory ang kanilang six-class solution batay sa ebidensyang iyon.
- **Entropy.** Isang buod ng katiyakan sa klasipikasyon, at mas malapit sa 1 ang ibig sabihin ay mas malinaw ang pagtatalaga. Iniulat ng mga kasamahan ni Chen ang 0.985 para sa apat na profile; iniulat ng mga kasamahan ni Acquah ang 0.816 para sa limang profile laban sa 0.929 para sa apat, at sila mismo ang nagmungkahi ng pag-consolidate tungo sa mas matatag na grouping.
- **[[explainable-ai|Interpretability]] at laki ng profile.** Pinanatili ng trust-in-AI profiling study ang tatlong cluster kahit ginusto ng Calinski–Harabasz index ang dalawa, dahil interpretable ang tatlo, at itinala nitong ang silhouette coefficient na 0.288 ay senyales ng mahina o borderline na paghihiwalay. Nagbabala ang mga kasamahan ni Chen na maaaring hindi matatag ang kanilang pinakamaliit na profile (14.06 percent ng 128 kaso), at ang pinakamaliit na profile sa pag-aaral sa Ghana ay may 23 mag-aaral lamang, na iminumungkahi ng mga may-akda nitong pagsamahin.
- **Stability sa ilalim ng resampling.** Ang bootstrap stability ang tapat na pagsusuri kung mauulit ba ang mga profile sa isang bagong sample: ang mean adjusted Rand index ay 0.385 para sa Ukrainian six-class solution ngunit 0.989 sa 100 random initialization sa trust-in-AI study — parehong nominal na disenyo, magkaibang-magkaiba ang bigat ng ebidensya.
- **Bootstrap likelihood ratio tests (BLRT)** at ang Lo–Mendell–Rubin test ay karaniwang kasama ng BIC at entropy sa mas malawak na literatura sa mixture-modeling, ngunit bihirang iniulat ang mga ito sa mga profile study na sinuri rito. Kung ang isang pahina ay nag-uulat lamang ng BIC at entropy, ituring na provisional ang bilang ng klase.
- Sinusukat ng entropy kung gaano kalinaw inaayos ng isang solusyon ang mga kaso, hindi kung gaano karami ang naipapaliwanag nito. Ang isang latent profile analysis sa pakikibahagi ng 412 mag-aaral sa unibersidad sa [[generative-ai|generative AI]] ay mas malinaw na nagklasipika sa antas ng facet kaysa sa antas ng trait — entropy .983 laban sa .891 — at nagbalik ng parehong tatlong profile na may magkaibang bahagi, gayunman walang malinaw na incremental predictive validity na iniulat ang mga may-akda para sa anumang engagement outcome. Inilalagay nila ang halaga ng mas pinong solusyon sa differentiation at paglalarawan ng profile kaysa sa prediksyon. Magkaibang tagumpay ang pagpapatalas ng pagtatalaga at ang pagpapabuti ng prediksyon, at ang pangalawa lamang ang nagbibigay-katwiran sa pagpili ng mas mayamang modelo kapag ang kinalabasan ang layunin ng analisis ([[xia-personality-profiles-ai-engagement-2026|Xia et al., 2026]]).

- **Ang likelihood-ratio check na iniiwan ng karamihan sa mga profile study.** Pinanatili nina [[ai-attitude-latent-profiles-career-development-2026|Song et al. (2026)]] ang apat na profile (entropy 0.824) mula sa 379 business student at iniulat ang desisyon ng Lo–Mendell–Rubin: makabuluhan sa apat (p = 0.035) at hindi makabuluhan sa lima (p = 0.376).
- **Retention na ipinagtatanggol gamit ang karibal na solusyon at isang likelihood-ratio test.** Iniulat nina [[suria-martinez-academic-self-efficacy-motor-disabilities-2026|Suriá-Martínez et al. (2026)]] na ang four-profile solution ay bahagyang mas umaangkop sa 102 mag-aaral ngunit hindi makabuluhang bumuti at nag-iwan ng pinakamaliit na klase sa 12.7 percent, kaya pinanatili nila ang tatlong profile (entropy .89) kaysa sa numerikong mas umaangkop na modelo. Dahil iniuulat ang natatalong solusyon at kung ano ang nagdiskuwalipika rito, nagiging paghuhusgang kayang suriin ng mambabasa ang napanatiling bilang ng klase, at ang sadyang ginawang 12-item AI-use measure ng pag-aaral — balidado sa hiwalay na sample ng 85 na tinatawag ng mga may-akda na preliminary — ang nagmamarka sa kabilang hangganan ng ebidensya nito.
- **Kayang ipagtanggol ang isang constrained na modelo sa pamamagitan ng muling pag-fit nito nang mas malaya.** Iniulat ng mga kasamahan ni López-Costa ang mga BLRT p-value na nakapirmi sa parehong lower bound para sa magkatabing solusyon, kaya hindi kayang ihiwalay ng test ang limang profile sa anim ([[lopez-costa-teacher-ai-data-literacy-profiles-2026|López-Costa, Donate-Beby & Amo-Filvà, 2026]]). Nagmula ang kanilang five-profile solution sa paghahambing ng zero-covariance specification (entropy 0.914) laban sa isang mas malayang tumugma nang mas mahusay (BIC −1409.15 laban sa −1305.93) ngunit nag-iwan ng walong guro sa pinakamaliit na klase. Nagkasundo ang modal assignments nang 83.06% (adjusted Rand index 0.554), kaya nanatiling provisional ang dalawang peripheral na profile kaysa maging matatag na type.

Iulat ang mga paghahambing, hindi lamang ang panalo: ang isang pahinang nagsasabing "pinanatili namin ang limang profile" nang walang karibal na solusyon, mga halaga ng entropy, at laki ng pinakamaliit na profile ay walang binibigay na paraan sa mga mambabasa upang hatulan ang pagpili.

## Pagbasa at pag-uulat ng mga resulta, at saan nagkakamali

Basahin ang isang profile sa hugis nito pati sa antas nito. Sa pag-aaral sa Ghana, nagkakaiba ang mga profile sa configuration ng autonomy, beneficence, at fairness — ang pinakamalaki ay pinapares ang matinding autonomy endorsement sa mas mababang beneficence — kaya kayang tumayo ng dalawang profile sa magkatulad na pangkalahatang antas at humingi pa rin ng magkaibang pagtuturo.

Apat na pag-iingat, bawat isa ay nakasaad sa mga pinagmulang pahina:

1. **Deskriptibo ang mga profile.** Sinasabi nila kung sino ang nasa sample, hindi kung bakit, at hindi kayang ipakita ng cross-sectional na disenyo ang stability o paggalaw (ang pre-service teacher, Ghana, at physics na pag-aaral). Tanging ang longitudinal na analisis — isang taong transition study at ang tatlong wave ni Wu — ang sumusuporta sa mga claim tungkol sa paggalaw, at kahit doon, asosasyon ang paggalaw, hindi intervention effect.
2. **Tinataya ang pagiging miyembro, hindi namamasdan.** Itinatalaga ang mga kaso ayon sa pinakamataas na posterior probability, kaya may tunay na uncertainty ang klasipikasyon ng mga indibidwal na malapit sa hangganan; ang mababang entropy at mahinang silhouette value ay nangangahulugang dapat basahin ang mga hangganan bilang malambot.
3. **Tinutukoy ng pagpili ng indicator ang sagot.** Ganap na nakadepende ang mga profile sa kung aling baryabol ang pumapasok sa modelo, kaya ang heterogeneity na hindi kailanman sinukat ng pag-aaral ay heterogeneity na hindi nito kayang matagpuan — kasarian lamang sa mga background ang kinolekta ng pag-aaral sa Ghana at dahil dito ay hindi nito masasabi kung ano ang humuhula sa pagiging miyembro.
4. **Ang natuklasang heterogeneity ay hindi natuklasang causation.** Ang null na profile × condition sa tutor trial ang paalala: ang pag-profile ng isang kinalabasan sa loob ng isang trial ay hindi moderation test ng treatment.

## Mga implikasyon para sa AI sa edukasyon

1. **Sukatin ang heterogeneity bago magrekomenda ng interbensyon.** Paulit-ulit na inilalagay ng mga profile ang sangkapat o higit pa ng isang sample sa ibaba ng headline average; idisenyo para sa mga profile na umiiral kaysa para sa mean.
2. **Piliin ang person-centered na pamamaraan kapag differentiation ang deliverable.** Kapwa inilalahad ng pag-aaral sa pre-service teacher at sa manager ang paglipat na iyon bilang kanilang metodolohikal na kontribusyon, dahil hindi kayang ihayag ng average predictor ang mga configuration na nagbibigay-katwiran sa differentiated support.
3. **Iulat nang buo ang ebidensya sa retention.** Ilathala ang mga paghahambing ng BIC/AIC, entropy, laki ng profile, at isang stability check, at sabihin nang tahasan kapag exploratory ang isang bilang ng klase.
4. **Tratuhin ang mga profile bilang diagnostic, hindi label.** Ang profile ay isang research construct na may tinatayang hangganan, kaya taglay ng isang kasangkapang nagtatalaga ng mga indibidwal sa pinangalanang kategorya ang pag-iingat ng anumang instrumento sa [[educational-measurement|pagsukat]] — at ang [[differential-effects-across-learner-groups|magkakaibang epekto sa mga pangkat ng mag-aaral]] ay karapat-dapat sa pagsusuring ibinibigay sa anumang subgroup analysis.

## Mga karaniwang maling kuru-kuro

- **"Nakatutuklas ang latent profile analysis ng mga grupong umiiral."** Ginagawang masusukat na natuklasan ng LPA ang dibersidad ng mag-aaral mula sa retorikal na claim, at ang mga profile ay isang **modelo ng isang continuum na hinati sa piniling mga hangganan**, hindi mga natural na uri. Desisyong analitiko ang bilang ng mga profile.
- **"Anuman sa pamilya ng latent variable ay ayos lang."** Ang kung alin ang gagamitin ay **sumusunod sa mga indicator**: **LCA para sa categorical na indicator**, LPA para sa tuloy-tuloy. Ang pagpili ng pamamaraan muna at ng mga indicator pagkatapos ay ginagawang artifact ng pagpili ang resulta.
- **"Naihahambing ang mga profile sa mga pag-aaral."** Nag-profile ang mga kasamahan ni Chen ng **128 Taiwanese pre-service teacher** sa limang [[technology-acceptance-model|TAM]]/UTAUT2 construct, samantalang nag-profile ang mga kasamahan ni Acquah ng **509 Ghanaian undergraduate**. Ang magkaibang indicator sa magkaibang populasyon ay hindi nagbubunga ng commensurable na label ng profile.

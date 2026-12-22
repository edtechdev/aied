---
title: "Pagsusuri ng Sensor at Gaze (Sensor and Gaze Analytics)"
created: "2026-12-14T08:09:57-05:00"
updated: "2026-12-14T08:09:57-05:00"
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
translation_of: "concepts/sensor-and-gaze-analytics"
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Sensor and Gaze Analytics (Pagsusuri ng Sensor at Gaze)** — ang paggamit ng eye tracking, electroencephalography, electrodermal activity, heart-rate variability, at postura mula sa camera upang mahinuha ang mga kalagayan ng mag-aaral gaya ng atensyon, pakikisangkot, kognitibong karga, at affect. Sa [[ai-education|AI sa edukasyon]], nangangako ang mga signal na ito ng tuloy-tuloy at di-berbal na pananaw sa pagkatuto na hindi kayang ibigay ng mga quiz at self-report. Nasa sentro din sila ng pinakamahirap na problema sa inference ng larangan: nagre-record ang sensor ng katawan, hindi ng isip, at bawat pag-aangkin tungkol sa iniisip o nararamdaman ng mag-aaral ay interpretasyong nakaipatong sa recording na iyon ([[kim-ai-embodied-learning-review-2026|Kim and Han, 2026]]).

## Mga Tanong na Dapat Isaalang-alang

- Kayang ipakita ng isang webcam na nanatili sa loob ng video player ang iyong mga mata sa buong lektura. Ibig bang sabihin nito na nakikinig ka?
- Kung kayang tayahin ng isang tutor ang iyong kognitibong karga sa real time, dapat ba nitong kumilos ayon sa tantiya nang hindi ka muna tinatanong?
- Maaaring umalis ang tingin ng isang mag-aaral sa screen dahil sa tic, kapansanan sa paningin, o kultural na pamantayan. Ano ang ibig sabihin ng "mababang atensyon" na flag para sa mag-aaral na iyon?
- Dapat bang payagan ang isang unibersidad na mangolekta ng datos ng utak at puso para sa pagpapabuti ng kurso, at ano ang kakailanganin ng tunay na pahintulot?
- Ang figure na "75% na katumpakan ng pakikisangkot" ay parang tiyak. Aling antas ng pakikisangkot ang aktwal na naabot ng sensor, at alin ang napalampas?
- Binabasa na ngayon ng proctoring ang postura at paggalaw ng ulo. Saan ang linya sa pagitan ng pagtukoy ng maling gawain at paghatol sa isang katawan?

## Panimula

Inilalarawan ng sensor at gaze analytics ang isang pamilya ng mga pamamaraang nagbabago ng pisikal na pagsukat sa mag-aaral tungo sa mga hinuha pang-edukasyon. Kabilang sa mga pagsukat ang kung saan nagpapahinga ang mga mata at gaano katagal, ang elektrikal na aktibidad ng anit, mga tugon ng sweat gland, ang beat-to-beat na variation sa tibok ng puso, at ang posisyon at galaw ng ulo at katawan. Kabilang sa mga hinuha ang atensyon, pakikisangkot, kognitibong karga, pagkalito, stress, at, sa mga setting ng pagtatasa, hinala. Ang pokus ay ang layer ng pagsukat: para sa mas malawak na programa at mga pag-aangkin nito, tingnan ang [[affective-computing|affective computing]]; para sa kung paano dapat kumilos ang tutor sa isang hinuha kapag mayroon na ito, tingnan ang [[affective-tutoring|affective tutoring]].

Ang halina ay prangka. Ang [[self-report-measures|mga self-report]] ay retrospektibo at magaspang, at sinasample ng mga quiz ang pagkatuto sa iilang sandali. Tuloy-tuloy na tumatakbo ang mga sensor at maliit ang kailangang malay na pagsisikap ng mag-aaral. Dahil dito naging sentro ang sensing sa [[learning-analytics|learning analytics]] at [[student-modeling|student modeling]], at nagbunga ito ng malaking literatura kung saan teknikal na kahanga-hanga ang sensing at manipis ang interpretasyon.

Isang [[meta-analysis-systematic-review|systematic review]] ng 23 pag-aaral na nagpapares ng AI sa [[embodied-learning|embodied learning]] ang nagbibigay-kongkreto sa kawalan ng balanse. Ang analysis at evaluation ay 40.0% ng mga na-code na papel ng AI, at ang recognition at detection ay 22.5%, habang ang feedback at coaching ay 15.0%. Ang mga papel na sensing ay 62.5% ng mga role tag laban sa 35.0% para sa mga participatory ([[kim-ai-embodied-learning-review-2026|Kim and Han, 2026]]). Mas mahusay ang larangan sa panonood ng mga mag-aaral kaysa sa pagbabago ng susunod na mangyayari.

## Ano ang aktwal na sinusukat ng bawat signal

**Gaze at fixation.** Iniulat ng mga eye tracker kung saan nakaturo ang mata, gaano katagal itong nananatili, kung kailan ito nag-saccade, at gaano kalawak itong nagkakalat. Ang mga sistemang nakabatay sa screen gaya ng WebGazer ay nagtatantiya ng gaze mula sa webcam, habang direktang sinusubaybayan ng mga salamin ang mata. Ginagawang dalawang dami ng TutorLoop ang gaze: atensyon bilang porsyento ng mga gaze point sa loob ng content area, at workload bilang gaze entropy, sa pangangatwirang sinusubaybayan ng nakakalat na gaze ang kognitibong karga ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ang Ollie, isang gaze-informed na katulong para sa mga bata, sa halip ay nagtatakda ng mga area of interest sa isang larawan at nagti-trigger ng narasyon kapag tumingin ang bata sa isa ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Electroencephalography.** Nagre-record ang EEG ng mga pagbabago sa boltahe sa buong anit sa mataas na temporal na resolusyon. Ito lamang ang signal sa pamilyang ito na direktang umaabot sa aktibidad ng cortex, kaya ito ang umaakit sa pananaliksik sa pagtatasa. Gumagamit ang mga praktikal na sistemang pang-edukasyon ng dry electrode at kakaunting channel: kumuha ang E3Sense ng apat na dry EEG channel sa 125 Hz at sinuri ang dalawang frontal ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Kabaligtaran ang ginagawa ng research-grade na rig: gumamit ang Kosmyna et al. (2025) ng 32-channel EEG upang ihambing ang mga mag-aaral na nagsusulat gamit ang [[llm|LLM]], isang search engine, o walang kasangkapan, at natagpuan ang pinakamahinang neural connectivity sa LLM group ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna et al., 2025]]). Ang pag-aaral ding iyon ang pinakamalinaw na babala tungkol sa single-channel na ebidensya, dahil ang sentral na pag-aangkin nito ay nakasalalay sa opsyonal na crossover session na dinaluhan lamang ng 18 sa 54 kalahok.

**fNIRS hyperscanning.** Ang pag-record ng dalawang mag-aaral nang sabay ay sumusukat ng interbrain synchrony, hindi ng isang utak: natuklasan ni [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong et al. (2026)]] na itinaas ng mga [[rubrics|exemplar]] na iniuukol sa tao ang premotor synchrony at pagiging kakaiba ng ideya, ibinaba ito ng atribusyong AI, at wala sa mga behavioral na pakinabang ang nanatili pagkatapos ng withdrawal.

**Electrodermal activity.** Sinusukat ng EDA ang conductance ng sweat gland, isang index ng sympathetic arousal. Tumutugon ito sa stress, pagsisikap, at tindi ng emosyon, at hindi nito kayang makilala ang mga ito sa isa't isa. Lumilitaw ang parehong konstrukto sa mga wristband at sa mga electrode sa noo na pinaglalayo ng ilang sentimetro ng frame ng eye tracker ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

**Heart rate at heart-rate variability.** Sinusubaybayan ng heart rate ang arousal, at ang variability sa pagitan ng mga tibok ay nag-index ng autonomic recovery. Sa isang pag-aaral na tumagal ng isang taon sa 458 mag-aaral na may suot na Oura ring, ang wikang emotional exhaustion ay nakaugnay sa mas mababang sleep efficiency at mas mababang heart-rate variability ([[affective-text-wearable-student-health|Affective Text and Wearable Sensing, 2026]]). Wala sa dalawang sukat ang tumutukoy ng sanhi.

**Postura at galaw na nakabatay sa camera.** Kayang kumuha ng isang proctoring system ng labimpitong body landmark bawat frame at makakuha ng posture deviation, trend ng paggalaw ng ulo, at galaw ng upper body ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Sinusukat nito ang galaw. Ang tawagin itong kahina-hinalang pag-uugali ay isang hiwalay at walang suportang hakbang.

Magkaiba ang mga signal na ito sa sampling rate, ingay, at pasanin sa instrumentasyon. Inihanay ng E3Sense ang labindalawang EEG, anim na eye, at tatlong EDA window sa isang pinagsasaluhang 120-segundong representasyon na may 166 na dimensyon ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Nagpatakbo ang EduGage ng pitong uri ng device nang sabay at naghinuha na ang magaan na kombinasyon ang nagdala ng karamihan ng magagamit na signal ([[engagement-assessment-video|Leng et al., 2026]]).

## Para saan ginagamit ang mga signal

**Deteksyon ng pakikisangkot sa [[video-education|video learning]].** Hiniling ng E3Sense sa 30 mag-aaral sa unibersidad na i-rate ang limang segment bawat video, na nagbunga ng 450 rating. Naabot ng fused model ang 75.0% balanced within-one-level accuracy laban sa 63.0% mode baseline sa held-out na kalahok ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Nag-ulat ang EduGage ng MAE na 0.81 at 83.75% within-one accuracy sa 16 kalahok at 715 probe window ([[engagement-assessment-video|Leng et al., 2026]]). Tinatrato ng dalawa ang tantiya bilang approximate.

**Tantiyang atensyon sa mga silid-aralan.** Isang [[multimodal|multimodal transformer]] ang nagpares ng facial image sa wearable signal sa DIPSER, isang naturalistikong dataset ng 57 subject, at naabot ang MAE na 0.283. Katamtaman lamang ang kalamangan nito sa visual-only baseline, at naghihinuha ang mga may-akda na ang facial feature ang pangunahing pinagmumulan ng impormasyon ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]).

**Kognitibong karga at timing ng feedback.** Ginamit ng TutorLoop ang gaze-derived na atensyon at workload upang pumili sa apat na [[feedback|uri ng feedback]] gamit ang [[reinforcement-learning|reinforcement learning]] agent. Sa 187 kalahok, mas madalang kumilos ang buong sistema kaysa sa mga baseline ngunit pinabuti ang atensyon at ibinaba ang workload ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Proctoring at integridad.** Nag-uulat ang pose-based proctoring ng halos perpektong pagganap sa sarili nitong labeled scenario set: 99.56% accuracy at AUC na 0.9957 ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Binabago ng wearable AI ang parehong problema mula sa kabilang panig. Inaalis ng smart glasses ang gaze drop at posture shift na pinagkakatiwalaan ng invigilation, isang kondisyong tinatawag nina Corbin at mga kasamahan na dual transparency ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Affect at [[well-being|kagalingan]].** Ang mga physiological signal na nakolekta sa mga exam ay humula ng mga kategorya ng marka, na may random forest na umabot sa mean na 0.96 sa 30 replicate ([[physiological-signals-exam-outcomes-ml|Yamazaki and Rimal, 2026]]). Ang nangungunang predictor ay electrodermal activity, paggalaw ng accelerometer, at temperatura ng balat. Arousal at galaw iyon, hindi pag-unawa.

**Pananaliksik sa pagtatasa.** Sinubok ang EEG bilang direktang sukat ng familiarity at ng mental representation. Parehong promising at parehong exploratory ang dalawang linya, na tatalakayin ng susunod na seksyon.

## Ang agwat sa inference

Ang bawat gamit sa itaas ay nakasalalay sa isang tanikala: isang pisikal o behavioral na pangyayari, isang feature na kinwenta mula rito, isang modelong sinanay sa mga label, at isang pag-aangkin tungkol sa kalagayang pangkaisipan. Bawat kawing ay tumatagas.

Ang label ang kadalasang pinakamahinang kawing. Hinula ng E3Sense ang sariling rating ng mga mag-aaral sa segment, at 63% ng mga rating na iyon ay nasa dalawang antas na engaged. Kayang makakuha ng magandang iskor ang isang modelo sa pamamagitan ng pag-aaral sa distribusyon kaysa sa kalagayan. Nang idagdag ng mga mananaliksik ang sariling depinisyon ng mga mag-aaral sa pakikisangkot, tumaas ang accuracy mula 64.6% tungo sa 71.5%, na nagmumungkahing bahagyang magkaiba ang sinusukat ng mga label at ng mga signal ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]).

Kayang palakihin ng [[assessment-validity|balidasyon]] ang modelo. Isang benchmark ng labinlimang modelo para sa EEG-based na hula ng familiarity ang umabot sa 0.9853 F1 sa ilalim ng stratified cross-validation. Ang trial-independent Group K-Fold, na gumagalang sa temporal na estruktura, ay nagbaba sa peak tungo sa 0.6038 F1 laban sa 25% chance level ([[eeg-familiarity-automated-assessment-2026|Nanayakkara and Halloluwa, 2026]]). Ang unang numero ay naglalarawan ng leakage; ang pangalawa ay naglalarawan ng pagkatuto.

**Systematic ang inflation, hindi pagkakamali ng isang lab.** Ang muling pagpapatakbo ng 14 dataset sa ilalim ng isang person-independent protocol ay nagbaba sa iniulat na accuracy ng larangan pabalik sa chance. Sa China EEG dataset, ang 87.6% AUC mula sa orihinal na user-dependent na evaluation ay naging 59.1% nang hindi na nakita ang mga test learner, at walang modality — EEG, facial video, eye tracking o physiological signal — ang lumampas nang malaki sa chance ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi et al., 2027]]). Tumugma o nalampasan ng mas simpleng classifier ang deep at federated na modelo, na siyang itsura ng manipis na signal. Ang mind wandering ang test case; ang protocol ang argumento, dahil bawat pag-aangkin na nagbabasa ang sensor ng kalagayang pangkaisipan ay pag-aangkin tungkol sa generalization sa mag-aaral na hindi pa nakita ng modelo.

Ang neural correlate ay hindi iskor. Ang mga rekonstruktibong imahe mula sa EEG ay nagkorelasyon sa pagganap sa test sa R² = 0.79 sa 55 participant-video observation. Mas mataas din ang semantic similarity ng mga aytem na nasagot nang tama kaysa sa mali. Gayunman, isang kalahok ang gumawa ng mataas na kalidad na rekonstruksyon at sumagot nang mali, kaya hindi mababasa ang kalidad ng rekonstruksyon bilang kawastuhan ([[seeing-cognitive-representations-eeg-reconstruction|Su et al., 2026]]).

Ang atensyon ay hindi pagkatuto. Sa TutorLoop, ang atensyon ay nagkorelasyon sa pagkatuto sa r = 0.017, habang ang workload ay negatibong nagkorelasyon sa r = -0.168 ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ang sistemang nagmaksima sa signal ng atensyon ay nag-optimize sana ng halos ingay.

Kayang baligtarin din ng signal ang konstrukto. Sa 37 na na-record na nursing [[simulation|simulation]], negatibong nagkorelasyon ang smile detector sa [[empathy|empatiya]] na ni-rate ng observer (r = −0.322) habang ang physical-contact detection ay sumang-ayon sa apat na sukat ng observer sa 0.46 hanggang 0.54; binabasa ng mga observer ang ngiti sa isang pasyenteng dumaranas ng sakit bilang incongruity, at binabasa ng modelo ang facial action ([[nissan-nursing-empathy-computer-vision-2026|Nissan et al., 2026]]).

Kayang i-record ng sensor ang co-presence kung saan inaangkin ng pag-aaral ang interaksyon: natuklasan ni [[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] na ang pose-based detector ay umabot lamang sa 55% recall, na nahuli ang 11 sa 20 event na tinukoy ng human coder sa interaksyon ng [[teacher-role|guro]]–mag-aaral sa grupo. Naroroon ang guro sa loob ng boundary ng grupo sa 49.2% ng na-code na segment habang tumitingin ang mga mag-aaral sa guro sa 25.4% lamang, at walang audio feature na nagbago sa alinmang paghahambing, kaya nairehistro ng pipeline ang spatial na co-presence kaysa sa tuluy-tuloy na interaksyon.

Ang physiological profile ay hindi diagnosis. Hinuhula ng mga modelo ng exam stress ang isang kategorya ng marka mula sa arousal at galaw, at iginiit ng mga may-akda na kabilang ang output sa tabi ng personal na kalagayan at konteksto ng mental health kaysa sa isang desisyong may mataas na pusta ([[physiological-signals-exam-outcomes-ml|Yamazaki and Rimal, 2026]]).

Sa huli, ang koleksyon ay hindi integrasyon. Natuklasan nina Kim at Han na karamihan ng multimodal na pag-aaral ay nagtipon ng mga stream nang paralelo, isa ang nag-align ng facial affect, gaze at face detection pagkatapos ng pangyayari, at walang nagsama ng mga input nito nang live habang ginagamit ng mag-aaral ang sistema ([[kim-ai-embodied-learning-review-2026|Kim and Han, 2026]]). Ang isang pahina ng naka-synchronize na channel ay maaaring magmukhang modelo ng mag-aaral kapag recording lamang ito.

## Etika ng pagsesensor sa mga mag-aaral

**Pinapahina ng institusyonal na kapangyarihan ang pahintulot.** Ang mag-aaral na kailangang pumasok sa klase o kumuha ng exam ay hindi malayang makakatanggi sa isang camera o wearable. Maaaring hindi rin boluntaryong ibigay ang mga demograpikong katangian: ang gender, edad, at etnisidad na label ng DIPSER ay hininuha mula sa imagery ng computer-vision model kaysa ibinigay ng mga kalahok ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Ang paghinuha kung sino ang isang tao, upang subukin kung patas ang pagtrato ng modelo sa kanya, ay profiling na kilos mismo.

**Ang biometric data ay hindi ordinaryong analytics data.** Ang EEG, EDA, at heart-rate variability ay katabi ng kalusugan at, sa maraming hurisdiksyon, special-category data. Kayang ihayag ng mga ito ang tulog, stress, at medikal na kondisyon na lampas sa kailangan ng isang kurso. Ang gaze-informed na sistema para sa mga bata ay umani ng [[privacy|privacy]] na pagtutol mula sa isang magulang kahit sa maliit na pilot ([[gaze-informed-ai-children|Wu et al., 2026]]).

**Ang function creep ang normal na landas.** Nagiging risk flagging ang wellbeing monitoring, at nagiging ebidensya sa pagmamarka ang risk flagging. Ipinapakita nina Corbin at mga kasamahan ang bersyon ng drift na ito sa pagtatasa: kapag nabigo ang pisikal na pagbubukod, lumilipat ang inspeksyon mula sa artifact tungo sa katawan, at kailangang patunayan ng mga mag-aaral na corrective ang kanilang salamin at therapeutic ang kanilang device ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al., 2026]]).

**Nagkukumpol ang pagkabigo sa katarungan sa mga katawang naiiba.** Nakasalalay ang face-based attention estimation sa kulay ng balat, eyewear, at ilaw. Pinaparusahan ng gaze-based attention ang mga mag-aaral na umiiwas sa eye contact, kabilang ang ilang autistic at [[neurodiversity|neurodivergent na mag-aaral]]. Naka-flag ang pose-based proctoring ng mga tic, stimming, at kultural na pamantayan sa galaw. Hindi sinusubok ng pag-aaral sa proctoring kung tumutugma ang na-flag na postura sa maling gawain, o kung patas na tinatrato ng detector ang [[inclusive-learning|mga mag-aaral na may kapansanan]] o mga kultural na pagkakaiba sa gaze ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]). Ang regulasyon ay hindi lunas dito; paraan ito ng paglalaba ng error tungo sa isang tuntunin.

**Kailangan ng pag-aangkin sa katarungan ng ebidensya sa antas ng subject.** Ang gender-targeted regularizer ay nagbawas ng validation MAE gap mula 0.02 tungo sa 0.005, at pagkatapos ay pinataas ang gap at ang worst-group error sa held-out na subject ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Ang pag-uulat ng isang split bilang patunay ng katarungan ay pagkabigo sa disenyo na may [[equity-in-ai-education|pagkakapantay]] na gastos.

**Kayang idisenyo ang privacy.** Pinatakbo ng TutorLoop ang WebGazer client-side kaya hindi kailanman umalis sa browser ang hilaw na gaze ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ipinapakita ng pagpiling iyon na ang bahagi ng gastos ay arkitektural kaysa likas. Ang mas mahirap na tanong ay kung dapat bang umiral ang inference.

## Mga Karaniwang Maling Akala

**"Sinasabi sa iyo ng eye tracking kung saan ang atensyon."** Sinasabi nito kung saan nakaturo ang mga mata. Kayang manatili ng gaze sa isang slide habang iniisip ng mag-aaral ang ibang bagay, at kayang umalis ito sa screen dahil sa mga dahilang walang kaugnayan sa atensyon. Ang sukat ng atensyon ng TutorLoop ay nagkorelasyon sa pagkatuto sa r = 0.017, na malapit sa walang ugnayan ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**"Ang physiological signal ay direktang readout ng kalagayang pangkaisipan."** Ini-index ng EDA ang sympathetic arousal, at ini-index ng heart-rate variability ang autonomic recovery. Wala sa kanila ang nakikilala ang stress sa pagsisikap sa excitement. Ang modelong humuhula ng exam grade mula sa EDA, galaw, at temperatura ng balat ay natutunan ang arousal signature ng katawan, hindi ang pag-unawa ng mag-aaral ([[physiological-signals-exam-outcomes-ml|Yamazaki and Rimal, 2026]]).

**"Ang mataas na classification accuracy ay nangangahulugang natukoy ng sistema ang kalagayan."** Nakasalalay ang accuracy sa mga label, sa split, at sa base rate. Bumaba ang EEG familiarity prediction mula 0.9853 tungo sa 0.6038 F1 nang gumalang ang balidasyon sa boundary ng trial ([[eeg-familiarity-automated-assessment-2026|Nanayakkara and Halloluwa, 2026]]). Ang 99.56% ng proctoring ay naglalarawan ng pasadyang labeled scenario set, hindi ng live na eksaminasyon ([[arif-automated-online-proctoring-yolov11-2026|Arif et al., 2026]]).

**"Isang bagay lang ang pakikisangkot, kaya kayang katawanin ito ng isang iskor."** Tatlong hiblang mayroon ang konstrukto, at ang sensor ay kadalasang umaabot sa una. Natuklasan ng E3Sense na iba't ibang proporsyon ng cognitive, behavioral at emotional na tagapagpahiwatig ang ginamit ng mga mag-aaral upang ilarawan ito, at binago ng mga depinisyong iyon ang prediksyon ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan et al., 2026]]). Itinatago ng isang numero kung aling layer ang sinukat.

**"Kung patas ang modelo sa validation split, patas ito sa silid-aralan."** Ang regularizer na nagpantay ng validation error sa mga gender group ay nagpalala sa held-out gap ([[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]). Ang katarungan ay katangian ng deployment, hindi ng checkpoint.

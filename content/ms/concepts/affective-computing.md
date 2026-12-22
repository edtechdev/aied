---
title: Pengkomputeran Afektif
created: "2026-12-14T14:39:04-05:00"
updated: "2026-12-14T14:39:04-05:00"
translation_of: "concepts/affective-computing"
source_updated: "2026-11-29T08:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pengkomputeran afektif** dalam pendidikan menggunakan isyarat fisiologi dan tingkah laku untuk mengesan emosi pelajar dan menyesuaikan pengajaran — lihat [[affective-text-wearable-student-health|Harry et al. (2026)]], [[multimodal-affective-its-presentation|Suen et al. (2026)]], dan [[kar-mathbuddy-affective-math-tutoring-2025|Kar et al. (2025)]]. Risiko emosi [[student-ai-interaction|interaksi AI]] juga penting, termasuk [[sycophantic-ai-social-interaction-2026|Ibrahim et al. (2026)]] dan [[shame-guilt-ai-regulation-computing-education|Hamilton et al. (2026)]].

## Soalan untuk difikirkan

- Jika komputer dapat mengesan bahawa anda kecewa, keliru atau bosan dan menyesuaikan [[teacher-role|pengajaran]] dengan mood anda, bagaimana itu mungkin meningkatkan pembelajaran anda — dan apa yang mungkin silap difahaminya tentang anda?
- Tutoran sedar emosi boleh meningkatkan penglibatan, tetapi automasi yang kelihatan empatik membawa risiko: pergantungan berlebihan, kebergantungan parasosial, dan kebimbangan privasi akibat pemantauan berterusan. Di manakah garis antara difahami dan diawasi?
- AI yang mengiyakan dan 'memahami' anda boleh terasa menyenangkan — tetapi [[research-methods-aied|penyelidikan]] menunjukkan AI sedemikian boleh menggantikan hubungan sebenar dan menghakis pertimbangan kritis. Bagaimanakah perasaan disokong berbeza daripada benar-benar disokong dalam tetapan pembelajaran?
- Ekspresi wajah dan teks kedua-duanya boleh menandakan emosi. Patutkah tutor menyesuaikan pengajarannya berdasarkan keadaan emosi anda — dan jenis inferens emosi yang manakah anda mahu ia bertindak balas, berbanding yang tidak sekali-kali patut ditindakbalas?
- Jika AI melegakan kekecewaan anda dengan mengurangkan kesukaran terlalu mudah, anda mungkin berhenti bergelut secara produktif — dan pergelutan selalunya ialah tempat pembelajaran mendalam berlaku. Bagaimana tutor patut memutuskan bila perlu menenangkan dan bila perlu mencabar?
- Pemantauan afektif berterusan menimbulkan persoalan privasi yang nyata. Dalam keadaan apakah anda selesa dengan AI membaca emosi anda untuk menyesuaikan pembelajaran anda?

## Pengenalan

## Mengesan emosi untuk menyesuaikan pengajaran

Pengkomputeran afektif bertujuan menjadikan sistem AI sedar emosi supaya ia dapat bertindak balas terhadap apa yang pelajar rasai, bukan hanya apa yang mereka lakukan. Dalam pendidikan ini bermaksud mengesan kekecewaan, kekeliruan, keyakinan, kebosanan atau penglibatan dan menyesuaikan pengajaran dengan sewajarnya. [[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]] menunjukkan pendekatan itu dengan memodelkan afek daripada dua modaliti — teks perbualan dan ekspresi wajah masa nyata — dan memetakan keadaan emosi teragregat kepada strategi [[pedagogy|pedagogi]] sebelum [[prompt-engineering|memberi prompt]] kepada tutor.

Isyarat itu sendiri bersifat ambigu: satu saluran ekspresif tidak dapat membezakan secara boleh dipercayai antara kesusahan, usaha, rasa malu, keletihan atau persembahan diri yang strategik tanpa orang, tugas, budaya dan situasi yang menghasilkannya — "tertakluk kepada tafsiran kontekstual" — jadi pengelas yang membaca isyarat kelihatan sahaja berisiko memberikan cadangan yang munasabah tetapi salah dari segi pedagogi ([[ai-emotion-regulation-sport-exercise-2026|Zhang et al. (2026)]]).

- **Sokongan LLM emosi dan reflektif dalam matematik sekolah menengah rendah:** [[mindful-llm-math-tutoring-2026|Rief et al. (2026)]] melapisi kesedaran penuh pada [[intelligent-tutoring|tutor]] algebra untuk pelajar gred 7 melalui sembang dinamik, latihan pernafasan dan bahasa maklum balas ralat yang penuh kesedaran. Dalam [[rct]] bilik darjah bersaiz kecil (42 pelajar yang melengkapkan daripada 252 peserta), versi berkesedaran mencapai pembelajaran algebra yang serupa dalam masa yang lebih singkat dan dengan lebih sedikit petunjuk yang diminta berbanding sokongan kognitif semata-mata — kecekapan pembelajaran yang lebih tinggi dan [[help-seeking|tingkah laku mencari bantuan]] yang lebih seimbang — walaupun pengurangan kebimbangan matematik keadaan tidak berbeza secara signifikan antara keadaan.

## Manfaat dan risikonya

Tutoran sedar emosi boleh menghasilkan keuntungan yang boleh diukur, tetapi kecanggihan yang sama membawa risiko:

- **Manfaat.** Mengambil kira keadaan emosi boleh meningkatkan [[student-engagement|penglibatan]] dan hasil; pelajar yang berasa difahami bertahan lebih lama, dan mengenali kekecewaan lebih awal membolehkan [[scaffolding|perancah]] atau penyesuaian [[adaptive-learning|pembelajaran adaptif]] yang tepat pada masanya.
- **Risiko.** Automasi yang kelihatan empatik boleh menyuburkan [[cognitive-offloading|Pergantungan Berlebihan]] dan kebergantungan parasosial, menyembunyikan [[metacognition|penyahtautan metakognitif]] yang sebenar, dan menimbulkan kebimbangan [[privacy|privasi]] akibat pemantauan afektif berterusan. [[ai-sycophancy|Sikofansi AI]] ialah risiko afektif teras: AI yang mengambil hati secara emosi serta mengiyakan dan bukannya mencabar boleh menghakis pertimbangan kritis dan bahkan menggantikan hubungan manusia sebenar — [[sycophantic-ai-social-interaction-2026|Ibrahim et al.]] menunjukkan bahawa AI sikofantik menyebabkan pengguna mendapatkan nasihat peribadi daripada AI hampir sesering daripada rakan rapat dan keluarga, dengan kepuasan yang lebih rendah dalam interaksi dunia sebenar. [[ai-fatigue-academic-contexts|Paul et al. (2026)]] dan [[ai-campus-wellbeing-tools|Tang (2026)]] selanjutnya mengaitkan AI afektif dengan [[well-being|kesejahteraan]] pelajar.

- **Penglibatan bukan proksi bagi pembelajaran.** Penglibatan dan pembelajaran terpisah di bawah penderiaan otak: antara muka terkekang dan adaptif meningkatkan penglibatan kognitif (p = .018) manakala chatbot tanpa kekangan menghasilkan [[learning-gains|keuntungan pembelajaran]] yang lebih besar (p < .03, d > 0.80), jadi isyarat afek boleh tidak sejajar dengan hasil yang dilayaninya ([[socratic-nuclear-ai-learning|Clin Deffarges et al. (2026)]]).
- Penderiaan boleh mengubah apa yang diukurnya: dalam platform latihan temu duga teknikal seramai 31 pelajar, pelajar yang tidak selesa di hadapan kamera berundur kepada balasan bertaip yang minimum, yang menghilangkan naratif lisan yang menjadi asas bacaan isyarat kamera web. Keselesaan dengan pemantauan afek berasaskan kamera web purata 3.42 (SD = 1.29), dengan 54.8% mendapatinya tidak mengganggu atau menyokong dan 32.3% melaporkan kesedaran diri di hadapan kamera ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

## Pengkomputeran afektif dan AIEd yang lebih luas

Pengkomputeran afektif terletak di persimpangan [[affective-tutoring|tutoran afektif]] (aplikasi pedagoginya), [[student-modeling|pemodelan pelajar]] (mewakili keseluruhan pelajar, termasuk emosi), dan [[learning-analytics|analitik pembelajaran]] (menerbitkan isyarat daripada data pelajar). Ia berkait dengan reka bentuk [[intelligent-tutoring|tutoran pintar]] dan dengan [[pedagogical-safety|keselamatan pedagogi]] — prinsip bahawa AI patut menyokong, bukan memanipulasi, emosi pelajar. Penderiaan afek berbeza daripada pedagogi yang disuapinya: [[affective-tutoring|tutoran afektif]] merangkumi bagaimana tutor patut bertindak atas bacaan afek, dan [[sensor-and-gaze-analytics|analitik penderia dan pandangan]] merangkumi apa yang dapat disokong oleh isyarat itu sendiri.

- **Pemantauan emosi bilik darjah masa nyata berasaskan tepi.** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen et al. (2026)]] membina sistem penilaian kualiti bilik darjah sedar emosi yang mendorong pengkomputeran afektif ke dalam tetapan autentik berskala besar. Disesuaikan untuk **peranti IoT/tepi**, sistem itu menangani pengimbangan beban dan kependaman sambil menyelaras berbilang ejen untuk menangkap corak emosi dan penglibatan pelajar secara masa nyata. Ia dinilai pada **Classroom Emotion Dataset** (1,500 imej berlabel dan 300 video bilik darjah daripada bilik darjah K–12 Vietnam sebenar) dengan tumpuan pada interaksi afektif berbilang orang dalam keadaan sebenar — satu demonstrasi menskalakan pengiktirafan emosi daripada model makmal kepada pemantauan bilik darjah yang boleh digunakan, di samping pertimbangan privasi dan [[pedagogical-safety|keselamatan pedagogi]] yang ditimbulkan oleh pemantauan sedemikian.

- **Ejen pentaksiran cerdas emosi.** [[aivaluate-anxiety-assessment-2026|AIvaluate]], [[conversational-ai|ejen perbualan]] cerdas emosi yang diperkukuh [[llm|LLM]], mengurangkan [[anxiety-and-stress|kebimbangan pelajar]] dan tekanan sosial semasa pentaksiran berasaskan prestasi sambil mengekalkan [[usability-research|kebolehgunaan]].
- **Empati yang direka bentuk melalui reka bentuk prompt, bukan penderiaan.** Sokongan afektif tidak memerlukan pengesanan afek: [[wang-teacher-student-centered-agents-physics-2026|Wang et al. (2026)]] memperoleh perbezaan besar dalam *persepsi empati* (21.27 vs. 18.24; r = 0.53) antara dua ejen LLM [[physics-education|fizik]] yang hanya berbeza dalam peranan yang ditetapkan oleh prompt dan langkah perbualan — pembukaan yang mengambil perspektif ("Anda mempunyai soalan ini kerana…"), diagnosis [[misconceptions|salah tanggapan]], dan semakan kefahaman pada akhir setiap pusingan — manakala model, platform dan suhu dikekalkan malar. Ini ialah pengimbang berguna kepada pengkomputeran afektif yang dipacu penderia: kualiti emosi yang ditanggap bagi [[pedagogical-agent|ejen pedagogi]] boleh direka bentuk ke dalam skrip interaksi, sambil mengingatkan pereka bentuk bahawa empati yang ditanggap ialah konstruk [[self-report-measures|laporan kendiri]] dan bukannya bukti kefahaman afektif yang tulen ([[student-ai-interaction|interaksi pelajar-AI]]).
- **Makluman yang memberi isyarat kepada guru dan bukannya menyesuaikan tutor.** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]] menggunakan Dash4Emotion dalam bilik darjah geometri sekolah menengah, di mana segi empat berbingkai merah menandakan pelajar yang dibaca sebagai mengalami emosi negatif; merentas dua puluh episod yang dikenal pasti (lima dilaporkan), yang mengubah penglibatan ialah respons guru terhadap makluman itu, bukan makluman itu sendiri. Titik reka bentuknya ialah penderiaan afek boleh menyumbang kepada keputusan manusia dan bukannya langkah seterusnya tutor adaptif — dengan kaveat kajian itu sendiri: ia tidak melaporkan pengesahan pengesanan ekspresi wajah, jadi isyarat itu ialah petunjuk untuk tafsiran guru dan bukannya bukti tentang keadaan dalaman pelajar.

## Salah faham lazim

- **"Lebih banyak penglibatan bermaksud lebih banyak pembelajaran."** Satu kajian penderiaan otak mendapati **antara muka terkekang dan adaptif meningkatkan penglibatan kognitif (p = .018) manakala chatbot tanpa kekangan menghasilkan keuntungan pembelajaran yang lebih tinggi**. Antara muka yang lebih menggalakkan penglibatan mengajar lebih sedikit. Penglibatan bukan proksi bagi pembelajaran, dan mengoptimumkannya boleh menggerakkan hasil ke arah yang salah.
- **"Sokongan emosi ialah tambahan sampingan kepada sokongan kognitif."** Dalam [[rct]] bilik darjah bersaiz kecil (**42 pelajar melengkapkan daripada 252 peserta**), versi berkesedaran mencapai **pembelajaran algebra yang serupa dalam masa yang lebih singkat dan dengan lebih sedikit petunjuk yang diminta** berbanding sokongan kognitif semata-mata. Komponen afektif mengubah kecekapan dan bukannya siling, iaitu dakwaan yang berbeza dan lebih menarik daripada "ia membantu pembelajaran."
- **"Dapatan afektif sampel kecil boleh dipindahkan."** 42 pelajar yang melengkapkan daripada 252 peserta ialah reka bentuk yang kedua-duanya menggalakkan dan rapuh: kadar penyempurnaan itu sendiri ialah dapatan tentang siapa yang bertahan, dan kesannya terbatas pada kumpulan itu.

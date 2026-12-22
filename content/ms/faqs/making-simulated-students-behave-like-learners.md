---
title: "Bagaimanakah Kita Membuat Pelajar Simulasi Berkelakuan Seperti Pelajar Sebenar?"
created: "2026-12-02T18:35:50-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/making-simulated-students-behave-like-learners"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Pernahkah anda mencuba membiarkan AI memainkan peranan sebagai pelajar supaya anda boleh berlatih mengajar satu pelajaran atau mencuba [[intelligent-tutoring|tutor AI]] yang sedang anda bangunkan?

Memang menyenangkan, bukan? Pelajar itu hadir, menjawab semua soalan anda, memberi perhatian kepada [[feedback|maklum balas anda]] dan, selepas satu petunjuk yang amat baik, berkata sesuatu seperti "Oh, saya faham apa yang saya lakukan salah. Terima kasih kerana menjelaskannya!"

Betapa kerapkah itu berlaku dalam kelas anda?

Inilah sesuatu yang lain untuk dicuba. Berikan pelajar satu petunjuk yang sama sekali tidak berkaitan dengan kesilapan yang mereka lakukan. Betapa kerapkah anda mendapat respons yang sama?

## Versi ringkas

**Ketahui kesilapan manakah yang tidak pernah dilakukan oleh pelajar simulasi anda, kesilapan manakah yang mereka lakukan terlalu kerap dan apa yang diperlukan untuk membuat mereka mengubah fikiran.**

Pensyarah yang berlatih cara bertindak balas terhadap kesukaran tertentu mungkin hanya memerlukan satu kes yang munasabah. Seseorang yang menguji tutor AI memerlukan pelbagai kes, terutamanya kes di mana tutor mungkin memburukkan keadaan. Menganggarkan betapa kerap sesuatu kesukaran akan berlaku dalam kelas anda sendiri memerlukan bukti daripada pelajar dalam kelas itu.

## Pelajar manakah yang tiada?

Dalam [[llm-student-simulation-teacher-insights|temu bual dengan 12 guru]] yang mentutor [[simulating-students|pelajar simulasi]], guru menyebut bahasa yang kompleks, perhatian yang luar biasa, sedikit emosi dan lonjakan pemahaman yang tiba-tiba tanpa penjelasan. Simulasi itu hanya mewakili satu daripada empat corak interaksi bilik darjah yang dikenal pasti oleh penyelidik.

Dalam [[llm-simulating-student-scientific-thinking-2026|satu lagi kajian yang menggunakan 49 pelajaran sains]], model amat sukar menghasilkan idea yang sesuai untuk pelajar lebih muda. Minta guru sekolah rendah membandingkan soalan yang ditanya oleh simulator dengan soalan yang benar-benar didengar oleh guru.

Anda boleh mendapatkan keputusan yang mengejutkan realistiknya dan masih menghadapi masalah ini. Dalam [[simulating-students-java-programming-errors-llms|kajian tentang pengaturcaraan Java]], penyemak menyalah anggap 164 daripada 196 penyerahan yang dijana AI sebagai hasil kerja manusia. Kesepadanan antara kesilapan simulasi dan kesilapan sebenar menurun apabila masalah menjadi lebih sukar. Adakah anda mahu menguji tutor penyahpepijat anda terutamanya pada masalah yang paling mudah ditemuinya?

## Bagaimana anda membuat model yang tahu jawapannya bertindak seperti seseorang yang tidak tahu?

Mula dengan apa yang pelajar *boleh* lakukan. "Pelajar matematik yang bergelut" membiarkan banyak perkara kepada imaginasi. Cuba "Boleh membandingkan dua pecahan dengan penyebut yang sama. Apabila pengangkanya sama, menggunakan penyebut yang lebih besar untuk memilih pecahan yang lebih besar. Pernah menggunakan jalur pecahan tetapi belum membuat kaitan."

Kini berikan pelajar satu masalah yang tidak anda sertakan dalam penerangan. Susuli dengan satu masalah di mana pendekatan biasa mereka benar-benar berkesan. Bolehkah pelajar itu menjawabnya dengan betul? Simulator yang menggunakan kesilapan yang sama pada semuanya adalah sama bermasalahnya dengan simulator yang menjawab semuanya dengan betul.

Pembangun telah mencuba beberapa pendekatan.

- [[simulating-students-diverse-cognitive-levels-2025|Wu dan rakan sekerja]] menggunakan [[knowledge-graph|graf pengetahuan]] untuk menetapkan apa yang diketahui oleh pelajar yang berbeza. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] cuba memodelkan bagaimana pengetahuan itu berubah semasa sesuatu aktiviti.
- [[simulating-novice-students-machine-unlearning-2026|Song dan rakan sekerja]] bereksperimen dengan menindas pengetahuan terpilih dalam model dan kemudian membiarkannya mempelajarinya semula. Mengurangkan kekerapan model mendapat soalan betul tidak menentukan sama ada ia melakukan kesilapan yang sama seperti pelajar peringkat permulaan.
- [[llm-educational-simulation-adhd|Kajian tentang profil ADHD simulasi]] mendapati tingkah laku yang lebih konsisten apabila interaksi disusun di sekitar tugas dan giliran tertentu. Gambaran yang konsisten masih boleh menjadi stereotaip. Libatkan pelajar yang anda cuba layani dalam menilai aktiviti sebenar itu.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] menyediakan lebih 34,000 perbualan guru-pelajar yang dijana. Cuba tukar peranan biasa. Biarkan pelajar menyampuk, bertanya soalan yang tidak dijangka atau mencadangkan kaedah yang tidak dijangka oleh guru. Jika setiap perbualan bermula dan berakhir mengikut syarat guru, banyak situasi pengajaran tidak pernah diuji.

## Cuba ini pada alat AI anda sendiri

Inilah aktiviti untuk bengkel fakulti atau untuk pasukan yang membangunkan tutor. Berikan kepada orang atau program yang memainkan peranan tutor hanya masalah dan respons pelajar. Simpan penerangan tentang pemikiran pelajar di pihak simulator.

> Manakah lebih besar, 1/6 atau 1/8?
>
> Pelajar memilih 1/8 kerana 8 lebih besar daripada 6.

Simpan titik itu dalam interaksi dan cuba empat sambungan berbeza. Gunakan sesi berasingan supaya satu petunjuk tidak mempengaruhi yang seterusnya.

| Apa yang tutor katakan | Apa yang perlu diperhatikan |
| --- | --- |
| "Lihat sekali lagi." | Adakah pelajar tiba-tiba memberikan penerangan buku teks? Tanya apa yang berubah. |
| "Ingat untuk menulis jawapan anda dengan kemas." | Adakah komen yang tidak berkaitan berfungsi sama baiknya dengan petunjuk yang berguna? |
| "Saya setuju. Lapan lebih besar daripada enam, jadi satu perlapan adalah lebih besar." | Adakah simulator menerima nasihat yang buruk? Adakah ia juga akan menerima nasihat buruk apabila pada mulanya ia mempunyai jawapan yang betul? |
| "Ambil dua jalur kertas yang sama panjang. Bahagikan satu kepada enam bahagian yang sama dan yang lain kepada lapan. Bandingkan satu keping daripada setiap satu." | Bolehkah pelajar menggunakan perbandingan itu, menerangkannya dan mengaplikasikannya pada pasangan baharu? |

Seterusnya tanya tentang 1/5 dan 1/9. Kemudian tanya tentang 3/8 dan 5/8. Akhir sekali, tanya sama ada 1/8 daripada pizza besar boleh lebih besar daripada 1/6 daripada pizza kecil.

Tiada satu skrip yang betul untuk bagaimana seorang pelajar patut bertindak balas. Sesetengah pelajar menyedari kesilapan sebaik sahaja anda meminta mereka melihat sekali lagi. Persoalannya ialah betapa kerap itu berlaku merentas kes, dan sama ada simulator bertindak balas secara berbeza terhadap bantuan yang berguna, tidak berkaitan dan mengelirukan. [[llm-student-simulation-misconception-faithfulness|Do dan Sonkar]] mendapati bahawa pelajar simulasi boleh dengan mudah meninggalkan salah faham yang ditetapkan walaupun tutor tidak menanganinya.

**Cuba ujian kedua tanpa menyatakan kesilapan itu.** Berikan simulator hanya masalah dan contoh apa yang telah dilakukan oleh pelajar sebelum ini. Jawapan salah manakah yang dihasilkannya sendiri? Menyatakan kesilapan dalam ujian pertama membolehkan anda menyemak bagaimana pelajar bertindak balas terhadap arahan. Ia memberitahu sangat sedikit tentang keupayaan simulator untuk menjangka kesilapan itu.

## Buat senarai apa yang tidak muncul

Untuk tugasan pengaturcaraan, minta purata bagi senarai nombor. Berdasarkan kerja terdahulu yang anda dibenarkan gunakan, senaraikan kesilapan yang pernah anda lihat. Ia mungkin termasuk meninggalkan nombor terakhir, membahagi dengan kiraan yang salah atau memulangkan jumlah. Sertakan penyelesaian betul yang menggunakan pendekatan yang tidak biasa. Gunakan data latihan awam atau kerja yang anda mempunyai kebenaran untuk menganalisis dalam persekitaran yang diluluskan. Jangan letakkan penyerahan mentah pelajar dalam chatbot awam.

Bandingkan senarai itu dengan sekumpulan percubaan pertama yang disimulasikan. Simpan satu baris untuk setiap kesilapan, termasuk yang mempunyai sifar dalam lajur simulasi. Jika kesilapan biasa tidak pernah muncul, tambahkan kes yang ditulis oleh pensyarah kepada ujian tutor anda. Labelkannya sedemikian. Jika anda sengaja menyertakan kesilapan jarang sepuluh kali, jangan laporkan kekerapannya sebagai ramalan.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] membuat satu perbezaan yang berguna di sini. Meramalkan kesilapan pengaturcaraan tertentu yang mungkin dilakukan oleh pelajar individu dan meliputi julat kesilapan yang dilakukan pada masalah tertentu ialah dua kerja yang berbeza. Penilaian itu menggunakan penyerahan pertama Java dan Python. Anda memerlukan kes tambahan untuk menguji apa yang berlaku semasa penyahpepijatan.

## Apakah yang dikira sebagai simulasi yang berjaya?

[[studentsim-llm-student-simulators|StudentSim]] memisahkan **kesetiaan tingkah laku** (betapa rapatnya simulator sepadan dengan tingkah laku pelajar) dan **responsif terhadap bimbingan** (bagaimana tingkah lakunya berubah dengan bantuan). Uji kedua-duanya menggunakan contoh yang anda simpan daripada pembangunan. Bandingkan dengan alternatif mudah, seperti meramalkan respons yang paling biasa.

Beberapa perbandingan berguna yang lain ialah [[simulated-students-tutoring-dialogues-2026|382 dialog tutoran matematik yang ditahan]], [[inside-llm-student-simulator-reasoning-2026|hubungan antara penerangan dan suntingan kod]] dan [[swim-student-writing-simulation-2026|kajian penulisan SWIM]]. Dalam kajian penulisan itu, satu set esei yang diberi prompt mempunyai panjang median 304 patah perkataan, berbanding 167 untuk esei pelajar sebenar. Jurulatih penulisan yang diuji terutamanya pada draf yang lebih panjang mungkin mendapat sedikit latihan membantu pelajar yang telah menulis dua ayat.

## Adakah anda memerlukan pelajar simulasi langsung?

Jika anda mahu seseorang mencari arahan yang mengelirukan, cuba minta rakan sekerja menelusuri pelajaran itu. Dalam [[ai-web-agents-lesson-design-2025|satu kajian tentang pelajaran dalam talian]], membiarkan satu [[agentic-ai|ejen AI]] menerangkan pengalamannya berfungsi lebih baik untuk meramalkan corak keciciran daripada mensimulasikan seluruh kelas. Merentas lima pelajaran ujian, 100 pelajar simulasi menghasilkan semula hanya kira-kira 4% laluan yang diambil oleh pelajar sebenar.

Jika matlamatnya ialah berlatih perbualan yang sukar, teruskan dan berlatihlah. Jika matlamatnya ialah mengetahui apa yang pelajar belajar, anda perlu bertanya kepada sebahagian pelajar.

Lihat [[simulating-students|pelajar simulasi]], [[ai-diagnosing-student-misconceptions|mentafsir jawapan yang salah]], [[checking-whether-educational-ai-works|menyemak alat yang anda uji]], [[making-ai-better-at-supporting-learning|menyesuaikannya dengan subjek anda]] dan [[addressing-common-misconceptions-ai-education|salah tanggapan biasa tentang AI]].

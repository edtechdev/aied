---
title: Infrastruktur AI Institusi
connected_faqs: [future-directions-aied]
created: "2026-12-14T12:55:03-05:00"
updated: "2026-12-14T12:55:03-05:00"
translation_of: "concepts/institutional-ai-infrastructure"
source_updated: "2026-12-09T18:25:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
contributors: [editor]
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Infrastruktur AI institusi** — lapisan pengkomputeran, penyajian, penghalaan dan kawalan yang dioperasikan oleh sesebuah institusi supaya model boleh digunakan merentas pengajaran, penyelidikan dan pentadbiran di bawah peraturannya sendiri. Ia merangkumi GPU dan kluster yang menyimpan pemberat, pelayan inferens yang menjawab permintaan, [[llm|gerbang]] yang menyukat dan menghalakan permintaan itu, kad model dan log audit yang menjadikan susunan itu boleh diperiksa, saluran paip data yang menghubungkan rekod pelajar dengan model, serta kakitangan yang memastikan semuanya berjalan. Ia bukan objek yang sama dengan [[edtech-platform|platform edtech]] (bekas yang berhadapan dengan pelajar) atau [[governance|tadbir urus]] (dasar yang mengekang kedua-duanya).

## Soalan untuk difikirkan

- Di manakah model itu sebenarnya berjalan dalam institusi anda, dan bolehkah sesiapa menamakan orang yang dapat menjawabnya tanpa menyemak?
- Antara enam bentuk penggunaan di bawah, yang manakah sudah anda huni, dan yang manakah anda sangka anda huni?
- Jika sembilan puluh peratus penggunaan datang daripada sepuluh peratus pengguna, adakah lesen per tempat duduk atau gerbang tersukat lebih baik untuk bajet anda, dan tahukah anda bentuk penggunaan anda?
- Dokumen dasar menyatakan permintaan tidak boleh meninggalkan bidang kuasa. Apa dalam timbunan teknologi anda yang menguatkuasakan perkara itu, dan bukan sekadar meminta orang mengingatinya?
- Siapa yang bertanggungjawab apabila cadangan artikulasi kursus itu salah, dan adakah infrastruktur anda merekod cukup untuk menjawabnya kemudian?
- Bagi sekolah rendah, apa yang berubah apabila model itu kecil dan berjalan di dalam bangunan dan bukannya berskala terdepan dan jauh?

## Pengenalan

Institusi menghabiskan tahun-tahun pertama [[generative-ai|AI generatif]] dengan membeli akses: lesen [[conversational-ai|chatbot]] di sini, pembantu penulisan di sana, masing-masing dengan terma sendiri dan laluan data sendiri. Hasilnya ialah portfolio yang tiada siapa dapat menerangkannya dalam satu ayat, dan satu set soalan (ke mana prompt itu pergi, siapa yang meluluskan model ini, berapa yang kita belanjakan) yang tiada satu pejabat pun dapat menjawabnya. Hujah bahawa lapisan ini memediasi makna dan bukan sekadar menyampaikan alat dikembangkan di bawah [[critiques-of-ai-in-education|Kritikan terhadap AI dalam Pendidikan]].

Memperlakukan AI sebagai infrastruktur ialah responsnya. Ia bermaksud lapisan penyajian bersama, gerbang yang menerapkan peraturan institusi pada setiap permintaan, dan telemetri yang cukup untuk melihat kos, beban dan kegagalan. Dakwaan dalam literatur bukanlah bahawa ini lebih murah. Dakwaannya ialah ia menjadikan institusi pihak yang memutuskan, iaitu sejenis dakwaan yang berbeza dan lebih sukar diuji.

Di sisi pengajaran, lapisan institusi lazimnya terasa sebagai halangan. Merentas 31 kajian guru bahasa Inggeris universiti, kekurangan institusi menghasilkan 68 rujukan terkod tentang kekecewaan kompetensi berbanding 51 bagi pelajar. Sokongan institusi menyumbang 23 rujukan kepuasan kompetensi dan 5 bagi keterkaitan; [[educational-policy-ai|dasar]] yang tidak jelas atau tiada ialah salah satu daripada empat kekangan yang dinamakan oleh tinjauan itu, di samping latihan yang berhenti pada fungsi alat dan sokongan rakan sebaya yang tipis. Institusi yang belum memutuskan dialami sebagai ancaman kepada kompetensi dan bukan sebagai kebenaran yang ditahan, iaitu sisi kos bagi dakwaan bahawa infrastruktur menjadikan institusi pihak yang memutuskan. Kiraan itu memberatkan perhatian dalam literatur, bukan guru ([[lin-contextual-factors-language-teachers-genai-2026|Lin et al., 2026]]).

Kertas-kertas yang dikumpulkan di sini juga meluaskan apa yang dikira sebagai infrastruktur. Dua daripadanya menyentuh inferens untuk sembang dan pengajaran, satu menyentuh pejabat pendaftar, dan satu menyentuh rekod pentaksiran. Setelah artikulasi kursus, [[learning-analytics|analitik]] beban kerja dan pengumpulan bukti bergantung pada pembenaman dan panggilan model, pejabat belakang adalah sebahagian daripada timbunan teknologi sama seperti rak GPU. Hujahnya ialah infrastruktur berada di mana-mana sahaja institusi secara senyap telah mewakilkan sesuatu keputusan kepada model.

## Apa yang sebenarnya anda pilih

Bidang ini menghuraikan enam bentuk, bukan dua. Keenam-enam bentuk itu berbeza dari segi siapa yang memegang data, siapa yang boleh menukar model, dan siapa yang menanggung kegagalan.

**Alat penyumberan luar percuma.** Kakitangan atau pelajar menggunakan perkhidmatan vendor tanpa kos. [[intelligent-tutoring|AI Tutor]] Pro, daripada Contact North di Kanada, ialah kes paling jelas: percuma, tanpa nama, tiada akaun diperlukan, dengan mod untuk perbincangan, [[self-assessment|semakan kendiri]] dan pembinaan panduan belajar. Playlab berada dalam jalur yang sama, membenarkan pendidik membina aplikasi berasaskan [[curriculum-design|kurikulum]] mereka sendiri sementara vendor mengehos model. Kosnya bukan sifar tetapi ditangguhkan: tiada jejak audit institusi, tiada kawalan kuota, dan terma yang boleh berubah tanpa notis. Ini tempat yang wajar untuk dirintis dan tempat yang lemah untuk menetap.

**Lesen tempat duduk pada penyewa pendidikan komersial.** Daerah atau universiti membeli ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education atau penyewa yang setanding. Perolehan cepat, SSO dan konsol pentadbir disertakan, dan vendor memiliki pilihan model serta dasar penyimpanan. Institusi mendapat integrasi identiti dan kehilangan keupayaan untuk menghalakan permintaan memintas penyedia.

**Platform yang anda hoskan.** [Amplify GenAI](/aied/resources/amplify-genai/) dikerahkan ke dalam akaun AWS institusi sendiri, jadi dokumen dan perbualan kekal dalam infrastruktur yang dikawal institusi sementara vendor membekalkan aplikasi. Rintis Vanderbilt melaporkan kira-kira \$3 setiap pengguna sebulan merentas 1,300 pengguna, dengan separuh daripada mereka berbelanja kurang daripada \$1 untuk token. Bentuk ini membeli kawalan data tanpa membeli GPU.

**Gerbang di atas penyedia bercampur.** Satu pintu depan di hadapan backend setempat dan komersial, dengan kuota, SSO, pengelogan dan penghalaan serantau dilekatkan. Fontys membinanya sebagai tiga lapisan; [MindRouter](/aied/resources/mindrouter/) dan SPIN melaksanakan varian. Ia ialah bentuk yang menukar dokumen dasar menjadi kekangan yang dikuatkuasakan, dan yang memerlukan jurutera platform dan bukannya pegawai perolehan.

**Inferens anda sendiri.** GPU, penjadual, pelayan model dan orang yang menjalankannya. MindRouter di University of Idaho ialah kes rujukan; SPIN di Georgia Tech ialah pertaruhan yang sama dibuat di dalam pusat HPC. Ini satu-satunya bentuk di mana institusi dapat menjawab sepina, pengawal selia atau perubahan harga vendor tanpa meminta kebenaran.

**AI di dalam alat yang sudah anda jalankan.** Jenis soalan Moodle, rakan AI platform perbincangan, alat maklum balas esei. Beban organisasi kecil dan perubahan tiba kursus demi kursus, yang juga menjadi hadnya: tiada apa-apa di pusat yang belajar daripadanya.

Bentuk-bentuk ini bersarang. Gerbang boleh berada di hadapan platform berhos; platform berhos boleh memanggil model setempat; alat percuma boleh menjadi rintis yang tidak mewajarkan mana-mana di atas. Soalan yang berguna bukanlah bentuk mana yang terbaik tetapi keputusan mana yang dibuat secara senyap oleh setiap bentuk untuk anda.

**Lalai sebenar sektor ini ialah tempat duduk pada penyewa vendor.** Bukan setiap institusi membuat pilihan itu secara sengaja. [[making-ai-work-for-students-ofs-2026|OfS dan Advance HE (2026)]], yang mengkaji 127 institusi, mendapati kebanyakan menyediakan alat melalui lesen Microsoft 365 sedia ada, paling biasa Copilot Chat, yang dihargai kerana persekitaran tertutupnya menyimpan data institusi di dalam sampul pematuhan. Kakitangan di institusi tanpa lesen beralih kepada alat percuma yang lebih berkuasa, kadangkala dengan data pelajar, dan peserta menandakan bahawa tahap percuma atau murah hari ini menjadi kenaikan harga tanpa bajet esok.

## Lapisan gerbang

Tiga pelaksanaan kini menghuraikan langkah seni bina yang sama dengan konsistensi yang luar biasa.

[[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts dan Suilen]] di Fontys ICT memisahkan bahagian hadapan gaya ChatGPT yang terikat pada identiti institusi, teras penghalaan yang menguatkuasakan bajet dan kekangan serantau, dan lapisan penyedia model setempat dan komersial. Enam bulan dan 300 pengguna kemudian, had \$500 sebulan belum pernah dilepasi, dan setiap sesi dibuka dengan kad model yang menamakan keupayaan, wilayah pengehosan, kos dan alternatif.

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] membawa idea yang sama ke dalam penjadualan. Permintaan diberi pemberat mengikut peranan ([[administrator|pentadbir]] 10, fakulti 5, kakitangan 2, pelajar 1) melalui Weighted Deficit Round Robin, dan pemilihan backend menambah skor lembut untuk kependaman, beban dan keutamaan pentadbir. Gerbang itu menyimpan log audit, dan ia menyukat tenaga serta token.

[[rahaman-soa-on-prem-ai-gateway-2026|SPIN di Georgia Tech]] menjadikan pemisahan itu eksplisit pada sempadan API: LiteLLM dan PostgreSQL pada mesin maya CPU sahaja, vLLM dan Triton pada nod GPU di dalam Slurm, dengan hos, port dan kunci backend diselesaikan daripada pangkalan data pada masa permintaan. Menggantikan model menjadi kemas kini pangkalan data yang tidak kelihatan kepada klien.

Perbezaannya memberi pengajaran. Fontys mentadbir portfolio berbilang penyedia, MindRouter mentadbir kapasiti kongsi yang terhad, dan SPIN mentadbir inferens pada penjadual kelompok yang direka untuk menamatkan kerja. Ketiga-tiganya bertemu pada satu dakwaan: permukaan API ialah kontrak, dan model di belakangnya boleh diganti.

## Penyajian ialah dasar, bukan penanda aras

[[rodenbeck-purdue-on-prem-genai-inference-2025|Dua perkhidmatan Purdue]] mencapai lebih 1000 pengguna pada 10+ model [[open-source|sumber terbuka]] dengan kos perkakasan kira-kira \$100,000, dengan kira-kira 40% aktif setiap bulan. Keputusan yang penting ialah pasukan itu mengekalkan Ollama dan bukannya vLLM walaupun vLLM mempunyai kelebihan daya pemprosesan 4-5x, kerana menyokong banyak model lebih penting daripada kelajuan mentah bagi komuniti yang mahu mencuba.

Ujian beban SPIN memberikan separuh lagi gambaran. Terhadap enjin tiruan pada 1000 permintaan serentak sesaat, mesin maya gerbang 8-vCPU mencapai 76% daripada kadar agregat ideal, manakala mesin bare metal 8-pekerja mencapai 98%. Tahap proksi itu murah sehingga ia tidak lagi murah, dan ambangnya boleh diukur dan bukannya misteri.

Tiada satu pun keputusan itu dapat digeneralisasikan menjadi peraturan. Kedua-duanya menetapkan bahawa daya pemprosesan, keluasan model dan kesederhanaan operasi saling bertukar, dan pertukaran itu patut dibuat secara sengaja dan bukannya diwarisi daripada lalai vendor.

## Tepi rangkaian mengubah hujah

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar dan Iqbal]] menghuraikan alternatif berskala sekolah: desktop atau mini PC yang diperbaharui dengan GPU peringkat permulaan, mengehos model antara 1B dan 13B parameter, pada anggaran indikatif beberapa ratus hingga beberapa ribu dolar Australia setiap pelayan. Kes ekonomi mereka ialah sekolah dengan 400 pelajar yang tidak mampu menanggung kos API awan terkumpul merentas bilik darjah. Kejujuran mereka ialah pengakuan bahawa tiada perbandingan kos kitaran hayat yang menyeluruh wujud, jadi penjimatan itu hipotesis dan bukannya penemuan.

Pada skala kursus, [[on-premises-rag-tutoring-business-education-2026|CourseChat]] menunjukkan logik yang sama di bawah kekangan yang berbeza: model pengeluaran 8B dikekalkan berbanding calon yang lebih besar yang gagal pada pagar kependaman bilik darjah. [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón dan Iza]] mencapai sasaran median 5 saat pada 3.57 s tetapi terlepas pada p95 dengan 6.47 s, dan mengesan kira-kira 96% masa hujung ke hujung kepada penjanaan.

Berjalan secara setempat mengubah persoalan privasi daripada kontraktual kepada fizikal, dan ia tidak menjawabnya. Penggunaan setempat dengan pengelogan prompt penuh masih merupakan sistem penyimpanan; apa yang berubah ialah siapa yang boleh dipaksa menyerahkannya.

## Pejabat belakang juga infrastruktur

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos dan Borchers]] berhujah bahawa tapak yang paling berakibat bagi [[ai-education|AI dalam pendidikan]] bukanlah tetingkap sembang tetapi pendaftar, pejabat bimbingan dan jawatankuasa kurikulum. Contoh mereka ialah pembenaman dan bukannya perbualan: vektor kursus yang dipelajari daripada sejarah pendaftaran, terjemahan mesin antara ruang vektor dua institusi, dan saluran paip penandaan yang memetakan sumber terbuka kepada piawaian.

Nombornya khusus. Ramalan pemindahan berasaskan pembenaman mengesahkan 65 artikulasi sedia ada dan kini dirintis dengan 59 institusi dan empat sistem [[higher-ed|pendidikan tinggi]]. Jam kredit hanya menjelaskan 6% varians dalam beban kerja yang dirasakan, manakala ciri aktiviti LMS menjelaskan 36%. Penandaan AI secara kolaboratif mengurangkan masa kira-kira 50% tetapi mengurangkan ketepatan sebanyak 35%.

Penemuan penggunaan itulah yang patut dipegang oleh perancang infrastruktur. Dalam eksperimen 2×2, menyembunyikan cadangan pencilan yang kurang keyakinan meningkatkan penerimaan dan produktiviti pentadbir, manakala meminta pengguna menandakan cadangan menurunkan penerimaan kecuali pencilan ditunjukkan. Sistem syor yang lebih tepat masih boleh gagal kerana cara outputnya dipersembahkan, yang menjadikan reka bentuk antara muka sebahagian daripada infrastruktur dan bukannya sentuhan akhir.

## Pentaksiran sebagai masalah paip

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] berhujah bahawa bukti yang diperlukan untuk mentafsir pembelajaran sudah wujud tetapi terpecah-pecah merentas sistem yang tidak dapat membaca satu sama lain. Kerangka kerjanya mempunyai enam lapisan fungsian, tiga sempadan inferens yang mengehadkan apa yang dapat disokong oleh satu imbasan, dan tujuh keperluan tadbir urus termasuk kebolehauditan, penganggaran ketidakpastian dan pengatasan manusia. Ia kerangka dan bukannya penggunaan, dan penulis menyatakannya.

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] membekalkan kes yang lebih sempit: model penaakulan setempat yang menghapuskan persoalan [[privacy|FERPA]] tentang menghantar kerja pelajar kepada vendor dan bukannya menguruskannya. Bersama-sama, kedua-duanya mencadangkan bahawa infrastruktur pentaksiran bukanlah ciri platform pembelajaran tetapi masalah berasingan dengan model datanya sendiri dan mod kegagalannya sendiri. Ini ialah aras infrastruktur bagi [[learning-environments-as-systems|persekitaran pembelajaran sebagai sistem]]: lapisan yang menentukan sama ada alat peringkat kursus dapat dikekalkan sama sekali.

## Kos, kependaman dan masalah keterlihatan

Tema berulang merentas pelaksanaan ialah kos dan kependaman menjadi kelihatan hanya apabila ada yang mengukurnya. Angka perkakasan \$100,000 Purdue ialah angka belanja modal dengan kos kakitangan yang tidak dinyatakan. Penanda aras gerbang SPIN membatasi overhed proksi dan tidak menyatakan apa-apa tentang kependaman hujung ke hujung. Perakaunan tenaga [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] melaporkan kira-kira 9.4 kW tarikan normal berbanding puncak diperhatikan 14.1 kW dan maksimum teori 22.1 kW, dan 872,997,430 token dalam tetingkap 17 hari membayangkan penjimatan tahunan \$82,843 hingga \$251,806 berbanding setara komersial pada kadar kertas itu.

Platform berhos berskala daerah melaporkan jenis aritmetik yang sama: PSD401 AI Studio mendakwa kos setiap token 67 hingga 90% lebih rendah daripada alternatif komersial. Tiada angka ini boleh dibandingkan merentas institusi tanpa penyebut yang sama. Apa yang boleh dibandingkan ialah amalan menyukat itu sendiri.

## Kedaulatan mempunyai dimensi ekuiti

Gerbang boleh menghalakan kepada model setempat yang mengendalikan bahasa institusi itu dengan teruk, dan kesenyapan yang terhasil bukan neutral. Hujah infrastruktur dan hujah [[digital-divide|jurang digital]] bertemu di sini: institusi dengan kluster dan kakitangan mendapat keupayaan, dan institusi yang tidak memilikinya menyerap apa sahaja yang ditawarkan vendor pada harga yang ditetapkan vendor. Tahap percuma memang berguna dan memang rapuh, yang menjadikan memperlakukannya sebagai strategi kekal sebagai keputusan tentang institusi mana yang dilayani.

**Infrastruktur juga memediasi makna.** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner dan Brezovec (2026)]] memperlakukan AI generatif sebagai infrastruktur yang memediasi makna yang memformat semula prompt, [[rubrics|rubrik]], maklum balas dan genre menjadi bentuk yang munasabah secara komunikatif, jadi perolehan dan audit mesti bertanya gaya komunikatif siapa yang dikenali oleh sistem, bantuan apa yang dinormalkannya, dan sama ada jangkaan tentang rentak dan gilap hanyut lebih cepat daripada sokongan.

## Implikasi untuk amalan

Pentadbir kanan boleh bermula dengan menamakan bentuk yang sebenarnya dihuni oleh setiap unit. Enam bentuk itu berbeza dari segi siapa yang memegang data dan siapa yang menanggung kegagalan, dan kebanyakan institusi berada dalam beberapa bentuk serentak: penyewa untuk kakitangan, alat percuma di satu jabatan, platform berhos di jabatan lain. Inventori satu halaman tentang apa yang digunakan, ke mana data pergi dan siapa yang boleh menukar model lebih berguna daripada dokumen strategi yang menghuraikan salah satu daripadanya.

Kepimpinan IT dan perpustakaan boleh menjadikan gerbang sebagai tempat dasar dikuatkuasakan. Fontys, MindRouter dan SPIN bertemu pada kontrak yang sama: satu permukaan API, kuota setiap pengguna, integrasi identiti, penghalaan serantau dan kad model yang ditunjukkan sebelum permintaan keluar. Peraturan yang hidup dalam PDF dan peraturan yang hidup dalam penghala ialah objek yang berbeza, dan hanya yang kedua bertahan apabila model baharu muncul.

Kakitangan kewangan dan perolehan boleh mengukur kos sebelum memilih pembekal. Lesen per tempat duduk, platform berhos dan gerbang tersukat memberi ganjaran kepada bentuk penggunaan yang berbeza, dan satu-satunya cara untuk mengetahui mana yang lebih murah ialah menyukat token, pengguna aktif dan beban puncak. Perkhidmatan Purdue mencapai kira-kira 1000 pengguna pada kira-kira \$100,000 perkakasan; rintis berhos melaporkan kira-kira \$3 setiap pengguna sebulan. Angka-angka itu tidak boleh dibandingkan tanpa penyebut yang sama.

Pusat pengajaran dan pembelajaran boleh memperlakukan rintis pada tahap percuma sebagai rintis. Alat percuma ialah sebab ramai pendidik dapat mencuba apa-apa pun, dan ia datang tanpa jejak audit, tanpa kuota dan dengan terma yang boleh berubah. Rintis yang berjaya patut beralih kepada bentuk yang dapat ditadbir oleh institusi.

Pemimpin sekolah tanpa pusat data masih boleh menjalankan model setempat. Desktop yang diperbaharui dengan GPU peringkat permulaan mengehos model kecil untuk satu bangunan, dan keuntungan privasi bersifat fizikal dan bukannya kontraktual. Ia masih sistem penyimpanan, jadi pengelogan dan akses kekal sebagai keputusan reka bentuk.

Ketua jabatan boleh melihat melangkaui tetingkap sembang. Artikulasi, analitik beban kerja, penandaan dan rekod pentaksiran ialah tempat institusi sudah mewakilkan keputusan kepada model, dan sistem itu memerlukan tadbir urus yang sama seperti chatbot, biasanya dengan penelitian yang lebih sedikit.

## Salah faham lazim

**"Atas premis lebih murah."** Yuran lesen hilang dan perkakasan, kuasa, penyejukan serta kakitangan muncul. Perkhidmatan Purdue berharga kira-kira \$100,000 dalam perkakasan sebelum sesiapa dibayar untuk menjalankannya, dan kakitangan ialah bahagian yang tidak mengecil.

**"Gerbang hanyalah proksi."** Proksi memajukan permintaan. Gerbang memutuskan model mana, wilayah mana, bajet mana, pengguna mana, apa yang dilog, dan apa yang diberitahu kepada pengguna sebelum mereka menekan hantar.

**"Setempat bermakna peribadi."** Kesetempatan mengubah siapa yang boleh menyepina data, bukan sama ada ia disimpan. Pengelogan audit, penyimpanan prompt dan akses pentadbir ialah pilihan reka bentuk, dan penggunaan setempat dengan pengelogan penuh masih merupakan permukaan pengawasan.

**"Membeli GPU ialah strategi itu."** Kapasiti tanpa penjadualan, kuota dan sokongan menjadi barisan giliran. Kes yang berjaya menghuraikan tadbir urus dan operasi sekurang-kurangnya sama banyak dengan perkakasan.

**"Masalah AI ialah chatbot."** Kebanyakan nilai institusi yang dihuraikan dalam literatur ini terletak pada artikulasi, analitik beban kerja, penandaan dan rekod pentaksiran, di mana tiada pelajar pernah membuka tetingkap sembang.

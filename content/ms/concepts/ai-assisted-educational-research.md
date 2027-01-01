---
title: Penyelidikan Pendidikan Berbantukan AI
created: "2026-12-14T06:47:27-05:00"
updated: "2026-12-14T06:47:27-05:00"
translation_of: "concepts/ai-assisted-educational-research"
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
connected_resources: [learning-design-wiki]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Sintesis:** Penyelidikan pendidikan berbantukan AI ialah penggunaan AI sebagai instrumen kerja ilmiah bidang itu sendiri — mencari dan memperoleh literatur, menyaring rekod untuk semakan, mengekod data kualitatif, menganalisis data, menggubal dan menyunting manuskrip, serta refleksi yang menyoal apa yang dilakukan alat-alat itu terhadap pengetahuan yang dihasilkan. Ia berbeza daripada penyelidikan *tentang* [[ai-education|AI dalam pendidikan]]: reka bentuk yang digunakan untuk mengkaji sama ada AI membantu pelajar tergolong dalam [[research-methods-aied|kaedah penyelidikan]], penilaian sistem AI tergolong dalam [[ai-ed-evaluation|penilaian AI dalam pendidikan]], dan pembacaan satu kajian AIED tergolong dalam [[interpreting-and-applying-aied-research|mentafsir dan mengaplikasi penyelidikan AIEd]]. Subjeknya ialah aliran kerja penyelidik itu sendiri dan inkuiri penyelidik-pengamal: kesarjanaan pengajaran dan pembelajaran serta penyelidikan bilik darjah, dan pertaruhan epistemik apabila automasi memasuki mana-mana satu daripadanya. Buktinya nipis dan baharu: satu cadangan kerangka, satu akaun reflektif daripada satu pasukan semakan, satu kajian kumpulan fokus yang kecil, dua kajian bibliometrik, satu laporan bengkel, dan kajian kes penyelidik tunggal. Ia menggambarkan arah perjalanan dan bukannya amalan yang mantap, dan untaian penyelidikan pengamal ialah yang paling nipis sekali.

## Soalan untuk difikirkan

- Siapa yang dikira sebagai penyelidik di sini: ahli akademik yang dibiayai, pelajar pascasiswazah, pensyarah yang mengkaji bilik darjahnya sendiri? Yang mana antaranya sebenarnya digambarkan oleh bukti itu?
- Satu penyaringan AI mengecualikan sesuatu kajian daripada semakan anda. Siapa yang bertanggungjawab atas keputusan itu — vendor, alat, protokol, atau anda?
- Apabila sesuatu model merumuskan sumber yang belum anda baca, bahagian kerja ilmiah yang manakah telah anda berhenti lakukan?
- Pelajar simulasi boleh menguji sesuatu tutor merentas banyak profil. Apakah yang akan anda periksa sebelum mempercayai keputusannya tentang pelajar sebenar?
- Inkuiri pengamal biasanya bersifat setempat dan kecil. Patutkah buktinya memenuhi piawaian percubaan yang dibiayai, atau ditimbang secara berbeza kerana tetapan itulah titiknya?
- Jika AI membantu menggubal sesuatu kertas, apakah yang patut diberitahu kepada pembaca, dan di manakah pendedahan itu patut diletakkan?

## Pengenalan

Penyelidikan pendidikan berbantukan AI ialah bidang yang mengarahkan alat AI kepada kerja ilmiahnya sendiri. Objek kajiannya bukan pelajar yang menggunakan [[intelligent-tutoring|tutor AI]] tetapi penyelidik yang menggunakan model untuk mencari, menyaring, mengekstrak, mengekod, menganalisis atau menulis. Apa yang berubah ialah aliran kerja penyelidik dan, dengan lebih senyap, kriteria yang menjadikan outputnya dikira sebagai bukti.

Fokusnya sengaja bukan penyelidikan *tentang* AI dalam pendidikan. Soalan sama ada tutor AI meningkatkan pembelajaran ditangani oleh [[research-methods-aied|kaedah penyelidikan]], penilaian sistem AI oleh [[ai-ed-evaluation|penilaian AI dalam pendidikan]], dan pembacaan berhati-hati terhadap satu kajian oleh [[interpreting-and-applying-aied-research|mentafsir dan mengaplikasi penyelidikan AIEd]] serta [[limitations-in-aied-research|had dalam penyelidikan AIEd]]. Kedua-dua literatur ini sering dikelirukan, dan dakwaan tentang alat daripada literatur kedua sering dipinjam untuk menyokong yang pertama.

Skopnya merangkumi carian literatur hingga penyaringan, pengekodan, analisis dan penulisan, dan termasuk refleksi epistemologi yang menyoal apa yang dilakukan automasi terhadap pengetahuan yang dihasilkan sesuatu bidang. Ia juga merangkumi penyelidikan pengamal: kesarjanaan pengajaran dan pembelajaran serta inkuiri bilik darjah, di mana seorang [[teacher-role|guru]] mengkaji amalannya sendiri. Untaian itu ialah bahagian bukti yang paling lemah, dan jurang itu dinyatakan secara terus terang dan bukannya dirapatkan.

## Bagaimana AI memasuki aliran kerja penyelidikan

Akaun penggunaan lebih konsisten daripada bukti bagi kesannya. [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai dan Chan (2026)]] menemu bual 28 pelajar pascasiswazah penyelidikan dalam tujuh kumpulan fokus di satu institusi dan mendapati 27 daripada 28 menggunakan [[generative-ai|AI generatif]] di suatu tempat dalam penyelidikan mereka: penjanaan idea, [[meta-analysis-systematic-review|semakan literatur]], penerangan, pemprosesan data, pengaturcaraan, [[writing-education|penulisan akademik]], penyuntingan dan terjemahan.

Peserta mereka terkalibrasi dan bukannya mudah percaya. Mereka memadankan alat dengan tugasan berdasarkan pertaruhan dan tuntutan intelek yang dirasakan, menggunakan AI dengan lebih berat dalam kerja prosedur yang rendah pertaruhannya, dan kekal berhati-hati di tempat sumbangan ilmiah menjadi pusat. Mereka juga mengekalkan [[human-in-the-loop-ai|pengawasan manusia]] sepanjang masa, memperlakukan model itu sebagai pembantu yang boleh "mengelirukan" atau "sama sekali salah."

Penemuan dasar ialah yang praktikal. Panduan institusi sedia ada menangani pengajaran, pembelajaran dan pentaksiran, dan peserta mengalaminya sebagai abstrak dan tidak selaras dengan amalan penyelidikan. Penulis mencadangkan garis panduan berorientasikan penyelidik, dibina atas kerangka [[ai-literacy|literasi AI]] empat dimensi, sebagai perancah perkembangan dan bukannya buku peraturan.

Kajian itu meliputi satu institusi, kumpulan 28 orang yang memilih sendiri, dan akaun [[self-report-measures|laporan kendiri]]; pelajar mungkin melaporkan penggunaan secara kurang daripada sebenar atas sebab integriti. Ia menggambarkan bagaimana sesuatu kumpulan yang berkemampuan menggunakan alat-alat ini, bukan apa yang dihasilkan oleh penggunaan itu.

## Carian dan perolehan literatur

Laporan bengkel memetakan sesuatu agenda dan bukannya mengukurnya. Bengkel CHIIR 2026 tentang AI Generatif dan Carian Akademik menghimpunkan penyelidik dalam interaksi dan perolehan maklumat manusia, dan laporannya memerihalkan sistem yang dibina untuk perolehan dokumen kini merumus, mengesyorkan, mensintesis dan berbual — mengganggu andaian bahawa sistem itu mencari sumber manakala tafsiran kekal pada pengguna.

Satu pembentangan ringkas menguji bagaimana model membina semula ahli akademik. Berbanding kebenaran asas OpenAlex dan Google Scholar bagi 1,596 pengarang benih merentas 10 disiplin dan 8 wilayah global, penyelidik yang sangat banyak dipetik dibina semula pada kadar kira-kira dua kali ganda rakan yang kurang dipetik, menguji DeepSeek R1, Llama 4 Scout dan Mixtral 8×7B.

Seorang [[librarians|pustakawan]] melaporkan "jurang kepercayaan": pelajar sering terlebih mempercayai carian generatif manakala fakulti tidak mempercayainya, dan bengkel satu sesi dinilai tidak mencukupi untuk literasi yang tahan lama. Untaian reka bentuk yang paling kerap dikembalikan oleh peserta ialah "geseran" — memastikan pengguna kekal terlibat dengan kerja kritis yang kadangkala tidak selesa dan daripadanya pembelajaran datang.

Laporan itu meliputi satu acara tunggal yang memilih sendiri dan sebahagian besarnya merekodkan pendapat, prinsip reka bentuk dan soalan penyelidikan. Angka-angkanya milik pembentangan individu dan bukannya bengkel itu, dan tiada apa di dalamnya yang menunjukkan bahawa carian akademik AI memperbaiki atau merosakkan pembelajaran.

## Automasi penyaringan dan semakan sistematik

Semakan sistematik ialah tempat automasi paling jauh maju, dan tempat hadnya terserlah. [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] merenung semakan satu pasukan antara disiplin dan melaporkan bahawa automasi mengurangkan beban prosedur terutamanya pada penyaringan abstrak — alat seperti ASReview, SWIFT-Review, Covidence, AIScreenR dan MetaMate — manakala pengekstrakan data, penyesuaian dan sintesis kekal dengan penyemak manusia. Pementoran dan perbincangan rakan sebaya berfungsi sebagai infrastruktur metodologi, bukan sebagai ihsan.

Kesimpulan mereka ialah pembahagian kerja dan bukannya penyerahan: berikan automasi kepada beban prosedur, sahkan setiap output, dan kekalkan keputusan tafsiran pada manusia. Akaun itu ialah refleksi satu pasukan tanpa syarat perbandingan, jadi strateginya diperihalkan dan bukannya diuji.

[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta dan Lin (2026)]] mengukur masalah pelaporan merentas 888 kertas automasi semakan yang membawa 14,726 item anotasi. Dari 2023 ke atas, 38.0% kerja perisian dan produk tidak membawa sebarang penilaian langsung, berbanding 9.3% kertas [[llm|LLM]]. Dalam penyaringan dan pemilihan coraknya kekal: kertas perisian purata 3.2 item penilaian substantif dengan 39.3% melaporkan tiada, manakala kertas LLM purata 7.3 item dan kadar tanpa penilaian 3.8%.

Penilaian yang menyokong tidak bermakna kesesuaian untuk didelegasikan. Dalam kalangan 118 kertas LLM yang hanya mempunyai penilaian positif, 52% masih melaporkan sekurang-kurangnya satu kebimbangan bahawa aliran kerja itu berada di bawah piawaian yang diperlukan untuk peranannya. Akses model sebahagian besarnya proprietari: 84.1% penggunaan LLM bergantung pada sistem proprietari atau dihoskan, 11.0% bercampur, dan hanya 4.9% berbobot terbuka.

Daripada corak ini penulis memperoleh PRISMA-LLM, kerangka tiga lapis yang lima tahap pelaksanaannya ialah lapisan pendedahan dan bukannya lapisan risiko. Ia merupakan cadangan yang ditawarkan untuk diuji, bukan sambungan rasmi yang disokong oleh PRISMA Executive. Kesenyapan pada peringkat kertas, mereka memberi amaran, bukanlah bukti bahawa pengesahan itu tiada — ia mungkin berada dalam laporan produk, protokol atau repositori.

**Lensa kawal selia terhadap automasi yang sama.** [[zhang-executor-partner-genai-systematic-review-2026|Zhang, Wang dan Maeda (2026)]] tidak bertanya apa yang GenAI lakukan dalam sesuatu semakan tetapi siapa yang mengawal selia kerja itu. Memperlakukan semakan sistematik sebagai sistem pembelajaran terkawal selia, mereka memetakan aktiviti semakan kepada pertimbangan awal, pelaksanaan dan refleksi, kemudian membezakan tiga peranan: GenAI sebagai pelaksana yang didelegasikan di dalam struktur yang ditetapkan manusia, sebagai pengaruh pengawal selia bersama terhadap keputusan penyemak, dan sebagai rakan dalam pengawal seliaan yang dikongsi secara sosial. Mengaplikasi kerangka itu kepada 60 sintesis bukti berbantukan GenAI, mereka mendapati penggunaan yang dilaporkan sebahagian besarnya dalam peranan pelaksana, dengan pengawal seliaan bersama secara episodik dan sedikit bukti pengawal seliaan dikongsi. Itu selaras dengan corak peringkat alat di atas, di mana automasi tertumpu pada penyaringan dan pengekstrakan, dan ia menambah satu diagnostik: sesuatu langkah boleh berguna secara prosedur sambil membiarkan pemantauan, pertimbangan dan penyesuaian penyemak tidak tersentuh.

## Pengekodan dan analisis kualitatif

Analisis kualitatif ialah tahap di mana tafsiran ialah produknya, yang menjadikan delegasi lebih sukar dipertahankan. [[qualitative-research|Penyelidikan kualitatif]] menghimpunkan bukti tentang pengekodan berbantukan AI, termasuk kajian yang menunjukkan persetujuan manusia–model tidak sama dengan kualiti pengekodan dan ralat boleh mengalir berantai melalui analisis temporal. Literatur itu memperlakukan model sebagai bantuan penskalaan yang outputnya memerlukan pengesahan terhadap pertimbangan manusia.

[[ai-methodologies-science-education-research-2026|Martin et al. (2026)]] memerihalkan peralihan peranan itu secara langsung. Apabila model pengekodan automatik diaplikasikan, penyelidik beralih daripada mengekod data pelajar kepada mengesahkan output model; apabila model tanpa penyeliaan mengelompokkan penaakulan, algoritma itu menjalankan analisis penerokaan awal. Penyelidik, mereka berhujah, semakin memerlukan kemahiran sains data di samping kepakaran kualitatif, [[quantitative-research|kuantitatif]] dan teori.

Kerangka mereka juga membekalkan pemeriksaan yang penting di sini: [[explainable-ai|kebolehjelasan AI]] boleh mendedahkan sama ada pengekodan automatik menjejaki pemahaman semantik atau hanya kata kunci. Saluran paip pengekodan yang bersetuju dengan label manusia mungkin masih membaca perkara yang salah.

Bukti terkuantiti bahawa automasi boleh menyamai pengekodan manusia, dan bukan sekadar membantunya, datang daripada analisis perbualan. [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi et al. (2026)]] menanda aras penguntuman transkrip kumpulan kecil oleh LLM dan kemudian menguji sama ada label untai eksplisit memperancah pengekodan hiliran dengan skema relasi ABCDE: menambah label untai yang dijana LLM kepada prompt sekali-gus membangkitkan kappa Cohen bagi pengekodan gerakan pencetusan daripada 0.0502 kepada 0.6325, dan penguntuman LLM berharga kurang \$1 setiap transkrip berbanding kira-kira \$25 untuk untai manusia. Struktur wacana, dan bukan keupayaan mentah model, ialah yang membawa keuntungan itu.

[[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] menawarkan tipologi kepimpinan peringkat yang mengelaskan setiap satu daripada tiga peringkat analisis — penerokaan, tafsiran dan pengesahan — sebagai terutamanya dipimpin manusia atau komputer. Dalam satu kajian kes terperinci terhadap 15 video bilik darjah matematik sekolah menengah, pengesan berasaskan pose yang menjalankan penerokaan dipimpin komputer menyerlahkan 317 peristiwa interaksi guru–kumpulan, dengan penemuan signifikan tertumpu pada titik utama yang diistimewakan oleh heuristik pengesanan itu sendiri.
Penunjuk transkrip LLM bersetuju dengan manusia paling banyak pada konstruk objektif (κ = .778 bagi soalan eksplisit, .722 bagi perbincangan matematik) dan paling sedikit pada yang subjektif (κ = .562 bagi memerlukan bantuan, .531 bagi mungkin keliru). Penulis memetik Barany et al. (2024), yang perbandingan empat aliran kerja buku kodnya mendapati bahawa seli-seli agensi manusia dan AI menghasilkan buku kod berkualiti tertinggi, membingkaikan kepimpinan peringkat sebagai pilihan analitik yang boleh dinamakan dan bukannya lalai yang tidak diteliti.

[[ober-prompt-engineering-interview-transcripts-2026|Ober et al. (2026)]] menggabungkan pengekodan manusia berlandas, pembenaman SentenceBERT dan pengelompokan Affinity Propagation menjadi saluran paip yang boleh direplikasi dan dipacu manusia untuk menganalisis transkrip temu bual. Pada enam kumpulan fokus dengan 13 guru sekolah menengah dan tinggi AS, saluran paip itu menghasilkan 78 kelompok peringkat pertama dan 32 kelompok H bagi komunikasi, serta 79 dan 32 bagi literasi digital, yang mana semakan manusia mengekalkan 14 dan 16 kelompok bermakna.
Memberi prompt kepada ChatGPT-4o dan Copilot menghasilkan label yang serupa sepenuhnya bagi 33.3% (7 daripada 21) kelompok komunikasi dan 43.8% (7 daripada 16) kelompok literasi digital, dengan purata keserupaan kosinus antara 0.835 dan 0.880. Kod yang diterbitkan daripada data itu kemudian dipetakan ke dalam buku kod Versi 2 yang dihaluskan, yang menambah kategori "pengajaran" dan menjadikan dimensi sosial dan kontekstual eksplisit, dan semakan manusia terhadap setiap label tidak menemui [[hallucination-risk|halusinasi]] yang jelas.

[[potter-participatory-design-writing-analytics-2026|Potter et al. (2026)]] menunjukkan analisis tematik induktif hibrid hujung ke hujung di mana GPT-4o menjana kod awal dan tema permulaan di dalam platform [[rag|diperkaya perolehan semula]] yang selamat manakala penyelidik mengekalkan kuasa tafsiran akhir. Merentas kumpulan fokus dengan sembilan pengajar penulisan kolej, tiga penyelidik teras mengekod semula transkrip itu secara bebas, dua pengesah luar menyemak data penuh, dan pasukan itu menyatukan empat tema — memperbaiki kejelasan metrik dan maklum balas, penyesuaian dan fleksibiliti pengajar, integrasi dengan alat sedia ada, dan penambahbaikan antara muka — masing-masing dipetakan kepada satu semakan reka bentuk WAT-C yang konkrit. Model itu kadangkala mengecualikan atau mengubah petikan tetapi tidak memalsukan mana-mana, dan aliran kerja itu mengagihkan semula dan bukannya menghapuskan kerja penyelidik: pengesahan, pengkontekstualan dan triangulasi menambah lapisan semakan dan bukannya menjimatkan masa.

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano et al. (2026)]] membandingkan empat strategi suntikan teori untuk pembinaan buku kod LLM — Tanpa Teori, Teori Dinamakan, Rujukan Penuh Diberikan, dan Kertas Disediakan — merentas 12 buku kod yang dinilai oleh 5 penilai pada 7 dimensi. Menamakan teori tanpa membekalkan kertasnya mengalahkan pemberian teks penuh pada kegunaan (4.40 berbanding 3.20 bagi Rujukan Penuh Diberikan) dan kekonkretan (3.80 berbanding 2.40 bagi Kertas Disediakan), manakala kertas penuh hanya menang pada penjajaran teori (4.60 berbanding 3.60) dan mereproduksi empat peringkat model walaupun ada arahan untuk mengelakkannya. Penghalusan manusia kekal penting dalam kedua-dua kajian: dua pengekod menggabungkan cadangan GPT yang bertindih, dan buku kod akhir berakhir pada 11 dan 15 konstruk, jadi aliran kerja itu ialah kerjasama dan bukannya delegasi.

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou et al. (2026)]] membekalkan bukti pengekodan modaliti video yang pertama, dengan pengekodan transkrip bilik darjah oleh GPT-4o mencapai kappa 0.91 bagi Kerjasama Terkoordinasi berbanding kappa manusia–manusia 0.83. Penilai manusia mengaplikasikan [[rubrics|rubrik]] transkripsi dengan kebolehpercayaan yang tinggi, dengan ICC 0.89–0.99 merentas ketepatan, kesempurnaan dan kekhususan pada subset dwikod. Reka bentuk berperingkat — transkripsi MLLM diikuti pengekodan LLM berasaskan transkrip — ialah yang membawa hasil itu, kerana pengekodan video secara langsung bersetuju dengan manusia pada kappa 0.20 paling baik.

[[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone et al. (2026)]] melaporkan kes pengekodan berbilang pihak berkepentingan terbesar setakat ini, menala halus GPT-4o-mini pada 14,100 refleksi pelajar yang menghasilkan 18,883 sampel berlabel merentas sebuah sekolah, sebuah universiti dan sebuah jabatan pendidikan negeri. Ketepatan bergantung kepada konstruk: Penetapan Matlamat mencapai 91.28%, Refleksi tentang Pembelajaran 67.44%, dan Pengawalan Usaha 60.74%, dengan 81.94% keseluruhan pada pemisahan akhir. Aliran kerja reka bentuk bersama sembilan peringkat itu menelan kos kira-kira 744 jam, hampir 500 daripadanya buruh pakar pembangunan algoritma.

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith et al. (2026)]] membekalkan penguraian pengekodan deduktif LLM berbanding manusia yang pertama secara langsung, memberi prompt kepada empat model merentas 240 sel reka bentuk, 8,040 baris data dan 60,060 prompt pada esei konsep teori. Identiti model mendominasi varians: eta kuasa dua separa 0.19 daripada varians korelasi dan F = 578.36 dalam model berat sebelah, manakala jenis prompt tidak signifikan. Kualiti menyimpang daripada harga — Claude Sonnet 4 mencatat logit ralat model terendah (-1.90) berbanding -1.05 bagi GPT-4.1 Mini, dan Gemini 2.5 Pro berharga \$178.13 namun kurang berprestasi berbanding GPT-4.1 Full pada \$56.77.

[[ober-persistence-pedagogical-agent-dialogues-2026|Ober et al. (2026)]] memetakan persetujuan pengekodan peringkat konstruk secara sistematik, menjalankan lapan konfigurasi ChatGPT-4o berbanding dua pengekod manusia terlatih merentas lima konstruk dalam dialog pelajar dengan [[pedagogical-agent|ejen pedagogi]]. Kappa ketekalan kendiri berjalan 0.865–0.890 merentas konfigurasi, manakala kappa manusia–LLM hanya merangkumi 0.000–0.419, jadi ketekalan tanpa penjajaran manusia ialah isyarat diagnostik yang menandakan operasionalisasi konstruk itu — instrumennya, bukan modelnya.

## Analisis data dan pertaruhan epistemik

[[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen dan Graulich (2026)]] menekan penghasilan pengetahuan bidang itu sendiri, dan artikel mereka ialah tulang belakang hujah ini. Berlandaskan akaun iterasi epistemik Hasok Chang (2004) — peringkat pengetahuan berturut-turut yang membina antara satu sama lain menuju matlamat epistemik — mereka menarik selari dengan pembangunan termometer selama kira-kira 150 tahun dan berhujah bahawa bidang ini mungkin kini berada di dalam iterasi yang setanding.

Kebimbangan utama mereka bersifat epistemik dan bukannya teknikal. Masalah pengukuran nomik Chang menetapkan bahawa mengukur sesuatu kuantiti memerlukan hukum yang mengaitkannya dengan sesuatu yang boleh diperhatikan, namun hukum itu tidak dapat diuji secara empirikal tanpa sudah mengetahui kuantiti tersebut. Fungsi pengukuran yang diterbitkan daripada AI, yang muncul daripada data latihan dan pengoptimuman dan bukannya daripada penyelidik, mungkin memperhebat dan bukannya menyelesaikan ini, kerana ia boleh kelihatan tepat dan ramalan sambil kekal legap.

Kerangka itu mempunyai tujuh fasa: pembingkaian masalah; instrumentasi dan pengukuran; eksperimen dan inferens berasaskan bukti; perbandingan dan replikasi; pembinaan norma dan konsensus; pelaksanaan dan akibatnya; serta penghalusan berterusan. Penulis membentangkan ini sebagai dimensi analitik yang mungkin berulang, bertindih atau tiada, dan bukannya sebagai urutan yang disahkan.

Kebolehbandingan ialah fasa dengan sisi [[equity-in-ai-education|ekuiti]] yang paling tajam. Prinsip Regnault menghendaki sesuatu instrumen memberikan bacaan yang sama di bawah keadaan yang sama dan instrumen sejenis bersetuju — tetapi kebolehbandingan mesti meluas merentas populasi pelajar, dan [[machine-learning|pembelajaran mesin]] cenderung mengekod idea kanonik dengan lebih baik daripada cara pelbagai pelajar menyatakan idea yang lebih lemah.

Mereka juga menamakan masalah akauntabiliti. Penyelidik menggunakan model terlatih awal yang data latihan, [[llm-training-and-fine-tuning|penalaan halus]] dan objektifnya mungkin tidak mereka ketahui, menambah lapisan kebergantungan epistemik; kerana sistem ini muncul daripada rangkaian sosioteknikal, tanggungjawab menjadi sukar diagihkan — "masalah banyak tangan."

Kejujuran yang perlu ialah artikel itu tidak melaporkan sebarang data dan tidak menetapkan sebarang kesan pembelajaran. Ia tidak menunjukkan bahawa metodologi AI memperbaiki penyelidikan atau menghasilkan kesimpulan yang lebih sah; perbandingan itu dikemukakan sebagai kerja masa depan, dan penulis membenarkan bahawa hipotesis mereka "mungkin terbukti tidak betul."

## Penulisan penyelidikan, petikan dan integriti

Penulisan ialah tempat bantuan AI paling kelihatan dan tempat kegagalannya paling berakibat, kerana sesuatu rujukan ialah dakwaan akauntabiliti. [[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] mengaudit keseluruhan ACM Digital Library — 723,930 penerbitan dan 15,872,533 rujukan — dan menjejaki 113,588 rujukan daripada 5,225 kertas pendidikan pengkomputeran yang diterbitkan dari 2021 ke atas.

Mereka mengesahkan secara manual 828 rekod yang mencurigakan dan menemui 30 rujukan yang mengandungi maklumat bibliografi yang boleh disahkan sebagai dipalsukan merentas 14 kertas, semuanya daripada 2025 dan 2026. Di SIGCSE Technical Symposium bilangannya meningkat daripada 3 dalam prosiding 2025 kepada 17 dalam 2026, muncul dalam 2.3% kertas prosiding 2026. Tujuh belas daripada 30 itu ialah hibrid yang memasangkan tajuk sebenar dengan pengarang yang dipalsukan atau tidak betul.

Kiraan mereka ialah batas bawah yang disengajakan, dan mereka membentangkan masalah itu sebagai dikongsi dan bukannya diselesaikan oleh perisian. Pengarang patut mengesahkan setiap karya yang dipetik, terutamanya apabila AI generatif digunakan dalam penulisan; penyemak tidak dapat mengaudit setiap rujukan, jadi tempat penerbitan mengguna pakai pemeriksaan bersasar; penerbit patut memperbaiki metadata. Pengesanan automatik mewarisi kelemahan metadata yang diperlakukannya sebagai kebenaran asas.

Kesan skala penulisan AI muncul dalam kajian bibliometrik kedua. [[ai-assisted-writing-research-teams|Wang et al. (2026)]] menganalisis 147,074 penerbitan daripada jurnal portfolio PLoS dan Nature sejak 2020 dan mengaitkan penulisan berbantukan AI dengan pasukan yang lebih kecil dan lebih condong kepada yang lebih junior. Pada peralihan ekstrem daripada tiada kepada bantuan AI sepenuhnya, saiz pasukan ialah 22.1% lebih kecil dalam PLoS dan 45.5% lebih kecil dalam Nature (Poisson β = −0.250 dan −0.607, kedua-duanya p < 0.01).

Impaknya tidak jelas terjejas. Kira-kira 7.34% kertas PLoS berbantukan AI dan 7.40% kertas Nature mencapai 5% teratas FWCI, melebihi kedua-dua kumpulan perbandingan yang ditulis manusia, dan perbandingan yang dipadankan menunjukkan kebarangkalian 3.0% dan 2.7% lebih tinggi bagi FWCI 5% teratas (kedua-duanya p < 0.01). Data itu bersifat pemerhatian, jadi penulis menolak dakwaan kausal yang kuat.

## Ejen berterusan dalam persekitaran penyelidikan

Melangkaui prompt tunggal, ejen berterusan sedang dibenamkan dalam ruang kerja penyelidikan itu sendiri. [[persistent-ai-agents-academic-research|Alzahrani (2026)]] melaporkan kajian kes 115 hari oleh penyelidik tunggal terhadap sesuatu ejen yang mempunyai memori tahan lama, fail setempat, alat luaran, rutin berjadual dan peranan yang didelegasikan, berjalan dalam ruang kerja seorang doktor-penyelidik.

Hasil deskriptifnya besar. Telemetri ejen utama yang boleh dipulihkan memegang 75,671 rekod yang telah dinyahduplikasi merentas 96 hari aktif, pecahan hari aktif 0.835; ruang kerja itu memegang 502 fail berkaitan memori, 17 direktori ejen yang dikonfigurasikan dan 57 fail kemahiran. Subset Mei yang ketat selama 25 hari memegang 627 peristiwa yang diselesaikan model dan 73,950,305 token yang direkodkan, yang mana 82.9% ialah bacaan cache, dengan kira-kira US\$1,961 dalam perbelanjaan sistem yang diperhatikan.

Sumbangan utama kajian itu ialah kerangka pengukuran — PARE-M — dibina kerana hasil yang sepatutnya disokong oleh ejen berterusan, seperti tadbir urus dan kos setiap artifak, tidak kelihatan kepada [[benchmark|penanda aras]] episodik. Penemuan negatif utamanya ialah jumlah interaksi agregat tidak menunjukkan pengurangan input manusia: apabila memori dan prosedur terkumpul, skop kerja yang didelegasikan mengembang, jadi corak terkuat ialah pengembangan kapasiti dan bukannya penggantian buruh yang terbukti.

Hadnya ialah had yang diundang oleh satu kes yang diperhatikan sendiri. Seorang penyelidik menjadi pengguna, pereka bentuk, sumber data, penganalisis dan benefisiari, tanpa kumpulan kawalan, tanpa tempoh garis dasar, dan tanpa pengekod bebas bagi peristiwa tadbir urus.

## Pelajar simulasi sebagai instrumen penyelidikan dan penilaian

[[simulating-students|Simulasi pelajar]] merangkumi teknik dan fenomenanya: cara membina pelajar sintetik yang keadaan pengetahuannya dan kesilapannya cukup setia untuk mewakili seseorang. Perkakas yang sama berfungsi sebagai instrumen penyelidikan dan penilaian: apa tujuan pelajar sintetik apabila sesuatu intervensi, instrumen, penanda aras atau tutor mesti diuji pada skala atau dalam keadaan yang tidak dapat dibekalkan oleh pelajar sebenar.

Penggunaan yang paling jelas ialah menilai sesuatu tutor merentas masa. [[educlaw-bench-pedagogical-llm-agents-2026|Lee et al. (2026)]] meletakkan tutor ejen dalam hubungan 30 hari dengan pelajar simulasi yang penguasaannya, daripada model [[knowledge-tracing|penjejakan pengetahuan]] yang dilatih pada data pelajar sebenar, memacu jawapannya. Menilai 10 penyesuai ejen, setiap penyesuai terhenti pada tahap mendatar dalam tempoh 5–10 hari jauh di bawah rujukan pembelajaran ideal, satu keputusan yang tidak dapat dicapai oleh penilaian satu sesi. Semakan kalibrasi terhadap ketepatan prob yang diperhatikan hampir rapat dengan pepenjuru (ECE 0.049, Brier 0.033 atas 1.19 juta percubaan).

Kesetiaan ialah prasyaratnya, dan ia boleh diukur. [[beagle-grounded-learner-emulation-2026|Wang et al. (2026)]] melaporkan penyimpangan tingkah laku daripada jejak pelajar sebenar DKL = 0.31 berbanding 0.53 bagi garis dasar terbaik, dan dalam ujian Turing dengan 71 penilai, jejaknya secara statistik tidak dapat dibezakan daripada data pelajar sebenar (ketepatan 52.8%, d′ = 0.15). Kegagalan yang perlu dielakkan ialah berat sebelah kompetensi: model yang diberi prompt menyelesaikan tugasan terlalu baik untuk mewakili orang baru.

Keadaan kepercayaan ialah bahagian yang mudah dipalsukan. [[llm-student-simulation-misconception-faithfulness|Do, Sonkar dan Sachan (2026)]] menunjukkan bahawa merentas tujuh model daripada 4B hingga 120B parameter, simulator meninggalkan [[misconceptions|salah faham]] yang ditetapkan dan menyelesaikan semula daripada pengetahuan dalaman pada kadar yang hampir seragam di bawah maklum balas bersasar, tidak sejajar dan generik. Mereka mengukur ini dengan Skor Selak Selektif dan meningkatkan kesetiaan sehingga +0.56 melalui latihan, dan itulah titiknya: [[prompt-engineering|pemberian prompt]] kepada persona tidak membina seorang pelajar.

Pelajar simulasi juga berfungsi sebagai katil ujian terkawal bagi instrumen penilaian itu sendiri. [[llm-judged-helpfulness-pedagogy-signal|Fan et al. (2026)]] memasangkan setiap satu daripada tiga asas tutor dengan satu pelajar simulasi lemah yang tetap di bawah protokol prapendaftaran dan mendapati rubrik kegunaan tujuan umum membawa sedikit isyarat [[pedagogy|pedagogi]], dengan tujuh dasar merangkumi 2.3 mata pedagogi yang dinilai dalam jalur 0.25 mata kegunaan yang dinilai. Giliran yang mendedahkan jawapan diikuti dengan kerja pelajar yang kurang bebas pada setiap asas.

Amarannya wajar dinyatakan secara terus terang: keputusan sesuatu [[simulation|simulator]] hanya sebaik simulator itu, dan liputannya cenderung kepada pelajar yang paling mudah.

## Penyelidikan pengamal: SoTL dan inkuiri bilik darjah

Penyelidikan pengamal ialah untaian yang paling sedikit didokumenkan oleh bukti. Kesarjanaan pengajaran dan pembelajaran serta penyelidikan bilik darjah ialah inkuiri pengamal — seorang guru mengkaji kursusnya sendiri, selalunya pada skala kecil, selalunya sebagai kajian kendiri — dan literatur tidak menyediakan akaun yang diteliti tentang penggunaan AI dalam mod itu.

Bukti yang paling hampir bersifat bersebelahan dan bukannya tepat pada sasaran. Pelajar pascasiswazah dalam [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai dan Chan (2026)]] sedang belajar menjadi penyelidik, bukan mengkaji pengajaran mereka sendiri. Pasukan dalam [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] menjalankan semakan antara disiplin yang formal, bukan projek setempat. Kajian bibliometrik memerihalkan disiplin dan penerbit, bukan bilik darjah.

Pernyataan yang jujur oleh itu ialah satu jurang dan bukannya satu penemuan. Inkuiri pengamal berbantukan AI mungkin meluas dan hampir tidak terdokumenkan; membentangkan bukti automasi semakan dan bibliometrik seolah-olah ia menetapkan cara seorang pensyarah patut menggunakan AI untuk mengkaji pengajarannya sendiri ialah melampaui batas.

Apa yang boleh dibawa merentas ialah satu disposisi dan bukannya satu hasil: namakan peranan AI dalam kaedah, kekalkan keputusan tafsiran pada manusia, dan laporkan apa yang telah dan belum disahkan.

## Apa yang belum ditetapkan oleh bukti

- **Tiada perbandingan langsung.** Martin et al. mengemukakan perbandingan antara kaedah berbantukan AI dan kaedah tradisional sebagai kerja masa depan. Tiada artikel sauh yang menunjukkan bahawa sesuatu metodologi AI menghasilkan kesimpulan yang lebih sah.
- **Reka bentuk nipis sepanjangnya.** Sauh-sauhnya ialah satu cadangan kerangka, satu akaun reflektif satu pasukan, satu laporan bengkel, satu kajian kumpulan fokus, dan bibliometrik pemerhatian. Tiada satu pun [[rct|percubaan terkawal]] bagi sesuatu kaedah berbantukan AI.
- **Jurang pelaporan, bukan audit amalan.** PRISMA-LLM membaca kesenyapan pada peringkat kertas; aliran kerja yang tiada penilaian dalam kertasnya mungkin masih disahkan di tempat lain.
- **Penyelidikan pengamal kurang diwakili.** Hanya segelintir kajian menyebut SoTL atau penyelidikan bilik darjah, jadi bukti itu tidak dapat mendasari dakwaan tentang guru yang mengkaji amalan mereka sendiri.
- **Sasaran yang bergerak.** Alat bertambah baik lebih pantas daripada penerbitan, jadi penemuan tentang aliran kerja 2025 memerihalkan generasi sistem yang mungkin tidak lagi wujud dalam bentuk itu.

## Salah faham lazim

- **"Kertas LLM dan kertas perisian dinilai sama baiknya."** Sejak 2023, **38.0% kertas perisian dan produk melaporkan tiada penilaian langsung, berbanding 9.3% kertas LLM**. Jurangnya besar dan ia berlawanan dengan andaian bahawa perkakasan yang lebih baharu diuji dengan kurang ketat.
- **"Berstrata mengikut tugasan membetulkan jurang itu."** **Jurang itu kekal selepas berstrata**: dalam penyaringan dan pemilihan, kertas perisian purata **3.2 item penilaian substantif dengan 39.3% melaporkan tiada**, manakala kertas LLM purata lebih banyak. Perbezaan itu ialah sifat sistematik kelas kertas, bukan sifat tugasan.
- **"Penilaian positif bermaksud aliran kerja itu memenuhi piawaian yang dimaksudkan."** Dalam kalangan **118 kertas LLM dengan penilaian positif semata-mata, 52% masih melaporkan sekurang-kurangnya satu kebimbangan bahawa aliran kerja itu berada di bawah piawaian yang diperlukan untuk peranannya**. Separuh daripada penilaian positif itu mengandungi penafiannya sendiri.

## Citation

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.

Wang, X., Dadashipour, F., Basori, Maeda, Y., & Richardson, J. C. (2026). [Scaffolding systematic reviews in learning design and technology through mentoring and AI integration](https://doi.org/10.1007/s11423-026-10629-8). *Educational Technology Research and Development*.

Dai, W., & Chan, C. K. Y. (2026). [Shaping responsible GenAI use in research through AI literacy-oriented guidelines: Insights from postgraduate students](https://doi.org/10.1186/s41239-026-00609-6). *International Journal of Educational Technology in Higher Education, 23*, 33.

Denny, P., Barbre, G., Blake, M., Hua, Y. C., Leinonen, J., Luxton-Reilly, A., Prather, J., & Reeves, B. N. (2026). [Testing Our Foundations: Citation Trends, Errors, and Emerging Hallucinations in the Computing Education Literature](https://arxiv.org/abs/2609.16574). arXiv preprint.

Zabaleta, M., & Lin, B. (2026). [PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews](https://arxiv.org/abs/2609.11559). arXiv preprint.

Liu, Y., Arguello, J., Hoeber, O., et al. (2026). [Report on CHIIR 2026 Workshop on Generative AI and Academic Search (GAI&AS)](https://arxiv.org/abs/2606.08936). *ACM SIGIR Forum*.

Alzahrani, A. H. (2026). [Persistent AI Agents in Academic Research: A Single-Investigator Implementation Case Study](https://arxiv.org/abs/2605.26870). arXiv preprint.

Wang, H., Zhang, M., Bu, Y., Zhao, S. X., & Liu, M. (2026). [Smaller, Younger, and More Impactful: How AI-Assisted Writing Transforms Research Teams](https://arxiv.org/abs/2605.27404). arXiv preprint.

Lee, U., Lee, S., Jeong, Y., Lee, E., Shin, M., & Kwon, H. (2026). [EduClaw-Bench: A Long-Horizon Benchmark for Pedagogical LLM Agents with Simulated Learners](https://arxiv.org/abs/2608.03206). arXiv preprint.

Wang, H. D., Cohn, C., Xu, Z., Guo, S., Biswas, G., & Ma, M. (2026). [BEAGLE: Behavior-Enforced Agent for Grounded Learner Emulation](https://arxiv.org/abs/2602.13280). arXiv preprint.

Do, H., Sonkar, S., & Sachan, M. (2026). [Simulating Students or Sycophantic Problem Solving? On Misconception Faithfulness of LLM Simulators](https://arxiv.org/abs/2605.12748). arXiv preprint.

Fan, S., Deng, B., Xu, M., Liu, J., & Zhang, H. (2026). [Rethinking LLM-Judged Helpfulness as a Pedagogy Signal: A Pre-Registered Audit Across Tutor Models](https://arxiv.org/abs/2607.28128). arXiv preprint.

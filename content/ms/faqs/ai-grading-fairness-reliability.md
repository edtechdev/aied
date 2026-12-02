---
title: "Bolehkah Saya Menggunakan AI untuk Menggred Kerja Pelajar secara Adil dan Boleh Dipercayai?"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "faqs/ai-grading-fairness-reliability"
source_updated: "2026-12-02T10:05:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
connected_faqs: [redesign-assessment-ai-era, ai-feedback-at-scale, should-we-use-ai-detectors, checking-whether-educational-ai-works, ai-bias-fairness-education]
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
weight: 84
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [automated-assessment, assessment-validity, ai-feedback-quality, summative-assessment, feedback]
methods: [quantitative-research, mixed-methods-research]
research_method: [experiment, case study]
audience: [instructors, assessment designers, assessment professionals, administrators]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Anda ada [[rubrics|rubrik]] yang anda yakini, lebih banyak penyerahan daripada jam yang tersedia, dan satu alat yang mengembalikan skor serta beberapa perenggan yang yakin dalam masa yang diambil untuk membaca satu esei. Anda mencubanya pada kerja yang sudah anda gred. Separuh skor kelihatan betul. Satu kelihatan pemurah secara pelik, satu keras secara pelik, dan anda belum dapat menentukan sama ada itu salah alat atau salah esei.

Inilah jawapan ringkasnya: penggredan AI mendapat tempat sebagai pembantu yang diselia atau pembaca kedua, pada tugasan yang telah anda semak terhadap kerja yang sudah anda tanda. Persetujuan tidak berpindah merentas jenis pentaksiran. Dalam satu peperiksaan farmasi dengan 16 pelajar, [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat et al. (2026)]] mendapati persetujuan hampir sempurna pada jenis item objektif dan persetujuan yang tidak boleh dipercayai pada respons terbuka. Merentas tiga universiti England, [[opraise-automated-marking-ai-assessment-2026|projek OpRaise]] mendapati penilai AI dan manusia bersetuju tentang band gred ijazah antara 35% dan 65% daripada masa bergantung pada institusi, dengan markah dimampatkan ke arah tengah. Justifikasi yang lancar bukan bukti bahawa kriteria anda telah digunakan. Sama ada keputusan itu [[assessment-validity|sah untuk keputusan anda]] ialah soalan setempat yang perlu anda jawab sendiri, dan [[human-in-the-loop-ai|seorang manusia kekal bertanggungjawab]] atas apa-apa yang menjadi gred tercatat.

## Versi ringkas

**1.** Namakan peranan sebelum anda menjalankan apa-apa: pembantu maklum balas, pembaca kedua, atau penilai utama. Ketiga-tiganya memerlukan jumlah bukti yang berbeza.

**2.** Mulakan dengan peranan paling kecil akibatnya yang menyelesaikan masalah sebenar anda. Jika kunci deterministik sudah memadai, LLM menambah risiko dan bukan nilai.

**3.** Kalibrasi pada kerja yang sudah anda gred, termasuk penyerahan yang kuat, lemah, sempadan dan berstruktur luar biasa. Contoh yang mudah bukan bukti apa-apa.

**4.** Asingkan set kalibrasi daripada set ujian, jika tidak anda hanya mengukur sejauh mana anda menala alat itu kepada esei yang biasa.

**5.** Laporkan persetujuan tepat, perbezaan skor dan arah bias, bukan korelasi. Semak sempadan lulus/gagal secara khusus.

**6.** Beritahu pelajar peranan alat itu, siapa yang menentukan gred, dan cara meminta semakan.

## Tentukan apa yang dibenarkan untuk dilakukan oleh AI

Tiga susunan dipanggil "penggredan AI" dan masing-masing membawa kewajipan yang berbeza.

**Pembantu maklum balas** merangka komen atau menandakan kemungkinan keciciran untuk anda terima, tulis semula atau buang. Risikonya terbatas kepada kualiti komen, dan anda membaca semuanya sebelum ia sampai kepada pelajar. **Pembaca kedua** mencadangkan skor kriteria atau menandakan percanggahan untuk menstruktur pemarkahan anda sendiri. Kesalahannya perlu berguna dan bukan sekadar salah: tanda yang menghantar anda kembali kepada penyerahan yang mungkin anda tandakan secara sambil lewa memang berbaloi. **Penilai utama** menghasilkan skor yang menjadi gred tercatat. Itulah susunan yang tidak disokong oleh bukti di luar kes sempit yang disahkan secara setempat.

Pilih tangga terendah yang menangani kekangan sebenar anda. Jika beban pemarkahan anda datang daripada menyemak kunci jawapan tetap, pemarkahan deterministik biasa lebih telus dan lebih boleh diaudit daripada [[llm|model bahasa]], dan kajian farmasi itu mencadangkan kelebihan LLM pada item objektif sebahagiannya ialah artifak daripada diberi jawapan betul semasa penggredan. Simpan model untuk kerja yang memerlukan tafsiran, kemudian semak tafsiran itu.

[[automated-assessment|Pentaksiran automatik]] merangkumi jentera yang lebih luas bagi pemarkahan, moderasi dan penjanaan maklum balas. Soalan pertimbangan di bawahnya ialah sama ada mana-mana jentera itu cukup adil dan cukup boleh dipercayai untuk merekodkan gred.

## Apa yang sebenarnya ditunjukkan oleh bukti

Persetujuan bergantung pada jenis item. [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat et al. (2026)]] menggred peperiksaan farmasi format bercampur yang disiapkan oleh 16 pelajar dan melaporkan keselarasan dengan penggredan fakulti antara 0.935 dan 1.000 bagi item aneka pilihan, pilih-semua-yang-berkenaan dan isi-tempat-kosong. Persetujuan pada respons subjektif terbuka tidak boleh dipercayai. Dua butiran lebih penting daripada tajuk utamanya. Jawapan betul dibekalkan semasa penggredan, yang menyanjung keputusan item objektif, dan penambahan rubrik tidak meningkatkan persetujuan secara konsisten, yang melemahkan andaian lazim bahawa rubrik yang baik menukar LLM menjadi penanda yang konsisten. 16 pelajar tidak dapat menyokong dakwaan tentang kursus anda. Variasi dalam satu peperiksaan itulah dapatan yang boleh dipindahkan: sistem yang mengendalikan bahagian aneka pilihan anda tidak berkata apa-apa tentang esei anda.

Persetujuan band adalah sederhana dan tidak sekata. [[opraise-automated-marking-ai-assessment-2026|Laporan OpRaise]] meneliti esei psikologi sarjana muda yang autentik dan mendapati persetujuan antara penilai AI dan manusia pada band gred ijazah UK sebanyak 63% di Cambridge, 53% di Nottingham dan 35% di Manchester Metropolitan. Markah dimampatkan ke arah tengah, dengan ekor ditanda paling tidak tepat: esei yang ditanda 75 oleh manusia diberi skor beberapa mata lebih rendah oleh setiap sistem AI, dan esei yang ditanda 50 diberi skor beberapa mata lebih tinggi. Pemampatan itulah kegagalan yang perlu diberi perhatian, kerana ia memudaratkan khususnya pelajar di bahagian atas dan bawah taburan anda sambil membiarkan bahagian tengah kelihatan baik. Ini ialah laporan projek dan bukan percubaan yang disemak rakan setara, dan ia amaran paling berguna dalam pangkalan bukti ini.

Berapa banyak band yang anda gunakan menetapkan siling sebelum sebarang prompt. [[kainth-classification-vs-generative-ai-grading-2026|Kainth (2026)]] melaporkan persetujuan tepat sebanyak 89% pada rubrik dua band, menurun kepada 46% pada rubrik lima band dan pulih kepada 83% apabila model itu yakin, merentas 39,500 esei dan 144 rubrik. Peraturan juga mula mengikat: pendirian Ofqual 2024 ialah penggunaan AI sebagai satu-satunya penanda kerja pelajar tidak mematuhi peraturannya, dan Akta AI EU mengklasifikasikan sistem yang menilai hasil pembelajaran sebagai berisiko tinggi.

Markah anda sendiri ialah rujukan yang tidak sempurna. Pensyarah tidak bersetuju antara satu sama lain, dan skor anda sebelum ini pada esei yang serupa ialah pertimbangan, bukan kebenaran asas. Persetujuan dengan seorang penanda menetapkan keselarasan dengan penanda itu, yang tidak sama dengan keadilan. Jika taruhannya mewajarkan, gunakan pembaca kedua yang berkelayakan untuk memutuskan kes sukar, dan anggap percanggahan antara AI dan penanda manusia sebagai isyarat untuk membaca semula kerja itu dan bukan sebagai keputusan tentang pihak mana yang betul.

Konsistensi dan pertimbangan yang wajar menyimpang. Model boleh mengembalikan skor yang hampir serupa pada larian semula sambil menggunakan kriteria anda dengan teruk, kerana kebolehulangan mengukur kestabilan, bukan kesahan. Ekor OpRaise menunjukkan corak itu: sistem itu stabil dan salah tentang esei yang paling penting.

## Sahkan prosedur sebelum ia menyentuh gred

Lakukan ini pada penyerahan yang telah ditaksir sebelum ini dan dilindungi dengan sewajarnya, yang merangkumi respons yang benar-benar anda terima: kuat, lemah, sempadan, tidak lengkap, berstruktur luar biasa, dan jawapan betul yang dinyatakan dengan cara yang tidak biasa.

**1. Nyatakan kriteria dan tuntut bukti.** Berikan tugasan, rubrik, peraturan pemarkahan dan contoh bagaimana jawapan alternatif yang sah memperoleh kredit. Minta justifikasi ringkas pada aras kriteria yang terikat pada petikan yang boleh dikenal pasti. Kemudian semak justifikasi itu terhadap penyerahan itu sendiri.

**2. Asingkan kalibrasi daripada penilaian.** Tala pada satu set, uji pada set yang lain. Tanpa pemisahan itu anda tidak dapat membezakan prosedur yang disahkan daripada prosedur yang hanya sesuai dengan baik.

**3. Ukur keputusan yang penting.** Rekod persetujuan tepat, saiz dan arah perbezaan skor, dan sama ada model secara sistematik memberi markah lebih tinggi atau lebih rendah. Teliti sempadan lulus/gagal dan sempadan penting lain secara berasingan. Korelasi tinggi boleh wujud di atas anjakan yang sistematik.

**4. Uji kebolehulangan dan tingkah laku subkumpulan.** Jalankan semula sebahagian kecil di bawah tetapan yang sama. Cari ralat pada aras kriteria dan sama ada bahasa, pemformatan atau gaya yang sah disalah anggap sebagai pemahaman yang lebih lemah. Bilangan subkumpulan yang kecil menyokong sikap berhati-hati, bukan dakwaan keadilan.

**5. Tulis peraturan eskalasi.** Tentukan kes mana yang sentiasa mendapat pemarkahan manusia dan bagaimana percanggahan diselesaikan. Jangan biarkan keyakinan yang dinyatakan oleh model membuat keputusan; keyakinan perlu disahkan terhadap ralat yang diperhatikan sebelum ia boleh diberi berat.

**6. Lindungi aliran kerja.** Gunakan persekitaran yang diluluskan, minimumkan maklumat pengenalan, dan asingkan rubrik serta arahan daripada kandungan yang diserahkan. Pemisahan itu menjadikan manipulasi lebih sukar disembunyikan. Ia tidak menjadikannya mustahil.

**7. Rekod apa yang akan membatalkan semakan itu.** Simpan model dan versinya, prompt, rubrik dan tetapan. Kemas kini model atau semakan rubrik ialah sebab untuk mengulangi semakan yang mewakili dan bukan menganggap kesinambungan.

## Jadikan susunan itu kelihatan kepada pelajar

Pelajar berhak tahu peranan alat itu, siapa yang menentukan, dan cara membantah sesuatu keputusan. Pendedahan yang kabur menghasilkan syak wasangka; butiran menghasilkan hubungan yang boleh dilaksanakan. Sesuatu seperti: "Alat AI yang diluluskan mungkin merangka komen rubrik pada draf anda. Saya menyemak setiap komen dan menentukan gred anda. Hubungi saya jika sesuatu komen salah menggambarkan kerja anda." Kemudian jadikan kenyataan itu benar.

Dua arah kegagalan memerlukan perhatian berasingan. Potongan berlebihan ialah yang dilaporkan oleh pelajar, dan ia mendominasi rayuan. Kredit yang tidak diperoleh ialah yang tidak disebut dan secara senyap merosakkan rekod. Ambil sampel untuk kedua-duanya, dan masukkan jam pengesahan anda apabila anda menilai sama ada aliran kerja itu benar-benar menjimatkan sesuatu.

## Apa yang akan datang kembali kepada anda

**"Manusia juga berat sebelah."** Memang benar, dan itulah sebabnya perbandingan memerlukan kriteria yang jelas dan bukan skor seorang penanda sebagai piawaian. Sebaran institusi OpRaise ialah hujahnya di sini: jika penanda manusia di tiga universiti menghasilkan persetujuan band yang begitu berbeza dengan sistem yang sama, rujukan manusia ialah sebahagian daripada apa yang perlu dinyatakan, bukan kayu ukur yang tetap.

**"Rubrik menjadikannya objektif."** Rubrik menjadikan jangkaan jelas. Menggunakannya kekal sebagai tafsiran, dan kajian farmasi itu mendapati pembekalan rubrik tidak meningkatkan persetujuan secara konsisten. Apa yang diperoleh daripada rubrik ialah piawaian yang boleh disemak bagi justifikasi, bukan jaminan bagi skor.

**"Saya perlu menyemak semuanya, dan itu memusnahkan tujuannya."** Bagi sesetengah tugasan itulah kesimpulan yang betul, dan jawapannya ialah menyempitkan kerja itu. Merangka komen daripada nota pemarkahan anda sendiri membiarkan pertimbangan itu dengan anda dan menghapuskan kerja menaip. Tanda pembaca kedua pada penyerahan sempadan menumpukan perhatian anda di tempat yang mengubah keputusan.

**"Rakan sekerja saya mencubanya dan ia berkesan."** Tanyakan apa yang mereka ukur. Penilaian positif wujud bersama ralat dalam literatur ini secara rutin, dan rakan sekerja yang membaca beberapa output yang masuk akal telah menjalankan demonstrasi, bukan pengesahan. Persoalannya ialah apa yang akan dilakukan oleh prosedur mereka terhadap esei yang paling akhir akan anda perhatikan.

## Apa yang perlu dilakukan minggu ini

**1.** Pilih satu pentaksiran dan tuliskan satu peranan yang akan dimainkan oleh AI. Tuliskan bukti apa yang membolehkan anda menaikkannya satu tangga lebih tinggi.

**2.** Jalankannya pada lima penyerahan yang sudah anda gred, dipilih supaya merangkumi satu yang kuat, satu yang lemah, satu yang sempadan dan satu dengan struktur yang luar biasa tetapi sah.

**3.** Catat setiap percanggahan bersama kerja dan kriterianya, dan namakan ralat yang anda anggap tidak boleh diterima dan bukan sekadar salah.

**4.** Uji sama ada perbezaan skor bergerak dalam arah yang konsisten, dan semak sempadan lulus/gagal anda secara berasingan.

**5.** Rangka perenggan pendedahan untuk pelajar dan laluan untuk semakan, dan bandingkan masa pengesahan anda dengan masa pemarkahan yang anda elakkan.

## Ke mana untuk pergi seterusnya

[[assessment-validity|Kesahan pentaksiran]] ialah konsep yang menentukan soalan-soalan ini: sama ada bukti menyokong inferens yang anda ingin buat. [[automated-assessment|Pentaksiran automatik]] merangkumi teknologi dan prestasi terukurnya merentas format, dan [[ai-feedback-at-scale]] menangani masalah bersebelahan iaitu komen yang dijana dan sama ada pelajar bertindak balas terhadapnya.

Untuk apa yang sepatutnya diwakili oleh gred apabila pelajar menggunakan AI, termasuk penggantian konstruk dan bukti proses yang disahkan, lihat [[redesign-assessment-ai-era|mereka bentuk semula pentaksiran dalam era AI]]. Untuk sama ada pengesanan boleh menggantikan reka bentuk tugasan yang boleh dipertahankan, lihat [[should-we-use-ai-detectors|sama ada untuk menggunakan pengesan AI]]. Untuk soalan penilaian di bawah kesemuanya, lihat [[checking-whether-educational-ai-works|menyemak sama ada AI pendidikan berkesan]].

/**
 * Copy for the FAQ index page (`/aied/faq`). The questions themselves come from
 * the `faqs` collection.
 */
export interface FaqStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraph. May contain inline HTML and links. */
  introHtml: string;
  /** Second intro paragraph, pointing at the bring-your-own-assistant page. */
  assistantHtml: string;
  /** Shown when the collection is empty. */
  empty: string;
  /**
   * Optional localized labels for the FAQ index sections, keyed by the English
   * heading from src/data/faqIndex.ts. A locale without an entry falls back to the
   * English heading, which is the site's usual rule for an untranslated heading.
   */
  sectionHeadings?: Record<string, string>;
  /** Optional localized section blurbs, keyed the same way. */
  sectionBlurbs?: Record<string, string>;
}

const ms: FaqStrings = {
  title: 'Soalan Lazim',
  h1: 'Soalan Lazim',
  introHtml:
    'Bahagian ini menjawab soalan lazim tentang <strong>AI dalam pendidikan</strong> — apa kata penyelidikan tentang bagaimana AI mempengaruhi pengajaran dan pembelajaran, serta bagaimana pendidik, pengajar dan pereka bentuk pembelajaran boleh melaksanakan bukti itu dalam amalan. Setiap jawapan menyaring dapatan daripada penyelidikan yang diringkaskan di seluruh pangkalan pengetahuan ini, menghubungkan soalan itu dengan <a href="/aied/concepts/">konsep</a> dan artikel yang berkaitan untuk bacaan lebih mendalam.',
  assistantHtml:
    'Ada soalan yang belum dijawab di sini? Tanya pembantu AI anda sendiri melalui halaman <a href="/aied/ai">Gunakan Pangkalan Pengetahuan Ini dengan Pembantu AI Anda Sendiri</a>, yang menunjukkan cara menghalakan ejen ke katalog penuh untuk jawapan berasas yang bersitasi.',
  empty: 'Belum ada Soalan Lazim.',
  sectionHeadings: {
    "Start here": "Mula di sini",
    "Course and institutional policy": "Dasar kursus dan institusi",
    "Designing courses and activities": "Mereka bentuk kursus dan aktiviti",
    "Assessment, feedback and integrity": "Pentaksiran, maklum balas dan integriti",
    "How students learn and use AI": "Cara pelajar belajar dan menggunakan AI",
    "Particular learners, access and wellbeing": "Pelajar tertentu, akses dan kesejahteraan",
    "Careers and AI literacy": "Kerjaya dan literasi AI",
    "Building and evaluating educational AI": "Membina dan menilai AI pendidikan",
    "Research practice": "Amalan penyelidikan",
  },
  sectionBlurbs: {
    "Start here": "Dua soalan menyeluruh yang wajar dibaca sebelum soalan yang lebih khusus, apa pun peranan anda.",
    "Course and institutional policy": "Untuk pengajar yang menulis peraturan yang akan dibaca oleh pelajar, serta pentadbir dan pembangun akademik yang menetapkannya di peringkat program.",
    "Designing courses and activities": "Untuk sesiapa yang memutuskan di mana AI masuk ke dalam sesuatu tugasan, semester atau kursus dalam talian, dan untuk pengajar yang mahukan masa mereka kembali seperti yang sepatutnya dijimatkan oleh AI.",
    "Assessment, feedback and integrity": "Ini kelompok terbesar, kerana di sinilah buktinya paling tajam dan di sinilah kesannya sampai ke rekod pelajar.",
    "How students learn and use AI": "Untuk soalan tentang apa yang sebenarnya diperoleh pelajar, apa yang berisiko mereka hilang, dan bagaimana pembelajaran kekal bersama mereka.",
    "Particular learners, access and wellbeing": "Untuk pengajar dan kakitangan sokongan yang menyesuaikan reka bentuk dengan siapa yang benar-benar ada di dalam bilik darjah, dan untuk pentadbir yang memikirkan siapa yang tiada.",
    "Careers and AI literacy": "Untuk pereka bentuk kurikulum dan pemimpin program yang menjawab pelajar yang bertanya untuk apa semua ini.",
    "Building and evaluating educational AI": "Untuk pembangun, pereka bentuk pembelajaran dan penyelidik yang membawa tutor, simulasi atau platform ke dalam kursus sebenar.",
    "Research practice": "Untuk penyelidik yang melaporkan, menyemak atau merancang kerja dalam bidang ini.",
  },
};

export default ms;

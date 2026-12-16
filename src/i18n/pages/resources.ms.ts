/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const ms: ResourcesStrings = {
  title: 'Sumber',
  h1: 'Alat dan Sumber Percuma',
  introHtml: [
    'Satu set alat, koleksi, instrumen dan format percuma yang dipilih untuk AI dalam pendidikan: perkara yang boleh anda gunakan hari ini, bukan penyelidikan yang perlu anda baca dahulu. Kebanyakannya dibuat oleh pendidik, pereka bentuk pembelajaran, pustakawan dan penyelidik, dan banyak daripadanya dibina dengan bantuan AI oleh orang yang bukan pembangun profesional.',
    'Tidak semua yang ada di sini bersifat interaktif. Selain alat pelayar dan tutor AI, terdapat pustaka prompt sedia guna, koleksi aktiviti bilik darjah, dokumen taklimat dan dasar, instrumen pentaksiran, serta format fail terbuka. Setiap entri memautkan ke halaman tentang alat itu: siapa pembuatnya, jenisnya, sama ada kod sumbernya terbuka, berapa kosnya, dan bila pautannya terakhir disemak.',
    'Setiap entri memautkan ke laman luar yang tidak dikawal oleh pangkalan pengetahuan ini, dan pautannya disemak secara berkala; setiap halaman memaparkan tarikh pautannya terakhir disahkan. Jika sesuatu alat telah berpindah, ditutup, atau belum tersenarai sedangkan wajar ada di sini, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">buka isu</a> di repositori.',
  ],
  empty: 'Belum ada sumber.',
  groupLabels: {
    application: 'Aplikasi',
    'ai tutor': 'Tutor AI',
    'custom app builder': 'Pembina aplikasi dan bahan pembelajaran AI (dengan RAG)',
    'agent skill': 'Kemahiran ejen',
    'developer tool': 'Alat pembangun dan pelayan',
    'prompt or gem library': 'Pustaka prompt',
    'collection of tools': 'Koleksi alat',
    'app gallery': 'Galeri aplikasi bilik darjah',
    'collection of activities': 'Koleksi aktiviti',
    'assessment instrument': 'Alat pentaksiran dan maklum balas',
    'open format or specification': 'Format dan spesifikasi terbuka',
    'research collection': 'Penyelidikan dan bukti',
    'ebook or guide': 'E-buku dan panduan',
    'case study collection': 'Koleksi kajian kes',
    'dataset or benchmark': 'Set data dan penanda aras',
  },
  listUi: {
    search: 'Cari sumber',
    all: 'Semua',
    cost: 'Kos',
    free: 'Percuma',
    freeAccount: 'Percuma dengan akaun',
    freemium: 'Freemium',
    openness: 'Keterbukaan',
    open: 'Sumber terbuka atau lesen terbuka',
    notOpen: 'Tidak terbuka',
    openSource: 'Sumber terbuka',
    openLicensed: 'Lesen terbuka',

    sort: 'Susun mengikut',
    sortName: 'Nama (A–Z)',
    sortUpdated: 'Baru dikemas kini',
    showing: 'Menunjukkan {shown} daripada {total}',
    noResults: 'Tiada sumber ditemui.',
    clear: 'Kosongkan penapis',
  },
};

export default ms;

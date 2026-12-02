/**
 * Search page copy, per locale. The filter-bar labels are translated; the facet
 * values that come from the content (disciplines, levels, concept slugs) are
 * content, not chrome, so they stay as authored on the (English) page they
 * describe — the convention for untranslated content.
 */
export interface SearchStrings {
  title: string;
  h1: string;
  intro: string;
  corpusIntro: string;
  placeholder: string;
  filterLabels: {
    page_type: string;
    discipline: string;
    level: string;
    audience: string;
    research_method: string;
    page_kind: string;
  };
}

const ms: SearchStrings = {
  title: 'Carian',
  h1: 'Carian',
  intro: 'Cari dalam kalangan artikel dan konsep. Gunakan penapis untuk menyempitkan hasil.',
  corpusIntro:
    'Semua yang terdapat dalam pangkalan pengetahuan ini boleh dicari — termasuk Soalan Lazim serta halaman alat dan sumber percuma. Pada masa ini ia mengandungi:',
  placeholder: 'Cari artikel, konsep dan Soalan Lazim...',
  filterLabels: {
    page_type: 'Jenis',
    discipline: 'Disiplin',
    level: 'Tahap',
    audience: 'Khalayak sasaran',
    research_method: 'Reka bentuk kajian',
    page_kind: 'Jenis halaman',
  },
};

export default ms;

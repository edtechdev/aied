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
    browseCategory: string;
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
    sortAdded: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const el: ResourcesStrings = {
  title: 'Πόροι',
  h1: 'Δωρεάν εργαλεία και πόροι',
  introHtml: [
    'Μια επιμελημένη συλλογή από δωρεάν εργαλεία, συλλογές, εργαλεία μέτρησης και μορφότυπα για την τεχνητή νοημοσύνη στην εκπαίδευση: πράγματα που μπορείτε να χρησιμοποιήσετε σήμερα, παρά έρευνα που πρέπει πρώτα να διαβάσετε. Τα περισσότερα έχουν κατασκευαστεί από εκπαιδευτικούς, σχεδιαστές διδασκαλίας, βιβλιοθηκονόμους και ερευνητές, και πολλά αναπτύχθηκαν με τη βοήθεια της AI από ανθρώπους που δεν είναι επαγγελματίες προγραμματιστές.',
  ],
  empty: 'Δεν υπάρχουν ακόμη πόροι.',
  groupLabels: {
    application: 'Εφαρμογές',
    'ai tutor': 'Εκπαιδευτικοί βοηθοί AI',
    'custom app builder': 'Δημιουργοί εφαρμογών και υλικού μάθησης AI (με RAG)',
    'agent skill': 'Δεξιότητες πράκτορα',
    'developer tool': 'Εργαλεία για προγραμματιστές και διακομιστές',
    'prompt or gem library': 'Βιβλιοθήκες prompt',
    'collection of tools': 'Συλλογές εργαλείων',
    'app gallery': 'Συλλογές εφαρμογών τάξης',
    'collection of activities': 'Συλλογές δραστηριοτήτων',
    'assessment instrument': 'Εργαλεία αξιολόγησης και ανατροφοδότησης',
    'open format or specification': 'Ανοιχτές μορφές και προδιαγραφές',
    'research collection': 'Έρευνα και τεκμήρια',
    'ebook or guide': 'Ηλεκτρονικά βιβλία και οδηγοί',
    'case study collection': 'Συλλογές μελετών περίπτωσης',
    'dataset or benchmark': 'Σύνολα δεδομένων και σημεία αναφοράς',
  },
  listUi: {
    search: 'Αναζήτηση πόρων',
    browseCategory: 'Κατηγορίες',
    all: 'Όλα',
    cost: 'Κόστος',
    free: 'Δωρεάν',
    freeAccount: 'Δωρεάν με λογαριασμό',
    freemium: 'Freemium',
    openness: 'Ανοιχτότητα',
    open: 'Ανοιχτός κώδικας ή ανοιχτή άδεια',
    notOpen: 'Μη ανοιχτό',
    openSource: 'Ανοιχτός κώδικας',
    openLicensed: 'Ανοιχτή άδεια',

    sort: 'Ταξινόμηση κατά',

    sortAdded: 'Πρόσφατα προστέθηκαν',
    sortName: 'Όνομα (A–Z)',
    sortUpdated: 'Πρόσφατα ενημερωμένα',
    showing: 'Εμφάνιση {shown} από {total}',
    noResults: 'Δεν βρέθηκαν πόροι.',
    clear: 'Καθαρισμός φίλτρων',
  },
};

export default el;

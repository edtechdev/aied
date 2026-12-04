/**
 * Copy for the concept index page (`/aied/concepts/`). The concepts themselves
 * come from src/data/conceptIndex.ts, and the strand headings and blurbs are
 * generated from concepts.registry.yaml, so none of that list is repeated here.
 */
export interface ConceptsStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** What this page is and what a concept page holds. May contain inline HTML. */
  introHtml: string;
  /** Other ways into the knowledge base, and the offline editions. */
  browseHtml: string;
  /** Count line above the sections. `{count}` and `{strands}` are substituted. */
  countTemplate: string;
  /**
   * The one-sentence description under each section heading, keyed by the
   * section's English heading as it appears in src/data/conceptIndex.ts.
   * Sections with no blurb are omitted.
   */
  strandBlurbs: Record<string, string>;
  /** Shown when the registry yields no concepts. */
  empty: string;
}

const ta: ConceptsStrings = {
  title: 'கருத்துகள்',
  h1: 'கருத்துகள்',
  introHtml:
    'தளத்தில் உள்ள ஒவ்வொரு கருத்துப் பக்கமும், இடது பக்கப்பட்டியில் உள்ள அதே பிரிவுகளில் அமைந்துள்ளன. ஒவ்வொன்றும் AI மற்றும் கல்வியில் ஒரு கருத்தின் பொருள் என்ன என்பதையும், அதைப் பற்றி ஆய்வுகள் என்ன கண்டறிந்தன என்பதையும், எந்த ஆய்வுகளை அது அடிப்படையாகக் கொண்டுள்ளது என்பதையும் கூறுகிறது. <a href="/aied/concepts/ai-education/">கல்வியில் செயற்கை நுண்ணறிவு</a> இவற்றை இணைக்கும் குடைக் கருத்து.',
  browseHtml:
    'கருத்துப் பக்கங்கள் ஆஃப்லைனில் படிக்க <a href="/aied/aied.epub">EPUB</a> அல்லது <a href="/aied/aied.pdf">PDF</a> வடிவிலும் கிடைக்கின்றன. மாறாக ஒரு கேள்வி, ஆய்வுக்கட்டுரை, கருவி, தேடல் அல்லது உங்கள் சொந்த உதவியாளரிலிருந்து தொடங்க வேண்டுமானால், <a href="/aied/faq">அடிக்கடி கேட்கப்படும் கேள்விகள்</a>, <a href="/aied/journal">இதழ்</a>, <a href="/aied/resources">வளங்கள்</a>, <a href="/aied/search">தேடல்</a> அல்லது <a href="/aied/ai">AI பக்கம்</a> பார்க்கவும்.',
  countTemplate: '{count} கருத்துப் பக்கங்கள், {strands} பிரிவுகளாகத் தொகுக்கப்பட்டுள்ளன.',
  strandBlurbs: {
    'Foundations of AI in education':
      'களத்தின் மேலோட்டப் பார்வை: கல்வியில் AI என்றால் என்ன, அது எவ்வாறு வளர்ந்தது, மற்ற எல்லாப் பிரிவுகளையும் வடிவமைக்கும் குறுக்குவெட்டுக் கருப்பொருள்கள் (AI எழுத்தறிவு, மனிதர்-AI கூட்டுப்பணி, தன்னாளுமை).',
    'Learning and instruction':
      'கற்பித்தலையும் கற்றலையும் AI எவ்வாறு தாங்குகிறது — அது இயங்கும் கற்பித்தல் முறைகள், கற்றல் கோட்பாடுகள் மற்றும் கற்பவர் சார்ந்த செயல்முறைகள் வழியாக.',
    'Technologies and techniques':
      'தொழில்நுட்ப அடுக்கு: கல்வித் தொழில்நுட்பத்திற்கு வலு அளிக்கும் AI மாதிரிகள் மற்றும் முறைகள், அவற்றின் மேல் கட்டப்பட்ட கற்பவர் மாதிரியாக்கம் மற்றும் பயில்விப்பு அமைப்புகள்.',
    'AI in the disciplines':
      'கல்விப் பாடங்கள் மற்றும் கல்வி நிலைகள் முழுவதும் AI எவ்வாறு பயன்படுத்தப்படுகிறது: களத்தின் பாடசார் பரப்பு.',
    'Assessment and measurement':
      'AI கற்பவர்களை மதிப்பிடுவதுடன், AI அமைப்புகளையும் அவற்றின் தாக்கத்தையும் நாம் எவ்வாறு மதிப்பிடுகிறோம் என்பதையும் மாற்றியமைக்கிறது.',
    'Equity, ethics, and responsible use':
      'நேர்மை, அணுகல் மற்றும் பொறுப்புணர்வு கல்வியில் AI-க்கு மையமானவை.',
  },
  empty: 'இன்னும் கருத்துப் பக்கங்கள் இல்லை.',
};

export default ta;

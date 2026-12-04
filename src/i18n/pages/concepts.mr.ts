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

const mr: ConceptsStrings = {
  title: 'संकल्पना',
  h1: 'संकल्पना',
  introHtml:
    'साइटवरील प्रत्येक संकल्पना पान, डाव्या साइडबारमधील त्याच विभागांत. प्रत्येक पान सांगते की AI व शिक्षणातील एखाद्या कल्पनेचा अर्थ काय, तिच्याबद्दल संशोधनात काय आढळले, आणि ते कोणत्या अभ्यासांवर आधारित आहे. <a href="/aied/concepts/ai-education/">शिक्षणातील AI</a> ही त्या सर्वांना जोडणारी छत्र-संकल्पना आहे.',
  browseHtml:
    'संकल्पना पाने ऑफलाइन वाचनासाठी <a href="/aied/aied.epub">EPUB</a> किंवा <a href="/aied/aied.pdf">PDF</a> स्वरूपातही उपलब्ध आहेत. त्याऐवजी एखाद्या प्रश्नापासून, निबंधापासून, साधनापासून, शोधापासून वा तुमच्या स्वतःच्या सहाय्यकापासून सुरुवात करायची असल्यास <a href="/aied/faq">सामान्य प्रश्न</a>, <a href="/aied/journal">जर्नल</a>, <a href="/aied/resources">संसाधने</a>, <a href="/aied/search">शोध</a> किंवा <a href="/aied/ai">AI पान</a> पाहा.',
  countTemplate: '{count} संकल्पना पाने, {strands} विभागांत गटबद्ध.',
  strandBlurbs: {
    'Foundations of AI in education':
      'क्षेत्राचाच छत्र-आढावा: शिक्षणातील AI म्हणजे काय, त्याचा विकास कसा झाला, आणि प्रत्येक अन्य शाखेला घडवणारे आंतरविषयक विषय (AI साक्षरता, मानव-AI सहकार्य, स्वायत्तता).',
    'Learning and instruction':
      'AI अध्यापन व अध्ययनाला कसा आधार देतो, तो ज्या अध्यापन पद्धती, अध्ययन सिद्धांत व विद्यार्थी-केंद्री प्रक्रियांमध्ये कार्यरत आहे त्यांच्यामार्फत.',
    'Technologies and techniques':
      'तांत्रिक स्तर: शैक्षणिक तंत्रज्ञानाला बळ देणारी AI प्रतिमाने व पद्धती, आणि त्यांवर उभी विद्यार्थी प्रतिमानन व शिकवणी प्रणाली.',
    'AI in the disciplines':
      'शैक्षणिक विषय व शैक्षणिक स्तर यांमध्ये AI कसा लागू होतो: क्षेत्राची विषय-क्षेत्रवार व्याप्ती.',
    'Assessment and measurement':
      'AI विद्यार्थ्यांचे मूल्यांकन कसे करतो आणि AI प्रणाली व त्यांचा परिणाम यांचे मूल्यमापन आपण कसे करतो हेही कसे बदलतो.',
    'Equity, ethics, and responsible use':
      'निष्पक्षता, प्रवेश आणि जबाबदारी हे शिक्षणातील AI च्या केंद्रस्थानी आहेत.',
  },
  empty: 'अद्याप संकल्पना पाने नाहीत.',
};

export default mr;

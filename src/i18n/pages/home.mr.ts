/**
 * Home page copy, per locale. Each locale module exports the same keys, so the
 * page component (`src/components/pages/HomePage.astro`) renders any language with
 * no branching. HTML is allowed; internal links are authored exactly as in English
 * and are moved into the active locale by `localizeHtml` only for the routes that
 * actually have a translation.
 */
export interface HomeStrings {
  title: string;
  h1: string;
  introHtml: string;
  navHeading: string;
  navHtml: string;
  chatHeading: string;
  chatHtml: string;
  startingHeading: string;
  startingIntro: string;
  groups: Array<{ id: string; heading: string; html: string }>;
  statsHeading: string;
  statsIntro: string;
  /** One line under the starting-points heading, linking the takeaways FAQ. */
  takeawaysHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
  /** Home page concept map: node labels are looked up by concept slug. */
  conceptMap: {
    title: string;
    desc: string;
    navLabel: string;
    center: string;
    nodes: Record<string, string>;
  };
}

const mr: HomeStrings = {
  title: 'मुख्यपृष्ठ',
  h1: 'शिक्षणातील AI ज्ञानकोश',
  introHtml: `शिक्षणातील AI ज्ञानकोशात तुमचे स्वागत आहे. हे <a href="/aied/concepts/ai-education/">शिक्षणातील कृत्रिम बुद्धिमत्ता</a> या विषयावरील मोफत, सार्वजनिक-क्षेत्रातील संसाधन आहे, ते शिकवणाऱ्या, अभ्यासणाऱ्या, रचना करणाऱ्या वा त्याचे व्यवस्थापन करणाऱ्या लोकांसाठी आहे. यात अलीकडील मुक्त-प्रवेश शैक्षणिक संशोधनाचा सारांश व संश्लेषण दिले आहे. ही पाने AI एजंट साइट विकसकाच्या संपादकीय मार्गदर्शनाखाली लिहितो व अद्ययावत करतो.`,
  navHeading: 'साइटमध्ये भ्रमण',
  navHtml: `डाव्या बाजूच्या साइडबारमधील अनुक्रमणिका पाहा, जी शाखेनुसार मांडलेली आहे; <a href="/aied/concepts/">संकल्पना अनुक्रमणिका</a> उघडा, किंवा एखादा विषय <a href="/aied/search">शोधा</a>. लेख पाने एका शोधनिबंधाचा उद्देश, पद्धती व निष्कर्ष यांत संक्षेप करतात; संकल्पना पाने एका कल्पनेबद्दल संशोधन काय सांगते ते गोळा करतात व त्यामागील अभ्यासांना जोडतात. प्रश्नापासून सुरुवात करायची असल्यास <a href="/aied/faq">सामान्य प्रश्न</a> विभाग अभ्यागत सर्वप्रथम जे विचारतात ते समाविष्ट करतो, उदा. अभ्यासक्रमाचे AI धोरण किंवा AI डिटेक्टर चालवावे का. साधनापासून सुरुवात करायची असल्यास <a href="/aied/resources">संसाधने पान</a> मोफत साधने व संग्रह सूचीबद्ध करते, प्रत्येकाचा निर्माता व खर्च यासह. वरील नकाशा क्षेत्राचे बारा शाखांमध्ये गट करतो, आणि <a href="/aied/concepts/ai-education/">शिक्षणातील AI</a> हा त्याचा केंद्रीय नोड आहे.`,
  chatHeading: 'ज्ञानकोशाशी संवाद साधा',
  chatHtml: `हा संपूर्ण ज्ञानकोश मशीन-वाचनीय संचिकांच्या रूपातही प्रकाशित आहे, त्यामुळे तुम्ही AI चॅटबॉट किंवा एजंटला त्याकडे वळवू शकता आणि पानांचा संदर्भ देणारी उत्तरे मिळवू शकता. <a href="/aied/ai">prompt येथे आहेत</a>. नवीन पाने <a href="/aied/journal">जर्नल</a>मध्ये जातात, ज्यात <a href="/aied/rss.xml">RSS फीड</a> आहे. साप्ताहिक वृत्तपत्र, <a href="/aied/news/">AIEd Research Weekly Update</a>, या नवीन भर घालण्याचा शिक्षक, विकसक, संशोधक व प्रशासक यांच्यासाठी काय अर्थ आहे ते सांगते. ऑफलाइन वाचण्यासाठी <a href="/aied/aied.epub">EPUB</a> किंवा <a href="/aied/aied.pdf">PDF</a> डाउनलोड करा.`,
  startingHeading: 'प्रेक्षकानुसार शिफारस केलेले प्रारंभ बिंदू',
  startingIntro: 'तुमच्या भूमिकेशी जुळणाऱ्या गटापासून सुरुवात करा.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'आवश्यक संकल्पना',
      html: `<a href="/aied/concepts/ai-literacy/">AI साक्षरता</a>, <a href="/aied/concepts/misconceptions/">AI विषयी गैरसमज</a>, <a href="/aied/concepts/agentic-ai/">एजंटिक AI</a>, <a href="/aied/concepts/cognitive-offloading/">संज्ञानात्मक भार हस्तांतरण</a>, आणि <a href="/aied/concepts/interpreting-and-applying-aied-research/">हे संशोधन कसे समजून घ्यावे व लागू करावे</a>, यासह एकच अभ्यास एखादा प्रश्न का दुर्मिळपणे निकाली काढतो हेही. <a href="/aied/concepts/">संपूर्ण सूची</a> प्रत्येक शाखा व्यापते.`,
    },
    {
      id: 'instructors',
      heading: 'शिक्षक',
      html: `<a href="/aied/concepts/teacher-role/">बदलणारी अध्यापन भूमिका</a>, <a href="/aied/concepts/learning-design/">अध्ययन रचना</a>, <a href="/aied/concepts/assessment/">मूल्यांकन</a>, <a href="/aied/concepts/feedback/">अभिप्राय</a>, <a href="/aied/concepts/academic-integrity/">शैक्षणिक प्रामाणिकपणा</a>, <a href="/aied/concepts/framing-ai-use-for-students/">AI वापराची चौकट मांडणे</a> आणि <a href="/aied/concepts/reducing-ai-misuse/">गैरवापर कमी करणे</a>. विषयविशिष्ट साधने व उदाहरणांसाठी <a href="/aied/concepts/discipline-specific-aied/">तुमच्या विषयातील AI</a> पाहा.`,
    },
    {
      id: 'developers',
      heading: 'विकसक',
      html: `<a href="/aied/concepts/educational-technology-developers/">शिक्षणासाठी रचना करणे</a>, <a href="/aied/concepts/ai-technologies/">खालील तंत्रज्ञान</a>, <a href="/aied/concepts/intelligent-tutoring/">बुद्धिमान शिकवणी</a>, <a href="/aied/concepts/multimodal/">बहुविध AI</a>, <a href="/aied/concepts/student-modeling/">विद्यार्थी प्रतिमानन</a>, आणि <a href="/aied/concepts/llm-training-and-fine-tuning/">अध्यापनासाठी प्रतिमानाचे प्रशिक्षण व अनुकूलन</a>.`,
    },
    {
      id: 'administrators',
      heading: 'प्रशासक',
      html: `<a href="/aied/concepts/administrator/">प्रशासकाची भूमिका</a>, <a href="/aied/concepts/governance/">AI कारभार</a>, <a href="/aied/concepts/educational-policy-ai/">संस्थात्मक धोरण</a>, <a href="/aied/concepts/legal-issues-and-risks/">कायदेशीर बाबी व जोखीम</a>, आणि <a href="/aied/concepts/change-management/">बदल व्यवस्थापन</a>.`,
    },
    {
      id: 'researchers',
      heading: 'संशोधक',
      html: `<a href="/aied/concepts/research-methods-aied/">AIED मधील संशोधन पद्धती</a>, <a href="/aied/concepts/theories-and-frameworks/">सिद्धांत व चौकटी</a>, <a href="/aied/concepts/ai-ed-evaluation/">शिक्षणातील AI हस्तक्षेपाचे मूल्यमापन</a>, <a href="/aied/concepts/educational-measurement/">शैक्षणिक मापन</a>, <a href="/aied/concepts/learning-gains/">अध्ययन लाभाचे मापन</a>, आणि <a href="/aied/concepts/limitations-in-aied-research/">या पुरावा-आधाराच्या सर्वव्यापी मर्यादा</a>.`,
    },
  ],
  statsHeading: 'ज्ञानकोशात काय आहे',
  statsIntro:
    'प्रत्येक पान दिनांकित आहे, आणि खालील संख्या सध्या प्रकाशित असलेली स्थिती दर्शवतात; सूचीच्या शेवटी असलेली "शेवटची अद्ययावत" तारीख सर्वात अलीकडील संपादन आहे.',
  conceptMap: {
    title: 'शिक्षणातील AI चा संकल्पना नकाशा',
    desc:
      'शिक्षणातील AI केंद्रस्थानी असलेला त्रिज्यीय नकाशा, जो बारा प्रमुख संकल्पनांशी जोडलेला आहे: ' +
      'प्रतिमानन, अध्ययन, समता, अभिप्राय, AI साक्षरता, मूल्यांकन, विषय, अध्यापनशास्त्र, ' +
      'नैतिकता, तंत्रज्ञान, मूल्यमापन आणि संशोधन.',
    navLabel: 'शिक्षणातील AI विषयक संकल्पना',
    center: 'शिक्षणातील AI',
    nodes: {
      'student-modeling': 'प्रतिमानन',
      'learning-theories': 'अध्ययन',
      'equity-in-ai-education': 'समता',
      feedback: 'अभिप्राय',
      'ai-literacy': 'AI साक्षरता',
      assessment: 'मूल्यांकन',
      'discipline-specific-aied': 'विषय',
      pedagogy: 'अध्यापनशास्त्र',
      ethics: 'नैतिकता',
      'ai-technologies': 'तंत्रज्ञान',
      'ai-ed-evaluation': 'मूल्यमापन',
      'research-methods-aied': 'संशोधन',
    },
  },
  takeawaysHtml:
    `सर्वात जलद मार्ग: <a href="/aied/faqs/takeaways/">संशोधनातील मुख्य बोध</a> — आपल्या भूमिकेनुसार काय वेगळे करावे.`,
  toc: [
    { text: 'साइटमध्ये भ्रमण', slug: 'navigating-the-site', depth: 2 },
    { text: 'ज्ञानकोशाशी संवाद साधा', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'प्रेक्षकानुसार शिफारस केलेले प्रारंभ बिंदू', slug: 'starting-points', depth: 2 },
    { text: 'आवश्यक संकल्पना', slug: 'essential-concepts', depth: 3 },
    { text: 'शिक्षक', slug: 'instructors', depth: 3 },
    { text: 'विकसक', slug: 'developers', depth: 3 },
    { text: 'प्रशासक', slug: 'administrators', depth: 3 },
    { text: 'संशोधक', slug: 'researchers', depth: 3 },
    { text: 'ज्ञानकोशात काय आहे', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default mr;

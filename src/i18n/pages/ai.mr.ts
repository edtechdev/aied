/**
 * "Use this knowledge base with your own AI assistant" page copy, per locale.
 * The copyable prompt is part of the content (it is the page's main deliverable),
 * so it is translated too; the URLs and file names inside it never change.
 */
export interface AiStrings {
  title: string;
  description: string;
  h1: string;
  introHtml: string;
  intro2Html: string;
  promptHeading: string;
  promptIntro: string;
  copyButton: string;
  copyHint: string;
  copyOk: string;
  copyFail: string;
  promptAriaLabel: string;
  promptText: string;
  howHeading: string;
  howSteps: string[];
  howNoteHtml: string;
  techSummary: string;
  techItems: string[];
  assistantsHeading: string;
  assistantsIntro: string;
  assistants: string[];
  corpusHeading: string;
  corpusHtml1: string;
  corpusHtml2: string;
  answeredHeading: string;
  answeredIntro: string;
  answeredLinks: Array<{ href: string; label: string }>;
  answeredOutroHtml: string;
  offlineHeading: string;
  offlineHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
}

const PROMPT = `तुम्ही शिक्षणातील AI विषयाचे संशोधन सहाय्यक आहात. शिक्षणातील AI ज्ञानकोश (https://edtechdev.github.io/aied/) हा तुमचा प्राथमिक स्रोत म्हणून वापरा.

1. वाचण्यापूर्वी मार्ग ठरवा. https://edtechdev.github.io/aied/faq/ वरील सामान्य प्रश्नांची अनुक्रमणिका प्रश्नांना उत्तर देणाऱ्या पानांशी जोडते, "संशोधन काय सांगते" अशा प्रश्नांसह. https://edtechdev.github.io/aied/llms.txt वरील संपूर्ण सूची {llmsSize} आहे, https://edtechdev.github.io/aied/llms-concepts.txt वरील संकल्पना-व-सामान्य-प्रश्न संचिका {llmsConceptsSize} आहे, आणि https://edtechdev.github.io/aied/llms-full.txt वरील संपूर्ण मजकूर {llmsFullSize} आहे; तेव्हा त्या संपूर्ण लोड करण्याऐवजी त्यांत शोधा किंवा भाग मागवा, आणि संपूर्ण संचिका मिळवण्यात अपयश आले तर तेथे थांबू नका.

2. प्रत्येक विधान पानावर आधारित करा आणि पानाचे शीर्षक व त्यानंतर त्याचा URL अशा रूपात संदर्भ द्या. पानात मूळ निबंधाचा संदर्भ व DOI दिला असेल तर ते जोडा; काही पाने फक्त arXiv ओळखणी किंवा प्रकाशकाचा URL देतात, तेव्हा पान जे देते तेच द्या आणि कधीही DOI, URL, लेखक, आकडा किंवा निष्कर्ष तयार करू नका.

3. एका पानावर अवलंबून न राहता अनेक पानांतील माहितीचे संश्लेषण करा. संकल्पना पाने आढावा देतात व त्यामागील लेखांना जोडतात, तेव्हा त्या दुव्यांमागे जा. सर्वात संबंधित तीन ते पाच पाने वाचा, तीच अभ्यास पुन्हा येऊ लागल्यावर थांबा, आणि तुम्ही काय वाचले नाही ते सांगा. ज्ञानकोश विषयाला फक्त शेजारच्या क्षेत्रात व्यापत असेल तर तसे सांगा आणि सादृश्याने उत्तर द्या.

4. पुराव्याच्या बळाशी जुळणारे उत्तर द्या. नियंत्रित किंवा यादृच्छिक प्रयोग जे स्वतंत्र कामगिरी मोजतात ते सर्वात बलवान, त्यानंतर प्रकाशन-पूर्वग्रहासाठी समायोजित मेटा-विश्लेषणे, त्यानंतर आढावे, त्यानंतर प्रायोगिक प्रकल्प, धोरण विश्लेषणे व मते; एक छोटा अभ्यास सर्वसंमती नसतो. टॅग, प्रेक्षक, स्तर व विश्वास-श्रेणी प्रत्येक पानाच्या Markdown स्रोतात https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md येथे असतात, रेंडर झालेल्या पानात नाही; तेव्हा ते तपासता येत नसल्यास लेख अभ्यासाचे वर्णन कसे करतो यावरून ठरवा आणि तसेच केले असे सांगा.

5. प्रश्न ज्या स्तराची मागणी करतो त्या स्तरावर उत्तर द्या, आणि शेवटी सर्वात संबंधित पाने व सामान्य प्रश्न सुचवून समारोप करा.

"LLM" ऐवजी "generative AI" हा शब्द वापरण्यास प्राधान्य द्या. ज्ञानकोश नियमितपणे अद्ययावत होतो, आणि https://edtechdev.github.io/aied/journal/ वरील जर्नल पान नवीनतम भर दाखवते.

उदाहरण: "विद्यार्थ्यांच्या लेखनासाठी AI अभिप्रायाबद्दल संशोधन काय सांगते?" सामान्य प्रश्नांची अनुक्रमणिका पाहा, लेखन व अभिप्राय यांसंबंधीची सर्वात संबंधित पाने आणि ती ज्या अभ्यासांचा संदर्भ देतात ते वाचा, नंतर संदर्भ व दुव्यांसह उत्तर द्या.`;

const mr: AiStrings = {
  title: 'हा ज्ञानकोश तुमच्या स्वतःच्या AI सहाय्यकासह वापरा',
  description: 'तुमच्या स्वतःच्या चॅटबॉट किंवा एजंटसह शिक्षणातील AI ज्ञानकोश वापरण्यासाठी कॉपी-पेस्ट करण्यायोग्य prompt.',
  h1: 'हा ज्ञानकोश तुमच्या स्वतःच्या AI सहाय्यकासह वापरा',
  introHtml: `कोणत्याही AI चॅटबॉट किंवा एजंटला या ज्ञानकोशाकडे वळवा, आणि तो स्वतःच्या स्मरणाऐवजी या पानांवरून उत्तर देतो. खालील prompt कॉपी करा, तो तुमच्या सहाय्यकात पहिला संदेश म्हणून पेस्ट करा, आणि नंतर तुमचा प्रश्न विचारा. चांगले उत्तर ज्या पानांवर आधारित आहे त्या पानांची नावे घेते व त्यांना दुवा देते, त्यामुळे तुम्ही स्रोत स्वतः तपासू शकता.`,
  intro2Html: `काहीही स्थापित करायची गरज नाही. prompt वगळायचा असेल, तर <a href="#ready-made-assistants">तयार सहाय्यक</a> ही सामग्री आधीच जाणतात.`,
  promptHeading: 'कॉपी करण्याचा prompt',
  promptIntro: 'तुमच्या प्रश्नापूर्वी हा आधी पेस्ट करा. वेब पान वाचू शकणाऱ्या किंवा पेस्ट केलेला दस्तऐवज घेऊ शकणाऱ्या कोणत्याही चॅटबॉट वा एजंटसह हा चालतो. prompt खोक्यात दिसतो त्यापेक्षा मोठा आहे; बटण तो संपूर्ण कॉपी करते.',
  copyButton: '📋 prompt क्लिपबोर्डवर कॉपी करा',
  copyHint: 'नंतर तो तुमच्या सहाय्यकात पेस्ट करा आणि तुमचा प्रश्न विचारा.',
  copyOk: '✅ कॉपी झाले!',
  copyFail: '❌ कॉपी अयशस्वी',
  promptAriaLabel: 'कॉपी करण्याचा prompt',
  promptText: PROMPT,
  howHeading: 'हा कसा वापरावा',
  howSteps: [
    '<strong>prompt कॉपी करा</strong> — वरील बटणाने.',
    '<strong>तो तुमच्या सहाय्यकात पेस्ट करा</strong> पहिला संदेश म्हणून. सहसा तो समजल्याचे उत्तर देतो.',
    '<strong>तुमचा प्रश्न विचारा</strong> सोप्या भाषेत, उदा. "मोठ्या वर्गांमधील AI अभिप्रायाबद्दल संशोधन काय सांगते?" किंवा "आपण AI डिटेक्टर वापरावेत का?"',
    '<strong>दुवे तपासा.</strong> चांगले उत्तर वापरलेल्या पानांची नावे देते. पानांची नावे न देता खात्रीलायक दावे मिळाल्यास "हे कोणत्या पानावरून आले?" असे विचारा आणि पुन्हा प्रयत्न करायला सांगा.',
  ],
  howNoteHtml: `हे अशा सहाय्यकांत सर्वात चांगले चालते जे वेब ब्राउझ करू शकतात, कारण prompt त्यांना वाचण्यासाठी पानांकडे वळवतो. तुमचा सहाय्यक दुवे उघडू शकत नसल्यास ज्ञानकोशाचा मजकूरही जोडा: <a href="/aied/llms-full.txt">संपूर्ण-मजकूर संचिका</a> एकदा डाउनलोड करा, ती संभाषणात अपलोड करा वा पेस्ट करा, आणि तिच्यासोबत prompt वापरा. ती {llmsFullSize} आकाराची एकच मजकूर संचिका आहे. अनेक चॅट उत्पादने एवढ्या आकाराची संचिका नाकारतात, म्हणून <a href="/aied/llms-concepts.txt">llms-concepts.txt</a> हीही आहे, ज्यात प्रत्येक संकल्पना व सामान्य प्रश्नाचे पान पूर्णपणे {llmsConceptsSize} मध्ये आहे. आधी तीच निवडा: संकल्पना म्हणजे संशोधन काय दाखवते याचे संश्लेषण, सामान्य प्रश्न हे त्या संश्लेषणांना मिळणारे प्रश्न, आणि प्रत्येक संकल्पना पान त्यामागील निबंधांना जोडते.`,
  techSummary: 'prompt ऐवजी URL हवा असलेल्या साधनांसाठी तांत्रिक टिपा',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>: प्रत्येक पानाची सूची, प्रत्येकी एक ओळ, साइट वाचण्यापूर्वी अनुक्रमणिका तयार करणाऱ्या साधनांसाठी',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>: ज्ञानकोशाचा संपूर्ण मजकूर एका संचिकेत, {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>: संकल्पना व सामान्य प्रश्न पानांचा संपूर्ण मजकूर, {llmsConceptsSize}, मोठी संचिका नाकारणाऱ्या साधनांसाठी व चॅटसाठी',
    '<a href="/aied/sitemap-index.xml">साइटमॅप</a>: प्रत्येक पानाचा पत्ता',
    '<a href="/aied/rss.xml">RSS फीड</a>: नवीन व अद्ययावत पाने',
  ],
  assistantsHeading: 'तयार सहाय्यक',
  assistantsIntro: 'काहीही तयार करायचे नसल्यास यापैकी एक तयार सहाय्यक वापरा:',
  assistants: [
    '<strong>Gemini Notebook</strong>: त्याच सामग्रीवर बांधलेली <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">नोटबुक</a>, स्वयंनिर्मित अहवाल, माहिती-आलेख, पॉडकास्ट, स्लाइड्स आणि <a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">व्हिडिओ</a> यासह.',
    '<strong>AI in Education Advisor</strong>, हे <a href="https://gemini.google.com/customize/skills/d/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Gemini Skill</a> आहे जे या ज्ञानकोशावरून उत्तर देते. त्याच्या <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">सानुकूल सूचना</a> सार्वजनिक आहेत, आणि ते ज्ञानकोशाच्या स्थिर प्रतीवरून बांधले आहे, त्यामुळे ते नवीनतम पानांपेक्षा मागे राहू शकते.',
  ],
  corpusHeading: 'ज्ञानकोशात काय आहे',
  corpusHtml1: `हजाराहून अधिक संशोधन सारांश शिकवणी व AI शिकवणी, मूल्यांकन व अभिप्राय, शैक्षणिक प्रामाणिकपणा, AI साक्षरता, शिक्षक व प्राध्यापक विकास, समता व सुलभता, गोपनीयता, धोरण व कारभार, आणि संज्ञानात्मक भार हस्तांतरण व विद्यार्थी प्रेरणा यांसारख्या अध्ययनशास्त्रीय विषयांचा समावेश करतात. प्रत्येक सारांश संपूर्ण संदर्भाने व मूळ निबंधाच्या दुव्याने संपतो, त्यामुळे तुमचा सहाय्यक तो संदर्भ पुढे देऊ शकतो.`,
  corpusHtml2: `तीन प्रकारची पाने वेगवेगळ्या प्रश्नांची उत्तरे देतात: <a href="/aied/concepts/">संकल्पना पाने</a> एका कल्पनेबद्दल संशोधन काय सांगते याचा सारांश देतात व त्यामागील अभ्यासांना जोडतात, लेख पाने एका वेळी एका निबंधाचा आढावा घेतात, आणि सामान्य प्रश्न शिक्षक व प्रशासक यांच्या व्यावहारिक प्रश्नांची उत्तरे देतात. आढावा हवा असल्यास संकल्पना पान मागा, आणि पुरावा हवा असल्यास त्यामागील लेख मागा.`,
  answeredHeading: 'आधीच उत्तरे दिलेले प्रश्न',
  answeredIntro: 'लोक AI ला सर्वप्रथम विचारतात अशा अनेक प्रश्नांची उत्तरे येथे आधीच हाताने, संशोधनासह दिली आहेत:',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'अभ्यासक्रमाचे AI धोरण कसे लिहावे व ते विद्यार्थ्यांना कसे कळवावे?' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'माझ्या अभ्यासक्रमात AI ची बेईमानी कशी कमी करावी?' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'आपण AI डिटेक्टर वापरावेत का?' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'AI युगासाठी मूल्यांकनाची पुनर्रचना कशी करावी?' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'विद्यार्थ्यांचा AI वर अति-अवलंब कसा टाळावा?' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'संस्थात्मक AI धोरण कसे लिहावे व अंमलात आणावे?' },
  ],
  answeredOutroHtml: `विचारण्यापूर्वी <a href="/aied/faq/">सामान्य प्रश्नांची संपूर्ण सूची</a> पाहण्यासारखी आहे, आणि prompt तुमच्या सहाय्यकाला आधी ती सूची तपासायला सांगतो.`,
  offlineHeading: 'ज्ञानकोश ऑफलाइन वाचा',
  offlineHtml: `तुम्ही ज्ञानकोश <a href="/aied/aied.epub">EPUB</a> किंवा <a href="/aied/aied.pdf">PDF</a> स्वरूपात ई-रीडर, फोन, टॅबलेट वा संगणकासाठी डाउनलोडही करू शकता. या ऑफलाइन आवृत्त्यांत संकल्पना पाने व सामान्य प्रश्न आहेत, लेखांचे सारांश नाहीत.`,
  toc: [
    { text: 'कॉपी करण्याचा prompt', slug: 'the-prompt', depth: 2 },
    { text: 'हा कसा वापरावा', slug: 'how-to-use-it', depth: 2 },
    { text: 'तयार सहाय्यक', slug: 'ready-made-assistants', depth: 2 },
    { text: 'ज्ञानकोशात काय आहे', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'आधीच उत्तरे दिलेले प्रश्न', slug: 'already-answered', depth: 2 },
    { text: 'ज्ञानकोश ऑफलाइन वाचा', slug: 'read-offline', depth: 2 },
  ],
};

export default mr;

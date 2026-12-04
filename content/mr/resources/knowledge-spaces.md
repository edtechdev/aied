---
title: "Knowledge Spaces"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/knowledge-spaces"
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "मोफत, MIT परवान्याखालील दहा Claude Code Agent Skills चा संच, जो अभ्यासक्रम-साहित्याचे Knowledge Space Theory ज्ञान-आलेख, अनुकूली मूल्यांकने आणि वैयक्तिकृत अध्यापन-योजनांत रूपांतरित करतो."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
---
*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**Knowledge Spaces** हा Vanderbilt Data Science Institute कडील दहा Claude Code Agent Skills चा संच आहे, जो अभ्यासक्रमाच्याच साहित्यावर संपूर्ण Knowledge Space Theory कार्यप्रवाह राबवतो. त्याला अभ्यासक्रम-रूपरेखा, पाठ्यपुस्तक किंवा मानके यांचे दस्तऐवज द्या आणि ती कौशल्ये अणु-स्तरावरील ज्ञान-घटक गोळा करतात, पूर्वअट-संबंध प्रस्तावित करतात, शक्य ज्ञान-अवस्था उभ्या करतात आणि नंतर ती रचना अनुकूली मूल्यांकन व अध्यापन-नियोजनासाठी वापरतात. आउटपुट JSON स्वरूपातील [[knowledge-graph|ज्ञान-आलेख]] असते.

## याच्यासह तुम्ही काय करू शकता

या कौशल्यांची चार टप्प्यांत विभागणी आहे. क्षेत्र-विश्लेषण घटक काढते आणि अध्ययन-उद्दिष्टांचे विघटन करते; रचना-निर्मिती पूर्वअट-संबंध उभा करते आणि शक्य अवस्था, किनारे व अध्ययन-मार्ग यांची गणना करते; उपयोजन BLIM किंवा PoLIM सह अनुकूली मूल्यांकन, वैयक्तिकृत साहित्य-निर्मिती आणि तात्काळ-आवश्यक व्याख्यान-नियोजन व्यापते; देखभाल [[curriculum-design|पाठ्यक्रम]] बदलल्यावर रचना अद्ययावत करते. रचना वापरण्यापूर्वी एक पडताळणी-कौशल्य तिचे गणितीय व शैक्षणिक गुणधर्म तपासते. प्रकल्प हा कार्यप्रवाह Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis आणि Evidence-Centered Design यांवर उभा करतो, आणि त्यासोबत 60 पेक्षा अधिक संदर्भांची ग्रंथसूची आहे.

## हे कुणासाठी आहे

ज्यांना अभ्यासक्रमामागील पूर्वअट-रचना पाहायची आहे असे शिक्षक, [[learning-design|अध्यापन-रचनाकार]] जे [[adaptive-learning|अनुकूली]] मार्ग उभे करतात, आणि तात्पुरत्या टॅगिंगऐवजी तत्त्वबद्ध प्रतिमान हवे असलेले विकसक. संशोधक हा कार्यप्रवाह अभ्यासासाठी रचना तयार करण्यासाठी वापरू शकतात, पण त्यांनी तयार होणाऱ्या आलेखांना पडताळलेली क्षेत्र-प्रतिमाने नव्हे, तर गृहीतके म्हणूनच घ्यायला हवे.

## टिपा आणि सावधानता

हा संग्रह MIT परवान्याखाली आहे आणि क्लोन करण्यास मोफत आहे, पण ते स्वतंत्र साधन नाही: त्याला Claude Code CLI आणि Python 3.9 किंवा त्यानंतरची आवृत्ती लागते, आणि ही कौशल्ये वापरल्याने Anthropic मॉडेलचा वापर होतो, त्यामुळे सॉफ्टवेअर मोफत आहे पण इन्फरन्स नाही. पूर्वअटी प्रस्तावित करताना Claude क्षेत्र-तज्ज्ञाची भूमिका बजावतो, आणि पडताळणी-कौशल्य आंतरिक गणितीय व शैक्षणिक गुणधर्म तपासते, ते संबंध एखाद्या विशिष्ट पाठ्यक्रमासाठी बरोबर आहेत का हे नाही; आलेखाचे पुनरावलोकन शिक्षकालाच करावे लागते. हा प्रकल्प नवा आहे — तीन कमिट, एकही रिलीझ नाही, आणि 27 November 2026 रोजी तपासल्यावर 35 स्टार्स व 5 फोर्क्स — आणि त्याच्या योगदान-टिपांत खऱ्या विद्यार्थी-डेटावरील अनुभवजन्य पडताळणी व LMS एकत्रीकरण ही अजून करायची कामे म्हणून नमूद आहेत.

## जोडलेल्या संकल्पना

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design]], [[intelligent-tutoring]]

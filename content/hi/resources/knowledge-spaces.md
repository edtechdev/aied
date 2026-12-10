---
title: "Knowledge Spaces"
type: resource
summary: "दस Claude Code एजेंट स्किल्स का मुफ़्त, MIT-लाइसेंस प्राप्त सूट जो पाठ्यक्रम सामग्री को Knowledge Space Theory ज्ञान ग्राफ़, अनुकूली मूल्यांकन और वैयक्तिकृत शिक्षण योजनाओं में बदलता है।"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*यह अंग्रेज़ी पेज का ऑटोमैटिक अनुवाद है और इसकी अभी तक किसी मूल भाषी ने समीक्षा नहीं की है।*

**Knowledge Spaces** Vanderbilt Data Science Institute के दस Claude Code एजेंट स्किल्स का सूट है जो किसी पाठ्यक्रम की अपनी सामग्री पर Knowledge Space Theory की पूरी पाइपलाइन लागू करता है। इसे सिलेबस, पाठ्यपुस्तक या मानक दस्तावेज़ दें, और कौशल परमाणु-स्तर की ज्ञान इकाइयाँ निकालते हैं, पूर्वापेक्षा संबंध प्रस्तावित करते हैं, संभावित ज्ञान-अवस्थाओं का निर्माण करते हैं, और फिर उस संरचना का उपयोग अनुकूली मूल्यांकन और शिक्षण-योजना के लिए करते हैं। आउटपुट एक JSON [[knowledge-graph|ज्ञान ग्राफ़]] है।

## इसके साथ आप क्या कर सकते हैं

चार चरण कौशलों को व्यवस्थित करते हैं। डोमेन विश्लेषण इकाइयाँ निकालता है और सीखने के उद्देश्यों को विघटित करता है; संरचना-निर्माण पूर्वापेक्षा संबंध बनाता है और संभावित अवस्थाओं, किनारों और सीखने के पथों की गणना करता है; अनुप्रयोग में BLIM या PoLIM के साथ अनुकूली मूल्यांकन, वैयक्तिकृत सामग्री-निर्माण और जस्ट-इन-टाइम व्याख्यान योजना शामिल है; रखरखाव [[curriculum-design|पाठ्यक्रम]] बदलने पर संरचना को अद्यतन करता है। एक सत्यापन कौशल संरचना के उपयोग से पहले गणितीय और शैक्षिक गुणों की जाँच करता है। परियोजना पाइपलाइन को Knowledge Space Theory, क्षमता-आधारित KST, औपचारिक अवधारणा विश्लेषण और Evidence-Centered Design में आधारित करती है, और ग्रंथसूची में 60 से अधिक संदर्भ हैं।

## यह किसके लिए है

उन शिक्षकों के लिए जो पाठ्यक्रम के पीछे की पूर्वापेक्षा संरचना देखना चाहते हैं, उन [[learning-design|अनुदेशात्मक डिज़ाइनरों]] के लिए जो [[adaptive-learning|अनुकूली]] पथ बनाते हैं, और उन डेवलपरों के लिए जिन्हें तदर्थ टैगिंग के बजाय सिद्धांत-आधारित मॉडल चाहिए। शोधकर्ता पाइपलाइन का उपयोग अध्ययन के लिए संरचनाएँ बनाने में कर सकते हैं, पर परिणामी ग्राफ़ों को मान्य डोमेन मॉडल के बजाय परिकल्पनाएँ मानना चाहिए।

## टिप्पणियाँ और चेतावनियाँ

रिपॉज़िटरी MIT-लाइसेंस प्राप्त और क्लोन करने के लिए मुफ़्त है, पर यह स्वतंत्र औज़ार नहीं है: इसे Claude Code CLI और Python 3.9 या उससे नया चाहिए, और कौशलों का उपयोग Anthropic मॉडल उपयोग खर्च करता है, इसलिए सॉफ़्टवेयर मुफ़्त है पर अनुमान नहीं। पूर्वापेक्षाएँ प्रस्तावित करते समय Claude डोमेन विशेषज्ञ की भूमिका निभाता है, और सत्यापन कौशल आंतरिक गणितीय व शैक्षिक गुणों की जाँच करता है, यह नहीं कि वे संबंध किसी विशेष पाठ्यक्रम के लिए सही हैं; शिक्षक को फिर भी ग्राफ़ की समीक्षा करनी होती है। परियोजना नई है — तीन कमिट, कोई रिलीज़ नहीं, और 27 नवंबर 2026 को जाँच पर 35 स्टार व 5 फ़ोर्क — और इसके स्वयं के योगदान-नोट्स वास्तविक छात्र डेटा पर अनुभवजन्य सत्यापन और LMS एकीकरण को शेष काम के रूप में सूचीबद्ध करते हैं।

## संबंधित अवधारणाएँ

[[adaptive-learning|अनुकूली अधिगम]], [[knowledge-graph|ज्ञान ग्राफ़]], [[assessment|मूल्यांकन]], [[personalized-learning|व्यक्तिगत शिक्षा]], [[learning-analytics|लर्निंग एनालिटिक्स]], [[curriculum-design|पाठ्यचर्या डिज़ाइन]], [[intelligent-tutoring|इंटेलिजेंट ट्यूटरिंग]]

---
title: "idstack"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही."
type: resource
summary: "अभ्यासक्रमाचे अनुदेशात्मक-रचना पुरावा-आधाराविरुद्ध लेखापरीक्षण करणाऱ्या अकरा Claude Code कौशल्यांचा मुक्त-स्रोत संच, जो प्रत्येक शिफारसीला तिचा पुरावा-स्तर जोडतो."
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
---

*हे पान इंग्रजी पानाचे यांत्रिक भाषांतर आहे आणि मातृभाषिक वाचकांनी अद्याप तपासलेले नाही.*

**idstack** हा पुराव्यावर आधारित [[learning-design|अनुदेशात्मक रचना]]साठीच्या अकरा कौशल्यांचा मुक्त-स्रोत संच आहे, जो Claude Code प्लगइन म्हणून सोबतच्या Chrome साइड-पॅनेल विस्तारासह वितरित केला जातो. अभ्यासक्रमाचा मसुदा तयार करण्याऐवजी ही कौशल्ये त्याचे लेखापरीक्षण करतात: ते उद्दिष्टे सुधारित [[bloom-taxonomy|ब्लूमचे वर्गीकरण]] यानुसार वर्गीकृत करतात, उद्दिष्टे, कृती आणि मूल्यांकन यांमधील रचनात्मक सुसंगती तपासतात, संज्ञानात्मक भाराच्या समस्या दर्शवतात, आणि WCAG 2.1 AA व Universal Design for Learning यांच्याविरुद्ध सुलभतेचा आढावा घेतात. प्रत्येक शिफारसीबरोबर पुरावा-स्तर येतो — मेटा-विश्लेषणे व यादृच्छिक चाचण्यांसाठी T1 पासून तज्ज्ञ मतासाठी T5 पर्यंत. प्रकल्प सांगतो की त्याची उद्धरणे अकरा संशोधन-क्षेत्रांतील 108 पुनरावलोकित अभ्यासांवर आधारित आहेत; ही संख्या प्रकल्पाचा स्वतःचा दावा आहे, आणि त्याची ग्रंथसूची Markdown मध्ये प्रकाशित असल्याने पुनरावलोकक ती तपासू शकतो.

अभ्यासक्रम Canvas API जोडणी, IMS Common Cartridge फाइल, SCORM पॅकेज, ऑथरिंग साधनातून काढलेला PDF, किंवा पेस्ट केलेल्या दस्तऐवजांमधून आत येतात. एक सामायिक प्रकल्प-मॅनिफेस्ट सत्रांदरम्यान अभ्यासक्रम लक्षात ठेवतो, आणि एक पाइपलाइन कौशल्य पूर्ण झालेले काम वगळून रचनेचे टप्पे एकामागून एक जोडते. आढावे Quality Matters च्या आठ मानकांविरुद्ध आणि Community of Inquiry आराखड्याविरुद्ध अहवाल देतात, अध्यापन, सामाजिक व संज्ञानात्मक उपस्थिती वेगळी करतात, आणि नंतर शिफारसी तीव्रतेनुसार क्रमवारीत लावतात.

## स्वीकारण्यापूर्वी काय माहीत असावे

प्लगइन इन्स्टॉल करण्यासाठी Claude Code आणि bash शेल आवश्यक आहे; PowerShell व cmd सेटअप स्क्रिप्ट चालवू शकत नाहीत, आणि गुण-प्रवृत्तींसाठी Python 3 शिफारस केला जातो. अभ्यासक्रमाचा डेटा वाचकाच्याच मशीनवरील प्रकल्प-फोल्डरमध्ये राहतो, आणि वापरकर्त्याने स्वतः सुरू केलेल्या इंटिग्रेशनद्वारेच — उदाहरणार्थ Canvas API कॉल — तो बाहेर जातो. Chrome विस्ताराच्या थेट अनुमानासाठी वाचकाची स्वतःची मोफत Google AI Studio API की लागते, तथापि सिम्युलेशन मोड ती की नसतानाही ते दाखवतो. प्रकल्प स्वतःला आवृत्ती 3.5.1.0 वर बीटा असे लेबल करतो आणि किरकोळ आवृत्त्यांमधील बदल तोडणारे असू शकतात असा इशारा देतो, आणि तो नामनिर्देशित लेखकाऐवजी savvides GitHub खात्याखाली प्रकाशित आहे.

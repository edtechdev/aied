/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Spanish visitor can see what the
 * newsletter is, when issues appeared, and how to get back to the list.
 */
export interface NewsStrings {
  /** <title> and the page heading. The newsletter's name, printed verbatim. */
  title: string;
  /** Meta description. */
  description: string;
  /** What the newsletter is and who it is for. May contain inline HTML. */
  introHtml: string;
  /** The two feeds, and how they differ. May contain inline HTML. */
  feedsHtml: string;
  /** How to get the newsletter by email, through a feed-to-email service. */
  emailHtml: string;
  /** How to follow the newsletter on LinkedIn. May contain inline HTML. */
  linkedinHtml: string;
  /** Shown when no issue is published. */
  empty: string;
  /** Back-link on an issue page. */
  allIssues: string;
  /** Accessible name of the previous/next issue navigation. */
  otherIssuesAria: string;
  /** Previous/next issue links. `{issue}` is the issue number. */
  issueLabel: string;
}

const mr: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'शिक्षणातील AI ज्ञानकोशाचे साप्ताहिक वृत्तपत्र: नवीन संशोधनाचा शिक्षक, विकसक, संशोधक व प्रशासक यांच्यासाठी काय अर्थ आहे.',
  introHtml:
    '<a href="/aied/">शिक्षणातील AI ज्ञानकोश</a> येथून साप्ताहिक संक्षेप — त्या आठवड्यात प्रकाशित नवीन संशोधनाचा शिक्षक, विकसक, संशोधक व प्रशासक यांच्यासाठी काय अर्थ आहे. प्रत्येक अंकात प्रत्येक दाव्यामागील निबंधाचा दुवा असतो, आणि तळाशी असलेले अंतर्गत काम साइटवरच काय बदलले याचा मागोवा घेते.',
  feedsHtml:
    'हे दोन RSS फीडमधून मिळते. <a href="/aied/news/rss.xml">वृत्तपत्र फीड</a> फक्त अंक ठेवते, आठवड्याला एक नोंद. <a href="/aied/rss.xml">ज्ञानकोश फीड</a> प्रत्येक नवीन लेख-सारांश जोडला जाताच ठेवते, जी अंक ज्या सामग्रीतून काढले जातात तीच सामग्री आहे, पण खूप जास्त वेगाने.',
  emailHtml:
    'प्रत्येक अंक ईमेलने मिळवण्यासाठी वृत्तपत्र फीड <a href="https://blogtrottr.com/">Blogtrottr</a> मध्ये पेस्ट करा; ही एक मोफत तृतीय-पक्ष सेवा आहे जी तुम्ही निवडलेल्या वेळापत्रकानुसार फीड तुमच्या इनबॉक्समध्ये पाठवते. तिच्या संदेशांत जाहिराती असतात.',
  linkedinHtml:
    'तुम्ही ते <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a> वरही फॉलो करू शकता, जिथे प्रत्येक अंक तुमच्या फीडमध्ये LinkedIn वृत्तपत्र म्हणून येतो.',
  empty: 'अद्याप कोणताही अंक प्रकाशित झालेला नाही.',
  allIssues: 'सर्व अंक',
  otherIssuesAria: 'इतर अंक',
  issueLabel: 'अंक {issue}',
};

export default mr;

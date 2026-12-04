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

const am: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'የበትምህርት ውስጥ AI የእውቀት መሠረት ሳምንታዊ የዜና መጽሔት፦ አዲስ ምርምር ለአስተማሪዎች፣ ለገንቢዎች፣ ለተመራማሪዎችና ለአስተዳዳሪዎች ምን ማለት እንደሆነ።',
  introHtml:
    'ከ<a href="/aied/">በትምህርት ውስጥ AI የእውቀት መሠረት</a> የሚወጣ ሳምንታዊ ማጠቃለያ፣ በሳምንቱ የታተመ አዲስ ምርምር ለአስተማሪዎች፣ ለገንቢዎች፣ ለተመራማሪዎችና ለአስተዳዳሪዎች ምን ማለት እንደሆነ። እያንዳንዱ ዕትም ከየራሱ ማስረጃ ጀርባ ያለውን ጽሑፍ ያገናኛል፤ በታችኛው የውስጥ ሥራም በጣቢያው ላይ የተለወጠውን ይከታተላል።',
  feedsHtml:
    'ሁለት የ RSS ምግቦች ያጓጉዙታል። የ<a href="/aied/news/rss.xml">ዜና መጽሔት ምግብ</a> ዕትሞችን ብቻ ይይዛል፣ በሳምንት አንድ መዝገብ። የ<a href="/aied/rss.xml">እውቀት መሠረት ምግብ</a> አዲስ የተጨመረውን እያንዳንዱን የጽሑፍ ማጠቃለያ ይይዛል፤ ዕትሞቹ የሚጎትቱት ተመሳሳይ ይዘት ሲሆን መጠኑ ግን በጣም ከፍተኛ ነው።',
  emailHtml:
    'እያንዳንዱን ዕትም በኢሜይል ለማግኘት የዜና መጽሔቱን ምግብ ወደ <a href="https://blogtrottr.com/">Blogtrottr</a> ያስገቡ፤ ይህ ነፃ የሶስተኛ ወገን አገልግሎት ምግብን በመረጡት መርሐ ግብር መሠረት ወደ መልዕክት ሳጥንዎ ይልካል። መልዕክቶቹ ማስታወቂያ ይይዛሉ።',
  linkedinHtml:
    'በ<a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a> ላይም መከተል ይችላሉ፤ እያንዳንዱ ዕትም በ LinkedIn ዜና መጽሔት ሆኖ በመጋቢዎ ውስጥ ይወጣል።',
  empty: 'እስካሁን ምንም ዕትም አልታተመም።',
  allIssues: 'ሁሉም ዕትሞች',
  otherIssuesAria: 'ሌሎች ዕትሞች',
  issueLabel: 'ዕትም {issue}',
};

export default am;

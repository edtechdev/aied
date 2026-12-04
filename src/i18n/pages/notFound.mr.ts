/**
 * Copy for the 404 page (`/aied/404.html`). The page is otherwise the search
 * page, so the only strings it adds are the heading and the two ways out.
 */
export interface NotFoundStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** First paragraph. May contain inline HTML and links. */
  messageHtml: string;
  /** Second paragraph, pointing at the search form below. */
  searchHtml: string;
}

const mr: NotFoundStrings = {
  title: 'पान सापडले नाही',
  h1: 'पान सापडले नाही',
  messageHtml:
    'तुम्ही मागितलेले पान आम्हाला सापडले नाही. तुम्हाला येथे आणणारा दुवा जुना झाला असेल, किंवा पानाचे नाव बदलले असेल. तुम्ही <a href="/aied/">मुख्यपृष्ठ</a> येथून पुन्हा सुरुवात करू शकता.',
  searchHtml:
    'किंवा खाली संपूर्ण ज्ञानकोशात शोधा. प्रत्येक लेख, संकल्पना, सामान्य प्रश्न व संसाधन अनुक्रमित आहे, आणि गाळण्या विषय, स्तर, प्रेक्षक वा संशोधन पद्धतीनुसार शोध अरुंद करतात.',
};

export default mr;

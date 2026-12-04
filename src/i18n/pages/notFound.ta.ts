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

const ta: NotFoundStrings = {
  title: 'பக்கம் கிடைக்கவில்லை',
  h1: 'பக்கம் கிடைக்கவில்லை',
  messageHtml:
    'நீங்கள் கேட்ட பக்கத்தை எங்களால் கண்டறிய முடியவில்லை. இங்கு வந்த இணைப்பு காலாவதியாகியிருக்கலாம், அல்லது பக்கத்தின் பெயர் மாற்றப்பட்டிருக்கலாம். <a href="/aied/">முகப்புப் பக்கத்திலிருந்து</a> மீண்டும் தொடங்கலாம்.',
  searchHtml:
    'அல்லது கீழே முழு அறிவுத் தளத்திலும் தேடுங்கள். ஒவ்வொரு கட்டுரை, கருத்து, அடிக்கடி கேட்கப்படும் கேள்வி மற்றும் வளமும் குறியிடப்பட்டுள்ளன; வடிகட்டிகள் தேடலைத் துறை, நிலை, பார்வையாளர்கள் அல்லது ஆய்வு முறையின்படி குறுக்குகின்றன.',
};

export default ta;

import siteConfig from '../config/siteConfig';

// Expand before rendering so Markdown cannot URL-encode the braces. Older
// issues and translations linked the editor directly. Keep their bylines in
// sync with the footer without rewriting the archive or unrelated sources.
export function newsletterBody(body = '') {
  return body
    .replaceAll('{{editor.name}}', siteConfig.editor.name)
    .replaceAll('{{editor.contactUrl}}', siteConfig.editor.contactUrl)
    .replaceAll('](https://mastodon.social/@dougholton)', `](${siteConfig.editor.contactUrl})`);
}

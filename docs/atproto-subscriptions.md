# Subscribe to AIEd with WebNerd and Leaflet

The Subscribe button below the home page concept map opens all three feeds. WebNerd
and Leaflet handle the reader's sign-in and subscription. AIEd loads no third-party
widget. A subscription follows one publication in a compatible reader. It does
not follow the editor's Bluesky profile or create a Bluesky timeline post.

| Publication | Landing page | What the AT reader receives |
| --- | --- | --- |
| Site changes | [Home](https://edtechdev.github.io/aied/) | One list per active day of new and revised English content across six collections |
| Weekly update | [News](https://edtechdev.github.io/aied/news/) | One summary and link per published newsletter issue |
| Audio | [Audio](https://edtechdev.github.io/aied/audio/) | One link per episode or narrated issue, with a player on the destination page |

The original RSS URLs are unchanged. Site RSS lists new pages individually. Use
newsletter RSS for full issues and podcast RSS for MP3 enclosures. The HTML head
lists the matching section feed first. With AT publishing off, the WebNerd
buttons use URL discovery for RSS and the Leaflet buttons stay hidden.

## Activate once

1. Deploy the companion changes to [edtechdev.github.io](https://github.com/edtechdev/edtechdev.github.io).
   The three links below must each return the matching AT URI, with no HTML markup.
   The root repository uses `.nojekyll` and plain-text contents in directory
   `index.html` files so GitHub Pages can serve both parent and nested paths.
   The existing redirect, robots file and sitemap are unchanged.
2. Generate a dedicated [Bluesky app password](https://bsky.app/settings/app-passwords)
   for `edtechdev.bsky.social` without direct-message access. Put it only in the
   [AIEd Actions secret](https://github.com/edtechdev/aied/settings/secrets/actions)
   `ATPROTO_APP_PASSWORD`. Keep the normal account password private. Never put the
   app password in site config, Astro public variables, Markdown or chat.
3. Set the [AIEd Actions variable](https://github.com/edtechdev/aied/settings/variables/actions)
   `AIED_ATPROTO` to `true`. Run the next push to `main` or choose **Re-run all jobs**
   on the latest **Build & Verify** push containing the changes. A rerun of only the
   publishing job cannot enable a build that previously had the flag off.
4. Check **publish-standard-site** after Pages deploys. Then run `npm run atproto -- verify`
   in a current checkout or try the three landing pages in the
   [WebNerd verifier](https://webnerd.ai/subscribe/embed). Reader indexing can lag.
   A missing subscriber count alone does not indicate a failed publication.

| Verification file at the domain root | Expected body |
| --- | --- |
| [Site](https://edtechdev.github.io/.well-known/site.standard.publication/aied) | `at://did:plc:agqcfbroaqcwgesbh2s26v44/site.standard.publication/3n4za4nppb22f` |
| [Newsletter](https://edtechdev.github.io/.well-known/site.standard.publication/aied/news) | `at://did:plc:agqcfbroaqcwgesbh2s26v44/site.standard.publication/3n4za4nppb32f` |
| [Audio](https://edtechdev.github.io/.well-known/site.standard.publication/aied/audio) | `at://did:plc:agqcfbroaqcwgesbh2s26v44/site.standard.publication/3n4za4nppb42f` |

[Standard.site verification](https://standard.site/docs/verification/) appends
the publication path **after** `/.well-known/site.standard.publication`. Files
under `/aied/.well-known/` cannot satisfy this check.

Only the three landing pages should carry `rel="site.standard.publication"`
on its own. [Bluesky](https://github.com/bluesky-social/atproto/discussions/4978)
uses that link to display a card for the entire publication. Ordinary pages,
including research summaries listed in a daily digest, use their own Open Graph
previews. Each document in the manifest carries both `rel="site.standard.document"`
and its publication link. A narrated issue has its own
`/aied/audio/readings/YYYY-MM-DD/` URL so the audio publication can verify it.

## Preview and operate

Use the Node version in `.nvmrc`. The following checks do not sign in or write to AT Protocol.

```sh
npm ci
npm run test:atproto
AIED_ATPROTO=true NODE_OPTIONS=--max-old-space-size=8192 npm run build:lean
npm run atproto -- plan ../edtechdev.github.io
```

Omit the directory argument if the domain repository is not checked out locally.
The plan checks every generated document and publication, including the first
RSS link and both reader URLs. The public `/aied/standard-site.json` contains
only metadata for published pages. The live check compares all expected PDS records
and samples the newest HTML document per channel.

Only a successful main-branch push deployment can run the automated write step.
The separate job checks the live manifest against the build digest, verifies
the root files and landing pages, and checks the signed-in DID before writing.
It creates the publications before their documents, skips unchanged records,
uses CID preconditions and never deletes records. A failed step leaves Pages
deployed. After resolving an error, rerun that job for the current deployment.
For a manual retry with the dedicated app password already in the environment,
`npm run atproto -- publish --write` requires a local manifest identical to the
live build. The password goes only to Bluesky's session endpoint.

The initial sync includes the newsletter and audio archives and daily lists
from `standardSite.since` in `site.config.json`. The journal uses each page's
`created` and latest `updated` timestamps. A later edit moves the revision to
the newer day. These lists do not track Git commits, theme edits, deletions,
or every intermediate revision. Quiet dates are reachable but make no new
records. The publisher updates existing documents in place. A reader may
notify only on the first update of the day.

Keep the publication keys, original creation times and slugs stable. A changed
creation time can assign a different document key, which the publisher flags
if the original path already exists. Review renames, withdrawals and stale
records manually. To pause, turn the variable off and rebuild. This hides AT
links and stops future syncs. Existing public records and subscriptions remain.
Revoke an unused app password in Bluesky settings.

[Publication schema](https://standard.site/docs/lexicons/publication/) ·
[Document schema](https://standard.site/docs/lexicons/document/) ·
[App passwords for command-line clients](https://atproto.com/guides/sdk-auth)

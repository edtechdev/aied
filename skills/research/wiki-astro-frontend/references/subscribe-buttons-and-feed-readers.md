# Subscribe buttons and feed-reader links

The shared `src/components/Subscribe.astro` carries channel-specific subscription controls. Feed
URLs come from `publicationFor(channel).url` plus `/rss.xml`; never hand-write a channel URL in a
component.

## Button sets

- Site: Email, RSS, Bluesky.
- News: Email, RSS, LinkedIn, Bluesky.
- Audio: Email, RSS, YouTube, Bluesky.

Use native `<details>` popups for multi-option destinations: the audio YouTube menu lists the
audio playlist and the explainer-video playlist; the Bluesky menu lists WebNerd, Leaflet and
Skyreader. Keep the popup markup inside the shared component so every caller stays in step.

## Feed-reader URLs

- **Blogtrottr:** `https://blogtrottr.com/?subscribe=${encodeURIComponent(feedUrl)}`. This
  prefills the Feed URL field. The older-looking `?url=` parameter does not prefill it. The
  homepage response is client-rendered; verify the field value in a browser, not with curl.
- **Skyreader:** `https://skyreader.app/subscribe?url=${encodeURIComponent(pageUrl)}`. Use the
  channel landing page (trailing slash) so Skyreader discovers the standard.site publication
  before the RSS feed; it accepts a page URL or a feed URL.
- **WebNerd:** the standard.site publication link (`pub.webnerd`). The shared component uses it
  directly; production builds must set `AIED_ATPROTO=true`. If you reintroduce a publication-state
  gate, keep the URL-intent form `https://webnerd.ai/subscribe?url=<channel page>` as the fallback.
- **Leaflet:** the standard.site publication link (`pub.leaflet`).

The audio playlists live in `src/data/podcast.ts` as `PODCAST_YOUTUBE_PLAYLIST` and
`PODCAST_EXPLAINER_YOUTUBE_PLAYLIST`; reuse those constants on the audio page as well.

## Pico `<details>` popup recipe

Pico gives `details` and `summary` default bottom margin/padding and a global `summary::after`
chevron. Reset all of it on pill-button menus:

```css
.subscribe { display: flex; align-items: flex-start; flex-wrap: wrap; gap: .45rem; }
.subscribe-menu { position: relative; margin: 0; padding: 0; border: 0; }
.subscribe-menu > summary { display: inline-flex; margin: 0; list-style: none; cursor: pointer; }
.subscribe-menu > summary::-webkit-details-marker { display: none; }
.subscribe-menu > summary::marker { content: none; }
.subscribe-menu > summary::after { content: none; display: none; }
.subscribe-options { position: absolute; z-index: 20; top: calc(100% + .35rem); left: 0; }
.subscribe-menu:last-child .subscribe-options { left: auto; right: 0; }
```

Without the `details`/`summary` margin reset the closed button is short but opening the menu
expands the flex item and pushes the page below it down. With `align-items: center`, the other
buttons jump vertically when one menu opens; `flex-start` keeps the row still. Right-align the last menu so its panel does not create horizontal overflow. That rule alone fails when the last pill wraps to a new line on mobile: its right edge sits near the left of the screen, so a right-aligned panel starts offscreen. `Subscribe.astro` keeps a 48rem left-aligned fallback and a small toggle/resize handler that measures the opened panel and sets `data-align="start"` or `data-align="end"` when it crosses an 8px viewport edge. Verify by clicking the summary (programmatic `.open = true` does not fire `toggle`) at 320px, 360px, 390px and 780px: read the panel's left and right against `document.documentElement.clientWidth`, and confirm `scrollWidth` does not exceed the viewport because of the menu.

## Removing redundant copy around controls

When the buttons replace explanatory paragraphs, gate the removal to the locale that renders the
buttons. On this site `NewsPage.astro` and `FeedsBlock.astro` show `Subscribe` only for the default
locale; keep the existing localized how-to strings in the `else` branch so translated pages do not
lose their only subscription instructions. Do not delete the shared `NewsStrings` fields or the
`followHtml` entries to hide one English paragraph.

## Caption above the buttons

On the newsletter and audio surfaces, the button row needs a visible call to action immediately above
it. The shared component accepts an optional `caption` prop, rendered as `.subscribe-caption`; pass
`"Follow the newsletter:"` from the newsletter archive and issue pages and `"Follow the podcast:"`
from the audio home, episode, and reading pages. Leave `caption` unset for compact feed blocks and the
journal day page. Do not put the caption inside the flex row: style it as a separate paragraph with
the button row directly beneath it, and assert its position in built HTML, not only its presence.

## Build and verification

Production builds set `AIED_ATPROTO=true`; a plain local lean build has `enabled = false`, so any
AT Protocol link gated on `enabled` disappears from `dist/`. Build with the production env when
you need to verify publication links:

```bash
AIED_ATPROTO=true PATH=$HOME/.local/node22/bin:$PATH \
  NODE_OPTIONS=--max-old-space-size=6144 bash tooling/scripts/build-site-lean.sh
```

Check the built subscribe block on at least the home page, newsletter archive, audio index and a
journal day. Assert the channel button counts, then browser-check both popups and the mobile
layout.

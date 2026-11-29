---
name: wiki-media-wiring
description: "Use when attaching a video to a wiki page."
category: research
version: 1.0.0
author: hermes-agent
license: MIT
metadata:
  <AGENT_KEY>:
    tags: [wiki, media, video, youtube, frontend]
    related_skills: [research-wiki, wiki-resource-pages, wiki-site-quality]
---

# Wiring a video into a wiki page

## When to Use

The user asks to attach, embed or add a video (or other pinned media) to a concept or FAQ page.
The video is pinned DATA, not a body embed: one registry module plus a per-page facet that names it.

## The mechanism

- `src/data/videos.ts` holds one entry per video: `slug`, `youtubeId`, `title`, `summary`,
  `seconds`, `concepts: [...]`, `faqs: [...]`. Rendered by `src/components/ConnectedVideos.astro`,
  which the concept and FAQ page templates invoke when the page's facet is non-empty.
- The page side is a frontmatter facet, `connected_videos: [<slug>, …]`, in FLOW form. Entries
  render **in array order**, so "after the existing video" means appending to the list.
- `check-videos.py` is the gate. `--offline` checks the bidirectional pairing; the default run
  also fetches live YouTube metadata and fails on drift.

## Steps

1. Read the page and its current `connected_videos`.
2. Fetch live metadata with `yt-dlp --no-update --skip-download --dump-json '<watch url>'` and take
   `id`, `title`, `duration`, `channel`.
3. Append the registry entry directly AFTER the video it should follow.
4. Append the slug to the page's `connected_videos` facet.
5. Run `python3 tooling/scripts/check-videos.py --offline`, then the live (default) variant.
6. Rebuild and confirm the new id appears in the built HTML AFTER the previous one, and that no
   translated locale gained it.

## Pitfalls

- **Pin `title` byte-for-byte as YouTube serves it**, whitespace included. The drift check accepts
  only the live title (or the title minus a channel prefix). Normalising a doubled space or
  re-casing the string fails the gate while looking correct in every other view.
- **`seconds` must equal the live duration** to the second, or the same drift check fails.
- **The pairing is bidirectional.** A video naming `concepts: ['x']` obliges `x`'s page to name the
  video, and a page naming a video the registry does not know fails. Add both sides in one edit.
- **Only ENGLISH pages carry `connected_videos`; never add it to a locale twin.** The pairing check
  compares the template's full content id (`<locale>/<collection>/<slug>`) against the registry's
  bare slug list, so translated pages are exempt by construction — adding the facet there buys
  nothing and diverges from every existing twin.
- **A facet edit is not a narrative edit.** `check-concept-updated-bump.py --changed` wants a bump
  when the body changes, not for a facet/stamp change, so leave `updated` alone; still run
  `astro check` and the build, which is where a malformed registry entry surfaces.
- **Third-party channels are acceptable but say so.** The registry mixes the project's own playlist
  with external talks; tell the user which kind they are adding rather than letting them assume.

## Reporting

Give the slug, the verified id/title/runtime, the pairing result, the built-HTML ordering proof, and
whether any locale other than English gained the video.

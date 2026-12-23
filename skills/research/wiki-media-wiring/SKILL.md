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

The user asks to attach, embed or add a video (or other pinned media) to a concept, FAQ, resource or
article page. The video is pinned DATA, not a body embed: one registry module plus a per-page facet
that names it.

## The mechanism

- `src/data/videos.ts` holds one entry per video: `slug`, `youtubeId`, `title`, `summary`,
  `seconds`, `concepts: [...]`, `faqs: [...]`, `resources: [...]`, `articles: [...]`. Rendered by
  `src/components/ConnectedVideos.astro`, which the page templates invoke when the page's facet is
  non-empty.
- The page side is a frontmatter facet, `connected_videos: [<slug>, …]`, in FLOW form. Entries
  render **in array order**, so "after the existing video" means appending to the list.
- `check-videos.py` is the gate. `--offline` checks the bidirectional pairing; the default run
  also fetches live YouTube metadata and fails on drift.

## Steps

1. Read the page and its current `connected_videos`.
2. Fetch live metadata with `yt-dlp --no-update --skip-download --dump-json '<watch url>'` and take
   `id`, `title`, `duration`, `channel`.
3. Append the registry entry directly AFTER the video it should follow, and name every host page in
   the matching list: `resources: ['<slug>']` for a resource, `concepts` / `faqs` / `articles`
   for the other collections. One video shared by a resource and an article lists both hosts
   (`resources: ['<resource>']`, `articles: ['<article>']`).
4. Append the video slug to every English host page's `connected_videos` facet; a registry entry
   that names two hosts but only one page facet fails the bidirectional pairing check.
5. Run `python3 tooling/scripts/check-videos.py --offline`, then the live (default) variant.
6. Rebuild and confirm the new id appears in the built HTML AFTER the previous one, and that no
   translated locale gained it. For an English-page check, the lean build is sufficient and restores
   the locale directories on exit: `bash tooling/scripts/build-site-lean.sh --keep-dist`. Find the
   built page under `dist/` and compare `str.find()` offsets for the old and new YouTube ids.

## Pitfalls

- **Pin `title` byte-for-byte as YouTube serves it**, whitespace included. The drift check accepts
  only the live title (or the title minus a channel prefix). Normalising a doubled space or
  re-casing the string fails the gate while looking correct in every other view.
- **`seconds` must equal the live duration** to the second, or the same drift check fails.
- **The pairing is bidirectional.** A video naming `concepts: ['x']` obliges `x`'s page to name the
  video, and a page naming a video the registry does not know fails. Add both sides in one edit.
- **Disconnecting a video is the same two-sided edit in reverse.** Drop the video slug from the page's
  `connected_videos` and remove the page from the registry entry's `concepts`/`faqs`/`resources`
  arrays, then run `check-videos.py --offline`. Locale twins are ignored for `connected_videos`; do
  not edit them unless the user explicitly asks for translated media wiring.
- **Update only the ENGLISH page's `connected_videos`; leave locale twins alone.** `check-videos.py`
  checks only `content/en`, and parity ignores `connected_videos`; some translated twins carry an
  older copied facet from earlier translation waves, so do not extend them for a new video. The
  pairing check compares the English page against the registry; adding a slug to a locale twin buys
  nothing.
- **A facet edit is not a narrative edit.** `check-concept-updated-bump.py --changed` wants a bump
  when the body changes, not for a facet/stamp change, so leave `updated` alone for a standalone
  video; still run `astro check` and the build, which is where a malformed registry entry surfaces.
  Exception: when the same edit also attaches a new podcast episode, follow
  `podcast-episode-publishing` and bump `updated` once to the episode's creation stamp.
- **Commit only the two video files when another batch is staged.** An ingest in progress can leave new article pages staged, and `tooling/ai-commit.sh` commits the index. Pass the pathspec after `--` (`... --role revision --model <id> -- <page> src/data/videos.ts`) so the video wiring lands alone and the pending batch stays staged.
- **An explainer video for an episode copies the episode's page lists.** When a video is the
  single-narrator counterpart to a new episode, copy that episode's `concepts:`/`faqs:` into the
  video entry and add both `connected_podcasts` and `connected_videos` on those pages, rather than
  deciding placement again from the video description alone.
- **Third-party channels are acceptable but say so.** The registry mixes the project's own playlist
  with external talks; tell the user which kind they are adding rather than letting them assume.

## Reporting

Give the slug, the verified id/title/runtime, the pairing result, the built-HTML ordering proof, and
whether any locale other than English gained the video.

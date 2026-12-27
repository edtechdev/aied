---
name: newsletter-audio-reading
description: "Use when producing a newsletter issue's audio reading."
version: 1.0.0
author: AI agent
license: MIT
category: research
metadata:
  <AGENT_KEY>:
    tags: [newsletter, audio, tts, release, publishing]
    related_skills: [newsletter-publishing, podcast-episode-publishing, newsletter-issue-release]
---

# Newsletter audio reading

Every published issue ships a single-narrator reading of its prose, attached to the issue page, the
`/audio/` index and the podcast feed through one registry entry. The repo's `docs/newsletters.md` states the
contract (file name, mono 96 kbps, `duration` and `bytes` in `src/data/podcast.ts`); this skill is the
working procedure and the traps that contract does not mention.

## Procedure

1. **Build the spoken script from the markdown, not by hand.** Split the body into blocks on blank lines and
   keep each block's kind: `heading` for `##`/`###`, `highlight` for each `- [Title](url)` bullet, `para`
   for the rest. Classify headings and highlighted bullets **before** resolving links to labels; resolving
   `- [Title]` first erases the bullet marker and merges every main highlight into one unmarked paragraph.
   Strip link syntax to its label, drop backticks and asterisks, and collapse whitespace.
2. **Skip the furniture.** The contents list, the podcast and video table, the "also added this week" list,
   the follow section, and the translated-languages paragraph (which now lives inside site notes, so a
   section-level skip will not catch it). Speak the rest, including site notes' prose about edits.
3. **Make one chunk per paragraph, splitting only long paragraphs at sentence boundaries to about 900
   characters.** Long synthesis requests fail outright; short ones keep per-segment verification meaningful.
   Do not merge separate paragraphs into one chunk: the standing requirement is a deliberate pause before
   every new header and every new paragraph, and the joiner can only place that gap at a chunk boundary.
4. **Synthesize with the voice the published issues already use: `en-US-AndrewNeural`, rate `+3%`, pitch
   `-4Hz`.** The default in `config.yaml` (`en-US-AriaNeural`) is the assistant's chat voice and is wrong
   here; a reading in Aria is a different narrator from every earlier issue and has to be redone. `edge-tts`
   produces the mono 24 kHz source directly; `podcast-episode-publishing`'s `newsletter-reading.py`
   hard-codes the published voice and settings. The `text_to_speech` tool returns `.ogg` (opus) and
   auto-chunks long input, so it gives no control over pauses; use it only for spot checks.
5. **Prove the voice before uploading.** Download one published reading and compare it with the new file.
   Median F0 over a 3-minute sample is the stable measure: the published Andrew voice sits around 118-122 Hz
   (Aria measures about 202 Hz). A 60-second opening can move 4-5 Hz with the content and falsely suggest a
   different narrator, so compare the longer sample before rejecting a file. The long-term average spectrum
   of a 60-second sample should also correlate above 0.95 with the old reading; the same narrator lands near
   0.98. A wrong voice is otherwise invisible to a text check and expensive to retract once a podcast client
   or an automated channel has fetched it.
6. **Measure each part before joining.** `ffprobe -show_entries format=duration` per part, then words per
   minute. A part far under 100 wpm is a section heading and fine. A short heading can legitimately measure
   220-300 wpm because fixed playback overhead dominates, so accept short headings on a minimum duration
   rather than the paragraph wpm ceiling. A normal paragraph far over 200 is truncated and must be
   re-synthesized, because a truncated mp3 still decodes cleanly.
7. **Insert the pauses.** Generate silence once at the same rate as the speech
   (`ffmpeg -f lavfi -i anullsrc=r=24000:cl=mono -t 0.6 -c:a libmp3lame -b:a 48k`), then build a concat
   demuxer list that puts a 0.6-second silence before every heading and every highlight and a 0.35-second
   silence before every ordinary paragraph.
8. **Encode the deliverable.** Concat with `-f concat -safe 0`, then `-c:a libmp3lame -b:a 96k -ar 24000 -ac 1`.
   Keep the final file at **24 kHz** mono 96 kbps and verify `ffprobe` reports `sample_rate=24000`; a
   44.1 kHz join is the wrong deliverable even when the duration and voice match. Record `duration` in
   whole seconds and `bytes` exactly.
9. **Name the file before uploading.** `gh release upload <tag> <path>#<desired-name>` silently ignores the
   `#name` suffix and uploads the local basename. Copy the file to `aied-weekly-<issue-date>.mp3` first,
   upload that path, then delete any misnamed asset with `gh release delete-asset`.
10. **Expect a short 404.** A freshly uploaded asset reports `state: uploaded` and the right size in the API
   while the download URL still 404s for a minute or two. Poll the URL over a couple of minutes before
   concluding the upload failed; then download the asset back and check the byte size and duration against
   the registry entry.
11. **Register and publish.** Add the `NEWSLETTER_AUDIO` entry, set `status: published`, and rewrite the
    `summary` in plain words if it still carries a statistic from the draft. If the user asked only to
    generate the audio, stop after verification and leave the issue `status: draft` with no registry
    entry; publishing is a separate request.

## Pitfalls

- **Reading the language list aloud.** The locale paragraph moved into site notes, so the section-level
  skip list no longer covers it. Match the paragraph by its text and drop it, or the reading spends forty
  seconds naming languages.
- **Trusting the upload command's exit code.** A zero exit proves the request, not the asset. Verify size via
  `gh api repos/<owner>/<repo>/releases/tags/<tag>` and download the file once.
- **Parallelizing synthesis to beat the clock.** Run the serial `all` loop in the background: a 22-minute
  reading is about 117 chunks and 35-45 minutes, and concurrent workers draw rate limits and
  `ConnectionClosedBeforeAudio` retries. Let the script's retry loop finish; cached `pNN.mp3` files mean an
  interrupted run resumes without redoing completed chunks.
- **Deriving the pause from punctuation.** Punctuation does not encode structure; the block kind does. Decide
  the gap from the segment kind, not from whether the text ends in a colon.
- **Leaving the draft summary in place.** A published issue whose summary still quotes a sample size breaks
  the house rule that findings are stated in words.
- **Re-synthesizing everything to drop one paragraph.** Keep the per-segment files, build a text-to-part map,
  and rebuild only the concat list when the script changes.

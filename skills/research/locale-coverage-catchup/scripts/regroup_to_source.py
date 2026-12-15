"""Rebuild a translated page's blank-line grouping to match its English source.

`check-translation-parity.py` compares per-section (paragraph count, line count). A child
that tidies the source's glued paragraphs or bullets -- or that splits one -- fails parity
with every word correct. This rewrites only the blank lines: the twin's non-blank lines are
kept in order and regrouped to the English section's group sizes.

    python3 regroup_to_source.py content/en/concepts/<slug>.md content/<loc>/concepts/<slug>.md
    python3 regroup_to_source.py ... --dry-run

Exits non-zero, writing nothing, when a section's non-blank line counts differ: that is a
translation defect (dropped, merged or invented content), not a grouping defect.
"""
import re
import sys


def split_frontmatter(text):
    m = re.match(r'^(---\n.*?\n---\n)(.*)$', text, flags=re.S)
    if not m:
        raise SystemExit('no frontmatter block found')
    return m.group(1), m.group(2)


def sections(body):
    """Preamble plus one chunk per '## ' heading (the heading line is the first line)."""
    parts = re.split(r'^## ', body, flags=re.M)
    return [parts[0]] + ['## ' + p for p in parts[1:]]


def groups(chunk, skip_heading=True):
    """Consecutive non-blank lines, as the gate counts them."""
    body = chunk.split('\n')[1:] if skip_heading else chunk.split('\n')
    out, cur = [], []
    for line in body:
        if line.strip():
            cur.append(line)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def regroup(source_chunk, twin_chunk, skip_heading=True):
    src_groups, twin_groups = groups(source_chunk, skip_heading), groups(twin_chunk, skip_heading)
    src_lines = sum(map(len, src_groups))
    twin_lines = sum(map(len, twin_groups))
    if src_lines != twin_lines:
        raise SystemExit(f'line count differs ({twin_lines} twin vs {src_lines} source) in '
                         f'{twin_chunk.splitlines()[0][:60]!r} -- content defect, not grouping')
    head = twin_chunk.split('\n', 1)[0]
    flat = [line for g in twin_groups for line in g]
    out, pos = [head], 0
    for g in src_groups:
        out.extend(flat[pos:pos + len(g)])
        pos += len(g)
        out.append('')
    return '\n'.join(out).rstrip('\n')


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 2:
        raise SystemExit(__doc__)
    source_path, twin_path = args
    _, src_body = split_frontmatter(open(source_path, encoding='utf-8').read())
    twin_fm, twin_body = split_frontmatter(open(twin_path, encoding='utf-8').read())
    src_secs, twin_secs = sections(src_body), sections(twin_body)
    if len(src_secs) != len(twin_secs):
        raise SystemExit(f'{len(twin_secs)} sections in the twin vs {len(src_secs)} in the source')

    rebuilt = [twin_secs[0].rstrip('\n')]          # preamble: left as installed
    for src_chunk, twin_chunk in zip(src_secs[1:], twin_secs[1:]):
        rebuilt.append(regroup(src_chunk, twin_chunk))
    new_body = '\n\n'.join(rebuilt).lstrip('\n') + '\n'

    if new_body == twin_body:
        print('already grouped like the source')
        return
    if '--dry-run' in sys.argv:
        print('would regroup', twin_path)
        return
    open(twin_path, 'w', encoding='utf-8').write(twin_fm + new_body)
    print('regrouped', twin_path)


if __name__ == '__main__':
    main()

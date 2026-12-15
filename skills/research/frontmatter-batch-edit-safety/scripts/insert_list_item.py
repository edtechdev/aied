#!/usr/bin/env python3
"""Insert items into a YAML frontmatter list key without breaking the block.

    python3 insert_list_item.py <page.md> <key> --item '  - model: x' [--item '    role: revision']

Why this exists: appending the new items just before the closing `---` puts a
`  - model:` line at mapping level and every parse of that file fails, because
the key is usually not the last one in the frontmatter (connected_* often follows).

The script enforces the rules from SKILL.md step 3:
  * items are inserted after that key's own last item, never at the end of the block;
  * the walk stops at the first line that begins a new key at column 0, and only
    crosses a blank line when the next non-blank line is still indented;
  * an absent key is created after the last existing key;
  * the frontmatter is re-parsed before anything is written, so a bad indentation
    raises instead of corrupting the file.

Exit 0 prints one line per file; exit 1 prints the parse error and leaves the file alone.
"""

import argparse
import sys

import yaml


def block_end(lines, key):
    """Index of the last line belonging to `key`'s list, or None if the key is absent."""
    marker = key + ':'
    try:
        start = lines.index(marker)
    except ValueError:
        return None
    last, i = start, start + 1
    while i < len(lines):
        line = lines[i]
        if line.startswith(' '):
            last, i = i, i + 1
            continue
        if line.strip() == '' and i + 1 < len(lines) and lines[i + 1].startswith(' '):
            i += 1
            continue
        break
    return last


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('page')
    ap.add_argument('key')
    ap.add_argument('--item', action='append', required=True,
                    help='one line of the item, indentation included; repeat for multi-line items')
    args = ap.parse_args()

    src = open(args.page, encoding='utf-8').read()
    if not src.startswith('---\n'):
        sys.exit(f'{args.page}: no frontmatter')
    head, body = src[4:].split('\n---\n', 1)
    lines = head.split('\n')

    end = block_end(lines, args.key)
    if end is None:
        lines += [args.key + ':'] + args.item
        action = 'created key'
    else:
        for item in args.item:
            if item.strip() in [l.strip() for l in lines[end + 1:end + 50]]:
                sys.exit(f'{args.page}: refusing to duplicate item {item.strip()!r}')
        lines[end + 1:end + 1] = args.item
        action = f'inserted after line {end + 1}'

    new_head = '\n'.join(lines)
    try:
        yaml.safe_load(new_head)
    except yaml.YAMLError as exc:
        sys.exit(f'{args.page}: frontmatter would not parse, nothing written: {exc}')

    open(args.page, 'w', encoding='utf-8').write('---\n' + new_head + '\n---\n' + body)
    print(f'{args.page}: {args.key} {action}')


if __name__ == '__main__':
    main()

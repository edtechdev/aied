"""Keep subscription links distinct when the book drops the site's CSS."""
import re


def separate_book_links(body: str) -> str:
    """Format the home page's reader controls before HTML-to-Markdown conversion."""
    def feed_row(match):
        # FeedsBlock supplies a copyable address and a separate group of reader
        # buttons. An auto-linking PDF viewer can swallow adjacent buttons as
        # part of the address. Keep the address on a line of its own, last.
        row = match.group(1)
        label = re.search(r'<span\b[^>]*>(.*?)</span>', row, re.S)
        address = re.search(r'<code\b[^>]*>(.*?)</code>', row, re.S)
        links = re.findall(r'<a\b[^>]*>.*?</a>', row, re.S)
        if not (label and address and links):
            return match.group(0)
        rss, *readers = links
        feed = re.sub(r'>.*</a>$', '>' + address[1].strip() + '</a>', rss,
                      count=1, flags=re.S)
        title = '<strong>' + label[1].strip() + '</strong>'
        # A Markdown hard break survives the exporter's whitespace cleanup.
        return ('<li>' + ' · '.join([title, *readers]) + '\\\n  RSS ' +
                feed + '</li>')

    body = re.sub(r'<li\b[^>]*\bclass="readers"[^>]*>(.*?)</li>', feed_row,
                  body, flags=re.S)
    # End the list before the paragraph about RSS readers. Also keep adjacent
    # navigation buttons readable when the source HTML has been minified.
    body = re.sub(r'</ul>\s*(?=<p\b[^>]*class="feeds-note")', '</ul>\n\n', body)
    return re.sub(r'</a>(?=<a\b)', '</a> · ', body)

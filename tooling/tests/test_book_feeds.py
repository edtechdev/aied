"""Check the minified subscription markup shared by both book formats."""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from book_feeds import separate_book_links  # noqa: E402


class BookFeeds(unittest.TestCase):
    def test_subscriptions_and_feed_address_are_separate(self):
        for path in ('', '/news', '/audio'):
            with self.subTest(path=path):
                feed = f'/aied{path}/rss.xml'
                url = 'https://edtechdev.github.io' + feed
                web = '<a href="https://webnerd.ai/subscribe?publication=at%3A%2F%2Ftest">WebNerd</a>'
                leaf = '<a href="https://leaflet.pub/subscribe/did:plc:test/key">Leaflet</a>'
                html = ('<ul><li class="readers" data-astro-cid-test>'
                        f'<a href="{feed}" class="feed-name"><svg></svg>'
                        '<span data-astro-cid-test>Feed name</span><small>RSS</small></a> '
                        f'<code>{url}</code><div class="subscribe compact">{web}{leaf}</div>'
                        '</li></ul><p class="feeds-note">Follow these feeds.</p>')
                result = separate_book_links(html)
                self.assertIn(f'<strong>Feed name</strong> · {web} · {leaf}', result)
                self.assertIn(leaf + '\\\n  RSS ' + f'<a href="{feed}" class="feed-name">{url}</a>', result)
                self.assertIn('</li></ul>\n\n<p', result)
                self.assertEqual(result.count('<a '), 3)

    def test_reader_fallback_and_adjacent_navigation_buttons(self):
        html = ('<li class="readers"><a href="/rss.xml"><span>Updates</span><small>RSS</small></a>'
                '<code>https://example.org/rss.xml</code><div><a href="/reader">WebNerd (RSS)</a></div></li>')
        result = separate_book_links(html)
        self.assertIn('Updates</strong> · <a href="/reader">WebNerd (RSS)</a>', result)
        self.assertNotIn('Leaflet', result)
        nav = '<a href="/a">A</a><a href="/b">B</a>'
        self.assertIn('A</a> · <a', separate_book_links(nav))
        prose = '<p>See <a href="/a">A</a>, then <a href="/b">B</a>.</p>'
        self.assertEqual(separate_book_links(prose), prose)

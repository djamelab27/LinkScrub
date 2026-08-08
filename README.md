# LinkScrub

Copy the page you are viewing without carrying common tracking parameters with
you.

LinkScrub shows the cleaned address before anything reaches your clipboard. It
runs entirely inside Chrome and never sends browsing data anywhere.

## What it removes

LinkScrub removes known marketing identifiers such as:

- `utm_source`, `utm_campaign`, and other `utm_*` parameters
- `fbclid`, `gclid`, `dclid`, and `msclkid`
- `igshid`, `ttclid`, `twclid`, and `si`
- common HubSpot and Mailchimp identifiers

Useful parameters such as search terms, product IDs, page numbers, and URL
fragments are preserved.

## Why

Links copied from newsletters, social networks, and advertisements often contain
long identifiers used to attribute clicks. Removing them by hand is annoying and
can accidentally break the useful part of a URL.

LinkScrub does one thing: it gives you a clean link you can inspect before
copying.

## Privacy

- No server
- No analytics
- No account
- No page-content access
- No browsing-history access
- No broad host permissions

The URL is processed locally only after you open the popup. See
[PRIVACY.md](PRIVACY.md) for the full policy.

## Permissions

| Permission | Reason |
| --- | --- |
| `activeTab` | Read the active tab URL after the user opens LinkScrub |
| `clipboardWrite` | Copy the result after the user presses the button |

## Install locally

1. Download or clone this repository.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Choose **Load unpacked**.
5. Select the LinkScrub directory.

Open any regular web page, click LinkScrub, inspect the result, and press
**Copy clean link**.

## Development

LinkScrub uses plain HTML, CSS, and JavaScript with no production dependencies.

```bash
npm test
npm run check
```

## License

[MIT](LICENSE)

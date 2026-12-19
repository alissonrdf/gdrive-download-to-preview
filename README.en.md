[Português do Brasil](README.md) · [Privacy](PRIVACY.md#english) · [Support](https://github.com/alissonrdf/gdrive-download-to-preview/issues)

# Preview Download Links for Google Drive™

<img src="art/icon.svg" alt="An eye and a down arrow" width="72" align="right">

Right-click a supported download link and choose **Preview in Google Drive**. Keep reading your current page. Switch to the adjacent tab when you want to see the file. A regular click still works as usual.

**Desktop version 1.2.0** · Chrome 123+ · Firefox 142+ · Manifest V3

[Try a public file](docs/demo.md) · [Browser test results](docs/testing.md) · [Release notes](docs/RELEASE.md)

![The preview command on a download link in Chrome](store/chrome-web-store/screenshots/en/1-menu.png)

| Stay on your page | Menu and tab details |
| --- | --- |
| ![Background tab in Firefox](store/firefox-addons/screenshots/en/2-tabs.png) | ![The preview command and adjacent tab](store/firefox-addons/screenshots/en/3-detail.png) |

The example page was created for this demonstration. [Bora brincar no Mangal?](https://educacao.cemaden.gov.br/midiateca/bora-brincar-no-mangal/) is a public booklet by Projeto Mangues da Amazônia.

## Supported HTTPS URLs

| Pattern | Notes |
| --- | --- |
| `drive.google.com/uc?id=ID&export=download` | Parameters can appear in either order. |
| `drive.google.com/uc?id=ID` | The download mode is optional. |
| `drive.usercontent.google.com/download?id=ID` | Supports resource keys. |
| `drive.google.com/open?id=ID` | Use with files. The URL alone does not distinguish files from folders. |

Numeric account prefixes such as `/u/0/uc`, `/u/1/download` and `/u/0/open` work on the corresponding hosts. Drive chooses an account based on your browser session.

```text
https://drive.google.com/uc?export=download&id=Example_9&resourcekey=0-Ab
→ https://drive.google.com/file/d/Example_9/view?resourcekey=0-Ab
```

The menu checks the host, path pattern and ID parameter. On click, the extension rejects empty, invalid or repeated IDs. Explicit folder and preview links and other sites are excluded. Drive may require sign-in or deny access. Preview support depends on the file format.

## Install or test

The [Firefox Add-ons listing](https://addons.mozilla.org/en-US/firefox/addon/gdrive-download-to-preview/) may offer an older release. The 1.2.0 submission ZIPs are unsigned. Store availability depends on review.

Build the project with the commands below and use a separate test profile.

- **Chrome** — open `chrome://extensions`, enable Developer mode, choose **Load unpacked** and select `dist/chromium/unpacked`.
- **Firefox** — open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and select `dist/firefox/unpacked/manifest.json`. Restarting removes this temporary installation.
- **Edge, Brave, Opera and Vivaldi** — use the Chromium build. Check [tested configurations](docs/testing.md).

## Permission and privacy

The sole API permission, `contextMenus`, adds a command and supplies the chosen link. Conversion is local. On request, the browser sends the file ID and any resource key to Drive. The Firefox manifest declares this as `websiteContent`. The extension does not store links, access history or cookies, run telemetry, show ads or operate a server. Read the [privacy policy](PRIVACY.md#english).

## Development

Use Node.js 24 LTS and npm 11 from the project root.

```sh
npm ci --ignore-scripts
npm run check
```

Run `npm test` for automated tests or `npm run build` for both browser packages and the source ZIP. The full check also runs ESLint, Prettier and web-ext lint. See `dist/checksums/SHA256SUMS.txt` for file hashes.

[Reproducible builds](BUILD.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [History](docs/history.md) · [Store materials](store/README.md)

[Mozilla Public License 2.0](LICENSE.md). This independent extension is not affiliated with Google. Google Drive is a trademark of Google LLC.

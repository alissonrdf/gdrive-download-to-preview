# Reproduce the extension packages

Use Node.js 24 LTS and npm 11 on a clean checkout or in the extracted review source ZIP. Open a terminal in the directory containing package.json. No account, browser, signing key, global tool or environment variable is needed. The first command needs access to the public npm registry.

```sh
npm ci --ignore-scripts
npm run check
```

To build without running tests, use `npm run build` after the same install. There is no transpilation, minification or remote code. Only the build tool uses fflate. The extension uses native JavaScript modules. ESLint, Prettier and web-ext are development tools.

1. The build reads the version from package.json. It combines manifests/common.json with the relevant browser JSON and writes manifest.json at the ZIP root.
2. It copies the three scripts, seven PNGs and three message catalogs from src verbatim. The committed PNGs are inputs. No graphic renderer is needed.
3. It writes dist/chromium and dist/firefox with unpacked directories and unsigned ZIPs. It checks each archive entry against the input bytes. A separate dist/source ZIP includes these instructions and the build inputs. Do not install this source ZIP.
4. From dist, run `sha256sum -c checksums/SHA256SUMS.txt` on Linux. On Windows, use `Get-FileHash */*.zip` and compare with the list. Rebuilds use a fixed entry order, compression level and ZIP date. Use a checkout with LF line endings as specified by .gitattributes.

For a store review, compare the extracted firefox ZIP with the submitted extension before signing. The browser-specific Gecko ID and required websiteContent declaration are in manifests/firefox.json. This desktop extension creates a tab for a user-selected URL. No authentication or API key is needed to run the code.

# Firefox Add-ons · en · 1.2.0

## Name

Preview Download Links for Google Drive™

## Short description

Right-click a Google Drive download link to preview the file in a new tab without leaving the page.

## Full description

Want to check a file before downloading it? Right-click a supported download link for Google Drive™ and choose “Preview in Google Drive”. Your current tab stays active. Switch to the new tab whenever you’re ready to view the file.

The extension builds the preview address in your browser. When you choose the command, your browser sends the file ID and the sharing key, if present, to Drive. The extension neither saves those details nor sends them to the developer.

A regular click still works as usual. The command recognizes supported HTTPS links with a file ID on the /uc, /download and /open paths. It skips explicit folder and preview URLs. Only use /open for files, since that link format does not identify the item type.

Preview availability depends on the file format and your access permissions. Drive may ask you to sign in or request access.

This independent extension is not affiliated with Google. Google Drive is a trademark of Google LLC. Use of the mark is subject to Google Permissions.

[Privacy policy](https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/PRIVACY.md#english)

## Single purpose

Open a file preview in a new Google Drive tab when the user chooses the preview command from a download link’s context menu.

## Justification for contextMenus

The contextMenus permission adds “Preview in Google Drive” to the menu for supported links and supplies the selected link address to the command. The extension can then build the preview URL without injecting scripts into pages or requesting host access.

## Data use for review

The selected link is processed locally. At the user’s request, the browser opens drive.google.com over HTTPS with the file ID and any sharing key. The extension does not read browsing history, store the address, track usage or run remote code. On Firefox, the websiteContent declaration covers the parts of the link used for this navigation. The extension does not read the file’s contents.

## Release notes for 1.2.0

Version 1.2.0 moves to Manifest V3, narrows the menu to Drive link formats, preserves sharing keys and ignores invalid or duplicate IDs. Previews open in the original window without taking focus from the current tab. This release adds new icons and Brazilian Portuguese, English and Spanish translations. The only API permission requested is for the context menu.

## Reviewer instructions

1. With the extension installed, open https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/docs/demo.md in a regular tab. No test credentials are needed.
2. Right-click the public file’s download link and choose “Preview in Google Drive”. The original tab should remain active and the new tab should open beside it in the same window.
3. Switch to the new tab. The initial preview URL is `https://drive.google.com/file/d/ID/view` with the file’s actual ID. If a valid key is present, the URL keeps resourcekey. Drive controls redirects and access.
4. Check the external link. The command should be absent. A link with two id parameters should never open a tab, even if the command appears.

## Screenshot captions

1. Right-click the download link and choose “Preview in Google Drive”.
2. A new tab opens in the background beside your current tab.
3. A closer look at the command and the preview tab you can switch to at any time.

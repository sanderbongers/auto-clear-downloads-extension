# <img src="icons/icon-64.png" width="64" height="64" alt=""> Auto-clear Downloads

Automatically clears completed entries from the download list and history. Downloaded files stay on disk.

[**Install for Firefox**](https://addons.mozilla.org/firefox/addon/auto-clear-downloads/)

## How it works

A non-persistent background script is loaded on demand to handle a `downloads.onChanged` event and unloaded while idle. When a download's state flips to `complete`, it waits two seconds for the toolbar button to show its completion animation. It then removes the entry from the download list and history: in Firefox, the Downloads panel and the Library window.

Files aren't deleted: only the history entry is removed.

The `history` permission is needed because Firefox keeps the Library's download list in the browsing history. The extension removes the download's address from it, which also removes any earlier visits to that exact address.

## Browser support

Built on Manifest V3 for:

- Firefox (Gecko 142+)
- Chromium-based browsers (Chrome 121+)

## FAQ

**Another one?**

Unlike all existing alternatives I could find, this extension responds to download completion events instead of polling the download history on a fixed timer.

## Development

```sh
npm install
npm start      # Run the extension in a temporary Firefox profile
npm run check  # Check JavaScript, extension validity, and formatting
npm run build  # Package the extension into web-ext-artifacts/
```

Additional commands:

| Command                  | Purpose                                  |
| ------------------------ | ---------------------------------------- |
| `npm run lint`           | Check JavaScript with ESLint.            |
| `npm run lint:extension` | Validate the extension with web-ext.     |
| `npm run format:check`   | Check formatting without changing files. |
| `npm run format`         | Apply Prettier formatting.               |
| `npm run icons`          | Derive 48/96px icons from 64/128px PNGs. |

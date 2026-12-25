# yt-ultrawide-zoom

A Firefox extension that adds a zoom button to the YouTube player, so movies with black bars built into a 16:9 video fill an ultrawide screen in fullscreen. Every control sits inside the player, so you never have to leave fullscreen to change the zoom.

## Using it

| Action | What it does |
|---|---|
| **Click** the zoom icon in the player's control bar | Cycles **Off → Fill screen → Halfway → Off**. The icon's inner bar shows the current width: narrow (off), medium (Halfway) or full (Fill screen), and turns red while zoomed |
| **Right-click** the icon | Opens the preset menu: Fill screen, Halfway, 2.39, 2.35, 2.00, 1.85, fine adjustment ±2% with ↺ reset, Off |
| `z` | Same as clicking the icon |
| `Shift` + `z` | Cycles through the presets |

- The zoom only applies in **fullscreen**. You can turn it on beforehand, and it takes effect when you go fullscreen.
- **Fill screen** zooms until a picture with your screen's aspect ratio fills it, which suits most letterboxed movies. The number presets are for content with a different ratio.
- **Halfway** zooms to the midpoint between no zoom and Fill screen. It suits ordinary 16:9 videos: the side bars are half as wide, and only a little is cropped from the top and bottom.
- Zoom turns off when you open another video.
- Ads are never zoomed.

## Installing as a userscript (any browser, no signing)

The same code also ships as a userscript: [`userscript/yt-ultrawide-zoom.user.js`](userscript/yt-ultrawide-zoom.user.js).

1. Install [Violentmonkey](https://violentmonkey.github.io) in each browser. It works in Zen and Firefox, and in Chrome-based browsers like Chrome, Edge, Brave and Dia. [Tampermonkey](https://www.tampermonkey.net) works too.
   - **Chrome-based browsers:** open `chrome://extensions` → Violentmonkey → **Details** and turn on **Allow User Scripts**. Older versions use the **Developer mode** switch instead. Until you do, the manager installs fine but runs no scripts.
2. **[Click here to install the script](https://raw.githubusercontent.com/edwardbaeg/yt-ultrawide-zoom/main/userscript/yt-ultrawide-zoom.user.js)**. The manager shows an install page. Confirm it.
3. Refresh any open YouTube tabs.

The manager checks the script's `@updateURL` (the same raw link) for new versions, so every browser on every machine updates on its own.

If you also have the extension loaded (for example via `npm start`), turn one of them off. Otherwise the player gets two zoom buttons.

### Releasing a new userscript version

1. Edit `extension/content.js` / `extension/content.css`. Never edit the generated `.user.js` directly.
2. Bump `version` in `extension/manifest.json`. Userscript managers only update when the version goes up.
3. Run `npm run build:userscript` and commit the regenerated file.

## Development

Requires Node.js and Firefox 140 or later, or a Firefox-based browser such as Zen.

```bash
npm install
```

```bash
npm start
```

Using [Zen](https://zen-browser.app) instead of Firefox? Run `npm run start:zen`. It expects Zen at `/Applications/Zen.app`.

`npm start` opens a fresh Firefox profile with the extension loaded at youtube.com. It reloads the extension whenever a file in `extension/` changes.

Alternatively, load it into your normal Firefox: go to `about:debugging` → **This Firefox** → **Load Temporary Add-on…** and pick `extension/manifest.json`. A temporary add-on is removed when Firefox restarts.

```bash
npm run lint
```

## Installing permanently (unlisted signing)

Release Firefox only keeps signed extensions installed. Signing as **unlisted** gives you a private `.xpi` file without publishing anything on the add-on store.

1. Sign in at [addons.mozilla.org](https://addons.mozilla.org) and create API credentials under **Tools → Manage API Keys**.
2. Run the sign command with your credentials:

   ```bash
   npx web-ext sign --api-key="$AMO_JWT_ISSUER" --api-secret="$AMO_JWT_SECRET"
   ```

3. The signed `.xpi` file appears in `dist/`. Open it in Firefox to install it. Bump `version` in `extension/manifest.json` before each new signing.

## Black-bar detection (M2, in progress)

Automatic detection isn't wired to the zoom yet; for now it only reports what it finds. Right-click the zoom icon: the line under the menu title shows the result, such as **Detected: 2.39 : 1 picture**, **Detected: no bars**, **Detection waiting: video paused** or **Detection blocked: SecurityError**. The button's tooltip shows the same line.

Detection doesn't run continuously. It takes 5 samples, one second apart, when a video starts, after a seek and when you switch videos, then goes idle. Each sample costs well under a millisecond on a typical machine. Details, including per-sample timing, are logged to the browser console with the prefix `[ytuz]`.

## Layout

```
extension/
  manifest.json   Firefox MV3 manifest
  content.js      button, menu, keyboard shortcuts and zoom logic
  content.css     zoom rule and UI styles
  icons/icon.svg
userscript/
  yt-ultrawide-zoom.user.js   generated by scripts/build-userscript.mjs
web-ext-config.mjs
```

The YouTube selectors the extension depends on are grouped in `SEL` at the top of `content.js`, so there is one place to fix when YouTube changes its player.

## Roadmap

- **M1 (done):** manual zoom controls in the player: button, presets menu, keyboard shortcuts. Ships as a Firefox extension and as a userscript for any browser.
- **M2 (in progress):** automatic detection of black bars.
  - Detection runs in short bursts and reports in the menu. Next: confirm it works on real YouTube in Firefox/Zen and Chromium browsers.
  - Then a prompt on the video, similar to SponsorBlock's skip button: when bars are detected, a small "Zoom to fill · 2.39" button appears above the control bar. One click zooms to the detected ratio, the button briefly offers Undo, and it fades out with the player controls. It's hidden when already zoomed or dismissed for that video.
- **Later:** per-video memory, settings (e.g. fullscreen-only prompt, Halfway amount), release-based updates via GitHub Releases.

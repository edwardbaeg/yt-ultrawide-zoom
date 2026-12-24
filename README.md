# yt-ultrawide-zoom

A Firefox extension that adds a zoom button to the YouTube player, so movies with black bars built into a 16:9 video fill an ultrawide screen in fullscreen. Every control sits inside the player, so you never have to leave fullscreen to change the zoom.

## Using it

| Action | What it does |
|---|---|
| **Click** the zoom icon in the player's control bar | Turns zoom on or off, using your last preset |
| **Right-click** the icon | Opens the preset menu: Fill screen, 2.39, 2.35, 2.00, 1.85, fine adjustment ±2%, Off |
| `z` | Turns zoom on or off |
| `Shift` + `z` | Cycles through the presets |

- The zoom only applies in **fullscreen**. You can turn it on beforehand, and it takes effect when you go fullscreen.
- **Fill screen** zooms until a picture with your screen's aspect ratio fills it, which suits most letterboxed movies. The number presets are for content with a different ratio.
- Zoom turns off when you open another video. Your last preset is remembered.
- Ads are never zoomed.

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

## Layout

```
extension/
  manifest.json   Firefox MV3 manifest
  content.js      button, menu, keyboard shortcuts and zoom logic
  content.css     zoom rule and UI styles
  icons/icon.svg
web-ext-config.mjs
```

The YouTube selectors the extension depends on are grouped in `SEL` at the top of `content.js`, so there is one place to fix when YouTube changes its player.

## Roadmap

- **M1 (this):** manual zoom controls in the player, Firefox.
- **M2:** automatic detection of black bars.
- **M3:** Chrome and Edge, per-video memory, settings.

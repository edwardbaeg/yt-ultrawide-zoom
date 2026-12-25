// ==UserScript==
// @name         YouTube Ultrawide Zoom
// @namespace    https://github.com/edwardbaeg/yt-ultrawide-zoom
// @version      0.5.2
// @description  Adds a zoom button to the YouTube player so letterboxed videos fill an ultrawide screen in fullscreen.
// @match        https://www.youtube.com/*
// @run-at       document-idle
// @noframes
// @grant        GM_addStyle
// @updateURL    https://raw.githubusercontent.com/edwardbaeg/yt-ultrawide-zoom/main/userscript/yt-ultrawide-zoom.user.js
// @downloadURL  https://raw.githubusercontent.com/edwardbaeg/yt-ultrawide-zoom/main/userscript/yt-ultrawide-zoom.user.js
// ==/UserScript==

// GENERATED FILE: do not edit. Edit extension/content.js and
// extension/content.css, then run `npm run build:userscript`.

(() => {
  const css = "/* YouTube Ultrawide Zoom: all classes are prefixed ytuz- */\n\n/* The zoom itself. It applies only in fullscreen and never during ads.\n   !important beats the inline styles YouTube writes on the video element. */\n#movie_player.ytuz-on.ytuz-fs:not(.ad-showing) video.html5-main-video {\n  transform: scale(var(--ytuz-scale, 1)) !important;\n  transform-origin: center center !important;\n}\n\n#movie_player.ytuz-fs video.html5-main-video {\n  transition: transform 160ms ease-out;\n}\n\n#movie_player.ytuz-on {\n  overflow: hidden;\n}\n\n/* Control-bar button */\n.ytuz-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  vertical-align: top;\n}\n\n.ytuz-button svg {\n  pointer-events: none;\n}\n\n.ytuz-button .ytuz-frame {\n  fill: none;\n  stroke: #fff;\n  stroke-width: 2;\n}\n\n.ytuz-button .ytuz-fill {\n  fill: #fff;\n  transition: x 150ms ease-out, width 150ms ease-out, fill 150ms;\n}\n\n.ytuz-button[aria-pressed=\"true\"] .ytuz-fill {\n  fill: #ff4e45;\n}\n\n.ytuz-button .ytuz-alert {\n  opacity: 0;\n  transform: scale(0.4);\n  transform-box: fill-box;\n  transform-origin: center;\n  transition: opacity 150ms, transform 150ms;\n}\n\n.ytuz-button[data-ytuz-alert=\"true\"] .ytuz-alert {\n  opacity: 1;\n  transform: none;\n}\n\n.ytuz-alert circle {\n  fill: #ffb300;\n  stroke: rgba(0, 0, 0, 0.6);\n  stroke-width: 1;\n}\n\n.ytuz-alert path {\n  stroke: #1a1a1a;\n  stroke-width: 1.6;\n  stroke-linecap: round;\n}\n\n.ytuz-alert .ytuz-alert-ring {\n  fill: none;\n  stroke: #ffb300;\n  stroke-width: 2;\n  opacity: 0;\n  transform-box: fill-box;\n  transform-origin: center;\n}\n\n/* Pulse three times when the badge appears. */\n.ytuz-button[data-ytuz-alert=\"true\"] .ytuz-alert-ring {\n  animation: ytuz-pulse 1.2s ease-out 3;\n}\n\n@keyframes ytuz-pulse {\n  from { opacity: 0.9; transform: scale(1); }\n  to { opacity: 0; transform: scale(2.4); }\n}\n\n.ytuz-alert .ytuz-alert-dot {\n  fill: #1a1a1a;\n  stroke: none;\n}\n\n/* Preset menu, styled after YouTube's settings popup */\n.ytuz-menu {\n  position: absolute;\n  z-index: 1000;\n  min-width: 220px;\n  padding: 8px 0;\n  border-radius: 12px;\n  background: rgba(28, 28, 28, 0.97);\n  backdrop-filter: blur(12px);\n  color: #eee;\n  font: 500 14px/1.2 \"YouTube Noto\", Roboto, Arial, Helvetica, sans-serif;\n  text-shadow: 0 0 2px rgba(0, 0, 0, 0.5);\n  user-select: none;\n}\n\n.ytuz-menu-title {\n  padding: 6px 16px 10px;\n  color: #aaa;\n  font-size: 12px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n\n.ytuz-menu-info {\n  padding: 0 16px 8px;\n  color: #aaa;\n  font-size: 12px;\n}\n\n.ytuz-menu-item,\n.ytuz-menu-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 9px 16px;\n  border: 0;\n  background: none;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n}\n\n.ytuz-menu-item {\n  cursor: pointer;\n}\n\n.ytuz-menu-item:hover,\n.ytuz-menu-item:focus-visible {\n  background: rgba(255, 255, 255, 0.1);\n  outline: none;\n}\n\n.ytuz-check {\n  display: inline-block;\n  width: 16px;\n  text-align: center;\n}\n\n.ytuz-fine-label {\n  flex: 1;\n}\n\n.ytuz-fine-value {\n  min-width: 44px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n}\n\n.ytuz-step {\n  width: 28px;\n  height: 28px;\n  border: 0;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.12);\n  color: inherit;\n  font: inherit;\n  font-size: 16px;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.ytuz-step:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n\n.ytuz-step:not(:disabled):hover,\n.ytuz-step:not(:disabled):focus-visible {\n  background: rgba(255, 255, 255, 0.25);\n  outline: none;\n}\n\n/* On-video prompt, shown when black bars are detected */\n.ytuz-prompt {\n  position: absolute;\n  left: 50%;\n  z-index: 999;\n  display: flex;\n  align-items: stretch;\n  border-radius: 30px;\n  overflow: hidden;\n  background: rgba(28, 28, 28, 0.88);\n  backdrop-filter: blur(8px);\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);\n  color: #fff;\n  font: 500 20px/1 \"YouTube Noto\", Roboto, Arial, Helvetica, sans-serif;\n  opacity: 0;\n  transform: translate(-50%, 8px);\n  pointer-events: none;\n  transition: opacity 200ms, transform 200ms;\n}\n\n.ytuz-prompt.ytuz-visible {\n  opacity: 1;\n  transform: translate(-50%, 0);\n  pointer-events: auto;\n}\n\n/* Outside fullscreen it's a notice only: clicks pass through to the video. */\n.ytuz-prompt.ytuz-info,\n.ytuz-prompt.ytuz-info.ytuz-visible {\n  pointer-events: none;\n  font-size: 17px;\n}\n\n.ytuz-prompt.ytuz-info .ytuz-prompt-main {\n  cursor: default;\n  padding: 11px 20px;\n}\n\n.ytuz-prompt button {\n  border: 0;\n  background: none;\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n}\n\n.ytuz-prompt-main {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 24px;\n  white-space: nowrap;\n}\n\n.ytuz-prompt-main .ytuz-frame {\n  fill: none;\n  stroke: #fff;\n  stroke-width: 2;\n}\n\n.ytuz-prompt-main .ytuz-fill {\n  fill: #ff4e45;\n}\n\n.ytuz-prompt-close {\n  padding: 0 18px;\n  border-left: 1px solid rgba(255, 255, 255, 0.15) !important;\n  font-size: 24px !important;\n  color: #ccc !important;\n}\n\n.ytuz-prompt-close[hidden] {\n  display: none;\n}\n\n.ytuz-prompt button:hover,\n.ytuz-prompt button:focus-visible {\n  background: rgba(255, 255, 255, 0.12);\n  outline: none;\n}\n\n/* Brief on-screen badge, like YouTube's volume indicator */\n.ytuz-badge {\n  position: absolute;\n  top: 10%;\n  left: 50%;\n  z-index: 1000;\n  transform: translateX(-50%);\n  padding: 10px 18px;\n  border-radius: 6px;\n  background: rgba(0, 0, 0, 0.65);\n  color: #fff;\n  font: 500 18px/1.2 \"YouTube Noto\", Roboto, Arial, Helvetica, sans-serif;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 200ms;\n}\n\n.ytuz-badge.ytuz-visible {\n  opacity: 1;\n}\n";
  if (typeof GM_addStyle === 'function') {
    GM_addStyle(css);
  } else {
    const style = document.createElement('style');
    style.textContent = css;
    (document.head ?? document.documentElement).append(style);
  }
})();

// YouTube Ultrawide Zoom — content script.
//
// Adds a button to the YouTube player's control bar that zooms the video so a
// letterboxed picture (black bars baked into a 16:9 file) fills an ultrawide
// screen. Every control lives inside the player element, so it keeps working
// in fullscreen, where the browser's toolbar popup can't be shown.
(() => {
  'use strict';

  if (window.__ytuzLoaded) return;
  window.__ytuzLoaded = true;

  // Console logging, prefixed so it's easy to filter: type "ytuz" in the
  // console's filter box.
  const log = (msg) => console.log(`[ytuz] ${msg}`);

  const VERSION = (typeof GM_info !== 'undefined' && GM_info?.script?.version) ||
    (globalThis.browser ?? globalThis.chrome)?.runtime?.getManifest?.().version || '?';
  const BUILD = typeof GM_info !== 'undefined' ? 'userscript' : 'extension';
  log(`v${VERSION} loaded (${BUILD}) on ${location.pathname}`);

  // `ratio` is the aspect ratio of the picture inside the video file.
  // `null` means "use the screen's (player's) own ratio".
  // `mix` scales the zoom back towards none: 0.5 stops halfway, which suits
  // ordinary 16:9 videos (side bars half as wide, little cropped).
  const PRESETS = [
    { id: 'fill', label: 'Fill screen', ratio: null },
    { id: 'half', label: 'Halfway', ratio: null, mix: 0.5 },
    { id: '2.39', label: '2.39 : 1', ratio: 2.39 },
    { id: '2.35', label: '2.35 : 1', ratio: 2.35 },
    { id: '2.00', label: '2.00 : 1', ratio: 2.0 },
    { id: '1.85', label: '1.85 : 1', ratio: 1.85 },
  ];
  const DEFAULT_PRESET = 'fill';
  const FINE_STEP = 0.02;
  const FINE_MIN = 0.5;
  const FINE_MAX = 2;
  const BADGE_MS = 1200;

  // Selectors for YouTube's own markup, kept together so they are easy to fix
  // when YouTube changes its player.
  const SEL = {
    player: '#movie_player',
    video: 'video.html5-main-video',
    rightControls: '.ytp-right-controls',
    settingsButton: '.ytp-settings-button',
    fullscreenButton: '.ytp-fullscreen-button',
  };

  const state = {
    enabled: false, // zoom on for the current video
    presetId: DEFAULT_PRESET, // active preset while zoom is on
    fine: 1, // fine adjustment multiplier, reset per video and per preset
    detectedRatio: null, // picture ratio found by detection, when it found bars
    videoId: null,
  };

  let player = null;
  let button = null;
  let menu = null;
  let badge = null;
  let badgeTimer = 0;
  let observedVideo = null;

  const resizeObserver = new ResizeObserver(() => update());
  // YouTube toggles classes on the player when its controls hide
  // (ytp-autohide) and during ads; the prompt follows them.
  const classObserver = new MutationObserver(() => updatePrompt());

  // ---------- helpers ----------

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svg(tag, attrs, children = []) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    for (const child of children) el.append(child);
    return el;
  }

  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const child of children) node.append(child);
    return node;
  }

  // "Detected" zooms to the ratio found by black-bar detection. It only
  // exists while detection has found bars; otherwise it falls back to Fill.
  function detectedPreset() {
    if (!state.detectedRatio) return null;
    return { id: 'auto', label: `Detected ${state.detectedRatio.toFixed(2)} : 1`, ratio: state.detectedRatio };
  }

  function getPreset(id = state.presetId) {
    if (id === 'auto') return detectedPreset() ?? PRESETS[0];
    return PRESETS.find((p) => p.id === id) ?? PRESETS[0];
  }

  function currentVideoId() {
    return new URLSearchParams(location.search).get('v');
  }

  function getVideo() {
    return player?.querySelector(SEL.video) ?? null;
  }

  function isFullscreen() {
    const fs = document.fullscreenElement;
    return !!fs && !!player && (fs === player || fs.contains(player));
  }

  function isEditable(target) {
    if (!(target instanceof Element)) return false;
    if (target.isContentEditable) return true;
    return !!target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  }

  function zoomLabel() {
    const pct = Math.round((state.fine - 1) * 100);
    const fine = pct === 0 ? '' : ` ${pct > 0 ? '+' : '−'}${Math.abs(pct)}%`;
    return `Zoom ${getPreset().label}${fine}`;
  }

  // ---------- scaling ----------

  // Scale factor that makes a picture of the preset's ratio, centred inside
  // the video's displayed box, fill the player without cropping it.
  function computeScale(preset = getPreset(), fine = state.fine) {
    const video = getVideo();
    if (!player || !video) return 1;
    const pw = player.clientWidth;
    const ph = player.clientHeight;
    const vw = video.clientWidth;
    const vh = video.clientHeight;
    if (!pw || !ph || !vw || !vh) return 1;

    const boxRatio = vw / vh;
    const target = preset.ratio ?? pw / ph;

    // Size of the picture inside the displayed video box.
    let cw;
    let ch;
    if (target >= boxRatio) {
      cw = vw; // letterboxed: bars top and bottom
      ch = vw / target;
    } else {
      cw = vh * target; // pillarboxed: bars left and right
      ch = vh;
    }
    let scale = Math.min(pw / cw, ph / ch);
    if (preset.mix !== undefined) scale = 1 + (scale - 1) * preset.mix;
    return scale * fine;
  }

  function update() {
    if (!player) return;
    const fs = isFullscreen();
    player.classList.toggle('ytuz-on', state.enabled);
    player.classList.toggle('ytuz-fs', fs);
    if (state.enabled && fs) {
      player.style.setProperty('--ytuz-scale', computeScale().toFixed(4));
    } else {
      player.style.removeProperty('--ytuz-scale');
    }
    updateButton();
    updatePrompt();
    if (menu) renderMenu();
  }

  // ---------- actions ----------

  function announce() {
    if (!state.enabled) {
      showBadge('Zoom off');
    } else if (isFullscreen()) {
      showBadge(zoomLabel());
    } else {
      showBadge(`${zoomLabel()} · applies in fullscreen`);
    }
  }

  function turnOff() {
    state.enabled = false;
    update();
    announce();
  }

  // Button click and `z`: Off → Fill screen → Halfway → Off. Any other preset
  // (picked from the menu) goes to Off.
  const CLICK_CYCLE = ['fill', 'half'];

  function cycleClick() {
    if (!state.enabled) {
      selectPreset(CLICK_CYCLE[0]);
      return;
    }
    const i = CLICK_CYCLE.indexOf(state.presetId);
    if (i >= 0 && i < CLICK_CYCLE.length - 1) selectPreset(CLICK_CYCLE[i + 1]);
    else turnOff();
  }

  function nextClickLabel() {
    if (!state.enabled) return getPreset(CLICK_CYCLE[0]).label;
    const i = CLICK_CYCLE.indexOf(state.presetId);
    return i >= 0 && i < CLICK_CYCLE.length - 1 ? getPreset(CLICK_CYCLE[i + 1]).label : 'Off';
  }

  function selectPreset(id) {
    state.presetId = getPreset(id).id;
    state.fine = 1;
    state.enabled = true;
    update();
    announce();
  }

  function cyclePreset() {
    const i = PRESETS.findIndex((p) => p.id === state.presetId);
    selectPreset(PRESETS[(i + 1) % PRESETS.length].id);
  }

  function nudge(direction) {
    const next = state.fine + direction * FINE_STEP;
    state.fine = Math.min(FINE_MAX, Math.max(FINE_MIN, Math.round(next * 100) / 100));
    state.enabled = true;
    update();
    announce();
  }

  function resetFine() {
    state.fine = 1;
    update();
    announce();
  }

  function resetForNewVideo() {
    state.enabled = false;
    state.fine = 1;
    detectBlocked = false;
    detectArmed = false; // the next ensure() starts a burst for the new video
    state.detectedRatio = null;
    prompt.dismissed = false;
    prompt.offerUntil = 0;
    prompt.undoUntil = 0;
    closeMenu();
    update();
  }

  // ---------- on-video prompt ----------
  //
  // When detection finds black bars and zooming would actually help on this
  // screen, a small button appears above the control bar in fullscreen:
  // "Zoom to fill · 2.39". Clicking it zooms to the detected ratio; it then
  // offers Undo for a few seconds. It shows for a few seconds when it becomes
  // relevant and otherwise follows YouTube's controls (shown/hidden). Undo or
  // × hides it for the rest of the video.

  const PROMPT = {
    offerMs: 6000, // visible this long after becoming relevant, controls or not
    undoMs: 4000, // how long Undo stays offered after zooming from the prompt
    minGain: 1.03, // only offer if the zoom is more than 3%
  };

  const prompt = {
    el: null,
    main: null,
    label: null,
    close: null,
    dismissed: false,
    offerUntil: 0,
    undoUntil: 0,
    mode: null, // 'offer' | 'info' | 'undo' | null
    timer: 0,
  };

  function promptEligible() {
    if (!player || !state.detectedRatio || prompt.dismissed) return false;
    if (!isFullscreen() || player.classList.contains('ad-showing')) return false;
    return computeScale(detectedPreset(), 1) > PROMPT.minGain;
  }

  function createPrompt() {
    const icon = svg('svg', { viewBox: '0 0 24 24', width: '28', height: '28', 'aria-hidden': 'true' }, [
      svg('rect', { class: 'ytuz-frame', x: '2', y: '6', width: '20', height: '12', rx: '2' }),
      svg('rect', { class: 'ytuz-fill', x: '4', y: '8.5', width: '16', height: '7', rx: '1' }),
    ]);
    prompt.label = el('span', { class: 'ytuz-prompt-label' });
    prompt.main = el('button', { class: 'ytuz-prompt-main', type: 'button' }, [icon, prompt.label]);
    prompt.close = el('button', {
      class: 'ytuz-prompt-close',
      type: 'button',
      'aria-label': 'Dismiss for this video',
      title: 'Dismiss for this video',
      text: '×',
    });
    prompt.el = el('div', { class: 'ytuz-prompt', role: 'group', 'aria-label': 'Ultrawide zoom' }, [prompt.main, prompt.close]);
    for (const type of ['click', 'mousedown', 'dblclick', 'contextmenu']) {
      prompt.el.addEventListener(type, (e) => e.stopPropagation());
    }
    prompt.main.addEventListener('click', () => {
      if (prompt.mode === 'info') return; // the notice isn't interactive
      if (Date.now() < prompt.undoUntil) {
        // Undo: back to no zoom, and don't offer again for this video.
        prompt.dismissed = true;
        prompt.undoUntil = 0;
        log('prompt: undo');
        turnOff();
      } else {
        log(`prompt: zoom to detected ${state.detectedRatio?.toFixed(2)} : 1`);
        prompt.undoUntil = Date.now() + PROMPT.undoMs;
        selectPreset('auto');
      }
    });
    prompt.close.addEventListener('click', () => {
      prompt.dismissed = true;
      prompt.undoUntil = 0;
      log('prompt: dismissed for this video');
      updatePrompt();
    });
  }

  function updatePrompt() {
    if (!player) return;
    const now = Date.now();
    const fs = isFullscreen();
    const undoing = now < prompt.undoUntil && state.enabled && state.presetId === 'auto';
    // In fullscreen: a button that zooms. Outside fullscreen: a notice only.
    const offer = fs && !state.enabled && promptEligible();
    const info = !fs && !state.enabled && !prompt.dismissed && barsWorthZooming() &&
      !player.classList.contains('ad-showing');
    const mode = undoing ? 'undo' : offer ? 'offer' : info ? 'info' : null;
    if (mode && mode !== prompt.mode && mode !== 'undo') {
      // Newly relevant (or switched between notice and button): show it for a
      // few seconds even if the controls are hidden.
      prompt.offerUntil = now + PROMPT.offerMs;
      log(mode === 'offer'
        ? `prompt: offering zoom to ${state.detectedRatio.toFixed(2)} : 1`
        : `prompt: notice, bars detected (${state.detectedRatio.toFixed(2)} : 1)`);
    }
    prompt.mode = mode;

    const controlsShown = !player.classList.contains('ytp-autohide');
    const visible = !!mode && (undoing || controlsShown || now < prompt.offerUntil);

    if (visible && (!prompt.el || !player.contains(prompt.el))) {
      if (!prompt.el) createPrompt();
      player.append(prompt.el);
    }
    if (prompt.el) {
      if (visible) {
        const r = state.detectedRatio?.toFixed(2);
        prompt.label.textContent = mode === 'undo'
          ? 'Zoomed · Undo'
          : mode === 'offer'
            ? `Zoom to fill · ${r}`
            : `Black bars detected · ${r} : 1 · zoom in fullscreen`;
        prompt.close.hidden = mode !== 'offer';
        prompt.el.classList.toggle('ytuz-info', mode === 'info');
        prompt.main.tabIndex = mode === 'info' ? -1 : 0;
        const bar = player.querySelector('.ytp-chrome-bottom');
        prompt.el.style.bottom = `${(bar?.offsetHeight || 48) + 16}px`;
      }
      prompt.el.classList.toggle('ytuz-visible', visible);
    }

    // Re-check when a timed window (offer or undo) runs out.
    clearTimeout(prompt.timer);
    const next = [prompt.offerUntil, prompt.undoUntil].filter((t) => t > now);
    if (mode && next.length) prompt.timer = setTimeout(updatePrompt, Math.min(...next) - now + 50);
  }

  // ---------- badge ----------

  function showBadge(text) {
    if (!player) return;
    if (!badge || !player.contains(badge)) {
      badge = el('div', { class: 'ytuz-badge', role: 'status', 'aria-live': 'polite' });
      player.append(badge);
    }
    badge.textContent = text;
    badge.classList.add('ytuz-visible');
    clearTimeout(badgeTimer);
    badgeTimer = setTimeout(() => badge?.classList.remove('ytuz-visible'), BADGE_MS);
  }

  // ---------- control-bar button ----------

  // The icon is a screen outline with a bar showing how wide the video is:
  // narrow when off, medium for Halfway, full width for Fill screen (and for
  // the other presets). Sizes match the neighbouring buttons: YouTube's newer
  // control bar uses fixed 24x24 icons, the classic one 36x36 icons that fill
  // the button.
  const ICON_GEOMETRY = {
    24: {
      frame: { x: '2', y: '6', width: '20', height: '12', rx: '2' },
      fill: { y: 8.5, height: 7, rx: 1 },
      centre: 12,
      widths: { off: 8, half: 12, full: 16 },
      alert: { cx: 20, cy: 4.5, r: 5.5, s: 1.25 }, // "bars detected" badge, top right
    },
    36: {
      frame: { x: '7', y: '12', width: '22', height: '12', rx: '1.5' },
      fill: { y: 14.5, height: 7, rx: 1 },
      centre: 18,
      widths: { off: 9, half: 13.5, full: 18 },
      alert: { cx: 28.5, cy: 11, r: 6.5, s: 1.45 },
    },
  };
  let iconGeometry = ICON_GEOMETRY[36];
  let iconFill = null;

  function createIcon() {
    const ref = player?.querySelector(`${SEL.settingsButton} svg, ${SEL.fullscreenButton} svg`);
    const modern = ref?.getAttribute('viewBox') === '0 0 24 24';
    iconGeometry = ICON_GEOMETRY[modern ? 24 : 36];
    const g = iconGeometry;
    iconFill = svg('rect', {
      class: 'ytuz-fill',
      y: String(g.fill.y),
      height: String(g.fill.height),
      rx: String(g.fill.rx),
    });
    const attrs = modern
      ? { viewBox: '0 0 24 24', width: ref.getAttribute('width') || '24', height: ref.getAttribute('height') || '24' }
      : { viewBox: '0 0 36 36', width: '100%', height: '100%' };
    // Amber "!" badge, shown while black bars are detected and zoom is off.
    const a = g.alert;
    const alert = svg('g', { class: 'ytuz-alert' }, [
      svg('circle', { class: 'ytuz-alert-ring', cx: String(a.cx), cy: String(a.cy), r: String(a.r) }),
      svg('circle', { cx: String(a.cx), cy: String(a.cy), r: String(a.r) }),
      svg('path', { d: `M${a.cx} ${a.cy - 2.6 * a.s}v${2.9 * a.s}` }),
      svg('circle', { class: 'ytuz-alert-dot', cx: String(a.cx), cy: String(a.cy + 2.1 * a.s), r: String(0.85 * a.s) }),
    ]);
    return svg('svg', { ...attrs, 'aria-hidden': 'true', style: 'overflow: visible' }, [
      svg('rect', { class: 'ytuz-frame', ...g.frame }),
      iconFill,
      alert,
    ]);
  }

  // True when detection found black bars and zooming would visibly help on
  // this screen (judged by the screen's shape, so it works outside fullscreen).
  function barsWorthZooming() {
    const video = getVideo();
    if (!state.detectedRatio || !video?.videoWidth) return false;
    const fileRatio = video.videoWidth / video.videoHeight;
    const screenRatio = screen.width / screen.height;
    return Math.min(screenRatio, state.detectedRatio) / fileRatio > PROMPT.minGain;
  }

  function iconMode() {
    if (!state.enabled) return 'off';
    return state.presetId === 'half' ? 'half' : 'full';
  }

  function updateButton() {
    if (!button) return;
    const mode = iconMode();
    button.setAttribute('aria-pressed', String(state.enabled));
    button.dataset.ytuzMode = mode;
    const current = state.enabled ? getPreset().label : 'Off';
    const alert = !state.enabled && barsWorthZooming();
    button.dataset.ytuzAlert = String(alert);
    button.title = `${alert ? 'Black bars detected · ' : ''}Zoom: ${current} · click for ${nextClickLabel()} (z) · right-click for presets · ${detectionText}`;
    if (iconFill) {
      const w = iconGeometry.widths[mode];
      iconFill.setAttribute('x', String(iconGeometry.centre - w / 2));
      iconFill.setAttribute('width', String(w));
    }
  }

  function createButton() {
    const icon = createIcon();
    const b = el('button', {
      class: 'ytp-button ytuz-button',
      type: 'button',
      'aria-label': 'Ultrawide zoom',
      'aria-pressed': 'false',
      'aria-haspopup': 'menu',
    }, [icon]);

    b.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleClick();
    });
    b.addEventListener('contextmenu', (e) => {
      // Keep YouTube's own right-click menu from opening.
      e.preventDefault();
      e.stopPropagation();
      if (menu) closeMenu();
      else openMenu();
    });
    return b;
  }

  function injectButton() {
    const controls = player.querySelector(SEL.rightControls);
    if (!controls) return;
    if (button && controls.contains(button)) return;
    button ??= createButton();
    // Right after the settings gear (inside its group in the newer control
    // bar); otherwise just before fullscreen; otherwise at the end.
    const settings = controls.querySelector(SEL.settingsButton);
    const fsButton = controls.querySelector(SEL.fullscreenButton);
    if (settings) settings.after(button);
    else if (fsButton) fsButton.before(button);
    else controls.append(button);
    log('zoom button added to the control bar');
    update();
  }

  // ---------- preset menu ----------

  function openMenu() {
    if (!player || !button) return;
    menu = el('div', { class: 'ytuz-menu', role: 'menu', 'aria-label': 'Ultrawide zoom presets' });
    // Clicks inside the menu must not reach the player (play/pause, etc.).
    for (const type of ['click', 'mousedown', 'dblclick', 'contextmenu']) {
      menu.addEventListener(type, (e) => {
        e.stopPropagation();
        if (type === 'contextmenu') e.preventDefault();
      });
    }
    player.append(menu);
    renderMenu();
    positionMenu();
  }

  function closeMenu() {
    menu?.remove();
    menu = null;
  }

  function positionMenu() {
    if (!menu || !button || !player) return;
    const p = player.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    menu.style.right = `${Math.max(8, p.right - b.right)}px`;
    menu.style.bottom = `${Math.max(8, p.bottom - b.top + 8)}px`;
  }

  function renderMenu() {
    if (!menu) return;
    const items = [
      el('div', { class: 'ytuz-menu-title', text: 'Ultrawide zoom' }),
      el('div', { class: 'ytuz-menu-info', text: detectionText }),
    ];

    const presets = [...PRESETS];
    const detected = detectedPreset();
    if (detected) presets.splice(2, 0, detected); // after Fill screen and Halfway
    for (const preset of presets) {
      const checked = state.enabled && preset.id === state.presetId;
      items.push(el('button', {
        class: 'ytuz-menu-item',
        type: 'button',
        role: 'menuitemradio',
        'aria-checked': String(checked),
        onclick: () => selectPreset(preset.id),
      }, [
        el('span', { class: 'ytuz-check', text: checked ? '✓' : '' }),
        el('span', { text: preset.label }),
      ]));
    }

    const pct = Math.round((state.fine - 1) * 100);
    items.push(el('div', { class: 'ytuz-menu-row' }, [
      el('span', { class: 'ytuz-check' }),
      el('span', { class: 'ytuz-fine-label', text: 'Adjust' }),
      el('button', { class: 'ytuz-step', type: 'button', 'aria-label': 'Zoom out a little', text: '−', onclick: () => nudge(-1) }),
      el('span', { class: 'ytuz-fine-value', text: `${pct > 0 ? '+' : ''}${pct}%` }),
      el('button', { class: 'ytuz-step', type: 'button', 'aria-label': 'Zoom in a little', text: '+', onclick: () => nudge(1) }),
      el('button', {
        class: 'ytuz-step ytuz-reset',
        type: 'button',
        'aria-label': 'Reset adjustment',
        title: 'Reset adjustment',
        text: '↺',
        ...(state.fine === 1 ? { disabled: '' } : {}),
        onclick: resetFine,
      }),
    ]));

    items.push(el('button', {
      class: 'ytuz-menu-item',
      type: 'button',
      role: 'menuitemradio',
      'aria-checked': String(!state.enabled),
      onclick: () => {
        if (state.enabled) turnOff();
      },
    }, [
      el('span', { class: 'ytuz-check', text: state.enabled ? '' : '✓' }),
      el('span', { text: 'Off' }),
    ]));

    menu.replaceChildren(...items);
  }

  // ---------- black-bar detection (M2 spike: reports only) ----------
  //
  // Reports what it finds in the menu, the tooltip and the console; it
  // doesn't change the zoom yet. It doesn't run continuously:
  // a short burst of samples runs when detection starts, after a seek and
  // when a new video loads, then it goes idle. Each sample draws the frame
  // into one small, reused canvas, finds near-black rows at the top and
  // bottom, and logs the picture's aspect ratio and how long it took. While
  // the video is paused, hidden or showing an ad, the burst waits for
  // playback instead of polling.

  const DETECT = {
    width: 64, // columns sampled per row (only averaged, so few are needed)
    height: 288, // rows: ~0.35% precision, enough to tell 2.37 from 2.39
    burstSamples: 5, // samples per burst
    intervalMs: 1000, // between samples in a burst
    maxLuma: 40, // a bar row has no pixel brighter than this (0-255)
    meanLuma: 20, // ...and an average no brighter than this
  };

  let detectCanvas = null;
  let detectCtx = null;
  let detectTimer = 0;
  let detectBlocked = false;
  let detectArmed = false; // a burst has been started for this video
  let burst = null; // { left, ratios, ms } while a burst is running

  let detectionText = 'Detecting…'; // shown in the menu and the tooltip

  function setDetection(text) {
    if (text === detectionText) return;
    detectionText = text;
    updateButton();
    if (menu) renderMenu();
  }

  function sampleBars(video) {
    const W = DETECT.width;
    const H = DETECT.height;
    if (!detectCanvas) {
      detectCanvas = document.createElement('canvas');
      detectCanvas.width = W;
      detectCanvas.height = H;
      detectCtx = detectCanvas.getContext('2d', { alpha: false, willReadFrequently: true });
    }
    const t0 = performance.now();
    detectCtx.drawImage(video, 0, 0, W, H);
    const data = detectCtx.getImageData(0, 0, W, H).data; // SecurityError if not readable
    const isBar = (y) => {
      let sum = 0;
      let max = 0;
      for (let i = y * W * 4, end = i + W * 4; i < end; i += 4) {
        const luma = (data[i] * 54 + data[i + 1] * 183 + data[i + 2] * 19) >> 8;
        sum += luma;
        if (luma > max) max = luma;
      }
      return max <= DETECT.maxLuma && sum / W <= DETECT.meanLuma;
    };
    let top = 0;
    while (top < H && isBar(top)) top++;
    if (top === H) return { ms: performance.now() - t0, blank: true };
    let bottom = H - 1;
    while (bottom > top && isBar(bottom)) bottom--;
    const topBar = top;
    const bottomBar = H - 1 - bottom;
    return {
      ms: performance.now() - t0,
      topBar,
      bottomBar,
      symmetric: Math.abs(topBar - bottomBar) <= 2,
      ratio: (video.videoWidth / video.videoHeight) * (H / (bottom - top + 1)),
    };
  }

  function startBurst(why) {
    detectArmed = true;
    setDetection('Detecting…');
    burst = { left: DETECT.burstSamples, ratios: [], ms: [], blanks: 0, waiting: null };
    log(`detection burst started: ${why} (${DETECT.burstSamples} samples, ${DETECT.intervalMs / 1000} s apart)`);
    clearTimeout(detectTimer);
    detectTimer = setTimeout(detectTick, 0);
  }

  function finishBurst() {
    const { ratios, ms, blanks } = burst;
    burst = null;
    const avgMs = ms.length ? ms.reduce((t, x) => t + x, 0) / ms.length : 0;
    if (!ratios.length) {
      setDetection(blanks ? 'Detected: frame too dark (try a seek)' : 'Detected: unclear (dark scene?)');
      log(`burst done: no usable samples · avg ${avgMs.toFixed(2)} ms/sample`);
      return;
    }
    const sorted = [...ratios].sort((x, y) => x - y);
    const median = sorted[sorted.length >> 1];
    const video = getVideo();
    const fileRatio = video?.videoWidth ? video.videoWidth / video.videoHeight : 0;
    const hasBars = Math.abs(median - fileRatio) >= 0.03;
    const previous = state.detectedRatio;
    state.detectedRatio = hasBars ? median : null;
    if (hasBars && !previous) prompt.offerUntil = Date.now() + PROMPT.offerMs;
    setDetection(hasBars
      ? `Detected: ${median.toFixed(2)} : 1 picture`
      : `Detected: no bars (${median.toFixed(2)} : 1)`);
    log(`burst done: picture ≈ ${median.toFixed(2)} (median of ${ratios.length}) · avg ${avgMs.toFixed(2)} ms/sample`);
    update(); // a "Detected" zoom follows the new ratio; the prompt may appear
  }

  // Not ready to sample right now? Then wait: the 'playing' and
  // 'visibilitychange' handlers resume the burst.
  // Returns why sampling has to wait, or '' when it can sample now.
  function waitReason(video) {
    if (!video) return 'no video element';
    if (document.hidden) return 'tab hidden';
    if (player.classList.contains('ad-showing')) return 'ad playing';
    if (video.paused) return 'video paused';
    if (video.readyState < 2 || !video.videoWidth) return 'video not ready';
    return '';
  }

  function detectTick() {
    detectTimer = 0;
    if (!burst || detectBlocked) return;
    const video = getVideo();
    const reason = waitReason(video);
    if (reason) {
      // Log each new reason once, then re-check every second. A re-check only
      // reads a few properties, so it costs next to nothing; pixels are only
      // sampled once playback is going. (Relying on the 'playing' event alone
      // missed playback starting in Zen.)
      if (burst.waiting !== reason) {
        const state = video
          ? ` (paused=${video.paused}, readyState=${video.readyState}, ` +
            `t=${video.currentTime.toFixed(1)}s, size=${video.videoWidth}×${video.videoHeight}, ` +
            `videos in player=${player.querySelectorAll('video').length})`
          : '';
        log(`waiting: ${reason}${state}`);
      }
      burst.waiting = reason;
      setDetection(`Detection waiting: ${reason}`);
      detectTimer = setTimeout(detectTick, DETECT.intervalMs);
      return;
    }
    if (burst.waiting) log(`resuming: ${burst.waiting} cleared`);
    burst.waiting = null;
    setDetection('Detecting…');
    try {
      const r = sampleBars(video);
      const file = `${video.videoWidth}×${video.videoHeight} (${(video.videoWidth / video.videoHeight).toFixed(2)})`;
      if (r.blank) {
        log(`file ${file} · frame all black (dark scene or DRM) · ${r.ms.toFixed(2)} ms`);
        burst.blanks += 1;
      } else {
        log(
          `file ${file} · bars ${r.topBar}/${r.bottomBar} of ${DETECT.height} rows` +
          `${r.symmetric ? '' : ' (uneven: ignore)'} · picture ≈ ${r.ratio.toFixed(2)} · ${r.ms.toFixed(2)} ms`,
        );
        if (r.symmetric) burst.ratios.push(r.ratio);
      }
      burst.ms.push(r.ms);
    } catch (err) {
      detectBlocked = true; // don't retry until the next video
      burst = null;
      console.warn(`[ytuz] cannot read video pixels: ${err.name}: ${err.message}`);
      setDetection(`Detection blocked: ${err.name}`);
      return;
    }
    burst.left -= 1;
    if (burst.left > 0) detectTimer = setTimeout(detectTick, DETECT.intervalMs);
    else finishBurst();
  }

  function resumeBurst() {
    if (burst && !detectTimer) detectTimer = setTimeout(detectTick, DETECT.intervalMs);
  }

  // ---------- wiring ----------

  function attachPlayer(next) {
    // Let go of a player YouTube replaced, so it can be garbage-collected.
    if (player) resizeObserver.unobserve(player);
    classObserver.disconnect();
    player = next;
    classObserver.observe(player, { attributes: true, attributeFilter: ['class'] });
    log('player found');
    player.addEventListener('loadedmetadata', () => update(), true);
    // Media events don't bubble, so listen in the capture phase.
    player.addEventListener('seeked', () => detectArmed && startBurst('seek'), true);
    player.addEventListener('playing', resumeBurst, true);
    resizeObserver.observe(player);
  }

  // Cheap, idempotent check that runs on navigation and on a slow timer:
  // YouTube creates the player late and occasionally rebuilds its controls.
  function ensure() {
    const found = document.querySelector(SEL.player);
    if (!found) return;
    if (found !== player) attachPlayer(found);
    injectButton();
    if (!detectArmed) startBurst(state.videoId ? `video ${state.videoId}` : 'player found');
    const video = getVideo();
    if (video && video !== observedVideo) {
      if (observedVideo) resizeObserver.unobserve(observedVideo);
      resizeObserver.observe(video);
      observedVideo = video;
      log(`video element found (videos in player: ${player.querySelectorAll('video').length})`);
      update();
    }
  }

  function onNavigate() {
    const id = currentVideoId();
    if (id !== state.videoId) {
      state.videoId = id;
      log(`new video: ${id ?? '(none)'}`);
      resetForNewVideo();
    }
    ensure();
  }

  document.addEventListener('yt-navigate-finish', onNavigate);
  document.addEventListener('visibilitychange', resumeBurst);
  document.addEventListener('fullscreenchange', () => {
    closeMenu();
    update();
  });

  // Close the menu on any click outside it.
  document.addEventListener('mousedown', (e) => {
    if (!menu) return;
    if (menu.contains(e.target) || button?.contains(e.target)) return;
    closeMenu();
  }, true);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu) {
      closeMenu();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== 'z' && e.key !== 'Z') return;
    if (isEditable(e.target)) return;
    if (!player || !(location.pathname === '/watch' || isFullscreen())) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.shiftKey) cyclePreset();
    else cycleClick();
  }, true);

  window.addEventListener('resize', () => positionMenu());

  // Start up.
  state.videoId = currentVideoId();
  ensure();
  setInterval(ensure, 1000);
})();

// Generates userscript/yt-ultrawide-zoom.user.js from the extension sources,
// so the extension and the userscript never drift apart.
//
//   npm run build:userscript
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

const manifest = JSON.parse(await read('extension/manifest.json'));
const css = await read('extension/content.css');
const js = await read('extension/content.js');

const OUT = 'userscript/yt-ultrawide-zoom.user.js';
const RAW_URL = `https://raw.githubusercontent.com/edwardbaeg/yt-ultrawide-zoom/main/${OUT}`;

const header = `// ==UserScript==
// @name         ${manifest.name}
// @namespace    https://github.com/edwardbaeg/yt-ultrawide-zoom
// @version      ${manifest.version}
// @description  ${manifest.description}
// @match        https://www.youtube.com/*
// @run-at       document-idle
// @noframes
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @updateURL    ${RAW_URL}
// @downloadURL  ${RAW_URL}
// ==/UserScript==

// GENERATED FILE: do not edit. Edit extension/content.js and
// extension/content.css, then run \`npm run build:userscript\`.
`;

const injectCss = `
(() => {
  const css = ${JSON.stringify(css)};
  if (typeof GM_addStyle === 'function') {
    GM_addStyle(css);
  } else {
    const style = document.createElement('style');
    style.textContent = css;
    (document.head ?? document.documentElement).append(style);
  }
})();
`;

await writeFile(new URL(OUT, root), `${header}${injectCss}\n${js}`);
console.log(`Wrote ${OUT} (v${manifest.version})`);

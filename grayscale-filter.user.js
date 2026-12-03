// ==UserScript==
// @name         Grayscale Filter
// @description  Shows the sites you choose in grayscale, so they grab less of your attention.
// @version      1.0
// @run-at       document-start
//
// Sites to turn black and white: one @match line per site.
// LinkedIn is the example. Add more by copying the line, e.g.:
//   // @match        *://*.instagram.com/*
//   // @match        *://*.x.com/*
//   // @match        *://*.youtube.com/*
//
// @match        *://*.linkedin.com/*
// ==/UserScript==

const style = document.createElement('style');
style.textContent = 'html { filter: grayscale(100%) !important; }';
document.documentElement.appendChild(style);

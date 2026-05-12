// ==UserScript==
// @name         Hide Google Slides AI Buttons
// @namespace    https://github.com/kot149
// @version      1.2.0
// @description  Hide "Brush up this slide" and "Create slides" AI buttons in Google Slides
// @author       kot149
// @match        https://docs.google.com/presentation/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  function dismissNudge() {
    // Click the close button (jsname="ZUkOIc") on the nudge banner to dismiss it
    const closeButton = document.querySelector(
      '#canvas-nudge-surface-soy-container button[jsname="ZUkOIc"]'
    );
    if (closeButton) {
      closeButton.click();
    }
  }

  function hideToolbarButton() {
    const toolbar = document.querySelector('#openSidekickForSlideGenerationButton');
    if (toolbar && toolbar.style.display !== 'none') {
      toolbar.style.setProperty('display', 'none', 'important');
    }
  }

  function run() {
    dismissNudge();
    hideToolbarButton();
  }

  run();

  const observer = new MutationObserver(run);
  observer.observe(document.body, { childList: true, subtree: true });
})();

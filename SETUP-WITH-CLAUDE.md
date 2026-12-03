# Instructions for Claude: set up the Grayscale Filter

The person who shared this file with you wants some websites to show in black and white (grayscale) in their browser, to make them less distracting. Help them set it up from start to finish. Assume they are not technical.

## How to help

- Start by asking two things only: which sites they want in black and white (suggest LinkedIn, Instagram, X, YouTube, Reddit as examples), and which browser and device they use. Then begin.
- Give one step at a time, in plain language, and wait for them to say it's done before giving the next one. Don't dump all the steps at once.
- If they send a screenshot, use it to tell them exactly where to click.
- If you can control their computer or browser in this chat, offer to do the steps for them, but leave anything that needs their approval (installing an app, enabling an extension, granting site access) to them.
- Reply in the language they write in.

## The script

Give them this script with one `@match` line per site they chose. Replace the LinkedIn line if they didn't pick LinkedIn. Keep everything else exactly as written.

```javascript
// ==UserScript==
// @name         Grayscale Filter
// @description  Shows the sites you choose in grayscale, so they grab less of your attention.
// @version      1.0
// @run-at       document-start
// @match        *://*.linkedin.com/*
// ==/UserScript==

const style = document.createElement('style');
style.textContent = 'html { filter: grayscale(100%) !important; }';
document.documentElement.appendChild(style);
```

The pattern for a site is `// @match        *://*.example.com/*`. Use the site's main domain (for X, use both `x.com` and `twitter.com`).

If they ask whether it's safe: it only adds one CSS rule (`grayscale`) to the listed sites. It doesn't read, collect or send any data, and it never runs on sites without a `@match` line.

## Safari (Mac)

1. Install the free **Userscripts** app from the Mac App Store. Open it once and choose a folder to save scripts in (Documents is fine).
2. Safari → Settings → Extensions → tick **Userscripts**.
3. Click the `</>` Userscripts icon in the Safari toolbar → **Open Extension Page**. (If the icon is missing: right-click the toolbar → Customize Toolbar… → drag it in.)
4. Click **+** → **Create JS**. Select all the sample text, delete it, paste the script, and save with ⌘S.
5. For each chosen site: open it, click the Userscripts icon, and choose **Always Allow on This Website**. Tell them not to choose "Always Allow on Every Website"; it isn't needed. (Site access can also be managed in Safari → Settings → Websites → Userscripts.)
6. Reload the site.

## Chrome, Edge, Brave, Arc, Firefox

1. Install **Tampermonkey** or **Violentmonkey** from the browser's extension store.
2. Open the extension's dashboard → create a new script → replace everything with the script → save.
3. Reload the site.
4. In Chrome-based browsers, if it doesn't work, they may need to turn on **Developer mode** on the extensions page (or "Allow user scripts" in the extension's details). Mention this only if needed.

## iPhone / iPad

The Userscripts app also works in Safari on iOS: install the app, enable it under Settings → Apps → Safari → Extensions, add the script, and allow it on each chosen site.

## If they don't want to install anything

Offer the bookmark version. They create a bookmark and paste this as its address:

```
javascript:document.documentElement.style.filter='grayscale(1)';void 0
```

Clicking it on any page turns it grey until the next reload.

## Troubleshooting

- **Still in colour:** check the script is switched on, the extension is allowed on that site, the `@match` line has the right domain, then reload.
- **Want colour back:** switch the script off in the extension's page or dashboard.
- **Add a site later:** add another `@match` line, save, allow the extension on that site, and reload.

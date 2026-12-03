# Grayscale Filter for Safari

Turn the sites that eat your attention black and white. Colour is a big part of what makes feeds feel urgent and clickable. Without it, scrolling gets calmer and a lot less addictive.

You choose which sites get the filter. The example is **LinkedIn**, but it works on any site: Instagram, X, YouTube, Reddit, news sites, shopping sites. Everything else stays in colour.

## Too lazy to read? Let Claude do it

Download [`SETUP-WITH-CLAUDE.md`](SETUP-WITH-CLAUDE.md), drop it into a chat with [Claude](https://claude.ai), and say "set this up for me". Claude will ask which sites you want in black and white and which browser you use, then guide you one step at a time.

## Setup on Safari (Mac)

**1. Install Userscripts**
Get the free [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) app from the Mac App Store. Open it once and pick a folder for your scripts (Documents is fine).

**2. Turn it on in Safari**
Go to Safari → Settings → Extensions and tick **Userscripts**.

**3. Add the script**
- Click the `</>` Userscripts icon in Safari's toolbar → **Open Extension Page**.
- Click **+** → **Create JS**.
- Delete the sample text, paste the contents of [`grayscale-filter.user.js`](grayscale-filter.user.js), and save with **⌘S**.

**4. Allow it on your sites**
Open the site (e.g. linkedin.com), click the Userscripts icon, and choose **Always Allow on This Website**. Do this for each site you added.
(You can also manage this in Safari → Settings → Websites → Userscripts.)

**5. Reload the page.** Done.

## Choosing your sites

Each site is one `@match` line near the top of the script. To add Instagram, for example, add this line next to the LinkedIn one:

```
// @match        *://*.instagram.com/*
```

Save, allow Userscripts on that site, and reload.

## Chrome, Firefox, Edge, Arc, Brave

Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/), create a new script, and paste in the same file. It works unchanged.

## iPhone and iPad

Userscripts also works in Safari on iOS. Install the app, enable it in Settings → Apps → Safari → Extensions, add the script, and allow it on your sites.

## Turning it off

Switch the script off in the Userscripts extension page (or in Tampermonkey's dashboard).

## Quick version (no install)

Create a bookmark and set its address to:

```
javascript:document.documentElement.style.filter='grayscale(1)';void 0
```

Click it on any page to turn it grey. It only lasts until you reload.

## How it works

The script adds one CSS rule to the sites you list: `html { filter: grayscale(100%) }`. It doesn't read, collect or send anything.

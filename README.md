# Winter Memories — Snow Globe

A mobile-first, installable snow-globe experience built with plain HTML, CSS, and JavaScript. No build tools, API keys, or external runtime libraries are required.

## What's included
- Moonlit miniature winter village inside a glass globe
- Interactive snow particle physics, glass-boundary collisions, swirling shake impulses, and settling snow
- Shake button, drag/flick interaction, and optional phone motion sensors
- Wooden music-box base with a turnable key and an original synthesized celesta-style melody
- Adjustable snowfall, moon/stars and glass-reflection toggles
- Responsive mobile layout, PWA install support, and offline cache

## Publish with GitHub Pages
1. Create a **public** repository named `winter-memories`.
2. Upload the contents of this folder directly to the repository root (`index.html` must be at the root).
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. Your site will be published at `https://YOUR-USERNAME.github.io/winter-memories/`.

## Use on a phone
- Open the HTTPS URL in Safari or Chrome.
- iPhone: Share → Add to Home Screen.
- Android: browser menu → Install app / Add to Home screen.
- Tap **Enable phone motion** and grant permission to use physical phone movement. If motion is unavailable, drag/flick the globe or use **Shake globe**.

## Notes
- The app is static; GitHub Pages is enough.
- Audio is synthesized locally and begins only after the visitor presses Play.
- Device motion APIs vary by browser and require HTTPS; iOS requires an explicit permission gesture.
- The service worker caches the app after its first successful load. If you already installed an older version, close and reopen it after the new deployment to refresh the cache.

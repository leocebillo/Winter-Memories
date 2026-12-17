# Winter Memories — Snow Globe

A mobile-first, installable snow-globe experience built with plain HTML, CSS, and JavaScript. No build tools, frameworks, API keys, or external libraries are required.

## Features

- Responsive layout for phones, tablets, and desktop browsers
- Animated snow particles with tilt, drag, and shake interactions
- Snowfall intensity and accumulating snow visual
- Original synthesized music-box melody with a wind-up spring meter
- Animated ballerina, moonlight, stars, and glass reflections
- Optional device orientation/motion support (browser permission required)
- PWA manifest, install prompt, and service-worker offline cache
- Native share sheet where supported

## Publish with GitHub Pages

1. Create a **public** repository named `winter-memories` on GitHub.
2. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then press **Save**.
6. Wait for GitHub Pages to finish publishing. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/winter-memories/`

## Use on a phone

- Open the published HTTPS URL in Safari or Chrome.
- iPhone: tap **Share → Add to Home Screen**.
- Android/Chrome: use the browser menu and choose **Install app** or **Add to Home screen**.
- Device motion is optional. If motion permission is unavailable, drag the globe to move the snow.

## Updating the site

Edit a file and commit the change to the `main` branch. GitHub Pages republishes the site automatically.

## Notes

- The app is static: GitHub Pages is enough; no backend is needed.
- Audio is generated locally with the Web Audio API and only starts after the visitor presses Play.
- Motion sensor APIs vary by browser and device. They generally require HTTPS and may require explicit permission.
- The service worker caches the app after its first successful load. Browser storage policies and private browsing can limit offline behavior.
- This project uses original canvas artwork and a synthesized melody; no third-party assets are loaded.

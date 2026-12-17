# Winter Memories — refined snow globe

This edition preserves the original Claude canvas artwork and its proportions, while simplifying interaction.

## Interaction
- Tilt the phone: device orientation changes the simulated gravity vector, so snow drifts toward the low side of the globe.
- Shake the phone: linear acceleration (or a filtered gravity estimate) detects a shake and adds an impulse to the snow.
- Turn the little gold key in the wooden base: winds and starts the original synthesized music-box melody. The spring slowly unwinds and the tune stops naturally.
- Drag or flick the globe if motion sensors are unavailable.

## iPhone motion setup
1. Publish the site on HTTPS (GitHub Pages works).
2. Open the published page in Safari.
3. Tap **Enable phone motion** once and choose Allow. iOS requires this user gesture.
4. Tilt or shake the phone while the page is open.

On Android and browsers that allow sensor access automatically, motion starts without the permission chip. Browser/device support varies.

## GitHub Pages
Upload `index.html` to the repository root, then Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

No external libraries, images, or audio files are required.

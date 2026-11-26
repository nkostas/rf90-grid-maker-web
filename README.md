# RF90 Grid Maker — Web

Mobile-first web reimplementation of the supplied Android APK (v1.9, versionCode 10). Vanilla HTML, CSS and JavaScript. No build step, dependencies, backend, account or database.

## Run

- GitHub Pages: https://nkostas.github.io/rf90-grid-maker-web/ (after enabling Pages in Settings).
- Open index.html in a browser to try the application.
- To serve locally, run python -m http.server 8000 and open http://localhost:8000.
- PWA installation: on Android use Chrome's Install app / Add to Home screen; on iOS use Safari's Share / Add to Home Screen. The PWA caches its assets on the first successful online visit. Local file mode does not support service worker installation.

## Features and original logic

- Four robot types: Slow, Fast, Super Fast, Ultra Fast. Each has the exact ten chits recovered from the APK. Each deck is shuffled separately and drawn without replacement; up to ten robots per type.
- Six player colours; select a player, enter signed whole QF MP and a non-negative whole Check value, tap their name to rename or reset it.
- Sort by QF MP descending, Check value ascending, then a seeded random permutation of all 46 available slots. Java Random and the Java shuffle algorithm are reproduced in JavaScript. Edit entries retains the seed; New qualifying changes the seed and clears player selections/inputs while retaining robot counts and names.
- Original artwork, dark palette, yellow buttons, coloured results and player/robot indicators.
- Local storage retains current screen and inputs, including the seed and names, when available.

## Validation

Run node test.cjs to check seeded results, all 40 chits, ordering and uniqueness. UI was exercised in Chromium with embedded assets at 320, 360, 390, 430, 768 and 1280 px. Service Worker installation/offline reload still needs end-to-end testing over HTTPS.

## Credit

A project by bgg rattle. Original artwork and game data retained. Web implementation generated from the supplied APK.

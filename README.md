# Pocket Gallery

A small Expo React Native app for searching the Cleveland Museum of Art Open Access collection. Art data and pictures come from the museum (CC0). No API key is required.

## Run

Requires Node.js 22+ and Expo Go compatible with **Expo SDK 58** (the `expo` package is `~58.1.2`).

```sh
npm install
npx expo start
```

Open the QR code in Expo Go on a compatible phone, or use an Android emulator. If a local QR times out in WSL, use `npx expo start --tunnel ngrok`. On a physical iPhone, sign in to Expo Go and the CLI with the same account (`npx expo login`). Search for `cat`, open a work, and tap **Save artwork for offline viewing** while connected. The Saved tab should show the saved facts and downloaded picture. The phone's USB data port is broken, so the iPhone test used a Wi-Fi/tunnel connection instead.

## Features

- Button/keyboard search, 12 results at a time, explicit Load more, cancelled obsolete requests.
- Detail with available facts, large picture and a full-screen comfort view.
- SQLite + Drizzle saved works; images copied to Expo document storage for offline use.
- Settings persist high contrast and data saver; data saver makes list pictures tap-to-load. Search term is remembered for next launch.
- Loading, empty, error and success messages with recovery actions. Labeled images and worded, large buttons.

## Project layout

- `src/app`: Expo Router screens and tabs
- `src/components`: artwork card and reusable buttons/feedback
- `src/hooks`: search state, detail state and preferences
- `src/api/museum.ts`: museum requests and JSON mapping
- `src/db`: Drizzle tables and SQLite/file operations
- `design`: three early digital wireframes, committed before screen code

## Checks

```sh
npx tsc --noEmit
npx expo-doctor
node --experimental-strip-types --test tests/museum.test.mjs
npx expo export --platform android --output-dir ./dist
```

The API tests include a live museum request, so they require a network connection. On 11 December 2026 an iPhone Expo Go check showed search results, artwork detail, two saved works, the high-contrast theme and the full-screen action (reported in the coursework report). Screenshots are in the coursework report folder, not this public repository. An initial Saved check used airplane mode while Wi-Fi remained enabled. A follow-up iPhone screenshot shows two Saved images with airplane mode on and no Wi-Fi indicator, while the app stayed open. VoiceOver, largest fonts, restart persistence and all error states were not checked. An Android bundle and static tests are not a substitute for Android device testing. `dist` is ignored by Git.

## Known limits

Only the web-sized image is saved (not the much larger print image). Search itself needs a connection; only already-saved works are offline. Data saver still loads a picture when a detail is opened deliberately. Remove is immediate; an accidental removal would require saving again online.

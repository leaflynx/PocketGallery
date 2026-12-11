# Pocket Gallery

A small Expo React Native app for searching the Cleveland Museum of Art Open Access collection. Art data and pictures come from the museum (CC0). No API key is required.

## Run

Requires Node.js 22+ and Expo Go compatible with **Expo SDK 58** (the `expo` package is `~58.1.2`).

```sh
npm install
npx expo start
```

Open the QR code in Expo Go on a compatible Android/iOS phone, or use an Android emulator. Search for `cat`, open a work, and tap **Save artwork for offline viewing** while connected. The Saved tab opens the stored facts and downloaded picture without a connection. The app has not been tested on a physical phone for this coursework because the available phone's USB port is broken.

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

The API tests include a live museum request, so they require a network connection. An Android bundle and static tests are not a substitute for checking native SQLite/file storage, offline mode, screen reader or large system fonts on a device. These still need hands-on testing before submission. `dist` is ignored by Git.

## Known limits

Only the web-sized image is saved (not the much larger print image). Search itself needs a connection; only already-saved works are offline. Data saver still loads a picture when a detail is opened deliberately. Remove is immediate; an accidental removal would require saving again online.

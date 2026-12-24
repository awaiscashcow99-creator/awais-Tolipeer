# M Awais Rasheed — Portfolio App

A mobile portfolio for **M Awais Rasheed**, Video Editor · Videographer · Content Creator. Built with **Expo** (React Native) and **Expo Router**. It runs on Android, iOS and the web.

## What's inside

| Tab | What you can do |
| --- | --- |
| **Home** | Profile photo, name, title and location; pill tabs for Profile, Work, Services and Brands; a sticky “Hire me” button that opens WhatsApp |
| **Work** | 76 videos in 6 categories. Search by brand or topic, filter by client, tap a video to play it on Google Drive |
| **Experience** | An “edit decision list” of 6 roles (tap one for details) and education |
| **Contact** | Copy your phone number or email, or tap through to WhatsApp, LinkedIn, Google Drive or the Canva portfolio sites |

There are also About me, Skills & tools and Services pages, which open from the Home tab.

## Design

The look follows the Canva portfolio: cream, mustard and burnt-orange colours, serif italic headings, and film-editing touches like timecodes and the “edit decision list”. Every container is **liquid glass**. On iOS 26 it uses Apple’s native Liquid Glass (`expo-glass-effect`). Everywhere else it uses frosted blur with light edges and a top highlight (`src/components/glass.tsx`).

## Profile photo

Add a square portrait at `assets/profile.jpg`, then set `profilePhoto` in `src/data/photo.ts` to `require('../../assets/profile.jpg')`. Until then the app shows your initials.

## Editing content

Everything, including the videos, lives in **`src/data/portfolio.ts`**. It was filled from the November 2026 CV, the Canva portfolio and the Google Drive portfolio folder. To add a video, copy its Drive file ID into the `videos` list with a category. Colours are in `src/theme.ts`.

The videos play from Google Drive, so the portfolio folders must stay shared as “Anyone with the link”.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go
npm run web           # or open it in a browser
```

## Checks

```bash
npm run lint
npm run typecheck
```

## Publish

Build installable apps in the cloud with EAS: `npx eas-cli@latest build`.

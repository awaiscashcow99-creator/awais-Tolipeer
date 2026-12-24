# M Awais Rasheed — Portfolio App

A mobile portfolio for **M Awais Rasheed**, Video Editor · Videographer · Content Creator. Built with **Expo** (React Native) and **Expo Router**. It runs on Android, iOS and the web.

## What's inside

| Tab | What you can do |
| --- | --- |
| **Home** | Intro, availability, stats, featured work carousel, services, clients, “Hire me” on WhatsApp |
| **Work** | 76 videos in 6 categories. Search by brand or topic, filter by client, tap a video to play it on Google Drive |
| **Experience** | A timeline of 8 roles (tap one for details) and education |
| **Contact** | One tap to WhatsApp, call, email, LinkedIn or the full Drive portfolio |

There are also About me, Skills & tools and Services pages, which open from the Home tab.

## Editing content

Everything, including the videos, lives in **`src/data/portfolio.ts`**. It was filled from the CV and the Google Drive portfolio folder. To add a video, copy its Drive file ID into the `videos` list with a category. Colours are in `src/theme.ts`.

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

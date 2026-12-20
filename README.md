# Portfolio App

A personal portfolio mobile app built with **Expo** (React Native) and **Expo Router**. It runs on Android, iOS and the web.

## Sections

Home (profile, availability, stats) → About · Skills · Services · Projects (→ project detail) · Experience (→ role detail) · Education & Certifications · Achievements · Contact.

Every card is tappable. Project links, certificates and contact items open in the browser, mail or phone app.

## Add your details

All the text is in **`src/data/portfolio.ts`**. Replace the placeholders with your own details. Add or remove projects, jobs, skills and contacts there, and the screens update automatically. Colours are in `src/theme.ts`.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go on your phone
npm run web           # or open it in a browser
```

## Checks

```bash
npm run lint
npm run typecheck
```

## Project layout

```
src/app/          screens (Expo Router: one file = one route)
src/components/   shared UI (cards, chips, screen wrapper)
src/data/         your portfolio content
src/theme.ts      colours and spacing
```

## Publish

Build installable apps in the cloud with EAS: `npx eas-cli@latest build`.

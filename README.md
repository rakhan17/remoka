# Remoka

**Roblox online-streak tracking and community competition.**

Remoka is a Next.js + Firebase web application. The first commit establishes the UI, theme system, API health endpoint, Firestore security baseline, and a fail-closed AFK session engine contract.

## Status

- [x] Next.js App Router foundation
- [x] Adaptive light / dark / system theme
- [x] Dashboard shell and navigation
- [x] Health endpoint
- [x] Presence provider contract (`unknown` until configured)
- [x] Pure AFK session transition helper
- [x] Firestore rules deny client writes to tracking and leaderboard data
- [ ] Roblox OAuth application credentials and callback flow
- [ ] Verified, supported Roblox Presence access
- [ ] Firebase project configuration and scheduled worker
- [ ] Real game/player history sources

**Important:** the dashboard intentionally displays empty states. It does not fabricate players, streaks, game sessions, or rankings. Roblox OAuth identity access does not automatically grant Presence access. Do not use `.ROBLOSECURITY` cookies or anonymous scraping. `unknown`, rate-limited, and failed API responses must never be treated as offline.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

The website can run without Firebase credentials; integrations remain disabled until configured.

## Environment

See `.env.example`. Keep OAuth client secrets and Firebase Admin credentials server-side. Never commit `.env.local` or service-account JSON.

## API

- `GET /api/health` reports web service status and whether server integration environment variables exist. It does not test Roblox Presence connectivity.

## Architecture

- `app/`: Next.js App Router UI and routes.
- `lib/roblox/presence.ts`: provider-neutral Presence contract; safe `unknown` default.
- `lib/afk/engine.ts`: deterministic session transition helper.
- `firestore.rules`: client access restrictions. Production rules must be reviewed against the final data model.

## Tracking policy

The MVP measures continuous Roblox online presence, not time spent in a single experience. A streak ends only after confirmed offline observations under a server-side policy. The end timestamp is the last confirmed online observation, not the time a delayed worker eventually processes the event. Polling can estimate disconnect time; it cannot guarantee second-level precision.

## Deployment

Connect this repository to Vercel and use the project root. Configure environment variables only after setting up the Firebase project and Roblox OAuth application. Deploy the Firestore rules separately using Firebase CLI after reviewing the project configuration.

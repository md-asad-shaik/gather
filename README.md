# Gather

Event booking platform — **client-side** portfolio app.

Browse events, book tickets, host gatherings.  
No database — mock data in code, auth + bookings in `localStorage`.

## Live demo

_Deploy to Vercel when ready — `npm run build` then connect the repo._

## Features

- Landing page with hero, featured events, categories, how-it-works
- `/events` grid with search, filters (category, city, date, free/paid), sort, pagination (URL query params)
- Event detail with seats left + book CTA
- Login / signup with roles: **USER** and **ORGANIZER**
- My bookings (upcoming / past) + cancel
- Organizer dashboard: create/edit events, banner upload preview, attendees table, CSV export
- Booking rules: no past events, no double book, no overbook
- Vitest coverage for booking rules

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js App Router + TypeScript |
| Styling | Tailwind CSS |
| Data | `src/data/*` mock arrays |
| Auth / bookings | `localStorage` |
| Forms | react-hook-form + zod |
| Tests | Vitest |

## Demo logins

| Role | Email | Password |
| --- | --- | --- |
| Organizer | `organizer@gather.test` | `Password123!` |
| User | `user@gather.test` | `Password123!` |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm test        # booking rule tests
npm run build   # production build
```

## Project structure (interview map)

```
src/data/          → mock events, categories, demo users
src/lib/auth.ts    → login / logout / session
src/lib/bookings.ts + booking-rules.ts → book / cancel + testable rules
src/lib/events-store.ts → seed events + organizer CRUD in localStorage
src/components/ui/ → Button, Input, Select, Modal, Badge, Pagination, DataTable, ImageUpload
src/app/           → routes (landing, events, auth, bookings, dashboard)
```

## Data model (conceptual)

```
User (role: USER | ORGANIZER)
  └── creates Event(s)          [organizer]
  └── has Booking(s)            [attendee]

Event → Category
Booking → User + Event (one confirmed booking per pair)
```

## Screenshots

Add screenshots here after deploy (landing, events, dashboard).

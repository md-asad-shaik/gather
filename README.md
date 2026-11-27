# Gather

Event booking web app built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

Browse and search events, sign up and book tickets, or host events as an organizer and see who booked.

**This is a frontend prototype.** There is **no database and no backend API**. Event data lives in TypeScript files. Login sessions and bookings are stored in the browser with `localStorage`.

## Live demo

**https://gather-rho-silk.vercel.app/**

## Features

- Landing page — hero, featured events, categories, how-it-works
- Event catalog — search, filters (category, city, date, free/paid), sort, pagination (filters stay in the URL)
- Event detail — banner, venue, seats left, book CTA, SEO metadata
- Auth — email/password login & signup with roles: `USER` and `ORGANIZER`
- My bookings — upcoming / past, cancel booking
- Organizer dashboard — create/edit events, banner image upload with preview, attendees table, CSV export
- Booking rules — no past events, no double booking, no overbooking (covered by Vitest)

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Data | Mock data in `src/data/` |
| Session & bookings | Browser `localStorage` |
| Forms | react-hook-form + zod |
| Tests | Vitest |
| Hosting | Vercel |

## Demo accounts

Use these on the live site or locally:

| Role | Email | Password |
| --- | --- | --- |
| Organizer | `organizer@gather.test` | `Password123!` |
| User | `user@gather.test` | `Password123!` |

## Screenshots

Open the live app for the latest UI:

| Screen | Link |
| --- | --- |
| Landing | [gather-rho-silk.vercel.app](https://gather-rho-silk.vercel.app/) |
| Events | [ /events ](https://gather-rho-silk.vercel.app/events) |
| Login | [ /login ](https://gather-rho-silk.vercel.app/login) |
| Dashboard (organizer) | [ /dashboard ](https://gather-rho-silk.vercel.app/dashboard) |

## Run locally

```bash
git clone https://github.com/md-asad-shaik/gather.git
cd gather
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm test        # booking rule tests
npm run build   # production build
```

## Project structure

```
src/data/                 Sample events, categories, demo users
src/lib/auth.ts           Login / logout / session
src/lib/bookings.ts       Book / cancel
src/lib/booking-rules.ts  Pure booking rules (unit-tested)
src/lib/events-store.ts   Sample events + organizer create/edit
src/lib/filter-events.ts  Search, filter, sort, pagination
src/components/ui/        Reusable UI (Button, Input, DataTable, …)
src/app/                  App Router pages
```

## Data model (in-memory / localStorage)

```
User (role: USER | ORGANIZER)
  ├── creates Event(s)     [organizer]
  └── has Booking(s)       [attendee]

Event → Category
Booking → User + Event (one confirmed booking per user per event)
```

Seats left = capacity − confirmed bookings.

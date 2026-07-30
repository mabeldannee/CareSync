# CareSync

A premium patient appointment & medicine reminder web app. Built with a calm, warm-clinical design aesthetic.

## Tech Stack

- **React + Vite** — fast dev experience
- **Tailwind CSS** — custom warm-clinical design system
- **Framer Motion** — page transitions + spring micro-interactions
- **React Three Fiber + drei** — ambient 3D health orb on login
- **Zustand** — lightweight state management
- **React Router** — client-side routing

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Connecting a Real Backend

All API calls are stubbed in `src/api/`. Update the endpoint constants in `src/api/config.js` to point at your Zoho Catalyst Function URLs — no other changes needed.

## Features

- **Login / Sign Up** — split-screen with ambient 3D orb
- **Dashboard** — upcoming appointments + today's medicines (horizontal scroll)
- **Book Appointment** — 3-step: doctor → date/time → confirm
- **Medicine Reminders** — add/edit grouped by Morning / Afternoon / Evening / Night
- **Doctor Directory** — browsable with specialization filter chips

# PreExchange Admin Workspace

A responsive React + TypeScript admin dashboard built with Vite, Recharts, and Lucide. Demo records are clearly identified and stored in the browser using localStorage.

PreExchange is a premium business operations workspace for managing clients, projects, services, finances, and analytics.

## Run locally

Install Node.js 20.19+ or 22.12+ (required by Vite 8), then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create a production frontend bundle.

## Themes

Switch between dark and light mode from the top navigation or Settings. The selected theme is saved in this browser and restored on the next visit.

## Demo data and security

This workspace starts with illustrative sample company records. Client-side localStorage is used for interactive demonstration and persistence in this browser only. The demo access gate is not authentication and must not be used to protect real data. A production rollout needs a server-side identity provider, authorization checks, and a shared database before entering company records.

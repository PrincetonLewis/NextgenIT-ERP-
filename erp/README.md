# ERP Platform

This repository contains the first module of a Next.js ERP platform focusing on authentication, company tenant setup, branch and department management, user and role administration, settings, notifications, audit logs, and file metadata storage.

## Setup

1. Install dependencies:

```powershell
npm install
```

2. Create a `.env` file from the sample values and update your PostgreSQL connection string and NextAuth secret.

3. Generate Prisma client:

```powershell
npm run prisma:generate
```

4. Run migrations and seed the database:

```powershell
npm run prisma:migrate
npm run seed
```

5. Start development:

```powershell
npm run dev:host
```

This will bind the app to all network interfaces, so it can be accessed from other machines on your local network if your firewall allows it.

## Deploying to Vercel

1. Create a new Vercel project and point it to the `erp` folder.
2. Set the following environment variables in Vercel:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `JWT_SECRET`
   - `JWT_EXPIRE`
3. For production, set `NEXTAUTH_URL` to `https://<your-vercel-domain>`.
4. Vercel will use the existing `vercel.json` config and `package.json` scripts to build the Next.js app.

## Project structure

- `app/` — Next.js App Router pages and API routes
- `components/` — shared layout and UI components
- `lib/` — backend helpers for database, auth, permissions, notifications, and audit logging
- `prisma/` — database schema and seed script
- `public/` — static assets

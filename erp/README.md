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

## Deploying with Docker

You can deploy this app to any container-friendly host using Docker.

1. Build the Docker image from the `erp` folder:

```powershell
docker build -t erp-app .
```

2. Run the container locally:

```powershell
docker run -p 3000:3000 --env DATABASE_URL="your-db-url" --env NEXTAUTH_SECRET="your-secret" --env NEXTAUTH_URL="http://localhost:3000" --env JWT_SECRET="your-jwt-secret" --env JWT_EXPIRE="7d" erp-app
```

3. Open `http://localhost:3000` to verify it works.

4. Deploy the same Docker image to any host that supports containers (Render, Fly, Railway, AWS ECS, DigitalOcean App Platform, Azure App Service, etc.).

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

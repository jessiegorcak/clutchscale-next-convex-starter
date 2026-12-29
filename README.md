# ClutchScale — Next.js + Convex + Vercel Starter

Production agency starter template combining **Next.js (App Router, TypeScript, Tailwind CSS v4)**, **Convex** (real-time database & serverless functions), **Clerk** (authentication + Convex JWT verification), **Three.js 3D section slots**, and **Vercel** hosting — pre-wired for **Master Brain V2** Client Builds health checks and Medic monitoring.

## What's Included
- **Next.js 15 App Router** with TypeScript strict mode & Tailwind CSS v4
- **Convex Backend** (`convex/schema.ts`, `convex/leads.ts`, `convex/auth.config.ts`) with typed `leads` & `siteSettings` tables, queries, and mutations
- **Clerk Auth Wiring** via `ConvexProviderWithClerk` (gracefully degrades to local demo mode when keys are not yet set so `next build` always succeeds)
- **Leads / Contact Form** (`src/components/LeadsForm.tsx`)
- **Admin Dashboard** (`/admin`, `src/components/AdminDashboard.tsx`) with KPI cards and pipeline status management
- **Drop-In 3D / Three.js Slots** (`src/components/Hero3DSlot.tsx`) ready for custom GLTF models, React Three Fiber, or ClutchScale Signature 3D Kit scenes
- **Master Brain Ops Endpoints**: `GET /api/health` and `GET /api/stats`
- **GitHub Actions CI** (`.github/workflows/ci.yml`) running `lint`, `typecheck`, and `next build`

## Quick Start
```bash
npm install
cp .env.example .env.local
npx convex dev
npm run dev
```

## Deploying to Vercel + Convex
1. Connect this repository in Master Brain **Client Builds → Stack → Provision**, or import into Vercel.
2. Add `CONVEX_DEPLOY_KEY`, `NEXT_PUBLIC_CONVEX_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, and `CLERK_SECRET_KEY` in Vercel Environment Variables (or sync from Master Brain).
3. Set `CLERK_JWT_ISSUER_DOMAIN` in the Convex Dashboard → Settings → Environment Variables.
4. For production builds that deploy Convex automatically, set Vercel Build Command to:
   `npx convex deploy --cmd 'npm run build'`

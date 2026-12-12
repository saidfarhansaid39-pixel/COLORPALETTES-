# Neon Migration Report — ColorPalettes.site

Date: 2026-12-13

## Summary

The app now runs on Neon Lakebase Postgres with Neon Auth, Object Storage,
Functions, the AI Gateway, and Realtime provisioned on the same branch. The
full local dataset was imported (not the trimmed database), the production
build was verified against Neon, and every wired service was exercised.

- Neon project: `colorpalettes` (`red-mouse-47431684`)
- Organization: `org-lucky-surf-98218773`
- Branch: `production` (`br-snowy-cherry-bekfyock`)
- Region / Postgres: `aws-us-east-2` / Postgres 18
- Services: `postgres,auth,ai-gateway,object-storage,functions,realtime`

## Data migration

Source: `prisma/dev.db` (local SQLite, kept locally and gitignored).

| Table | Rows imported |
| --- | ---: |
| `Palette` | 531,050 |
| `Tag` | 37 |
| `PaletteTag` | 1,006,959 |
| `Like` | 7,151 |
| `User` | 0 |
| `Collection` | 0 |
| `CollectionPalette` | 0 |

The importer streams rows with Postgres `COPY`, converts SQLite epoch-ms
dates to ISO timestamps, preserves explicit ids, then advances every serial
sequence with `setval`. It is repeatable with:

```bash
node --env-file=.env scripts/import-sqlite-to-postgres.mjs
```

Prisma now uses Postgres:

- `DATABASE_URL` (pooled) at runtime.
- `DATABASE_URL_UNPOOLED` (direct) through Prisma `directUrl` for migrations.
- `prisma db push` created the schema; `prisma generate` produced the client.

## Service wiring

| Service | Code | Test route |
| --- | --- | --- |
| Postgres | `prisma/schema.prisma`, `src/lib/prisma.ts` | All page/data queries |
| Functions | `hello.ts`, `src/lib/neon-functions.ts` | `GET /api/neon/hello` |
| Object Storage | `src/lib/storage.ts` | `POST /api/palettes/[id]/snapshot` |
| AI Gateway | `src/lib/ai-gateway.ts` | `GET /api/ai/models`, `POST /api/ai/palette-name` |
| Realtime | `src/lib/realtime.ts`, `src/components/live-like-panel.tsx` | `GET /api/palettes/[id]/live` |
| Neon Auth | `src/lib/auth/server.ts`, `src/app/api/auth/[...path]/route.ts` | `GET /api/auth/get-session` |

Additional changes:

- `src/components/like-button.tsx` accepts a live like count.
- `src/components/like-panel.tsx` renders the Realtime-backed button.
- `src/app/api/palettes/[id]/like/route.ts` no longer calls `updateTag` from a
  route handler (that call made every like response a 500 after the DB update).
- Snapshot and AI-naming writes require a signed-in session; snapshots are
  limited to published palettes. `assets` is a private bucket and downloads use
  a one-hour presigned URL.
- Realtime allowed origins: `http://localhost:3000` and
  `https://colorpalettes.site`.
- Neon Auth is wired as an API-only session endpoint. The app's existing JWT
  login remains the primary auth system, per the Neon Auth guidance not to
  replace working auth without an explicit migration request.

## Verification

`npm run build` (Next.js 16.3.1, webpack): **exit 0**, TypeScript passed,
**197/197 static pages** generated against Neon. The earlier intermittent
`Can't reach database server` during static generation disappeared after adding
`connect_timeout=15` to the Neon URLs.

| Check | Result |
| --- | --- |
| Prisma counts | 531,050 palettes; 37 tags; 1,006,959 links; 7,151 likes |
| `GET /api/neon/hello` | `ok=true`, `Hello from Neon Functions` |
| `GET /api/ai/models` | 200; 75 models, **0 enabled** |
| `POST /api/ai/palette-name` | 401 without session; 503 with session (upstream 403) |
| `POST /api/palettes/101/snapshot` | 401 without session; 200 with session; signed download 200 and valid JSON |
| `GET /api/palettes/101/live` | 200; returns `capability`, `queryFingerprint`, `expiresAt` |
| Realtime change | 4,820 → 4,821 → 4,820, both via SDK and two browser tabs |
| `GET /api/auth/get-session` | 200, body `null` (endpoint is live) |
| `GET /palette/101` | 200, 323,388 bytes |
| Like API | 200 on like and unlike after the `updateTag` fix |
| Test cleanup | No leftover test likes; palette 101 back at 4,820 |

## Deployment state and tooling

- Commit `d86fa89` is pushed to both `origin/seo-inspiration` and `origin/main`.
- Neon resources were applied with `neon deploy --update-existing`; `neon env pull`
  brought 15 service variables into `.env`.
- The live `https://colorpalettes.site` currently responds as
  `x-powered-by: PHP/8.3.37`, `platform: hostinger`; it is not serving this
  Next.js app. There is no host config or Hostinger credential in the
  repository/session, so the Next app could not be deployed there.
- Neon CLI was updated from 9.3.2 to 9.15.5.
- Seven Neon skills were installed at user level, with no project lock file.
- The project-pinned Neon MCP server was added to
  `C:\Users\store one\.config\opencode\opencode.jsonc`; the existing `qveris`
  server was preserved. Config backup:
  `opencode.jsonc.pre-neon-20261212-230414.bak`. Minted key id: `3638939`
  (secret not printed or committed).
- The local production server was stopped after verification. Start it with
  `npx next start -p 3000`; port 3000 is free.

## Failures and blockers

1. **AI Gateway completions are blocked by plan credits.** The model catalog is
   reachable and lists 75 models, but all are `enabled=false` with
   `paid_plan_required`. A completion returns HTTP 503 with the upstream 403.
   Add prepaid credits at
   `https://console.neon.tech/app/org-lucky-surf-98218773/billing`, then retry.
2. **Host environment variables and the Next.js host deployment are still
   missing.** The live domain is Hostinger PHP; this repo's Next app has no
   configured host environment. The app no longer falls back to SQLite, so a
   host build and runtime require the values in `.env.example`
   (especially `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `AUTH_SECRET`,
   `APP_URL`, the `NEON_*` values, `AWS_*`, and `NEON_AUTH_COOKIE_SECRET`).
3. **Neon Auth login UI was not migrated.** Provisioning and the API route are
   done; replacing the working custom login is a separate, explicit migration.
4. **GSC submission and production verification are pending** until the host is
   redeployed with the environment variables.
5. `npm audit` reports 17 vulnerabilities (7 moderate, 8 high, 2 critical)
   after the new dependencies were installed. They were not auto-fixed.

## Host deployment checklist

1. Add all keys from `.env.example` to the host's environment for branch
   `seo-inspiration`. Do not commit them.
2. Use the pooled URL for `DATABASE_URL` and the direct URL for
   `DATABASE_URL_UNPOOLED`; keep `sslmode=require&connect_timeout=15`.
3. Generate a fresh 32-byte base64 `NEON_AUTH_COOKIE_SECRET` for production.
4. Redeploy. Build access to Neon is required at build time.
5. Verify `/api/neon/hello`, `/api/palettes/101/live`, `/api/auth/get-session`,
   and `/palette/101` on the live domain.
6. Submit `https://colorpalettes.site/sitemap.xml` in Google Search Console and
   confirm the verification file still resolves.

## Rollback

The original SQLite database remains at `prisma/dev.db` (gitignored) and the
pre-migration env backup was used only locally. Rolling back code requires
restoring the SQLite Prisma provider and the old `DATABASE_URL`; the Neon
database is otherwise isolated from the repository.

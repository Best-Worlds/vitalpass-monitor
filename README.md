# VitalPass

Monitor Core Web Vitals for Magento origins after VitalPass is applied. The app queries the [Chrome UX Report API](https://developer.chrome.com/docs/crux/api) and stores LCP, INP, and CLS history in Postgres.

## Prerequisites

- Node.js 22
- Docker, with the `docker-compose` command available

## Local setup

```bash
cp .env.example .env
# Set AUTH_SECRET (openssl rand -base64 32) and optionally CRUX_API_KEY
npm install
npm run db:up
npm run db:migrate
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in at `/login`.

Postgres is published on host port **5433** (`vitalpass` / `vitalpass` / database `vitalpass`) so it does not collide with a local Postgres on 5432.

`db:up` runs `docker-compose up -d`. If your machine has the Compose plugin instead, `docker compose up -d` is the same service.

## Auth

Email/password via [Auth.js](https://authjs.dev/) (Credentials + JWT). Set `AUTH_SECRET` in `.env`. There is no public registration; create the first user with `npm run db:seed`.

Default seed admin (override with `SEED_ADMIN_*` env vars):

| Field | Default |
| --- | --- |
| Email | `admin@vitalpass.local` |
| Password | `admin` |
| Name | `Admin` |
| Last name | `User` |

User management CRUD will live inside the authenticated app later. No roles yet.

## CrUX

Create an API key for the Chrome UX Report API and set `CRUX_API_KEY` in `.env`. Restart `npm run dev` after changing it. Without the key you can still add sites; **Fetch now** stays disabled until the key is present.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run lint` | ESLint |
| `npm run db:up` | Start Postgres |
| `npm run db:down` | Stop Postgres |
| `npm run db:migrate` | Create and apply a dev migration |
| `npm run db:deploy` | Apply committed migrations |
| `npm run db:status` | Show migration status |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:seed` | Upsert the seed admin user |
| `npm run db:studio` | Open Prisma Studio |

## App

- `/login` for authentication.
- `/` lists monitored origins and the latest snapshot.
- `/sites/new` adds a site.
- `/sites/[id]` shows snapshot history and fetches a new CrUX record.

The public host sends `noindex` (meta robots, `/robots.txt`, and `X-Robots-Tag`).

## Deploy

Development host: [https://vitalmonitor.bestworlds.com](https://vitalmonitor.bestworlds.com) on the shared DigitalOcean droplet. Pushing **`master` does not deploy**.

| Branch | Role |
| --- | --- |
| `master` | Primary working branch. |
| `development` | Deploy branch only. GitHub Actions ships this tree to the droplet. |

To update the server, merge `master` into `development`. Do not treat `development` as the place to develop.

| | |
| --- | --- |
| Workflow | [`.github/workflows/deploy-development.yml`](.github/workflows/deploy-development.yml) |
| Trigger | Push or merge to `development`, or **Run workflow** |
| Remote script | [`scripts/deploy-remote.sh`](scripts/deploy-remote.sh) |
| App files | `/opt/vitalpass` |
| Process | systemd `vitalpass`, loopback `:3023` |

The Action rsyncs the tree and does **not** send `.env`, `node_modules`, `.next`, or the generated Prisma client. On the droplet it runs `docker compose up -d`, `npm ci`, `prisma migrate deploy`, `npm run build`, then restarts `vitalpass`. It does not seed.

GitHub Actions secrets:

| Secret | Meaning |
| --- | --- |
| `DEPLOY_HOST` | Droplet public IPv4 |
| `DEPLOY_SSH_KEY` | Private key authorized for `root` on the droplet |

# Deployment Guide — DigitalOcean App Platform

## Architecture

Single-service deployment with a managed PostgreSQL database:

- **Web Service**: Next.js 16 app (build + SSR)
- **Database**: DigitalOcean Managed PostgreSQL (production tier)

## Prerequisites

- `doctl` CLI authenticated (`doctl auth init`)
- `gh` CLI authenticated (`gh auth login`)
- GitHub repository created and code pushed

## Deployment Steps

### 1. Create Production PostgreSQL

```bash
doctl databases create start-strong-90-db --engine pg --region nyc3 --size db-s-1vcpu-2gb
```

Note the cluster ID from the output.

### 2. Create Database and User

```bash
CLUSTER_ID=$(doctl databases list --format ID,Name --no-header | grep start-strong-90-db | awk '{print $1}')
doctl databases db create $CLUSTER_ID start_strong
doctl databases user create $CLUSTER_ID app_user
```

### 3. Deploy via App Spec

The app spec is located at `.do/app.yaml`. Deploy with:

```bash
doctl apps create --spec .do/app.yaml
```

### 4. Run Migrations

After deployment, the schema needs to be applied. The app uses Drizzle ORM which will handle this automatically if `DATABASE_URL` is set correctly via bindable variables.

Alternatively, run migrations manually:

```bash
DATABASE_URL="<production-connection-string>" pnpm db:push
```

### 5. Verify

Visit the deployed URL and verify:

1. Landing page loads
2. Registration works
3. Dashboard shows seeded data
4. Task completion updates progress
5. Notes can be added
6. Summary page reflects progress

## Environment Variables

Set these in the App Platform console or app spec:

| Variable | Scope | Value |
|----------|-------|-------|
| `DATABASE_URL` | RUN_TIME | `${db.DATABASE_URL}` (bindable) |
| `SESSION_SECRET` | RUN_TIME | Random 64-char string |
| `APP_URL` | RUN_TIME | Your deployed URL |
| `SMTP_HOST` | RUN_TIME | SMTP server (optional) |
| `SMTP_PORT` | RUN_TIME | 587 (optional) |
| `SMTP_USER` | RUN_TIME | SMTP user (optional) |
| `SMTP_PASS` | RUN_TIME | SMTP password (optional) |
| `SMTP_FROM` | RUN_TIME | noreply@yourdomain.com (optional) |

## App Spec Reference

See `.do/app.yaml` for the full specification.

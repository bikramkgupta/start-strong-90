# Start Strong 90 — Your First 90 Days

A practical onboarding system for learning fast, building trust, and delivering early wins. Built with Next.js 16, PostgreSQL, and deployed on DigitalOcean App Platform.

## Features

- **Structured 90-Day Plan**: 3 phases, 18 milestones, 82 actionable subtasks based on proven first-90-days principles
- **Progress Tracking**: Visual progress rings, phase bars, and milestone completion
- **Integrated Notes**: Capture observations, questions, and reflections alongside each milestone
- **Summary Reports**: Print-ready progress reports with phase breakdowns
- **Remember Me**: Extended session support for convenience
- **Password Recovery**: Email-based forgot password flow with secure reset tokens
- **Session-Based Auth**: Secure HTTP-only cookies with bcrypt password hashing

## Tech Stack

- **Framework**: Next.js 16 (App Router, Server Actions, TypeScript)
- **UI**: shadcn/ui, Tailwind CSS v4, lucide-react
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: bcrypt + secure session cookies
- **Validation**: zod
- **Testing**: Playwright (E2E), Vitest (unit)
- **Deployment**: DigitalOcean App Platform

## Local Development

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL 15+ (or Docker)

### Setup

```bash
# Clone the repository
git clone https://github.com/bikramkgupta/start-strong-90.git
cd start-strong-90

# Install dependencies
pnpm install

# Start PostgreSQL (Docker)
docker run -d --name ss90-pg -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=start_strong_90 -p 5432:5432 postgres:16-alpine

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your database credentials

# Push schema to database
pnpm db:push

# Start dev server
pnpm dev
```

Visit http://localhost:3000

### Running Tests

```bash
# Install Playwright browsers (first time)
npx playwright install chromium

# Run E2E tests
pnpm test:e2e

# Run unit tests
pnpm test
```

## Project Structure

```
src/
├── app/
│   ├── actions/        # Server actions (auth, plan)
│   ├── api/            # API routes
│   ├── dashboard/      # Authenticated dashboard
│   ├── forgot-password/
│   ├── login/
│   ├── milestone/[id]/ # Milestone detail
│   ├── plan/           # Plan view with phase tabs
│   ├── register/
│   ├── reset-password/
│   ├── settings/
│   ├── summary/        # Progress summary/report
│   └── page.tsx        # Landing page
├── components/
│   ├── ui/             # shadcn/ui components
│   ├── app-shell.tsx   # Authenticated layout
│   ├── note-editor.tsx
│   ├── plan-view.tsx
│   ├── progress-ring.tsx
│   └── task-check-item.tsx
├── db/
│   ├── index.ts        # Database connection
│   ├── schema.ts       # Drizzle schema
│   └── seed.ts         # 90-day framework seed data
└── lib/
    ├── auth.ts         # Session management
    ├── email.ts        # SMTP for password reset
    ├── queries.ts      # Data queries
    ├── rate-limit.ts   # Rate limiting
    ├── utils.ts
    └── validations.ts  # Zod schemas
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SESSION_SECRET` | Yes | Random string for session security |
| `APP_URL` | Yes | Base URL for reset links |
| `SMTP_HOST` | No | SMTP server for emails |
| `SMTP_PORT` | No | SMTP port (default: 587) |
| `SMTP_USER` | No | SMTP username |
| `SMTP_PASS` | No | SMTP password |
| `SMTP_FROM` | No | From address for emails |

## Deployment

See [docs/deployment.md](docs/deployment.md) for DigitalOcean App Platform deployment instructions.

## License

MIT

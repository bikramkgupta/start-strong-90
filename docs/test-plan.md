# Test Plan — Start Strong 90

## E2E Tests (Playwright)

All tests are in `e2e/onboarding.spec.ts`. Run with `pnpm test:e2e`.

### Test Cases

| # | Test | Status |
|---|------|--------|
| 1 | Landing page renders correctly (hero, phases, CTAs) | PASS |
| 2 | Register a new account and redirect to dashboard | PASS |
| 3 | Dashboard shows seeded milestones and 3 phases | PASS |
| 4 | Plan page shows milestones with expandable tasks | PASS |
| 5 | Summary page renders with progress data | PASS |
| 6 | Forgot password page renders with form | PASS |
| 7 | Login with remember me checkbox | PASS |
| 8 | Logout and login persistence (data retained) | PASS |

### Browser Verification (Manual)

| # | Flow | Verified |
|---|------|----------|
| 1 | Landing page loads with hero, 3-phase cards, feature grid | Yes |
| 2 | Registration with username, password, email, display name | Yes |
| 3 | Auto-redirect to dashboard after registration | Yes |
| 4 | Dashboard shows 82 total tasks, 3 phases, progress ring | Yes |
| 5 | Plan view with phase tabs, milestone accordions | Yes |
| 6 | Task completion toggles with strikethrough and progress update | Yes |
| 7 | Milestone detail page with subtasks and notes | Yes |
| 8 | Note creation and persistence | Yes |
| 9 | Summary page with phase progress, milestone counts | Yes |
| 10 | Logout redirects to login | Yes |
| 11 | Login persistence — progress retained after re-login | Yes |
| 12 | Forgot password page renders correctly | Yes |
| 13 | Remember me checkbox visible on login | Yes |

### Screenshots Captured

- Landing page
- Dashboard (post-registration)
- Plan view with expanded milestone
- Task completion with strikethrough
- Milestone detail with notes
- Summary page
- Forgot password page
- Login page with remember me

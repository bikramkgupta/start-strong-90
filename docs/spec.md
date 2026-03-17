Personal Onboarding Checklist — Product Specification

1. Purpose

Build a polished web application that helps new joiners plan, execute, and reflect on their first 90 days in a job. The app should feel motivating, practical, and credible. It should combine a strong onboarding framework with a beautiful progress-tracking experience.

This document is written as an execution specification for an AI coding assistant. The assistant should use this specification to design, implement, test, and deploy the product.

2. Product Summary

Working title: Personal Onboarding Checklist

Alternative product names:
	•	First 90
	•	Launch90
	•	New Role Navigator
	•	Start Strong 90
	•	RampUp 90

Recommended title: Start Strong — Your First 90 Days

Tagline: A practical onboarding system for learning fast, building trust, and delivering early wins.

3. Product Goal

Create a self-serve onboarding companion for employees joining a new team, company, or role. Users create an account with a username and password only. After signing in, they get a structured 90-day plan with milestones, subtasks, note-taking, progress tracking, and summary views.

The product should be deployable as a single web app on DigitalOcean App Platform.

4. Inspiration and Content Basis

The core framework should be informed by widely accepted first-90-days guidance, especially ideas commonly associated with Michael D. Watkins’ The First 90 Days, including:
	•	accelerating learning
	•	building the right relationships
	•	clarifying expectations with the manager
	•	diagnosing the situation quickly
	•	identifying early wins
	•	aligning with culture and decision patterns
	•	securing feedback loops
	•	building a sustainable plan for months 2 and 3

The app should not present itself as an official adaptation of the book. It should instead present the content as a practical onboarding framework inspired by common first-90-days principles.

5. Target Audience

Primary users:
	•	new joiners in tech companies
	•	internal new-hire cohorts
	•	people moving into a new role or team
	•	managers who want direct reports to use a structured onboarding plan

Secondary users:
	•	university hires
	•	career switchers
	•	startup employees
	•	PMs, engineers, designers, sales, support, operations

6. Product Principles
	1.	Simple sign-up: no email verification, no activation flow.
	2.	Immediate value: users land directly in a usable dashboard.
	3.	Motivating UX: visually clean, polished, lightweight, not corporate or dull.
	4.	Actionable structure: tasks should be concrete and useful, not fluffy.
	5.	Private notes: users should be able to write notes for milestones and tasks.
	6.	Progress clarity: users should always know where they are in the 90-day journey.
	7.	Single deployable service: optimize for straightforward deployment on App Platform.

7. Mandatory Technical Stack

Use the following stack unless there is a concrete implementation blocker.

Frontend + backend
	•	Next.js 16
	•	React via Next.js App Router
	•	TypeScript
	•	Server Actions and Route Handlers where appropriate

UI
	•	shadcn/ui
	•	Tailwind CSS
	•	lucide-react for icons
	•	recharts only if charts are needed
	•	tasteful motion via framer-motion, but keep it minimal

Database
	•	PostgreSQL

ORM
	•	Drizzle ORM
	•	drizzle-kit for migrations

Auth
	•	username + password auth
	•	password hashing with bcrypt
	•	session-based auth using secure cookies
	•	no email address field required

Validation
	•	zod

Testing
	•	Playwright for end-to-end browser verification
	•	Vitest for selected unit tests where useful

Package manager
	•	pnpm preferred

Hosting / deployment
	•	DigitalOcean App Platform
	•	Postgres via DigitalOcean Managed Database if practical, otherwise a PostgreSQL database provisioned as part of the stack design

Repo + CLI
	•	GitHub repo must be created using gh CLI in the user’s account

8. High-Level Functional Requirements

8.1 Public landing page

The app must have a polished public landing page with:
	•	product title and tagline
	•	short explanation of why the first 90 days matter
	•	section showing the 3 phases: Days 1–30, 31–60, 61–90
	•	feature highlights
	•	CTA buttons for Register and Sign In

8.2 Registration

Users can register with:
	•	username
	•	password
	•	optional display name

Rules:
	•	username must be unique
	•	no email required
	•	password must be hashed with bcrypt before storage
	•	registration should automatically create a default onboarding plan for the user

8.3 Login

Users log in with:
	•	username
	•	password

Requirements:
	•	invalid credentials should produce safe generic errors
	•	secure session cookie
	•	remember-me is optional and not required for MVP

8.4 Authenticated dashboard

After login, the user sees:
	•	overall completion percentage
	•	phase progress for Days 1–30, 31–60, 61–90
	•	milestone cards
	•	recent notes
	•	next recommended actions
	•	a concise motivational header

8.5 Checklist tracking

The app must support:
	•	milestones
	•	subtasks under milestones
	•	completion toggles
	•	due windows by phase
	•	note fields at milestone and subtask level
	•	optional priority markers

8.6 Summary / report view

At any time the user can see:
	•	progress by phase
	•	completed milestones
	•	incomplete milestones
	•	notes summary
	•	early wins recorded
	•	relationships mapped
	•	manager alignment status
	•	a printable or copyable summary view

8.7 Optional stretch features

Only implement if time permits:
	•	custom milestone creation
	•	daily/weekly reflection journal
	•	export to markdown or PDF
	•	manager share link
	•	theme toggle

9. UX / Visual Design Requirements

The app should look modern and calm. Avoid clutter. Use large, readable spacing and rounded cards.

Design direction
	•	clean and motivating
	•	subtle gradients allowed on the landing page
	•	dashboard should emphasize clarity over decoration
	•	avoid excessive animation
	•	mobile-friendly, but optimize first for laptop/desktop

Suggested dashboard layout
	•	top nav with product name, user menu, sign out
	•	left column or top section with progress summary
	•	main content area with phase tabs or grouped sections
	•	cards for milestones
	•	expandable subtasks
	•	note area inline or in a slide-over

Visual cues
	•	progress ring or progress bar for total completion
	•	separate phase progress bars
	•	badges for Not started, In progress, Done
	•	iconography for learn / align / build / deliver / reflect

10. Content Model — 90 Day Framework

The seeded checklist is extremely important. It should not be shallow. It should feel useful enough that a new joiner would actually use it.

Use this structure.

⸻

Phase 1: Days 1–30 — Learn, Orient, Build Foundations

Milestone 1: Clarify expectations with your manager

Subtasks:
	•	Schedule an initial expectations conversation
	•	Clarify role scope and what success means in 90 days
	•	Ask how performance will be evaluated
	•	Confirm near-term priorities and what not to focus on
	•	Capture preferred communication style and meeting cadence
	•	Write a short summary of expectations in notes

Milestone 2: Understand the business and team context

Subtasks:
	•	Learn the company mission, product, customers, and business model
	•	Understand how the team contributes to company goals
	•	Review current roadmap, active initiatives, and top risks
	•	Learn the team’s vocabulary, recurring acronyms, and key metrics
	•	Identify the most important dashboards, docs, and systems

Milestone 3: Diagnose your starting situation

Subtasks:
	•	Identify whether the team is in startup, turnaround, growth, realignment, or steady-state mode
	•	Note what seems healthy, unclear, or fragile
	•	Identify what appears urgent versus important
	•	Write down first impressions and assumptions to revisit later

Milestone 4: Build your relationship map

Subtasks:
	•	Meet core teammates 1:1
	•	Meet cross-functional partners
	•	Identify decision makers, influencers, and domain experts
	•	Learn who to go to for approvals, unblockers, and historical context
	•	Capture relationship notes and follow-up actions

Milestone 5: Learn how work actually gets done

Subtasks:
	•	Understand planning cadence and release process
	•	Learn decision-making norms
	•	Understand escalation paths and incident processes
	•	Learn where documentation lives and how current it is
	•	Observe the team’s culture, pace, and unspoken rules

Milestone 6: Secure a few fast credibility wins

Subtasks:
	•	Fix one small but visible pain point
	•	Improve one document, process, or communication habit
	•	Close one easy loop that others have ignored
	•	Record what you changed and the result

Milestone 7: Establish a note-taking and reflection rhythm

Subtasks:
	•	Capture open questions regularly
	•	Keep a weekly reflection note
	•	Record what surprised you
	•	Record what is still ambiguous
	•	Record signals of progress and concern

⸻

Phase 2: Days 31–60 — Contribute, Align, Show Momentum

Milestone 8: Turn learning into a working plan

Subtasks:
	•	Reassess initial assumptions from the first month
	•	Define your top 3 priorities for the next 30 days
	•	Align priorities with manager and team needs
	•	Explicitly de-scope low-value work

Milestone 9: Strengthen manager alignment

Subtasks:
	•	Review progress against expectations
	•	Ask for direct feedback on strengths and gaps
	•	Clarify where you should go deeper
	•	Confirm whether you are focusing on the right problems

Milestone 10: Deliver an early meaningful win

Subtasks:
	•	Identify one initiative that matters to the team
	•	Define scope tightly
	•	Coordinate with stakeholders
	•	Deliver tangible output
	•	Document outcome, impact, and lessons learned

Milestone 11: Improve your working relationships

Subtasks:
	•	Follow up with key partners
	•	Identify trust gaps or collaboration friction
	•	Learn what each stakeholder cares about most
	•	Adapt communication style where needed

Milestone 12: Build system understanding

Subtasks:
	•	Learn key workflows, architecture, or operational processes relevant to your role
	•	Understand dependencies and bottlenecks
	•	Identify where institutional knowledge is concentrated
	•	Write a simple map of how the system works

Milestone 13: Develop your personal operating model

Subtasks:
	•	Define how you manage tasks and notes
	•	Define how you prepare for recurring meetings
	•	Define how you communicate status updates
	•	Define how you escalate risks
	•	Define how you protect focused work time

⸻

Phase 3: Days 61–90 — Own, Deliver, Plan Forward

Milestone 14: Demonstrate ownership

Subtasks:
	•	Lead one meaningful area with increasing independence
	•	Make recommendations instead of only observations
	•	Show judgment in prioritization and tradeoffs
	•	Resolve one ambiguous problem with structured thinking

Milestone 15: Review your impact so far

Subtasks:
	•	Summarize what you learned
	•	Summarize key relationships built
	•	Summarize visible wins
	•	Summarize unresolved issues and risks
	•	Capture manager and stakeholder feedback

Milestone 16: Build your next-quarter plan

Subtasks:
	•	Identify the next set of priorities
	•	Define skill or knowledge gaps to close
	•	Propose improvements or initiatives
	•	Create a draft 90–180 day growth plan

Milestone 17: Strengthen long-term credibility

Subtasks:
	•	Share learnings in a useful way
	•	Contribute reusable documentation or process improvements
	•	Make your work visible without over-broadcasting
	•	Be dependable on follow-through

Milestone 18: Close the 90-day onboarding cycle

Subtasks:
	•	Write a final reflection
	•	Record what worked and what did not
	•	Record your current confidence level in the role
	•	Identify the top 3 areas for the next quarter
	•	Mark the onboarding cycle complete

Special note fields to support

In addition to subtask notes, support structured note sections such as:
	•	Questions for manager
	•	Stakeholder notes
	•	Early wins log
	•	Risks / concerns log
	•	Weekly reflections
	•	Next-quarter ideas

11. Data Model

Implement a relational schema with Drizzle.

users
	•	id
	•	username (unique, indexed)
	•	display_name (nullable)
	•	password_hash
	•	created_at
	•	updated_at

sessions
	•	id
	•	user_id
	•	session_token_hash or opaque token reference
	•	expires_at
	•	created_at

onboarding_plans
	•	id
	•	user_id
	•	title
	•	start_date
	•	current_day
	•	status
	•	created_at
	•	updated_at

phases
	•	id
	•	onboarding_plan_id
	•	key
	•	title
	•	description
	•	sort_order

milestones
	•	id
	•	phase_id
	•	title
	•	description
	•	sort_order
	•	status
	•	due_day_start
	•	due_day_end

tasks
	•	id
	•	milestone_id
	•	title
	•	description
	•	sort_order
	•	status
	•	completed_at

notes
	•	id
	•	user_id
	•	onboarding_plan_id
	•	phase_id (nullable)
	•	milestone_id (nullable)
	•	task_id (nullable)
	•	note_type
	•	content
	•	created_at
	•	updated_at

activity_log
	•	id
	•	user_id
	•	event_type
	•	entity_type
	•	entity_id
	•	metadata_json
	•	created_at

12. Auth and Security Requirements
	1.	Use bcrypt for password hashing.
	2.	Never store plaintext passwords.
	3.	Validate all user inputs with zod.
	4.	Use secure HTTP-only cookies for sessions.
	5.	Use CSRF-safe patterns as appropriate for the chosen auth/session implementation.
	6.	Sanitize or safely render note content.
	7.	Protect all authenticated routes.
	8.	Keep secrets in environment variables.
	9.	Add basic rate limiting to login and registration if feasible.
	10.	Use prepared statements / ORM protections through Drizzle.

13. Application Routes

Public
	•	/ landing page
	•	/login
	•	/register

Authenticated
	•	/dashboard
	•	/plan
	•	/plan/[phaseKey]
	•	/milestone/[id]
	•	/summary
	•	/settings

14. Suggested Component Model
	•	AppShell
	•	TopNav
	•	PhaseProgress
	•	OverallProgressCard
	•	MilestoneCard
	•	TaskChecklist
	•	StatusBadge
	•	InlineNotesEditor
	•	WeeklyReflectionCard
	•	SummaryReport
	•	AuthForm
	•	LandingHero
	•	FeatureGrid

15. Suggested Implementation Approach

MVP architecture

Use a single Next.js application with:
	•	App Router
	•	server-rendered routes where helpful
	•	server actions for forms and mutations
	•	route handlers for selected API-like endpoints if needed
	•	direct DB access from the Next.js server runtime

This should remain a single deployable service.

16. Seed Data Requirements

On first registration, the system must seed:
	•	1 onboarding plan per user
	•	3 phases
	•	18 milestones
	•	all subtasks listed in this spec
	•	default note categories if needed

Seeding should happen automatically and transactionally.

17. Summary / Reporting Logic

The summary page should include:
	•	total completion %
	•	completion % by phase
	•	milestone counts: complete / in progress / not started
	•	recent achievements
	•	open items
	•	notes grouped by category
	•	optional generated text summary assembled from user data

Generated summary example sections:
	•	What I have learned
	•	Relationships built
	•	Early wins delivered
	•	Risks and unresolved questions
	•	My focus for the next quarter

18. Non-Functional Requirements
	•	Fast initial load
	•	Responsive layout
	•	Clean empty states
	•	Good error states
	•	Basic accessibility with keyboard support
	•	Production-safe environment variable handling
	•	Deployment-ready configuration for DigitalOcean App Platform

19. GitHub Workflow Requirements

The AI assistant must:
	1.	Create a new GitHub repository in the user’s account using gh CLI.
	2.	Use a clear repository name such as start-strong-90 or personal-onboarding-checklist.
	3.	Commit code in logical steps.
	4.	Push the full implementation to GitHub.
	5.	Include a README.md with setup, architecture, and deployment instructions.
	6.	Include an .env.example.
	7.	Include SQL/Drizzle migration instructions.

20. Required Files in the Repo

At minimum:
	•	README.md
	•	docs/spec.md
	•	docs/test-plan.md
	•	docs/deployment.md
	•	drizzle.config.ts
	•	package.json
	•	pnpm-lock.yaml
	•	.env.example
	•	app/ and related source directories
	•	Playwright config and tests

21. DigitalOcean App Platform Requirements

The implementation must be designed specifically for deployment on DigitalOcean App Platform.

The AI assistant must:
	1.	Use the already installed DigitalOcean App Platform skills.
	2.	Prepare the app for App Platform deployment.
	3.	Configure required environment variables.
	4.	Use Postgres compatible connection settings.
	5.	Ensure build and start commands are App Platform friendly.
	6.	Produce deployment instructions or app spec as needed.
	7.	Verify that the deployed app is functional.

If the DigitalOcean skillset supports generating deployment manifests or app specs, use them.

22. Browser-Based Verification Requirements

Verification is mandatory.

The AI assistant must use a browser automation or browser plugin capability to verify the application end to end.

Required verification flow
	1.	Open landing page.
	2.	Confirm CTA buttons and branding render correctly.
	3.	Register a new account with username and password.
	4.	Confirm redirect to dashboard.
	5.	Verify seeded milestones are present.
	6.	Open a milestone.
	7.	Mark at least 2 subtasks complete.
	8.	Add notes to at least 1 milestone or task.
	9.	Confirm progress indicators update.
	10.	Open summary page.
	11.	Confirm summary reflects completed items and notes.
	12.	Log out.
	13.	Log back in.
	14.	Confirm progress persisted correctly.

Required test artifacts
	•	Playwright end-to-end tests in repo
	•	brief verification notes in docs/test-plan.md
	•	if possible, screenshots captured during verification

23. Quality Bar

The app should not feel like a CRUD demo. It should feel like a product someone would genuinely want to use.

Minimum quality expectations:
	•	polished landing page
	•	smooth registration and login flow
	•	seeded data that is thoughtfully structured
	•	intuitive dashboard
	•	progress visuals that motivate continued use
	•	notes feature that feels integrated, not bolted on
	•	summary page that feels valuable

24. Nice-to-Have Product Details

If time permits, include:
	•	“Today’s focus” section
	•	encouraging microcopy
	•	a streak or consistency indicator, but only if tasteful
	•	quick filters like All, In progress, Done
	•	milestone expand/collapse
	•	printable summary layout

25. Suggested Microcopy Tone

Use a professional but encouraging tone.

Examples:
	•	“Build confidence, not just context.”
	•	“Use your first 90 days intentionally.”
	•	“Small wins create momentum.”
	•	“Clarity first. Impact next.”

Avoid cheesy productivity language.

26. Suggested Execution Plan for the AI Assistant

Phase A — Project setup
	•	initialize repo
	•	create Next.js app with TypeScript
	•	install Tailwind, shadcn/ui, Drizzle, zod, bcrypt, Playwright
	•	configure Postgres and Drizzle
	•	scaffold auth and session handling

Phase B — Data layer
	•	create schema
	•	generate migrations
	•	implement seed logic
	•	verify local DB flow

Phase C — Core product flows
	•	landing page
	•	register / login / logout
	•	dashboard
	•	milestone and task completion
	•	notes
	•	summary page

Phase D — UX refinement
	•	improve layout
	•	refine status visuals
	•	improve loading, empty, and error states
	•	ensure responsive behavior

Phase E — Testing
	•	write Playwright tests for critical user journeys
	•	run browser-based verification
	•	fix defects

Phase F — GitHub + deployment
	•	create repo with gh CLI
	•	push code
	•	deploy to DigitalOcean App Platform using installed skills
	•	verify deployed app via browser

27. Explicit Instructions to the AI Assistant

Use the following as direct execution constraints:
	•	Build this as a production-leaning MVP, not a throwaway prototype.
	•	Use Next.js 16, TypeScript, shadcn/ui, Tailwind, Postgres, Drizzle, zod, and bcrypt.
	•	Use a single-service architecture suitable for DigitalOcean App Platform.
	•	Create the GitHub repository using gh CLI in the user’s account.
	•	Use the preinstalled DigitalOcean App Platform skills for deployment-related work.
	•	Use browser automation or browser plugin capabilities to verify the application end to end.
	•	Include Playwright tests that cover registration, login, task completion, note-taking, summary validation, logout, and login persistence.
	•	Seed the app with the first-90-days framework described in this document.
	•	Favor strong UX and practical content quality.

28. Deliverables Expected from the AI Assistant
	1.	Complete source code
	2.	GitHub repository created and populated
	3.	Local development instructions
	4.	Database migrations and seed logic
	5.	Playwright tests
	6.	Deployment-ready configuration for DigitalOcean App Platform
	7.	Verification notes confirming end-to-end functionality
	8.	A polished, usable application

29. Out of Scope for MVP
	•	email verification
	•	forgot password flow
	•	social login
	•	multi-user teams / orgs
	•	admin dashboard
	•	notifications
	•	mobile native apps
	•	advanced RBAC

30. Final Product Standard

At the end, the result should be something that a new employee can open, register for in under a minute, and immediately feel guided through a well-structured and motivating first-90-days journey.

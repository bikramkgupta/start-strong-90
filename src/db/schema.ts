import {
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  integer,
  boolean,
  jsonb,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    username: varchar("username", { length: 64 }).notNull(),
    email: varchar("email", { length: 255 }),
    displayName: varchar("display_name", { length: 128 }),
    passwordHash: text("password_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("users_username_idx").on(table.username),
    uniqueIndex("users_email_idx").on(table.email),
  ]
);

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull(),
    rememberMe: boolean("remember_me").default(false).notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("sessions_token_hash_idx").on(table.tokenHash)]
);

export const passwordResetTokens = pgTable("password_reset_tokens", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const onboardingPlans = pgTable("onboarding_plans", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 256 }).notNull(),
  startDate: timestamp("start_date", { withTimezone: true }),
  currentDay: integer("current_day").default(1).notNull(),
  status: varchar("status", { length: 32 }).default("active").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const phases = pgTable("phases", {
  id: uuid("id").defaultRandom().primaryKey(),
  onboardingPlanId: uuid("onboarding_plan_id")
    .notNull()
    .references(() => onboardingPlans.id, { onDelete: "cascade" }),
  key: varchar("key", { length: 32 }).notNull(),
  title: varchar("title", { length: 256 }).notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull(),
});

export const milestones = pgTable("milestones", {
  id: uuid("id").defaultRandom().primaryKey(),
  phaseId: uuid("phase_id")
    .notNull()
    .references(() => phases.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 256 }).notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull(),
  status: varchar("status", { length: 32 }).default("not_started").notNull(),
  dueDayStart: integer("due_day_start"),
  dueDayEnd: integer("due_day_end"),
});

export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  milestoneId: uuid("milestone_id")
    .notNull()
    .references(() => milestones.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 512 }).notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull(),
  status: varchar("status", { length: 32 }).default("pending").notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export const notes = pgTable(
  "notes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    onboardingPlanId: uuid("onboarding_plan_id").references(
      () => onboardingPlans.id,
      { onDelete: "cascade" }
    ),
    phaseId: uuid("phase_id").references(() => phases.id, {
      onDelete: "cascade",
    }),
    milestoneId: uuid("milestone_id").references(() => milestones.id, {
      onDelete: "cascade",
    }),
    taskId: uuid("task_id").references(() => tasks.id, {
      onDelete: "cascade",
    }),
    noteType: varchar("note_type", { length: 64 }).notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("notes_user_plan_idx").on(table.userId, table.onboardingPlanId),
  ]
);

export const activityLog = pgTable(
  "activity_log",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    eventType: varchar("event_type", { length: 64 }).notNull(),
    entityType: varchar("entity_type", { length: 64 }),
    entityId: uuid("entity_id"),
    metadataJson: jsonb("metadata_json"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("activity_log_user_idx").on(table.userId)]
);

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  onboardingPlans: many(onboardingPlans),
  notes: many(notes),
  activityLog: many(activityLog),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}));

export const onboardingPlansRelations = relations(
  onboardingPlans,
  ({ one, many }) => ({
    user: one(users, {
      fields: [onboardingPlans.userId],
      references: [users.id],
    }),
    phases: many(phases),
    notes: many(notes),
  })
);

export const phasesRelations = relations(phases, ({ one, many }) => ({
  onboardingPlan: one(onboardingPlans, {
    fields: [phases.onboardingPlanId],
    references: [onboardingPlans.id],
  }),
  milestones: many(milestones),
}));

export const milestonesRelations = relations(milestones, ({ one, many }) => ({
  phase: one(phases, {
    fields: [milestones.phaseId],
    references: [phases.id],
  }),
  tasks: many(tasks),
  notes: many(notes),
}));

export const tasksRelations = relations(tasks, ({ one, many }) => ({
  milestone: one(milestones, {
    fields: [tasks.milestoneId],
    references: [milestones.id],
  }),
  notes: many(notes),
}));

export const notesRelations = relations(notes, ({ one }) => ({
  user: one(users, { fields: [notes.userId], references: [users.id] }),
  onboardingPlan: one(onboardingPlans, {
    fields: [notes.onboardingPlanId],
    references: [onboardingPlans.id],
  }),
  phase: one(phases, { fields: [notes.phaseId], references: [phases.id] }),
  milestone: one(milestones, {
    fields: [notes.milestoneId],
    references: [milestones.id],
  }),
  task: one(tasks, { fields: [notes.taskId], references: [tasks.id] }),
}));

export const activityLogRelations = relations(activityLog, ({ one }) => ({
  user: one(users, {
    fields: [activityLog.userId],
    references: [users.id],
  }),
}));

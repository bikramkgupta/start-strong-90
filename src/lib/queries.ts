import { db } from "@/db";
import {
  onboardingPlans,
  phases,
  milestones,
  tasks,
  notes,
  activityLog,
} from "@/db/schema";
import { eq, desc, and, sql } from "drizzle-orm";

export async function getPlanWithProgress(userId: string) {
  const plan = await db.query.onboardingPlans.findFirst({
    where: (plans, { eq: eqOp }) => eqOp(plans.userId, userId),
    with: {
      phases: {
        orderBy: (p, { asc }) => [asc(p.sortOrder)],
        with: {
          milestones: {
            orderBy: (m, { asc }) => [asc(m.sortOrder)],
            with: {
              tasks: {
                orderBy: (t, { asc }) => [asc(t.sortOrder)],
              },
              notes: {
                orderBy: (n, { desc: descFn }) => [descFn(n.createdAt)],
              },
            },
          },
        },
      },
    },
  });

  if (!plan) return null;

  let totalTasks = 0;
  let completedTasks = 0;

  const phasesWithProgress = plan.phases.map((phase) => {
    let phaseTotalTasks = 0;
    let phaseCompletedTasks = 0;

    const milestonesWithProgress = phase.milestones.map((milestone) => {
      const mTotal = milestone.tasks.length;
      const mCompleted = milestone.tasks.filter(
        (t) => t.status === "completed"
      ).length;
      phaseTotalTasks += mTotal;
      phaseCompletedTasks += mCompleted;
      totalTasks += mTotal;
      completedTasks += mCompleted;

      return {
        ...milestone,
        totalTasks: mTotal,
        completedTasks: mCompleted,
        progressPercent: mTotal > 0 ? Math.round((mCompleted / mTotal) * 100) : 0,
      };
    });

    return {
      ...phase,
      milestones: milestonesWithProgress,
      totalTasks: phaseTotalTasks,
      completedTasks: phaseCompletedTasks,
      progressPercent:
        phaseTotalTasks > 0
          ? Math.round((phaseCompletedTasks / phaseTotalTasks) * 100)
          : 0,
    };
  });

  return {
    ...plan,
    phases: phasesWithProgress,
    totalTasks,
    completedTasks,
    overallProgress:
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
  };
}

export async function getRecentNotes(userId: string, limit = 5) {
  return db
    .select()
    .from(notes)
    .where(eq(notes.userId, userId))
    .orderBy(desc(notes.createdAt))
    .limit(limit);
}

export async function getRecentActivity(userId: string, limit = 10) {
  return db
    .select()
    .from(activityLog)
    .where(eq(activityLog.userId, userId))
    .orderBy(desc(activityLog.createdAt))
    .limit(limit);
}

export async function getMilestoneDetail(milestoneId: string) {
  return db.query.milestones.findFirst({
    where: (m, { eq: eqOp }) => eqOp(m.id, milestoneId),
    with: {
      tasks: {
        orderBy: (t, { asc }) => [asc(t.sortOrder)],
        with: {
          notes: {
            orderBy: (n, { desc: descFn }) => [descFn(n.createdAt)],
          },
        },
      },
      notes: {
        orderBy: (n, { desc: descFn }) => [descFn(n.createdAt)],
      },
      phase: true,
    },
  });
}

export async function getAllNotes(userId: string) {
  return db
    .select()
    .from(notes)
    .where(eq(notes.userId, userId))
    .orderBy(desc(notes.createdAt));
}

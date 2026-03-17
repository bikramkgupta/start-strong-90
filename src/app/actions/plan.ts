"use server";

import { db } from "@/db";
import {
  tasks,
  milestones,
  notes,
  users,
  activityLog,
} from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { noteSchema, updateProfileSchema, changePasswordSchema } from "@/lib/validations";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function toggleTaskAction(taskId: string) {
  const session = await requireAuth();

  const [task] = await db
    .select()
    .from(tasks)
    .where(eq(tasks.id, taskId))
    .limit(1);

  if (!task) return { error: "Task not found" };

  const newStatus = task.status === "completed" ? "pending" : "completed";
  const completedAt = newStatus === "completed" ? new Date() : null;

  await db
    .update(tasks)
    .set({ status: newStatus, completedAt })
    .where(eq(tasks.id, taskId));

  // Update milestone status based on tasks
  const milestoneTasks = await db
    .select()
    .from(tasks)
    .where(eq(tasks.milestoneId, task.milestoneId));

  const allComplete = milestoneTasks.every(
    (t) => t.id === taskId ? newStatus === "completed" : t.status === "completed"
  );
  const anyComplete = milestoneTasks.some(
    (t) => t.id === taskId ? newStatus === "completed" : t.status === "completed"
  );

  const milestoneStatus = allComplete
    ? "completed"
    : anyComplete
    ? "in_progress"
    : "not_started";

  await db
    .update(milestones)
    .set({ status: milestoneStatus })
    .where(eq(milestones.id, task.milestoneId));

  await db.insert(activityLog).values({
    userId: session.user.id,
    eventType: newStatus === "completed" ? "task_completed" : "task_uncompleted",
    entityType: "task",
    entityId: taskId,
    metadataJson: { taskTitle: task.title },
  });

  revalidatePath("/dashboard");
  revalidatePath("/plan");
  revalidatePath("/summary");

  return { success: true, status: newStatus };
}

export async function saveNoteAction(
  _prev: { success: boolean; error?: string },
  formData: FormData
) {
  const session = await requireAuth();

  const raw = {
    content: formData.get("content") as string,
    noteType: (formData.get("noteType") as string) || "general",
    milestoneId: formData.get("milestoneId") as string || undefined,
    taskId: formData.get("taskId") as string || undefined,
  };

  const parsed = noteSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { content, noteType, milestoneId, taskId } = parsed.data;

  // Get the onboarding plan for this user
  const planResult = await db.query.onboardingPlans.findFirst({
    where: (plans, { eq: eqOp }) => eqOp(plans.userId, session.user.id),
  });

  if (!planResult) {
    return { success: false, error: "No onboarding plan found" };
  }

  let phaseId: string | undefined;
  if (milestoneId) {
    const [milestone] = await db
      .select()
      .from(milestones)
      .where(eq(milestones.id, milestoneId))
      .limit(1);
    if (milestone) phaseId = milestone.phaseId;
  }

  await db.insert(notes).values({
    userId: session.user.id,
    onboardingPlanId: planResult.id,
    phaseId: phaseId || null,
    milestoneId: milestoneId || null,
    taskId: taskId || null,
    noteType,
    content,
  });

  revalidatePath("/dashboard");
  revalidatePath("/plan");
  revalidatePath("/summary");

  return { success: true };
}

export async function updateNoteAction(noteId: string, content: string) {
  await requireAuth();

  await db
    .update(notes)
    .set({ content, updatedAt: new Date() })
    .where(eq(notes.id, noteId));

  revalidatePath("/dashboard");
  revalidatePath("/plan");
  revalidatePath("/summary");

  return { success: true };
}

export async function deleteNoteAction(noteId: string) {
  await requireAuth();

  await db.delete(notes).where(eq(notes.id, noteId));

  revalidatePath("/dashboard");
  revalidatePath("/plan");
  revalidatePath("/summary");

  return { success: true };
}

export async function updateProfileAction(
  _prev: { success: boolean; error?: string },
  formData: FormData
) {
  const session = await requireAuth();

  const raw = {
    displayName: formData.get("displayName") as string,
    email: formData.get("email") as string,
  };

  const parsed = updateProfileSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { displayName, email } = parsed.data;

  if (email && email !== session.user.email) {
    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.email, email)))
      .limit(1);
    if (existing.length > 0 && existing[0].id !== session.user.id) {
      return { success: false, error: "Email already in use" };
    }
  }

  await db
    .update(users)
    .set({
      displayName: displayName || null,
      email: email || null,
      updatedAt: new Date(),
    })
    .where(eq(users.id, session.user.id));

  revalidatePath("/settings");
  revalidatePath("/dashboard");

  return { success: true };
}

export async function changePasswordAction(
  _prev: { success: boolean; error?: string },
  formData: FormData
) {
  const session = await requireAuth();

  const raw = {
    currentPassword: formData.get("currentPassword") as string,
    newPassword: formData.get("newPassword") as string,
  };

  const parsed = changePasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);

  if (!verifyPassword(raw.currentPassword, user.passwordHash)) {
    return { success: false, error: "Current password is incorrect" };
  }

  const newHash = hashPassword(raw.newPassword);
  await db
    .update(users)
    .set({ passwordHash: newHash, updatedAt: new Date() })
    .where(eq(users.id, session.user.id));

  return { success: true };
}

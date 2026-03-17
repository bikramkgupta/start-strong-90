"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq, or } from "drizzle-orm";
import {
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
  createPasswordResetToken,
  validatePasswordResetToken,
  markResetTokenUsed,
} from "@/lib/auth";
import { seedOnboardingPlan } from "@/db/seed";
import { sendPasswordResetEmail } from "@/lib/email";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { redirect } from "next/navigation";

export type ActionResult = {
  success: boolean;
  error?: string;
  message?: string;
};

export async function registerAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    username: formData.get("username") as string,
    password: formData.get("password") as string,
    displayName: formData.get("displayName") as string,
    email: formData.get("email") as string,
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { username, password, displayName, email } = parsed.data;

  const rl = checkRateLimit(`register:${username}`);
  if (!rl.allowed) {
    return { success: false, error: "Too many attempts. Try again later." };
  }

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (existing.length > 0) {
    return { success: false, error: "Username already taken" };
  }

  if (email) {
    const existingEmail = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    if (existingEmail.length > 0) {
      return { success: false, error: "Email already in use" };
    }
  }

  const passwordHash = hashPassword(password);

  const [user] = await db
    .insert(users)
    .values({
      username,
      passwordHash,
      displayName: displayName || null,
      email: email || null,
    })
    .returning();

  await seedOnboardingPlan(user.id);
  await createSession(user.id, false);

  redirect("/dashboard");
}

export async function loginAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    username: formData.get("username") as string,
    password: formData.get("password") as string,
    rememberMe: formData.get("rememberMe") === "on",
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { username, password, rememberMe } = parsed.data;

  const rl = checkRateLimit(`login:${username}`);
  if (!rl.allowed) {
    return { success: false, error: "Too many attempts. Try again later." };
  }

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { success: false, error: "Invalid username or password" };
  }

  await createSession(user.id, rememberMe);
  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}

export async function forgotPasswordAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    usernameOrEmail: formData.get("usernameOrEmail") as string,
  };

  const parsed = forgotPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { usernameOrEmail } = parsed.data;

  const rl = checkRateLimit(`forgot:${usernameOrEmail}`);
  if (!rl.allowed) {
    return { success: false, error: "Too many attempts. Try again later." };
  }

  const [user] = await db
    .select()
    .from(users)
    .where(
      or(
        eq(users.username, usernameOrEmail),
        eq(users.email, usernameOrEmail)
      )
    )
    .limit(1);

  // Always show success to prevent user enumeration
  if (!user) {
    return {
      success: true,
      message:
        "If an account with that username or email exists, a reset link has been sent.",
    };
  }

  if (!user.email) {
    return {
      success: false,
      error:
        "No email address on file for this account. Please contact support to reset your password.",
    };
  }

  const token = await createPasswordResetToken(user.id);
  await sendPasswordResetEmail(user.email, token);

  return {
    success: true,
    message:
      "If an account with that username or email exists, a reset link has been sent.",
  };
}

export async function resetPasswordAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    token: formData.get("token") as string,
    password: formData.get("password") as string,
  };

  const parsed = resetPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { token, password } = parsed.data;

  const resetToken = await validatePasswordResetToken(token);
  if (!resetToken) {
    return {
      success: false,
      error: "Invalid or expired reset link. Please request a new one.",
    };
  }

  const passwordHash = hashPassword(password);

  await db
    .update(users)
    .set({ passwordHash, updatedAt: new Date() })
    .where(eq(users.id, resetToken.userId));

  await markResetTokenUsed(resetToken.id);

  return {
    success: true,
    message: "Password reset successfully. You can now sign in.",
  };
}

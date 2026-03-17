"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { resetPasswordAction, type ActionResult } from "@/app/actions/auth";

const initialState: ActionResult = { success: false };

function ResetForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [state, formAction, isPending] = useActionState(
    resetPasswordAction,
    initialState
  );

  if (state.success) {
    return (
      <Card>
        <CardContent className="pt-6 text-center space-y-4">
          <div className="rounded-lg bg-emerald-50 text-emerald-700 text-sm p-3">
            {state.message}
          </div>
          <Link href="/login">
            <Button className="w-full">Go to Sign In</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <form action={formAction}>
        <input type="hidden" name="token" value={token} />
        <CardHeader className="pb-4" />
        <CardContent className="space-y-4">
          {state.error && (
            <div className="rounded-lg bg-destructive/10 text-destructive text-sm p-3">
              {state.error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="password">New Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="At least 8 characters"
              required
              autoComplete="new-password"
              autoFocus
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Resetting..." : "Reset Password"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Zap className="h-7 w-7 text-primary" />
            <span className="text-xl font-semibold tracking-tight">
              Start Strong 90
            </span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">
            Set a new password
          </h1>
        </div>
        <Suspense fallback={<div className="text-center text-muted-foreground">Loading...</div>}>
          <ResetForm />
        </Suspense>
      </div>
    </div>
  );
}

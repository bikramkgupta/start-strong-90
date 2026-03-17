"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Zap, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { forgotPasswordAction, type ActionResult } from "@/app/actions/auth";

const initialState: ActionResult = { success: false };

export default function ForgotPasswordPage() {
  const [state, formAction, isPending] = useActionState(
    forgotPasswordAction,
    initialState
  );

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
          <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
          <p className="text-muted-foreground mt-1">
            Enter your username or email to receive a reset link
          </p>
        </div>

        <Card>
          <form action={formAction}>
            <CardHeader className="pb-4" />
            <CardContent className="space-y-4">
              {state.error && (
                <div className="rounded-lg bg-destructive/10 text-destructive text-sm p-3">
                  {state.error}
                </div>
              )}
              {state.success && state.message && (
                <div className="rounded-lg bg-emerald-50 text-emerald-700 text-sm p-3">
                  {state.message}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="usernameOrEmail">Username or Email</Label>
                <Input
                  id="usernameOrEmail"
                  name="usernameOrEmail"
                  placeholder="your-username or email@example.com"
                  required
                  autoFocus
                />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Sending..." : "Send Reset Link"}
              </Button>
              <Link
                href="/login"
                className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1"
              >
                <ArrowLeft className="h-3 w-3" /> Back to sign in
              </Link>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

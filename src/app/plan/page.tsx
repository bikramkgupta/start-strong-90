import { requireAuth } from "@/lib/auth";
import { getPlanWithProgress } from "@/lib/queries";
import { AppShell } from "@/components/app-shell";
import { PlanView } from "@/components/plan-view";

export default async function PlanPage() {
  const session = await requireAuth();
  const plan = await getPlanWithProgress(session.user.id);

  if (!plan) {
    return (
      <AppShell user={session.user}>
        <div className="text-center py-20 text-muted-foreground">
          No onboarding plan found.
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell user={session.user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Your Plan</h1>
          <p className="text-muted-foreground mt-1">
            18 milestones across 3 phases. Check off tasks as you progress.
          </p>
        </div>
        <PlanView plan={plan} />
      </div>
    </AppShell>
  );
}

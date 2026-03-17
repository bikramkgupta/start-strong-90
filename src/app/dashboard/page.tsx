import { requireAuth } from "@/lib/auth";
import { getPlanWithProgress, getRecentNotes, getRecentActivity } from "@/lib/queries";
import { AppShell } from "@/components/app-shell";
import { ProgressRing } from "@/components/progress-ring";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  BookOpen,
  Handshake,
  TrendingUp,
  ArrowRight,
  StickyNote,
  CheckCircle2,
  Circle,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const phaseIcons: Record<string, typeof BookOpen> = {
  "days-1-30": BookOpen,
  "days-31-60": Handshake,
  "days-61-90": TrendingUp,
};

const phaseColors: Record<string, string> = {
  "days-1-30": "text-blue-600",
  "days-31-60": "text-violet-600",
  "days-61-90": "text-emerald-600",
};

function statusBadge(status: string) {
  switch (status) {
    case "completed":
      return <Badge variant="default" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Done</Badge>;
    case "in_progress":
      return <Badge variant="default" className="bg-blue-100 text-blue-700 hover:bg-blue-100">In Progress</Badge>;
    default:
      return <Badge variant="secondary">Not Started</Badge>;
  }
}

export default async function DashboardPage() {
  const session = await requireAuth();
  const plan = await getPlanWithProgress(session.user.id);
  const recentNotes = await getRecentNotes(session.user.id, 3);
  const activity = await getRecentActivity(session.user.id, 5);

  if (!plan) {
    return (
      <AppShell user={session.user}>
        <div className="text-center py-20 text-muted-foreground">
          No onboarding plan found. Please contact support.
        </div>
      </AppShell>
    );
  }

  const displayName = session.user.displayName || session.user.username;
  const nextMilestones = plan.phases
    .flatMap((p) => p.milestones)
    .filter((m) => m.status !== "completed")
    .slice(0, 3);

  return (
    <AppShell user={session.user}>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome back, {displayName}
          </h1>
          <p className="text-muted-foreground mt-1">
            Clarity first. Impact next.
          </p>
        </div>

        {/* Top row: Overall progress + Phase progress */}
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Overall Progress */}
          <Card className="lg:col-span-1">
            <CardContent className="flex flex-col items-center justify-center pt-6 pb-6">
              <ProgressRing progress={plan.overallProgress} />
              <p className="mt-3 text-sm text-muted-foreground">
                {plan.completedTasks} of {plan.totalTasks} tasks complete
              </p>
            </CardContent>
          </Card>

          {/* Phase Progress */}
          <div className="lg:col-span-3 grid sm:grid-cols-3 gap-4">
            {plan.phases.map((phase) => {
              const Icon = phaseIcons[phase.key] || BookOpen;
              const color = phaseColors[phase.key] || "text-primary";
              return (
                <Card key={phase.id}>
                  <CardContent className="pt-5 pb-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className={`h-5 w-5 ${color}`} />
                      <h3 className="font-medium text-sm truncate">
                        {phase.key === "days-1-30"
                          ? "Days 1–30"
                          : phase.key === "days-31-60"
                          ? "Days 31–60"
                          : "Days 61–90"}
                      </h3>
                    </div>
                    <Progress value={phase.progressPercent} className="h-2 mb-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{phase.progressPercent}%</span>
                      <span>
                        {phase.completedTasks}/{phase.totalTasks} tasks
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Next Actions */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Next Actions</h2>
              <Link href="/plan">
                <Button variant="ghost" size="sm" className="gap-1">
                  View Plan <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
            {nextMilestones.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  <CheckCircle2 className="h-10 w-10 mx-auto mb-3 text-emerald-500" />
                  <p className="font-medium">All milestones complete!</p>
                  <p className="text-sm mt-1">
                    Outstanding work on your onboarding journey.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {nextMilestones.map((milestone) => (
                  <Link key={milestone.id} href={`/milestone/${milestone.id}`}>
                    <Card className="hover:shadow-sm transition-shadow cursor-pointer">
                      <CardContent className="py-4 flex items-center gap-4">
                        <div className="flex-shrink-0">
                          {milestone.status === "in_progress" ? (
                            <Clock className="h-5 w-5 text-blue-500" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground/40" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">
                            {milestone.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {milestone.completedTasks}/{milestone.totalTasks} subtasks
                          </p>
                        </div>
                        {statusBadge(milestone.status)}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Recent Notes */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Recent Notes</h2>
            {recentNotes.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  <StickyNote className="h-8 w-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">
                    No notes yet. Add notes to milestones and tasks as you go.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {recentNotes.map((note) => (
                  <Card key={note.id}>
                    <CardContent className="py-3">
                      <Badge variant="secondary" className="text-xs mb-1.5">
                        {note.noteType}
                      </Badge>
                      <p className="text-sm line-clamp-3">{note.content}</p>
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {new Date(note.createdAt).toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

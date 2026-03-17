import { requireAuth } from "@/lib/auth";
import { getPlanWithProgress, getAllNotes } from "@/lib/queries";
import { AppShell } from "@/components/app-shell";
import { ProgressRing } from "@/components/progress-ring";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  Handshake,
  TrendingUp,
  StickyNote,
} from "lucide-react";
import { PrintButton } from "@/components/print-button";

const phaseIcons: Record<string, typeof BookOpen> = {
  "days-1-30": BookOpen,
  "days-31-60": Handshake,
  "days-61-90": TrendingUp,
};

export default async function SummaryPage() {
  const session = await requireAuth();
  const plan = await getPlanWithProgress(session.user.id);
  const allNotes = await getAllNotes(session.user.id);

  if (!plan) {
    return (
      <AppShell user={session.user}>
        <div className="text-center py-20 text-muted-foreground">
          No onboarding plan found.
        </div>
      </AppShell>
    );
  }

  const allMilestones = plan.phases.flatMap((p) => p.milestones);
  const completedMilestones = allMilestones.filter(
    (m) => m.status === "completed"
  );
  const inProgressMilestones = allMilestones.filter(
    (m) => m.status === "in_progress"
  );
  const notStartedMilestones = allMilestones.filter(
    (m) => m.status === "not_started"
  );

  const notesByType = allNotes.reduce(
    (acc, note) => {
      const type = note.noteType || "general";
      if (!acc[type]) acc[type] = [];
      acc[type].push(note);
      return acc;
    },
    {} as Record<string, typeof allNotes>
  );

  return (
    <AppShell user={session.user}>
      <div className="max-w-4xl mx-auto space-y-6 print:max-w-none">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Summary</h1>
            <p className="text-muted-foreground mt-1">
              Your onboarding progress at a glance
            </p>
          </div>
          <PrintButton />
        </div>

        {/* Overall */}
        <div className="grid sm:grid-cols-4 gap-4">
          <Card className="sm:col-span-1">
            <CardContent className="flex flex-col items-center justify-center pt-6 pb-6">
              <ProgressRing progress={plan.overallProgress} size={100} />
              <p className="mt-2 text-xs text-muted-foreground text-center">
                Overall Progress
              </p>
            </CardContent>
          </Card>
          <div className="sm:col-span-3 grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-5 text-center">
                <CheckCircle2 className="h-6 w-6 text-emerald-500 mx-auto mb-1" />
                <p className="text-2xl font-bold">{completedMilestones.length}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5 text-center">
                <Clock className="h-6 w-6 text-blue-500 mx-auto mb-1" />
                <p className="text-2xl font-bold">{inProgressMilestones.length}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5 text-center">
                <Circle className="h-6 w-6 text-muted-foreground/40 mx-auto mb-1" />
                <p className="text-2xl font-bold">{notStartedMilestones.length}</p>
                <p className="text-xs text-muted-foreground">Not Started</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Phase Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Progress by Phase</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {plan.phases.map((phase) => {
              const Icon = phaseIcons[phase.key] || BookOpen;
              return (
                <div key={phase.id}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium flex-1">
                      {phase.title}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {phase.progressPercent}%
                    </span>
                  </div>
                  <Progress value={phase.progressPercent} className="h-2" />
                  <div className="mt-1 text-xs text-muted-foreground">
                    {phase.completedTasks}/{phase.totalTasks} tasks &middot;{" "}
                    {phase.milestones.filter((m) => m.status === "completed").length}/
                    {phase.milestones.length} milestones
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Completed Milestones */}
        {completedMilestones.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Completed Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {completedMilestones.map((m) => (
                  <div key={m.id} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                    <span>{m.title}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Open Items */}
        {inProgressMilestones.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Open Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {inProgressMilestones.map((m) => (
                  <div key={m.id} className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
                    <span>
                      {m.title}{" "}
                      <span className="text-muted-foreground">
                        ({m.completedTasks}/{m.totalTasks})
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes Summary */}
        {allNotes.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <StickyNote className="h-4 w-4" /> Notes Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(notesByType).map(([type, typeNotes]) => (
                <div key={type}>
                  <Badge variant="secondary" className="mb-2">
                    {type} ({typeNotes.length})
                  </Badge>
                  <div className="space-y-2">
                    {typeNotes.slice(0, 5).map((note) => (
                      <div
                        key={note.id}
                        className="text-sm bg-muted/50 rounded-lg p-3"
                      >
                        <p className="whitespace-pre-wrap">{note.content}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(note.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                    {typeNotes.length > 5 && (
                      <p className="text-xs text-muted-foreground">
                        +{typeNotes.length - 5} more notes
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}

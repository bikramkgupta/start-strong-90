import { requireAuth } from "@/lib/auth";
import { getMilestoneDetail } from "@/lib/queries";
import { AppShell } from "@/components/app-shell";
import { TaskCheckItem } from "@/components/task-check-item";
import { NoteEditor } from "@/components/note-editor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, StickyNote } from "lucide-react";
import { notFound } from "next/navigation";

function statusBadge(status: string) {
  switch (status) {
    case "completed":
      return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Done</Badge>;
    case "in_progress":
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">In Progress</Badge>;
    default:
      return <Badge variant="secondary">Not Started</Badge>;
  }
}

export default async function MilestonePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireAuth();
  const milestone = await getMilestoneDetail(id);

  if (!milestone) {
    notFound();
  }

  const totalTasks = milestone.tasks.length;
  const completedTasks = milestone.tasks.filter(
    (t) => t.status === "completed"
  ).length;
  const progressPercent =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <AppShell user={session.user}>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <Link href="/plan">
            <Button variant="ghost" size="sm" className="gap-1 -ml-2 mb-2">
              <ArrowLeft className="h-3 w-3" /> Back to Plan
            </Button>
          </Link>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                {milestone.title}
              </h1>
              {milestone.phase && (
                <p className="text-sm text-muted-foreground mt-1">
                  {milestone.phase.title}
                </p>
              )}
            </div>
            {statusBadge(milestone.status)}
          </div>
        </div>

        {/* Progress */}
        <Card>
          <CardContent className="pt-5 pb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                {completedTasks}/{totalTasks} subtasks
              </span>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </CardContent>
        </Card>

        {/* Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Subtasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pt-0">
            {milestone.tasks.map((task) => (
              <TaskCheckItem key={task.id} task={task} />
            ))}
          </CardContent>
        </Card>

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <StickyNote className="h-4 w-4" /> Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <NoteEditor milestoneId={milestone.id} />
            {milestone.notes.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  {milestone.notes.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-lg bg-muted/50 p-3"
                    >
                      <p className="text-sm whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(note.createdAt).toLocaleDateString()} &middot;{" "}
                        {note.noteType}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

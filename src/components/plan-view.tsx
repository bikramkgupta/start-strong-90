"use client";

import { useState } from "react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TaskCheckItem } from "@/components/task-check-item";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookOpen,
  Handshake,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Task {
  id: string;
  title: string;
  status: string;
  sortOrder: number;
  completedAt: Date | null;
}

interface Note {
  id: string;
  content: string;
  noteType: string;
  createdAt: Date;
}

interface Milestone {
  id: string;
  title: string;
  status: string;
  sortOrder: number;
  tasks: Task[];
  notes: Note[];
  totalTasks: number;
  completedTasks: number;
  progressPercent: number;
}

interface Phase {
  id: string;
  key: string;
  title: string;
  milestones: Milestone[];
  totalTasks: number;
  completedTasks: number;
  progressPercent: number;
}

interface Plan {
  phases: Phase[];
  overallProgress: number;
}

const phaseConfig: Record<string, { icon: typeof BookOpen; label: string; shortLabel: string }> = {
  "days-1-30": { icon: BookOpen, label: "Days 1–30", shortLabel: "1–30" },
  "days-31-60": { icon: Handshake, label: "Days 31–60", shortLabel: "31–60" },
  "days-61-90": { icon: TrendingUp, label: "Days 61–90", shortLabel: "61–90" },
};

function statusIcon(status: string) {
  switch (status) {
    case "completed":
      return <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />;
    case "in_progress":
      return <Clock className="h-5 w-5 text-blue-500 flex-shrink-0" />;
    default:
      return <Circle className="h-5 w-5 text-muted-foreground/30 flex-shrink-0" />;
  }
}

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

export function PlanView({ plan }: { plan: Plan }) {
  const [filter, setFilter] = useState<"all" | "in_progress" | "completed">("all");

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button
          variant={filter === "all" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "in_progress" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setFilter("in_progress")}
        >
          In Progress
        </Button>
        <Button
          variant={filter === "completed" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setFilter("completed")}
        >
          Done
        </Button>
      </div>

      <Tabs defaultValue={plan.phases[0]?.key || "days-1-30"}>
        <TabsList className="w-full justify-start">
          {plan.phases.map((phase) => {
            const cfg = phaseConfig[phase.key];
            const Icon = cfg?.icon || BookOpen;
            return (
              <TabsTrigger key={phase.key} value={phase.key} className="gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{cfg?.label || phase.key}</span>
                <span className="sm:hidden">{cfg?.shortLabel || phase.key}</span>
                <span className="text-xs text-muted-foreground ml-1">
                  {phase.progressPercent}%
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {plan.phases.map((phase) => {
          const filteredMilestones = phase.milestones.filter((m) => {
            if (filter === "all") return true;
            if (filter === "completed") return m.status === "completed";
            return m.status === "in_progress" || m.status === "not_started";
          });

          return (
            <TabsContent key={phase.key} value={phase.key} className="mt-4">
              <div className="mb-4">
                <Progress value={phase.progressPercent} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {phase.completedTasks}/{phase.totalTasks} tasks complete
                </p>
              </div>

              {filteredMilestones.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No milestones match the current filter.
                </div>
              ) : (
                <Accordion className="space-y-3">
                  {filteredMilestones.map((milestone) => (
                    <AccordionItem
                      key={milestone.id}
                      value={milestone.id}
                      className="border rounded-lg bg-card px-4"
                    >
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-3 flex-1 text-left">
                          {statusIcon(milestone.status)}
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm">
                              {milestone.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {milestone.completedTasks}/{milestone.totalTasks} subtasks
                            </p>
                          </div>
                          {statusBadge(milestone.status)}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="pb-2 space-y-2">
                          <Progress
                            value={milestone.progressPercent}
                            className="h-1.5 mb-3"
                          />
                          {milestone.tasks.map((task) => (
                            <TaskCheckItem key={task.id} task={task} />
                          ))}
                          <div className="pt-2">
                            <Link href={`/milestone/${milestone.id}`}>
                              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                                Open Milestone <ArrowRight className="h-3 w-3" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}

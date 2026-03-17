"use client";

import { useTransition } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { toggleTaskAction } from "@/app/actions/plan";
import { cn } from "@/lib/utils";

interface TaskCheckItemProps {
  task: {
    id: string;
    title: string;
    status: string;
  };
}

export function TaskCheckItem({ task }: TaskCheckItemProps) {
  const [isPending, startTransition] = useTransition();
  const isCompleted = task.status === "completed";

  function handleToggle() {
    startTransition(async () => {
      await toggleTaskAction(task.id);
    });
  }

  return (
    <label
      className={cn(
        "flex items-start gap-3 p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors",
        isPending && "opacity-50 pointer-events-none"
      )}
    >
      <Checkbox
        checked={isCompleted}
        onCheckedChange={handleToggle}
        className="mt-0.5"
      />
      <span
        className={cn(
          "text-sm leading-relaxed",
          isCompleted && "line-through text-muted-foreground"
        )}
      >
        {task.title}
      </span>
    </label>
  );
}

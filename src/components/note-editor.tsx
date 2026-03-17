"use client";

import { useActionState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { saveNoteAction } from "@/app/actions/plan";
import { useRef } from "react";

interface NoteEditorProps {
  milestoneId?: string;
  taskId?: string;
}

const initialState: { success: boolean; error?: string } = { success: false };

export function NoteEditor({ milestoneId, taskId }: NoteEditorProps) {
  const formRef = useRef<HTMLFormElement>(null);

  async function action(prev: { success: boolean; error?: string }, formData: FormData) {
    const result = await saveNoteAction(prev, formData);
    if (result.success) {
      formRef.current?.reset();
    }
    return result;
  }

  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      {milestoneId && (
        <input type="hidden" name="milestoneId" value={milestoneId} />
      )}
      {taskId && <input type="hidden" name="taskId" value={taskId} />}
      <input type="hidden" name="noteType" value="general" />
      <Textarea
        name="content"
        placeholder="Add a note..."
        rows={3}
        className="resize-none"
        required
      />
      {state.error && (
        <p className="text-xs text-destructive">{state.error}</p>
      )}
      <Button type="submit" size="sm" disabled={isPending}>
        {isPending ? "Saving..." : "Add Note"}
      </Button>
    </form>
  );
}

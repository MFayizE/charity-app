import {
  Phone,
  PhoneOff,
  MessageSquare,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import { scripts } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { Client, Stage } from "@/lib/types";

interface WorkflowPanelProps {
  client: Client;
  stage: Stage;
  callAttempt: number;
  outcome: string;
  onSetStage: (stage: Stage) => void;
  onSetOutcome: (outcome: string) => void;
  onRetryCall: () => void;
  onCompleteTask: () => void;
}

export function WorkflowPanel({
  client,
  stage,
  callAttempt,
  outcome,
  onSetStage,
  onSetOutcome,
  onRetryCall,
  onCompleteTask,
}: WorkflowPanelProps) {
  const handleNoAnswer = () => {
    if (callAttempt < 3) {
      onSetStage("NO_ANSWER_RETRY");
    } else {
      onSetOutcome("Unable to Complete Check-In");
      onSetStage("SUPERVISOR_REVIEW");
    }
  };

  return (
    <Card className="shadow-xl ring-1 ring-black/5 dark:ring-white/10 overflow-hidden h-full flex flex-col">
      {/* IDLE STATE */}
      {stage === "IDLE" && (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6">
          {client.status === "pending" ? (
            <>
              <div className="h-24 w-24 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                <Phone className="w-10 h-10 text-primary animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold tracking-tight">
                  Ready to Check-in
                </h3>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50 my-4 text-left">
                  <h4 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wide mb-1">
                    Script Preview
                  </h4>
                  <p className="text-sm text-blue-900 dark:text-blue-100 leading-relaxed font-medium">
                    &quot;{scripts[0].content.replace("[Agent Name]", "Agent")}
                    &quot;
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                className="rounded-full px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                onClick={() => onSetStage("CONNECTED")}
              >
                Start Call
              </Button>
            </>
          ) : (
            <>
              <div
                className={`h-24 w-24 rounded-full flex items-center justify-center mb-4 ${
                  client.status === "completed"
                    ? "bg-green-100 text-green-600"
                    : client.status === "escalated"
                    ? "bg-red-100 text-red-600"
                    : "bg-neutral-100 text-neutral-600"
                }`}
              >
                {client.status === "completed" ? (
                  <CheckCircle2 className="w-10 h-10" />
                ) : client.status === "escalated" ? (
                  <ShieldAlert className="w-10 h-10" />
                ) : (
                  <CheckCircle2 className="w-10 h-10" />
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold tracking-tight capitalize">
                  {client.status.replace("-", " ")}
                </h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  This task has already been processed. See logs for details.
                </p>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="opacity-50" disabled>
                  Task Closed
                </Button>
                {/* Optional: Allow restarting for demo purposes */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSetStage("CONNECTED")}
                >
                  Re-open (Demo)
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {/* DIALING REMOVED - Skipping directly to CONNECTED per instructions */}
      {stage === "DIALING" && (
        <div className="flex items-center justify-center h-full">
          Connecting...
        </div>
      )}

      {/* CONNECTED / ACTIVE WORKFLOW */}
      {stage === "CONNECTED" && (
        <div className="flex flex-col h-full">
          <div className="p-6 border-b bg-neutral-50/50 dark:bg-neutral-900/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-sm">00:42</span>
              </div>
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                Connected
              </Badge>
            </div>
          </div>

          <div className="flex-1 p-8 flex flex-col justify-start space-y-6">
            {/* SCRIPT DISPLAY */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-100 dark:border-blue-900/50">
              <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wide mb-2">
                Call Script
              </h4>
              <p className="text-lg text-blue-900 dark:text-blue-100 leading-relaxed font-medium">
                &quot;{scripts[0].content.replace("[Agent Name]", "Agent")}
                &quot;
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h3 className="text-2xl font-semibold">Call Outcome?</h3>
              <p className="text-muted-foreground">
                Please select how the call is proceeding.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-24 text-lg font-medium flex flex-col gap-2 hover:border-primary hover:bg-primary/5 transition-all"
                onClick={() => {
                  onSetOutcome("Routine Check-in");
                  setTimeout(onCompleteTask, 100);
                }}
              >
                <MessageSquare className="w-6 h-6 text-primary" />
                Answered
              </Button>

              <Button
                variant="outline"
                className="h-24 text-lg font-medium flex flex-col gap-2 hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                onClick={handleNoAnswer}
              >
                <PhoneOff className="w-6 h-6 text-red-500" />
                No Answer
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* WORKFLOW 4: NO ANSWER RETRY */}
      {stage === "NO_ANSWER_RETRY" && (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6">
          <div className="h-20 w-20 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center text-yellow-600">
            <PhoneOff className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold">
            No Answer (Attempt {callAttempt}/3)
          </h3>
          <p className="text-muted-foreground max-w-sm">
            The client did not answer. Standard procedure requires 3 attempts
            before escalation.
          </p>

          <div className="flex gap-4 pt-4">
            <Button variant="outline" onClick={() => onSetStage("IDLE")}>
              Cancel
            </Button>
            <Button onClick={onRetryCall}>Try Again</Button>
          </div>
        </div>
      )}
      {/* WORKFLOW 4b: SUPERVISOR REVIEW */}
      {stage === "SUPERVISOR_REVIEW" && (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6 bg-red-50/50 dark:bg-red-950/10">
          <div className="h-20 w-20 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center text-red-600">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-red-900 dark:text-red-100">
            Escalation Required
          </h3>
          <p className="text-muted-foreground max-w-sm">
            Three attempts made with no answer. This case must be escalated to a
            supervisor for review.
          </p>

          <div className="flex gap-4 pt-4 border-t w-full justify-center">
            <Button variant="ghost" onClick={() => onSetStage("IDLE")}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onSetOutcome("Unable to Complete Check-In");
                // Trigger Escalation Status update, but DO NOT go to ESCALATION_PRIMARY (texting).
                // Instead, we just complete the task as "Escalated".
                // The Supervisor Dashboard handles the rest.
                setTimeout(onCompleteTask, 100);
              }}
            >
              Confirm Escalation
            </Button>
          </div>
        </div>
      )}

      {/* WORKFLOW 5 & 6: ESCALATION */}
      {/* ESCALATION PRIMARY/SECONDARY REMOVED PER NEW REQUIREMENT (Just Flags) */}
      {/* If stage happens to be ESCALATION_... we redirect to completion or supervisor review ideally, but the logic above prevents entering it.*/}
      {(stage === "ESCALATION_PRIMARY" || stage === "ESCALATION_SECONDARY") && (
        <div className="flex flex-col h-full items-center justify-center">
          <p>Redirecting to Supervisor...</p>
          {/* Fallback if state lingers */}
          <Button onClick={onCompleteTask}>Close</Button>
        </div>
      )}

      {/* COMPLETED */}
      {stage === "COMPLETED" && (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6 bg-green-50/50 dark:bg-green-950/10">
          <div className="h-24 w-24 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-600 animate-in zoom-in duration-300">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-2xl font-bold text-green-800 dark:text-green-100">
            Task Completed Successfully
          </h3>
          <p className="text-muted-foreground">
            The interaction log has been saved and the workflow is closed.
          </p>
          {/* We can reset here if we want, but the parent handles "Return to Dashboard" conceptually by selecting next client or resetting */}
        </div>
      )}
    </Card>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  clients as initialClients,
  updateClientStatus,
  updateClientWorkflowState,
  addLogEntry,
} from "@/lib/data";
import { Stage, LogEntry } from "@/lib/types";
import { Header } from "@/components/dashboard/Header";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ClientProfile } from "@/components/dashboard/ClientProfile";
import { Client } from "@/lib/types";

import { WorkflowPanel } from "@/components/dashboard/WorkflowPanel";
import { AnalyticsDashboard } from "@/components/dashboard/AnalyticsDashboard";

interface AgentWorkspaceProps {
  initialData?: Client[];
}

export function AgentWorkspace({ initialData }: AgentWorkspaceProps) {
  // We use a local state clone of clients to force re-renders,
  // though we also update the "global" clients in data.ts so logs page sees it.
  const dataSet = initialData || initialClients;
  const [clients, setClients] = useState(dataSet);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(
    dataSet[0]?.id || null
  );
  const [activeView, setActiveView] = useState<"queue" | "analytics">("queue");

  const activeClient = clients.find((c) => c.id === selectedClientId);

  // Derived state from active client
  const stage = activeClient?.workflowStage || "IDLE";
  const callAttempt = activeClient?.callAttempts || 1;
  const outcome = activeClient?.tempOutcome || "";
  const note = activeClient?.tempNote || "";

  const updateActiveClient = (updates: Partial<(typeof clients)[0]>) => {
    if (!activeClient) return;

    // Update local state
    setClients((prev) =>
      prev.map((c) => (c.id === activeClient.id ? { ...c, ...updates } : c))
    );

    // Update global state (pseudo-persistence)
    updateClientWorkflowState(activeClient.id, updates);
  };

  const resetWorkflow = () => {
    updateActiveClient({
      workflowStage: "IDLE",
      callAttempts: 1,
      tempOutcome: "",
      tempNote: "",
    });
  };

  const startCall = () => {
    updateActiveClient({ workflowStage: "DIALING" });
    // Simulate connection time
    setTimeout(() => {
      // Need to check if we are still on the same client and stage to avoid race conditions
      // For simplicity in this mock, we'll just assume yes or it will update the client object
      // A robust app would use refs or IDs here.
      setClients((prev) =>
        prev.map((c) => {
          if (c.id === selectedClientId && c.workflowStage === "DIALING") {
            // Trigger global update inside here strictly speaking is a side effect,
            // but for this simple app it works to keep them in sync.
            updateClientWorkflowState(c.id, { workflowStage: "CONNECTED" });
            return { ...c, workflowStage: "CONNECTED" };
          }
          return c;
        })
      );
    }, 1500);
  };

  const retryCall = () => {
    updateActiveClient({ callAttempts: callAttempt + 1 });
    startCall();
  };

  const handleSetStage = (newStage: Stage) =>
    updateActiveClient({ workflowStage: newStage });
  const handleSetOutcome = (newOutcome: string) =>
    updateActiveClient({ tempOutcome: newOutcome });
  const handleSetNote = (newNote: string) =>
    updateActiveClient({ tempNote: newNote });

  const completeTask = () => {
    if (!activeClient) return;

    const newStatus =
      outcome === "Unable to Complete Check-In"
        ? "escalated"
        : outcome === "Unwell"
        ? "issue-reported"
        : "completed";

    const timestamp = new Date().toISOString();

    let logAction = "Check-in Workflow";
    let logNote = note;

    // Specific logging for escalation workflows (Requirement 5 & 6)
    if (stage === "ESCALATION_PRIMARY") {
      logAction = `Emergency Notification`;
      logNote = `Text sent to Primary Contact: ${activeClient.primaryEmergencyContact.name}. ${note}`;
    } else if (stage === "ESCALATION_SECONDARY") {
      logAction = `Emergency Notification`;
      logNote = `Primary unavailable. Text sent to Secondary Contact: ${activeClient.secondaryEmergencyContact?.name}. ${note}`;
    }

    // Create Log Entry
    const newLog: LogEntry = {
      id: `l-${Date.now()}`,
      clientId: activeClient.id,
      clientName: activeClient.name,
      timestamp,
      action: logAction,
      outcome: outcome || "Success",
      workflow: stage.includes("ESCALATION") ? "Escalation" : "Routine",
      notes: logNote,
    };

    // Update Global Data (for Logs Page)
    addLogEntry(newLog);
    updateClientStatus(
      activeClient.id,
      newStatus,
      newStatus === "completed" ? timestamp.split("T")[0] : undefined
    );

    // Update Local State (for UI)
    updateActiveClient({
      status: newStatus,
      lastCheckIn:
        newStatus === "completed"
          ? timestamp.split("T")[0]
          : activeClient.lastCheckIn,
      workflowStage: "COMPLETED",
    });
  };

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        clients={clients}
        selectedClientId={selectedClientId}
        onClientSelect={(id) => {
          setSelectedClientId(id);
          setActiveView("queue"); // Switch back to queue if client selected
        }}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <Header activeClientId={selectedClientId || undefined} />

        {/* Workspace */}
        <div className="flex-1 p-8 overflow-y-auto bg-neutral-50 dark:bg-black">
          {activeView === "analytics" ? (
            <div className="max-w-5xl mx-auto h-full">
              <h2 className="text-2xl font-bold mb-6">Agent Analytics</h2>
              <AnalyticsDashboard />
            </div>
          ) : activeClient ? (
            <div className="max-w-5xl mx-auto grid grid-cols-12 gap-6">
              {/* Left Column: Client Profile */}
              <div className="col-span-12 lg:col-span-4 space-y-4">
                <ClientProfile client={activeClient} />
              </div>

              {/* Right Column: Workflow Action Information */}
              <div className="col-span-12 lg:col-span-8">
                <WorkflowPanel
                  client={activeClient}
                  stage={stage}
                  callAttempt={callAttempt}
                  outcome={outcome}
                  note={note}
                  onStartCall={startCall}
                  onSetStage={handleSetStage}
                  onSetOutcome={handleSetOutcome}
                  onSetNote={handleSetNote}
                  onRetryCall={retryCall}
                  onCompleteTask={completeTask}
                />
                {stage === "COMPLETED" && (
                  <div className="mt-4 flex justify-center">
                    <Button variant="outline" onClick={resetWorkflow}>
                      Return to Dashboard
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">Select a client to begin.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

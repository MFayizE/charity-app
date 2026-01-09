"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  clients,
  updateClientStatus,
  addLogEntry,
  updateClientWorkflowState,
} from "@/lib/data";
import { LogEntry } from "@/lib/types";

export function SupervisorWorkspace() {
  // Filter for escalated clients only
  // We use a simple forceUpdate via state to refresh when data changes
  const [refreshKey, setRefreshKey] = useState(0);
  const escalatedClients = clients.filter((c) => c.status === "escalated");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState("");

  const activeClient = escalatedClients.find((c) => c.id === selectedClientId);

  const handleResolve = (action: string) => {
    if (!activeClient) return;

    const timestamp = new Date().toISOString();

    // Log the supervisor action
    const newLog: LogEntry = {
      id: `l-${Date.now()}`,
      clientId: activeClient.id,
      clientName: activeClient.name,
      timestamp,
      action: "Supervisor Resolution",
      outcome: action,
      workflow: "Escalation Review",
      notes: resolutionNote || action,
    };

    addLogEntry(newLog);

    // Update client Status
    // If "No response", maybe it stays escalated or separate status?
    // For now assuming resolution completes the ticket or marks it processed.
    const newStatus =
      action === "No Response" ? "unreachable" : "issue-reported";

    updateClientStatus(activeClient.id, newStatus);
    updateClientWorkflowState(activeClient.id, {
      workflowStage: "COMPLETED",
    });

    setSelectedClientId(null);
    setResolutionNote("");
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto" key={refreshKey}>
      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
        {/* List of Escalated Cases */}
        <div className="col-span-12 md:col-span-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-4 tracking-wider">
            Escalated Cases ({escalatedClients.length})
          </h2>
          <div className="space-y-3">
            {escalatedClients.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No active escalations.
              </p>
            )}
            {escalatedClients.map((client) => (
              <Card
                key={client.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedClientId === client.id
                    ? "ring-2 ring-red-500 bg-red-50 dark:bg-red-900/10"
                    : ""
                }`}
                onClick={() => setSelectedClientId(client.id)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold">{client.name}</span>
                    <Badge variant="destructive" className="text-[10px]">
                      Urgent
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Missed Calls: {client.callAttempts || 3}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Detail View */}
        <div className="col-span-12 md:col-span-8">
          {activeClient ? (
            <Card className="h-full border-red-200 dark:border-red-900/50 shadow-lg">
              <CardHeader className="bg-red-50/50 dark:bg-red-950/20 border-b border-red-100 dark:border-red-900/50">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-4 border-white">
                    <AvatarFallback className="text-xl bg-red-100 text-red-700">
                      {activeClient.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-2xl">
                      {activeClient.name}
                    </CardTitle>
                    <CardDescription>
                      Escalated due to No Answer (
                      {activeClient.callAttempts || 3} attempts)
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                {/* Emergency Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900 border">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">Primary Contact</Badge>
                    </div>
                    <p className="font-bold text-lg">
                      {activeClient.primaryEmergencyContact.name}
                    </p>
                    <p className="text-muted-foreground">
                      {activeClient.primaryEmergencyContact.relation}
                    </p>
                    <p className="font-mono text-lg font-medium text-primary mt-2">
                      {activeClient.primaryEmergencyContact.phone}
                    </p>
                  </div>

                  {activeClient.secondaryEmergencyContact && (
                    <div className="space-y-2 p-4 rounded-lg bg-neutral-50 dark:bg-neutral-900 border">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">Secondary Contact</Badge>
                      </div>
                      <p className="font-bold text-lg">
                        {activeClient.secondaryEmergencyContact.name}
                      </p>
                      <p className="text-muted-foreground">
                        {activeClient.secondaryEmergencyContact.relation}
                      </p>
                      <p className="font-mono text-lg font-medium text-primary mt-2">
                        {activeClient.secondaryEmergencyContact.phone}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-semibold text-sm uppercase text-muted-foreground">
                    Supervisor Action Required
                  </h3>

                  <div className="space-y-2">
                    <Label>Resolution Notes (Factual & Non-Medical)</Label>
                    <Textarea
                      placeholder="e.g., Call unanswered. Emergency contact notified."
                      value={resolutionNote}
                      onChange={(e) => setResolutionNote(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <Button
                      variant="default"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() =>
                        handleResolve("Emergency Contact Notified")
                      }
                    >
                      Contact Notified
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => handleResolve("Voicemail Left")}
                    >
                      Voicemail Left
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleResolve("No Response")}
                    >
                      No Response
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full flex items-center justify-center border-2 border-dashed rounded-xl text-muted-foreground bg-neutral-50/50">
              Select a case to review
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

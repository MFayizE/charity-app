"use client";

import { AgentWorkspace } from "@/components/dashboard/AgentWorkspace";
import { clients } from "@/lib/data";

export default function Dashboard() {
  const myClients = clients.filter((c) => c.assignedAgent === "agent-1");
  return <AgentWorkspace initialData={myClients} />;
}

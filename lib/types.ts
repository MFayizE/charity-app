export interface Contact {
  name: string;
  phone: string;
  relation: string;
}

export interface Client {
  id: string;
  name: string;
  age: number;
  phone: string;
  address: string;
  status:
    | "pending"
    | "completed"
    | "unreachable"
    | "escalated"
    | "issue-reported";
  lastCheckIn?: string;
  notes?: string;
  primaryEmergencyContact: Contact;
  secondaryEmergencyContact?: Contact;
  conditions?: string[];
  assignedAgent?: string;
  assignedSupervisor?: string;
  // Session State
  workflowStage?: Stage;
  callAttempts?: number;
  tempOutcome?: string;
  tempNote?: string;
}

export interface Script {
  id: string;
  name: string;
  content: string;
}

export interface LogEntry {
  id: string;
  clientId: string;
  clientName: string;
  timestamp: string;
  action: string;
  outcome: string;
  notes?: string;
  workflow: string;
  duration?: number;
}

export type Stage =
  | "IDLE"
  | "DIALING"
  | "CONNECTED"
  | "NOTE_SELECTION"
  | "NO_ANSWER_RETRY"
  | "SUPERVISOR_REVIEW"
  | "ESCALATION_PRIMARY"
  | "ESCALATION_SECONDARY"
  | "COMPLETED";

export interface PerformanceMetric {
  id: string;
  name: string;
  role: "agent" | "supervisor";
  avgDuration: number; // in seconds
  callsCompleted: number;
  escalationRate: number; // percentage
  rating: "High" | "Average" | "Low";
  status: "Active" | "Offline";
}

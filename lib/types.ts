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
  // Session State
  workflowStage?: Stage;
  callAttempts?: number;
  tempOutcome?: string;
  tempNote?: string;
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

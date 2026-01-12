import { Client, LogEntry, Script, PerformanceMetric } from "./types";

export let clients: Client[] = [
  {
    id: "1",
    name: "Eleanor Rigby",
    age: 78,
    phone: "(555) 123-4567",
    address: "42 Wallaby Way, Sydney",
    status: "pending",
    lastCheckIn: "2024-01-08",
    primaryEmergencyContact: {
      name: "Father McKenzie",
      phone: "(555) 999-0001",
      relation: "Friend",
    },
    conditions: ["Hypertension", "Arthritis"],
    assignedAgent: "agent-1",
  },
  {
    id: "2",
    name: "Arthur Dent",
    age: 42,
    phone: "(555) 424-2424",
    address: "155 Country Lane, Cottington",
    status: "pending",
    primaryEmergencyContact: {
      name: "Ford Prefect",
      phone: "(555) 777-6666",
      relation: "Friend",
    },
    secondaryEmergencyContact: {
      name: "Zaphod Beeblebrox",
      phone: "(555) 111-2222",
      relation: "Cousin",
    },
    conditions: ["Anxiety"],
    assignedAgent: "agent-1",
  },
  {
    id: "3",
    name: "Martha Wayne",
    age: 81,
    phone: "(555) 333-9999",
    address: "1007 Mountain Drive, Gotham",
    status: "completed",
    lastCheckIn: "2024-01-09",
    primaryEmergencyContact: {
      name: "Alfred Pennyworth",
      phone: "(555) 001-2345",
      relation: "Caregiver",
    },
    assignedAgent: "agent-1",
  },
  {
    id: "4",
    name: "John Doe",
    age: 65,
    phone: "(555) 000-0000",
    address: "123 Main St, Springfield",
    status: "unreachable",
    primaryEmergencyContact: {
      name: "Jane Doe",
      phone: "(555) 000-0001",
      relation: "Wife",
    },
    assignedAgent: "agent-2",
  },
  {
    id: "5",
    name: "Thomas Anderson",
    age: 35,
    phone: "(555) 101-0101",
    address: "303 Hacking Dr, Mega City",
    status: "completed",
    lastCheckIn: "2024-01-07", // Older date
    primaryEmergencyContact: {
      name: "Trinity",
      phone: "(555) 999-9999",
      relation: "Partner",
    },
    assignedAgent: "agent-1",
  },
  {
    id: "6",
    name: "Bilbo Baggins",
    age: 111,
    phone: "(555) 000-1111",
    address: "1 Bagshot Row, Hobbiton",
    status: "pending",
    primaryEmergencyContact: {
      name: "Frodo Baggins",
      phone: "(555) 000-2222",
      relation: "Nephew",
    },
    assignedAgent: "agent-2",
  },
  {
    id: "7",
    name: "Harry Potter",
    age: 12,
    phone: "(555) 394-0000",
    address: "4 Privet Drive, Surrey",
    status: "escalated",
    primaryEmergencyContact: {
      name: "Sirius Black",
      phone: "(555) 394-0001",
      relation: "Godfather",
    },
    assignedAgent: "agent-1",
    assignedSupervisor: "supervisor-1",
    workflowStage: "SUPERVISOR_REVIEW",
    callAttempts: 3,
  },
];

export const scripts: Script[] = [
  {
    id: "s-1",
    name: "Standard Check-in",
    content:
      "Hi, this is [Agent Name] from CareConnect. I'm just calling to check in on you today. How are you feeling? Do you have enough medication and food for the day?",
  },
  {
    id: "s-2",
    name: "Weekend Check-in",
    content:
      "Good morning! Just doing our specific weekend check-in. Any plans for family visits today?",
  },
];

export let mockLogs: LogEntry[] = [
  {
    id: "l-1",
    clientId: "3",
    clientName: "Martha Wayne",
    timestamp: "2024-01-09T09:15:00",
    action: "Daily Check-in",
    outcome: "Success",
    workflow: "Routine",
    notes: "Client was in good spirits.",
  },
  {
    id: "l-2",
    clientId: "4",
    clientName: "John Doe",
    timestamp: "2024-01-09T08:30:00",
    action: "Daily Check-in",
    outcome: "Escalated",
    workflow: "No Answer - Escalation",
    notes: "Primary contact notified.",
  },
];

export function updateClientStatus(
  id: string,
  status: Client["status"],
  lastCheckIn?: string
) {
  clients = clients.map((c) =>
    c.id === id ? { ...c, status, ...(lastCheckIn ? { lastCheckIn } : {}) } : c
  );
}

export function updateClientWorkflowState(
  id: string,
  updates: Partial<Client>
) {
  clients = clients.map((c) => (c.id === id ? { ...c, ...updates } : c));
}

export function addClient(client: Client) {
  clients = [...clients, client];
}

export function addLogEntry(entry: LogEntry) {
  mockLogs = [entry, ...mockLogs];
}

export const mockPerformanceMetrics: PerformanceMetric[] = [
  {
    id: "agent-1",
    name: "Agent Smith",
    role: "agent",
    avgDuration: 45,
    callsCompleted: 120,
    escalationRate: 2,
    rating: "High",
    status: "Active",
  },
  {
    id: "agent-2",
    name: "Agent Jones",
    role: "agent",
    avgDuration: 180,
    callsCompleted: 40,
    escalationRate: 15,
    rating: "Low",
    status: "Active",
  },
  {
    id: "agent-3",
    name: "Agent Brown",
    role: "agent",
    avgDuration: 75,
    callsCompleted: 85,
    escalationRate: 5,
    rating: "Average",
    status: "Offline",
  },
  {
    id: "sup-1",
    name: "Supervisor Sarah",
    role: "supervisor",
    avgDuration: 300,
    callsCompleted: 15,
    escalationRate: 0,
    rating: "High",
    status: "Active",
  },
  {
    id: "sup-2",
    name: "Supervisor Mike",
    role: "supervisor",
    avgDuration: 450,
    callsCompleted: 10,
    escalationRate: 0,
    rating: "Average",
    status: "Offline",
  },
];

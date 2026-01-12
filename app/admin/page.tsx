"use client";

import { useState } from "react";
import {
  Users,
  FileText,
  BarChart3,
  List,
  Plus,
  ArrowLeft,
  Settings,
  UserCircle,
  ShieldAlert,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  clients as globalClients,
  scripts as globalScripts,
  mockPerformanceMetrics,
  addClient,
} from "@/lib/data";
import { ActivityLog } from "@/components/dashboard/ActivityLog";
import { AnalyticsDashboard } from "@/components/dashboard/AnalyticsDashboard";
import Link from "next/link";
import { Client, Script } from "@/lib/types";

export default function AdminPage() {
  const [clients, setClients] = useState<Client[]>(globalClients);
  const [scripts, setScripts] = useState<Script[]>(globalScripts);

  // Script Editing State
  const [editingScript, setEditingScript] = useState<Script | null>(null);
  const [scriptContent, setScriptContent] = useState("");

  // Client Assign State
  const [assignClientId, setAssignClientId] = useState<string | null>(null);
  const [assignRole, setAssignRole] = useState<"agent" | "supervisor">("agent");
  const [assignTarget, setAssignTarget] = useState("");

  // Add Client State
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [newClient, setNewClient] = useState({
    name: "",
    age: "",
    phone: "",
    address: "",
    conditionString: "",
    ecName: "",
    ecPhone: "",
    ecRelation: "",
  });

  const handleCreateClient = () => {
    if (!newClient.name || !newClient.phone) return; // Basic validation
    const freshClient: Client = {
      id: `c-${Date.now()}`,
      name: newClient.name,
      age: parseInt(newClient.age) || 60,
      phone: newClient.phone,
      address: newClient.address,
      status: "pending",
      conditions: newClient.conditionString
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      primaryEmergencyContact: {
        name: newClient.ecName,
        phone: newClient.ecPhone,
        relation: newClient.ecRelation,
      },
    };
    addClient(freshClient);
    setClients((prev) => [...prev, freshClient]);
    setIsAddClientOpen(false);
    setNewClient({
      name: "",
      age: "",
      phone: "",
      address: "",
      conditionString: "",
      ecName: "",
      ecPhone: "",
      ecRelation: "",
    });
  };

  const handleUpdateScript = () => {
    if (editingScript) {
      const exists = scripts.find((s) => s.id === editingScript.id);
      if (exists) {
        setScripts((prev) =>
          prev.map((s) =>
            s.id === editingScript.id ? { ...s, content: scriptContent } : s
          )
        );
      } else {
        // Create new
        setScripts((prev) => [
          ...prev,
          { ...editingScript, content: scriptContent },
        ]);
      }
      setEditingScript(null);
    }
  };

  const handleCreateScript = () => {
    const newScript = {
      id: `s-${Date.now()}`,
      name: "New Script Draft",
      content: "Hello, this is [Agent Name]...",
    };
    setEditingScript(newScript);
    setScriptContent(newScript.content);
  };

  const handleAssignClient = () => {
    if (assignClientId && assignTarget) {
      setClients((prev) =>
        prev.map((c) => {
          if (c.id === assignClientId) {
            if (assignRole === "agent")
              return { ...c, assignedAgent: assignTarget };
            if (assignRole === "supervisor")
              return { ...c, assignedSupervisor: assignTarget };
          }
          return c;
        })
      );
      setAssignClientId(null);
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100 overflow-hidden flex-col">
      {/* Admin Header */}
      <header className="h-16 border-b flex items-center px-8 bg-neutral-900 text-white z-10 gap-4 justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button
              variant="ghost"
              size="icon"
              className="text-neutral-400 hover:text-white hover:bg-neutral-800"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-neutral-400" />
            <h1 className="text-lg font-bold">Admin Console</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="text-neutral-400 border-neutral-700"
          >
            System Admin
          </Badge>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:text-white"
              >
                <UserCircle className="w-4 h-4" />
                Switch Role
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <Link href="/">
                <DropdownMenuItem>Agent View</DropdownMenuItem>
              </Link>
              <Link href="/supervisor">
                <DropdownMenuItem>Supervisor View</DropdownMenuItem>
              </Link>
              <Link href="/admin">
                <DropdownMenuItem>Admin View</DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex-1 overflow-hidden p-6">
        <Tabs defaultValue="clients" className="h-full flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <TabsList className="bg-white dark:bg-neutral-900 border">
              <TabsTrigger value="clients" className="gap-2">
                <Users className="w-4 h-4" />
                Waitlist & Clients
              </TabsTrigger>
              <TabsTrigger value="scripts" className="gap-2">
                <FileText className="w-4 h-4" />
                Scripts
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="activity" className="gap-2">
                <List className="w-4 h-4" />
                Global Activity
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden border rounded-lg bg-white dark:bg-neutral-900 shadow-sm relative">
            {/* CLIENT MANAGEMENT TAB */}
            <TabsContent
              value="clients"
              className="h-full m-0 p-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Client Management</h2>
                <Button onClick={() => setIsAddClientOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Client
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned Agent</TableHead>
                    <TableHead>Assigned Supervisor</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">
                        {client.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{client.status}</Badge>
                      </TableCell>
                      <TableCell>
                        {client.assignedAgent ? (
                          <div className="flex items-center gap-1">
                            <UserCircle className="w-3 h-3 text-muted-foreground" />
                            {mockPerformanceMetrics.find(
                              (m) => m.id === client.assignedAgent
                            )?.name || client.assignedAgent}
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-xs italic">
                            Unassigned
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {client.assignedSupervisor ? (
                          <div className="flex items-center gap-1">
                            <ShieldAlert className="w-3 h-3 text-muted-foreground" />
                            {mockPerformanceMetrics.find(
                              (m) => m.id === client.assignedSupervisor
                            )?.name || client.assignedSupervisor}
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-xs italic">
                            Unassigned
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setAssignClientId(client.id)}
                        >
                          Assign
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* ASSIGN OVERLAY */}
              {assignClientId && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
                  <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-xl w-full max-w-md border">
                    <h3 className="text-lg font-bold mb-4">
                      Assign{" "}
                      {clients.find((c) => c.id === assignClientId)?.name}
                    </h3>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Role</label>
                        <Select
                          value={assignRole}
                          onValueChange={(v: "agent" | "supervisor") => {
                            setAssignRole(v);
                            setAssignTarget(""); // Reset target when role changes
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="agent">Agent</SelectItem>
                            <SelectItem value="supervisor">
                              Supervisor
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Target Staff
                        </label>
                        <Select
                          value={assignTarget}
                          onValueChange={setAssignTarget}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select staff member" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockPerformanceMetrics
                              .filter((m) => m.role === assignRole)
                              .map((staff) => (
                                <SelectItem key={staff.id} value={staff.id}>
                                  {staff.name} ({staff.status})
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-2 justify-end mt-4">
                        <Button
                          variant="ghost"
                          onClick={() => setAssignClientId(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleAssignClient}
                          disabled={!assignTarget}
                        >
                          Confirm Assignment
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ADD CLIENT OVERLAY */}
              {isAddClientOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
                  <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-xl w-full max-w-lg border max-h-[90vh] overflow-y-auto">
                    <h3 className="text-lg font-bold mb-4">Add New Client</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-semibold uppercase">
                            Full Name
                          </label>
                          <Input
                            value={newClient.name}
                            onChange={(e) =>
                              setNewClient({
                                ...newClient,
                                name: e.target.value,
                              })
                            }
                            placeholder="e.g. Jane Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-semibold uppercase">
                            Age
                          </label>
                          <Input
                            value={newClient.age}
                            onChange={(e) =>
                              setNewClient({
                                ...newClient,
                                age: e.target.value,
                              })
                            }
                            placeholder="e.g. 64"
                            type="number"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase">
                          Phone Number
                        </label>
                        <Input
                          value={newClient.phone}
                          onChange={(e) =>
                            setNewClient({
                              ...newClient,
                              phone: e.target.value,
                            })
                          }
                          placeholder="(555) ..."
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase">
                          Address
                        </label>
                        <Input
                          value={newClient.address}
                          onChange={(e) =>
                            setNewClient({
                              ...newClient,
                              address: e.target.value,
                            })
                          }
                          placeholder="Full address"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase">
                          Conditions (comma separated)
                        </label>
                        <Input
                          value={newClient.conditionString}
                          onChange={(e) =>
                            setNewClient({
                              ...newClient,
                              conditionString: e.target.value,
                            })
                          }
                          placeholder="e.g. Diabetes, Hypertension"
                        />
                      </div>

                      <div className="border-t pt-4 mt-4">
                        <h4 className="text-sm font-bold mb-2">
                          Emergency Contact
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase">
                              Name
                            </label>
                            <Input
                              value={newClient.ecName}
                              onChange={(e) =>
                                setNewClient({
                                  ...newClient,
                                  ecName: e.target.value,
                                })
                              }
                              placeholder="Contact Name"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase">
                              Relation
                            </label>
                            <Input
                              value={newClient.ecRelation}
                              onChange={(e) =>
                                setNewClient({
                                  ...newClient,
                                  ecRelation: e.target.value,
                                })
                              }
                              placeholder="e.g. Son"
                            />
                          </div>
                        </div>
                        <div className="space-y-2 mt-2">
                          <label className="text-xs font-semibold uppercase">
                            Phone
                          </label>
                          <Input
                            value={newClient.ecPhone}
                            onChange={(e) =>
                              setNewClient({
                                ...newClient,
                                ecPhone: e.target.value,
                              })
                            }
                            placeholder="Contact Phone"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end mt-6">
                        <Button
                          variant="ghost"
                          onClick={() => setIsAddClientOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button onClick={handleCreateClient}>
                          Create Client
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* SCRIPT MANAGEMENT TAB */}
            <TabsContent
              value="scripts"
              className="h-full m-0 p-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Script Management</h2>
                <Button variant="outline" onClick={handleCreateScript}>
                  <Plus className="w-4 h-4 mr-2" /> New Script
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {scripts.map((script) => (
                    <div
                      key={script.id}
                      onClick={() => {
                        setEditingScript(script);
                        setScriptContent(script.content);
                      }}
                      className={`p-4 border rounded-lg cursor-pointer hover:bg-neutral-50 transition-colors ${
                        editingScript?.id === script.id
                          ? "ring-2 ring-primary border-transparent"
                          : ""
                      }`}
                    >
                      <h3 className="font-bold">{script.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {script.content}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="bg-neutral-50 dark:bg-neutral-800 p-6 rounded-lg border h-full">
                  {editingScript ? (
                    <div className="space-y-4 h-full flex flex-col">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold">
                          Editing: {editingScript.name}
                        </h3>
                        <Badge>Active</Badge>
                      </div>
                      <Textarea
                        className="flex-1 min-h-[300px]"
                        value={scriptContent}
                        onChange={(e) => setScriptContent(e.target.value)}
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          onClick={() => setEditingScript(null)}
                        >
                          Cancel
                        </Button>
                        <Button onClick={handleUpdateScript}>
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground">
                      Select a script to edit
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* ANALYTICS TAB (ADMIN VIEW) */}
            <TabsContent
              value="analytics"
              className="h-full m-0 p-6 overflow-hidden bg-neutral-50/50 dark:bg-neutral-900/50"
            >
              <div className="h-full overflow-y-auto">
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-2">
                    System Analytics by Role
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Viewing performance metrics for all agents and supervisors.
                  </p>
                </div>
                {/* Reusing the dashboard but in a "Full" mode */}
                <AnalyticsDashboard />

                {/* Mock Additional Admin Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <div className="p-6 bg-white dark:bg-neutral-800 rounded-xl border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Script Adherence
                    </h3>
                    <div className="text-2xl font-bold">94%</div>
                    <div className="text-xs text-green-500 mt-1">
                      +2% vs last week
                    </div>
                  </div>
                  <div className="p-6 bg-white dark:bg-neutral-800 rounded-xl border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Avg Call Duration
                    </h3>
                    <div className="text-2xl font-bold">2m 45s</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Target: 3m 00s
                    </div>
                  </div>
                  <div className="p-6 bg-white dark:bg-neutral-800 rounded-xl border shadow-sm">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Agent Performance
                    </h3>
                    <div className="text-2xl font-bold">High</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Based on feedback
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* ACTIVITY LOG TAB */}
            <TabsContent
              value="activity"
              className="h-full m-0 p-6 overflow-hidden bg-white dark:bg-neutral-900"
            >
              <ActivityLog />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

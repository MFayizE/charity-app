"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { clients, mockPerformanceMetrics } from "@/lib/data";
import {
  Users,
  Phone,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Trophy,
  Activity,
  TrendingUp,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

// Mock historical data since session logs are sparse
const activityData = [
  { name: "Mon", calls: 45, success: 40, escalated: 2 },
  { name: "Tue", calls: 52, success: 48, escalated: 4 },
  { name: "Wed", calls: 48, success: 45, escalated: 3 },
  { name: "Thu", calls: 60, success: 55, escalated: 5 },
  { name: "Fri", calls: 55, success: 50, escalated: 1 },
  { name: "Sat", calls: 30, success: 28, escalated: 0 },
  { name: "Sun", calls: 25, success: 25, escalated: 0 },
];

const outcomeData = [
  { name: "Routine Check-in", value: 65, color: "#22c55e" }, // green-500
  { name: "No Answer", value: 15, color: "#eab308" }, // yellow-500
  { name: "Escalated", value: 10, color: "#ef4444" }, // red-500
  { name: "Unwell", value: 5, color: "#f97316" }, // orange-500
  { name: "Other", value: 5, color: "#64748b" }, // slate-500
];

export function AnalyticsDashboard() {
  // Real-time stats from current session/mock data
  const totalClients = clients.length;
  const completed = clients.filter(
    (c) => c.status === "completed" || c.status === "issue-reported"
  ).length;
  const escalated = clients.filter((c) => c.status === "escalated").length;
  const pending = totalClients - completed - escalated;

  const agents = mockPerformanceMetrics.filter((m) => m.role === "agent");
  const supervisors = mockPerformanceMetrics.filter(
    (m) => m.role === "supervisor"
  );

  const avgAgentDuration = Math.round(
    agents.reduce((acc, curr) => acc + curr.avgDuration, 0) / agents.length || 0
  );
  const totalAgentCalls = agents.reduce(
    (acc, curr) => acc + curr.callsCompleted,
    0
  );
  const topAgent = agents.reduce(
    (prev, current) =>
      prev.callsCompleted > current.callsCompleted ? prev : current,
    agents[0]
  );
  const activeAgents = agents.filter((a) => a.status === "Active").length;

  const totalSupEscalations = supervisors.reduce(
    (acc, curr) => acc + curr.callsCompleted,
    0
  );
  const avgSupResolution = Math.round(
    supervisors.reduce((acc, curr) => acc + curr.avgDuration, 0) /
      supervisors.length || 0
  );
  const activeSupervisors = supervisors.filter(
    (s) => s.status === "Active"
  ).length;

  return (
    <div className="p-1">
      <Tabs defaultValue="overview" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">
            Analytics Dashboard
          </h2>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="staff">Staff Performance</TabsTrigger>
            <TabsTrigger value="supervisor">Supervisor Analytics</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Clients
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalClients}</div>
                <p className="text-xs text-muted-foreground">
                  +2 from last week
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Calls Completed
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completed}</div>
                <p className="text-xs text-muted-foreground">
                  Session progress
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Escalations
                </CardTitle>
                <ShieldAlert className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{escalated}</div>
                <p className="text-xs text-muted-foreground">
                  Requires attention
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Pending Calls
                </CardTitle>
                <Phone className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pending}</div>
                <p className="text-xs text-muted-foreground">To do</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Weekly Activity</CardTitle>
                <CardDescription>
                  Call volume and success rates over the last 7 days.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value}`}
                    />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Legend />
                    <Bar
                      dataKey="calls"
                      fill="#adfa1d"
                      radius={[4, 4, 0, 0]}
                      name="Total Calls"
                      className="fill-primary"
                    />
                    <Bar
                      dataKey="success"
                      fill="#22c55e"
                      radius={[4, 4, 0, 0]}
                      name="Successful"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Outcome Distribution</CardTitle>
                <CardDescription>
                  Breakdown of call outcomes for the month.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={outcomeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {outcomeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend
                      layout="vertical"
                      align="right"
                      verticalAlign="middle"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="h-[350px] flex flex-col">
            <CardHeader>
              <CardTitle>Escalation Trends</CardTitle>
              <CardDescription>
                Daily number of escalated cases requiring supervisor
                intervention.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="name"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="escalated"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staff" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Avg Call Duration
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{avgAgentDuration}s</div>
                <p className="text-xs text-muted-foreground">Team Average</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Calls Handled
                </CardTitle>
                <Phone className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalAgentCalls}</div>
                <p className="text-xs text-muted-foreground">Cumulative</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Top Performer
                </CardTitle>
                <Trophy className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{topAgent?.name}</div>
                <p className="text-xs text-muted-foreground">
                  Most Calls Completed
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Agents
                </CardTitle>
                <Activity className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeAgents}</div>
                <p className="text-xs text-muted-foreground">Online now</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Call Volume by Agent</CardTitle>
                <CardDescription>
                  Number of calls completed per agent.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={agents}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Bar
                      dataKey="callsCompleted"
                      fill="#3b82f6"
                      radius={[4, 4, 0, 0]}
                      name="Calls"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Avg Duration by Agent</CardTitle>
                <CardDescription>
                  Average handle time (seconds).
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={agents}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Bar
                      dataKey="avgDuration"
                      fill="#f59e0b"
                      radius={[4, 4, 0, 0]}
                      name="Duration (s)"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Agent Performance Metrics</CardTitle>
              <CardDescription>
                Detailed breakup of call durations, volumes and ratings.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agent Name</TableHead>
                    <TableHead>Calls Completed</TableHead>
                    <TableHead>Avg Duration</TableHead>
                    <TableHead>Escalation Rate</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPerformanceMetrics
                    .filter((m) => m.role === "agent")
                    .map((agent) => (
                      <TableRow key={agent.id}>
                        <TableCell className="font-medium">
                          {agent.name}
                        </TableCell>
                        <TableCell>{agent.callsCompleted}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span>{agent.avgDuration}s</span>
                            {agent.avgDuration > 120 ? (
                              <Badge
                                variant="outline"
                                className="text-yellow-600 border-yellow-200 bg-yellow-50"
                              >
                                Long Duration
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="text-green-600 border-green-200 bg-green-50"
                              >
                                Efficient
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{agent.escalationRate}%</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              agent.status === "Active"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {agent.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              agent.rating === "High"
                                ? "default"
                                : agent.rating === "Low"
                                ? "destructive"
                                : "secondary"
                            }
                          >
                            {agent.rating} Performance
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="supervisor" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Escalations Managed
                </CardTitle>
                <ShieldAlert className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalSupEscalations}</div>
                <p className="text-xs text-muted-foreground">Team Total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Avg Resolution Time
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{avgSupResolution}s</div>
                <p className="text-xs text-muted-foreground">Global Avg</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Supervisors
                </CardTitle>
                <Activity className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeSupervisors}</div>
                <p className="text-xs text-muted-foreground">Online now</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Escalations by Supervisor</CardTitle>
                <CardDescription>
                  Volume of escalated cases handled.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={supervisors}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Bar
                      dataKey="callsCompleted"
                      fill="#ef4444"
                      radius={[4, 4, 0, 0]}
                      name="Escalations"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Resolution Time</CardTitle>
                <CardDescription>
                  Average time to resolve escalations.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={supervisors}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Bar
                      dataKey="avgDuration"
                      fill="#8b5cf6"
                      radius={[4, 4, 0, 0]}
                      name="Resolution Time (s)"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Supervisor Analytics</CardTitle>
              <CardDescription>
                Oversight on escalation handling and team management.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supervisor Name</TableHead>
                    <TableHead>Escalations Managed</TableHead>
                    <TableHead>Avg Resolution Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPerformanceMetrics
                    .filter((m) => m.role === "supervisor")
                    .map((sup) => (
                      <TableRow key={sup.id}>
                        <TableCell className="font-medium">
                          {sup.name}
                        </TableCell>
                        <TableCell>{sup.callsCompleted}</TableCell>
                        <TableCell>{sup.avgDuration}s</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              sup.status === "Active" ? "default" : "secondary"
                            }
                          >
                            {sup.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              sup.rating === "High" ? "default" : "secondary"
                            }
                          >
                            {sup.rating} Performance
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

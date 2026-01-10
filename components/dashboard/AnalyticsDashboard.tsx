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
import { clients } from "@/lib/data";
import { Users, Phone, ShieldAlert, CheckCircle2 } from "lucide-react";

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

  return (
    <div className="space-y-6 h-full overflow-y-auto p-1">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClients}</div>
            <p className="text-xs text-muted-foreground">+2 from last week</p>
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
            <p className="text-xs text-muted-foreground">Session progress</p>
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
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Calls</CardTitle>
            <Phone className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pending}</div>
            <p className="text-xs text-muted-foreground">To do</p>
          </CardContent>
        </Card>
      </div>

      {/* Graphs Row 1 */}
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

      {/* Detailed Escalation Graph */}
      <Card className="h-[350px] flex flex-col">
        <CardHeader>
          <CardTitle>Escalation Trends</CardTitle>
          <CardDescription>
            Daily number of escalated cases requiring supervisor intervention.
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
    </div>
  );
}

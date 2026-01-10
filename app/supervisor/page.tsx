"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldAlert, Users } from "lucide-react";
import { AgentWorkspace } from "@/components/dashboard/AgentWorkspace";
import { SupervisorWorkspace } from "@/components/dashboard/SupervisorWorkspace";
import { clients } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BarChart3, List } from "lucide-react";
import { ActivityLog } from "@/components/dashboard/ActivityLog";
import { AnalyticsDashboard } from "@/components/dashboard/AnalyticsDashboard";

export default function SupervisorPage() {
  const [activeTab, setActiveTab] = useState("escalations");
  // Just for the badge count, we can use the imported clients data.
  // It won't be perfectly reactive without context/hooks but sufficient for this demo.
  const escalationCount = clients.filter(
    (c) => c.status === "escalated"
  ).length;

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100 overflow-hidden flex-col">
      <header className="h-16 border-b flex items-center px-8 bg-red-50 dark:bg-red-950/20 backdrop-blur-sm z-10 gap-4 border-red-100 dark:border-red-900/50 justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
            <ShieldAlert className="w-5 h-5" />
            <h1 className="text-lg font-bold">Supervisor Dashboard</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Optional: Add user profile or other supervisor controls here */}
        </div>
      </header>

      <div className="flex-1 overflow-hidden p-6">
        <Tabs
          defaultValue="escalations"
          className="h-full flex flex-col"
          onValueChange={setActiveTab}
        >
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="escalations" className="gap-2">
                <ShieldAlert className="w-4 h-4" />
                Escalations
                {escalationCount > 0 && (
                  <span className="ml-1 rounded-full bg-red-600 text-white text-[10px] px-2 py-0.5">
                    {escalationCount}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="agent" className="gap-2">
                <Users className="w-4 h-4" />
                Agent View
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="activity" className="gap-2">
                <List className="w-4 h-4" />
                Activity Log
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden border rounded-lg bg-white dark:bg-neutral-900 shadow-sm relative">
            <TabsContent
              value="escalations"
              className="h-full m-0 p-0 data-[state=inactive]:hidden"
            >
              <SupervisorWorkspace />
            </TabsContent>
            <TabsContent
              value="agent"
              className="h-full m-0 p-0 data-[state=inactive]:hidden"
            >
              <div className="h-full overflow-hidden">
                <AgentWorkspace initialData={clients} />
              </div>
            </TabsContent>
            <TabsContent
              value="analytics"
              className="h-full m-0 p-6 overflow-hidden bg-neutral-50/50 dark:bg-neutral-900/50 data-[state=inactive]:hidden"
            >
              <AnalyticsDashboard />
            </TabsContent>
            <TabsContent
              value="activity"
              className="h-full m-0 p-6 overflow-hidden bg-white dark:bg-neutral-900 data-[state=inactive]:hidden"
            >
              <ActivityLog />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

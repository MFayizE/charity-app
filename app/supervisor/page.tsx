"use client";

import { ShieldAlert } from "lucide-react";
import { SupervisorWorkspace } from "@/components/dashboard/SupervisorWorkspace";
import { clients } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowLeft, UserCircle } from "lucide-react";

export default function SupervisorPage() {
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 bg-white/50 border-red-200 hover:bg-white hover:text-red-700"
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
        {escalationCount === 0 && (
          <div className="mb-4 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            All clear! No active escalations.
          </div>
        )}
        <div className="h-full border rounded-lg bg-white dark:bg-neutral-900 shadow-sm overflow-hidden">
          <SupervisorWorkspace />
        </div>
      </div>
    </div>
  );
}

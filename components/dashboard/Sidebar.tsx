import { useState } from "react";
import { Clock, BarChart3, Users, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Client } from "@/lib/types";

interface SidebarProps {
  clients: Client[];
  selectedClientId: string | null;
  onClientSelect: (id: string) => void;
  activeView: "queue" | "analytics";
  onViewChange: (view: "queue" | "analytics") => void;
  role?: "agent" | "supervisor" | "admin";
}

export function Sidebar({
  clients,
  selectedClientId,
  onClientSelect,
  activeView,
  onViewChange,
  role = "agent",
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("today"); // 'today' | 'all' | 'history'

  const todayStr = format(new Date(), "yyyy-MM-dd");

  const filteredClients = clients.filter((client) => {
    // Search Filter
    const matchesSearch = client.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    // Status Filter
    const matchesStatus =
      statusFilter === "all" || client.status === statusFilter;

    // Date Filter
    let matchesDate = true;
    const checkIn = client.lastCheckIn;

    if (dateFilter === "today") {
      // Show pending (future/now) AND items checked in today
      matchesDate =
        client.status === "pending" ||
        client.status === "escalated" || // Escalated usually implies active today
        checkIn === todayStr;
    } else if (dateFilter === "history") {
      // Show old items only
      matchesDate = checkIn !== undefined && checkIn !== todayStr;
    }
    // 'all' shows everything

    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <aside className="w-80 border-r bg-white dark:bg-neutral-900/50 backdrop-blur-xl flex flex-col z-20 shadow-sm">
      <div className="p-6 border-b">
        <div className="flex items-center gap-2 mb-1">
          <div className="h-6 w-6 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold">
            C
          </div>
          <h1 className="font-semibold text-lg tracking-tight">CareConnect</h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Virtual Assistant Dashboard
        </p>
      </div>

      <div className="px-4 pt-4">
        {role !== "agent" ? (
          <div className="grid grid-cols-2 gap-2 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-8 text-xs font-medium",
                activeView === "queue" && "bg-white dark:bg-black shadow-sm"
              )}
              onClick={() => onViewChange("queue")}
            >
              <Users className="w-3 h-3 mr-2" />
              Queue
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-8 text-xs font-medium",
                activeView === "analytics" && "bg-white dark:bg-black shadow-sm"
              )}
              onClick={() => onViewChange("analytics")}
            >
              <BarChart3 className="w-3 h-3 mr-2" />
              Stats
            </Button>
          </div>
        ) : (
          <div className="p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-center text-xs font-medium text-muted-foreground">
            Assigned Clients
          </div>
        )}
      </div>

      <div className="px-4 py-2 space-y-2">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search clients..."
            className="pl-8 h-9 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-8 text-xs">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="escalated">Escalated</SelectItem>
              <SelectItem value="unreachable">Unreachable</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="h-8 text-xs">
              <Filter className="w-3 h-3 mr-2" />
              <SelectValue placeholder="Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="history">History</SelectItem>
              <SelectItem value="all">All dates</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Today&apos;s Queue
        </h2>
        <ScrollArea className="h-[calc(100vh-200px)]">
          <div className="space-y-2">
            {filteredClients.length === 0 && (
              <div className="p-4 text-center text-xs text-muted-foreground">
                No clients found matching filters.
              </div>
            )}
            {filteredClients.map((client) => (
              <div
                key={client.id}
                onClick={() => onClientSelect(client.id)}
                className={cn(
                  "p-3 rounded-xl border transition-all cursor-pointer hover:shadow-md",
                  selectedClientId === client.id
                    ? "bg-primary/5 border-primary ring-1 ring-primary/20"
                    : "bg-white dark:bg-neutral-800 border-transparent hover:border-neutral-200 dark:hover:border-neutral-700"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-sm">{client.name}</span>
                  <Badge
                    variant={
                      client.status === "completed"
                        ? "secondary"
                        : client.status === "unreachable"
                        ? "destructive"
                        : "outline"
                    }
                    className="text-[10px] uppercase"
                  >
                    {client.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>Last: {client.lastCheckIn || "Never"}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="mt-auto p-4 border-t bg-neutral-50/50 dark:bg-neutral-900">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border-2 border-white dark:border-neutral-800">
            <AvatarImage src="/avatar-placeholder.jpg" />
            <AvatarFallback>VA</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">Agent System</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Online
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Client } from "@/lib/types";

interface SidebarProps {
  clients: Client[];
  selectedClientId: string | null;
  onClientSelect: (id: string) => void;
}

export function Sidebar({
  clients,
  selectedClientId,
  onClientSelect,
}: SidebarProps) {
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

      <div className="p-4">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Today&apos;s Queue
        </h2>
        <ScrollArea className="h-[calc(100vh-200px)]">
          <div className="space-y-2">
            {clients.map((client) => (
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

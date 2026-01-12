import { MapPin, ShieldAlert } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Client } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockLogs } from "@/lib/data";

interface ClientProfileProps {
  client: Client;
  role?: "agent" | "supervisor" | "admin";
}

export function ClientProfile({ client, role = "agent" }: ClientProfileProps) {
  const clientLogs = mockLogs
    .filter((l) => l.clientId === client.id)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

  return (
    <Card className="border-none shadow-lg bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950 h-[600px] flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <div className="flex justify-between items-start">
          <Avatar className="h-16 w-16 border-4 border-white dark:border-neutral-800 shadow-sm">
            <AvatarFallback className="bg-primary/10 text-primary text-xl">
              {client.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          {role !== "agent" && client.conditions && (
            <div className="flex flex-wrap gap-1 justify-end max-w-[50%]">
              {client.conditions.map((c) => (
                <Badge
                  key={c}
                  variant="outline"
                  className="text-[10px] bg-white dark:bg-neutral-800"
                >
                  {c}
                </Badge>
              ))}
            </div>
          )}
        </div>
        <CardTitle className="mt-4 text-2xl">{client.name}</CardTitle>
        {role !== "agent" && (
          <CardDescription className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" /> {client.address}
          </CardDescription>
        )}
      </CardHeader>

      <Tabs
        defaultValue="profile"
        className="flex-1 flex flex-col overflow-hidden"
      >
        <div className="px-6">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value="profile"
          className="flex-1 p-6 space-y-6 overflow-y-auto"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              Phone
            </p>
            <p className="font-medium text-lg">{client.phone}</p>
          </div>
          {role !== "agent" && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Emergency Contact
              </p>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800/50">
                <ShieldAlert className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">
                    {client.primaryEmergencyContact.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {client.primaryEmergencyContact.relation} •{" "}
                    {client.primaryEmergencyContact.phone}
                  </p>
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="flex-1 p-0 overflow-hidden">
          <ScrollArea className="h-full p-6">
            <div className="space-y-4">
              {clientLogs.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No history available.
                </p>
              )}
              {clientLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col gap-1 border-b pb-3 last:border-0"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-sm">{log.action}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(log.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Outcome: {log.outcome}
                  </div>
                  {log.notes && (
                    <div className="text-xs italic bg-neutral-100 dark:bg-neutral-800 p-1.5 rounded mt-1">
                      {log.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </Card>
  );
}

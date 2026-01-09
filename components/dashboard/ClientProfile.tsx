import { MapPin, ShieldAlert } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Client } from "@/lib/types";

interface ClientProfileProps {
  client: Client;
}

export function ClientProfile({ client }: ClientProfileProps) {
  return (
    <Card className="border-none shadow-lg bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <Avatar className="h-16 w-16 border-4 border-white dark:border-neutral-800 shadow-sm">
            <AvatarFallback className="bg-primary/10 text-primary text-xl">
              {client.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          {client.conditions && (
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
        <CardDescription className="flex items-center gap-1 mt-1">
          <MapPin className="w-3 h-3" /> {client.address}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Phone
          </p>
          <p className="font-medium text-lg">{client.phone}</p>
        </div>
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
      </CardContent>
    </Card>
  );
}

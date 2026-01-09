import { History, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

interface HeaderProps {
  activeClientId?: string;
}

export function Header({ activeClientId }: HeaderProps) {
  return (
    <header className="h-16 border-b flex items-center justify-between px-8 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-medium">Task Processing</h2>
        <Separator orientation="vertical" className="h-6" />
        <span className="text-sm text-muted-foreground">
          {activeClientId
            ? `ID: #T-2024-${activeClientId.padStart(3, "0")}`
            : "No Active Task"}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Link href="/logs">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            title="View Logs"
          >
            <History className="w-4 h-4" />
          </Button>
        </Link>
        <Button variant="ghost" size="icon" className="rounded-full">
          <AlertCircle className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}

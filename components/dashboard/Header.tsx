import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserCircle } from "lucide-react";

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
        {/* Role Switcher for Testing */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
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
  );
}

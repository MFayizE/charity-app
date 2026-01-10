"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockLogs } from "@/lib/data";
import { Search, Filter, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function ActivityLog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Sort logs by newest first
  const sortedLogs = [...mockLogs].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const filteredLogs = sortedLogs.filter((log) => {
    const matchesSearch =
      log.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      statusFilter === "all" ||
      (statusFilter === "escalated" &&
        (log.outcome.toLowerCase().includes("escalated") ||
          log.outcome.toLowerCase().includes("no response") ||
          log.workflow.includes("Escalation"))) ||
      (statusFilter === "routine" &&
        log.outcome.toLowerCase().includes("routine")) ||
      (statusFilter === "unwell" &&
        log.outcome.toLowerCase().includes("unwell"));

    return matchesSearch && matchesFilter;
  });

  return (
    <Card className="h-full border-none shadow-none flex flex-col">
      <CardHeader className="px-0 pt-0">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>
              Comprehensive record of all system interactions.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                <SelectItem value="routine">Routine Check-ins</SelectItem>
                <SelectItem value="escalated">Escalations</SelectItem>
                <SelectItem value="unwell">Unwell Reports</SelectItem>
              </SelectContent>
            </Select>
            {(searchTerm || statusFilter !== "all") && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                }}
                title="Clear Filters"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 flex-1 overflow-auto min-h-0">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Timestamp</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No results found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {new Date(log.timestamp).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-medium">
                      {log.clientName}
                    </TableCell>
                    <TableCell>{log.action}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          log.outcome.toLowerCase().includes("routine")
                            ? "bg-green-50 text-green-700 border-green-200"
                            : log.outcome.toLowerCase().includes("escalated")
                            ? "bg-red-50 text-red-700 border-red-200"
                            : log.outcome.toLowerCase().includes("unwell")
                            ? "bg-orange-50 text-orange-700 border-orange-200"
                            : "bg-neutral-50 text-neutral-700"
                        }
                      >
                        {log.outcome}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className="max-w-[300px] truncate text-muted-foreground"
                      title={log.notes}
                    >
                      {log.notes}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

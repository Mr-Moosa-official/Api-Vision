"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { requestLogs as allLogs } from "@/lib/mock-data";
import { Search } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";

export function RequestLogs() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLogs = allLogs.filter(
    (log) =>
      log.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.method.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(log.status).includes(searchTerm)
  );

  const getStatusVariant = (status: number) => {
    if (status >= 500) return "destructive";
    if (status >= 400) return "secondary";
    if (status >= 200) return "default";
    return "outline";
  };

  const getStatusColor = (status: number) => {
    if (status >= 500) return 'bg-red-500';
    if (status >= 400) return 'bg-yellow-500';
    if (status >= 200) return 'bg-green-500';
    return 'bg-gray-500';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Request Logs</CardTitle>
        <CardDescription>
          An overview of recent API requests.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search logs by path, method, or status..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <ScrollArea className="h-[300px] w-full rounded-md border">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Path</TableHead>
                <TableHead className="text-right">Latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                    <Badge variant={getStatusVariant(log.status)}>
                       <span className={`mr-2 inline-block h-2 w-2 rounded-full ${getStatusColor(log.status)}`}></span>
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{log.method}</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{log.path}</TableCell>
                  <TableCell className="text-right">{log.latency}ms</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Search, Filter, Plus, Download, MoreHorizontal, ArrowUpDown } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const assets = [
  { id: "AST-001", name: "Bearing Assembly #12", type: "Motor", location: "Plant A, Line 3", status: "Operational", health: 92, lastInspection: "2026-03-18" },
  { id: "AST-002", name: "Conveyor Belt Unit A", type: "Conveyor", location: "Plant A, Line 1", status: "Warning", health: 67, lastInspection: "2026-03-15" },
  { id: "AST-003", name: "Hydraulic Pump C3", type: "Pump", location: "Plant B, Line 2", status: "Critical", health: 23, lastInspection: "2026-03-12" },
  { id: "AST-004", name: "Gearbox Module G7", type: "Gearbox", location: "Plant A, Line 4", status: "Operational", health: 88, lastInspection: "2026-03-19" },
  { id: "AST-005", name: "Cooling Fan System", type: "Motor", location: "Plant C, Line 1", status: "Maintenance", health: 45, lastInspection: "2026-03-10" },
  { id: "AST-006", name: "Drive Shaft Assembly", type: "Motor", location: "Plant B, Line 3", status: "Operational", health: 95, lastInspection: "2026-03-20" },
  { id: "AST-007", name: "Pneumatic Valve Bank", type: "Valve", location: "Plant A, Line 2", status: "Operational", health: 81, lastInspection: "2026-03-17" },
  { id: "AST-008", name: "Centrifugal Pump D1", type: "Pump", location: "Plant C, Line 2", status: "Warning", health: 58, lastInspection: "2026-03-14" },
];

const statusColor = (s: string) => {
  switch (s) {
    case "Operational": return "default" as const;
    case "Warning": return "secondary" as const;
    case "Critical": return "destructive" as const;
    default: return "outline" as const;
  }
};

export default function AssetManagementSample() {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="border-b px-6 py-4 bg-card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Asset Management</h1>
            <p className="text-sm text-muted-foreground">Manage and monitor all registered assets</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1" />Export</Button>
            <Button size="sm"><Plus className="h-4 w-4 mr-1" />Add Asset</Button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="px-6 py-3 border-b bg-card flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search assets..." className="pl-9" />
        </div>
        <Select>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="motor">Motor</SelectItem>
            <SelectItem value="pump">Pump</SelectItem>
            <SelectItem value="conveyor">Conveyor</SelectItem>
            <SelectItem value="gearbox">Gearbox</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="operational">Operational</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm"><Filter className="h-4 w-4 mr-1" />More Filters</Button>
      </div>

      {/* Table */}
      <div className="p-6">
        <div className="rrds-card p-0 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">ID</TableHead>
                <TableHead>Name <ArrowUpDown className="inline h-3 w-3 ml-1" /></TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-32">Health</TableHead>
                <TableHead>Last Inspection</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((a) => (
                <TableRow key={a.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-mono text-xs">{a.id}</TableCell>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell className="text-muted-foreground">{a.type}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{a.location}</TableCell>
                  <TableCell><Badge variant={statusColor(a.status)}>{a.status}</Badge></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={a.health} className="h-2 flex-1" />
                      <span className="text-xs text-muted-foreground w-8">{a.health}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{a.lastInspection}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Decommission</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">Showing 8 of 2,847 assets</p>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

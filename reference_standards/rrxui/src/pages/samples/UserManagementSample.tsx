import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Plus, MoreHorizontal, Shield } from "lucide-react";

const users = [
  { name: "John Doe", email: "john.doe@regalrexnord.com", role: "Admin", status: "Active", lastLogin: "2 hours ago", initials: "JD" },
  { name: "Alice Rivera", email: "alice.r@regalrexnord.com", role: "Operator", status: "Active", lastLogin: "1 day ago", initials: "AR" },
  { name: "Mike Smith", email: "mike.s@regalrexnord.com", role: "Analyst", status: "Active", lastLogin: "3 hours ago", initials: "MS" },
  { name: "Karen Lee", email: "karen.l@regalrexnord.com", role: "Admin", status: "Inactive", lastLogin: "2 weeks ago", initials: "KL" },
  { name: "Bob Chen", email: "bob.c@regalrexnord.com", role: "Viewer", status: "Active", lastLogin: "5 min ago", initials: "BC" },
  { name: "Sarah Palmer", email: "sarah.p@regalrexnord.com", role: "Operator", status: "Pending", lastLogin: "Never", initials: "SP" },
];

const roles = ["Admin", "Operator", "Analyst", "Viewer"];
const permissions = ["View Assets", "Edit Assets", "Delete Assets", "View Reports", "Export Data", "Manage Users", "System Settings"];

const matrix: Record<string, boolean[]> = {
  Admin: [true, true, true, true, true, true, true],
  Operator: [true, true, false, true, true, false, false],
  Analyst: [true, false, false, true, true, false, false],
  Viewer: [true, false, false, true, false, false, false],
};

export default function UserManagementSample() {
  return (
    <div className="animate-fade-in">
      <div className="border-b px-6 py-4 bg-card flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage users, roles, and permissions</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4 mr-1" />Invite User</Button>
      </div>

      {/* Search */}
      <div className="px-6 py-3 border-b bg-card">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-9" />
        </div>
      </div>

      {/* Users Table */}
      <div className="p-6 space-y-6">
        <div className="rrds-card p-0 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.email}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">{u.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{u.name}</p>
                        <p className="text-xs text-muted-foreground">{u.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline">{u.role}</Badge></TableCell>
                  <TableCell>
                    <Badge variant={u.status === "Active" ? "default" : u.status === "Inactive" ? "secondary" : "outline"}>
                      {u.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.lastLogin}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Reset Password</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Role Permission Matrix */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-secondary" />
            <h2 className="text-lg font-semibold">Role & Permission Matrix</h2>
          </div>
          <div className="rrds-card p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-40">Permission</TableHead>
                  {roles.map((r) => (
                    <TableHead key={r} className="text-center">{r}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.map((perm, i) => (
                  <TableRow key={perm}>
                    <TableCell className="text-sm font-medium">{perm}</TableCell>
                    {roles.map((role) => (
                      <TableCell key={role} className="text-center">
                        {matrix[role][i] ? (
                          <span className="inline-block w-4 h-4 rounded-full bg-success" />
                        ) : (
                          <span className="inline-block w-4 h-4 rounded-full bg-muted" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator,
} from "@/components/ui/command";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Filter, X, Trash2, Download, Archive, CheckSquare, Search,
  FileText, Settings, Users, BarChart3, HelpCircle, LogOut,
  Clock, User, AlertTriangle, CheckCircle2, Info, Bell,
  MessageSquare, Shield, Edit, Eye, ChevronRight, Home,
  Mail, Zap, Server, MoreHorizontal, GripVertical,
} from "lucide-react";

/* ─── Filter Bar ─── */
function FilterBarDemo() {
  const [filters, setFilters] = useState<string[]>(["Status: Active", "Type: Motor"]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 p-3 border rounded-lg bg-muted/30">
        <Filter className="h-4 w-4 text-muted-foreground shrink-0" />
        <Select>
          <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue placeholder="Asset Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="motor">Motor</SelectItem>
            <SelectItem value="pump">Pump</SelectItem>
            <SelectItem value="conveyor">Conveyor</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search..." className="h-8 pl-7 w-[160px] text-xs" />
        </div>
        <Separator orientation="vertical" className="h-5" />
        <Button variant="ghost" size="sm" className="h-8 text-xs">Reset</Button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {filters.map((f) => (
          <Badge key={f} variant="secondary" className="gap-1 text-xs">
            {f}
            <X className="h-3 w-3 cursor-pointer" onClick={() => setFilters(filters.filter((x) => x !== f))} />
          </Badge>
        ))}
        {filters.length > 0 && (
          <button className="text-xs text-secondary hover:underline" onClick={() => setFilters([])}>Clear all</button>
        )}
      </div>
    </div>
  );
}

/* ─── Bulk Action Bar ─── */
function BulkActionBarDemo() {
  return (
    <div className="flex items-center justify-between p-3 bg-secondary/10 border border-secondary/30 rounded-lg">
      <div className="flex items-center gap-2">
        <CheckSquare className="h-4 w-4 text-secondary" />
        <span className="text-sm font-medium">3 items selected</span>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" className="h-8 gap-1 text-xs"><Archive className="h-3.5 w-3.5" />Archive</Button>
        <Button size="sm" variant="outline" className="h-8 gap-1 text-xs"><Download className="h-3.5 w-3.5" />Export</Button>
        <Button size="sm" variant="destructive" className="h-8 gap-1 text-xs"><Trash2 className="h-3.5 w-3.5" />Delete</Button>
      </div>
    </div>
  );
}

/* ─── Command Palette ─── */
function CommandPaletteDemo() {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden max-w-md mx-auto">
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Quick Actions">
            <CommandItem><FileText className="mr-2 h-4 w-4" />Create New Asset</CommandItem>
            <CommandItem><BarChart3 className="mr-2 h-4 w-4" />View Analytics</CommandItem>
            <CommandItem><Users className="mr-2 h-4 w-4" />Manage Users</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Navigation">
            <CommandItem><Settings className="mr-2 h-4 w-4" />Settings</CommandItem>
            <CommandItem><HelpCircle className="mr-2 h-4 w-4" />Help Center</CommandItem>
            <CommandItem><LogOut className="mr-2 h-4 w-4" />Sign Out</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

/* ─── Activity Feed ─── */
const activities = [
  { user: "JD", name: "John Doe", action: "updated asset", target: "Motor-XR200", time: "2 min ago", icon: Edit, color: "text-secondary" },
  { user: "AR", name: "Alice Rivera", action: "resolved alert", target: "Vibration Warning", time: "15 min ago", icon: CheckCircle2, color: "text-success" },
  { user: "MS", name: "Mike Smith", action: "created report", target: "Q4 Reliability", time: "1 hour ago", icon: FileText, color: "text-muted-foreground" },
  { user: "KL", name: "Karen Lee", action: "flagged incident", target: "Temp Spike — Line 3", time: "3 hours ago", icon: AlertTriangle, color: "text-destructive" },
  { user: "BC", name: "Bob Chen", action: "viewed dashboard", target: "Plant Overview", time: "5 hours ago", icon: Eye, color: "text-muted-foreground" },
];

function ActivityFeedDemo() {
  return (
    <div className="space-y-0">
      {activities.map((a, i) => (
        <div key={i} className="flex gap-3 py-3 border-b last:border-0">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback className="bg-secondary/20 text-secondary text-xs">{a.user}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm">
              <span className="font-medium">{a.name}</span>{" "}
              <span className="text-muted-foreground">{a.action}</span>{" "}
              <span className="font-medium text-secondary">{a.target}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
          </div>
          <a.icon className={`h-4 w-4 shrink-0 mt-1 ${a.color}`} />
        </div>
      ))}
    </div>
  );
}

/* ─── Timeline ─── */
const timelineEvents = [
  { title: "Asset Commissioned", desc: "Motor-XR200 installed on Line 4", date: "Mar 15, 2026", status: "complete" },
  { title: "First Maintenance", desc: "Scheduled lubrication and inspection", date: "Jun 20, 2026", status: "complete" },
  { title: "Alert Triggered", desc: "Vibration exceeded 4.5 mm/s threshold", date: "Sep 02, 2026", status: "warning" },
  { title: "Repair Completed", desc: "Bearing replaced, realigned shaft", date: "Sep 05, 2026", status: "complete" },
  { title: "Next Inspection", desc: "Scheduled Q1 preventive maintenance", date: "Jan 10, 2027", status: "pending" },
];

function TimelineDemo() {
  return (
    <div className="relative pl-6">
      <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
      {timelineEvents.map((e, i) => (
        <div key={i} className="relative pb-6 last:pb-0">
          <div className={`absolute left-[-17px] top-1.5 w-3 h-3 rounded-full border-2 ${
            e.status === "complete" ? "bg-success border-success" :
            e.status === "warning" ? "bg-destructive border-destructive" :
            "bg-muted border-muted-foreground/40"
          }`} />
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h4 className="text-sm font-semibold">{e.title}</h4>
              <span className="text-[10px] text-muted-foreground">{e.date}</span>
            </div>
            <p className="text-xs text-muted-foreground">{e.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Audit Log ─── */
const auditEntries = [
  { time: "10:42 AM", user: "john.doe", action: "UPDATE", resource: "Asset #1042", detail: "Changed status from Idle to Active", level: "info" },
  { time: "10:38 AM", user: "alice.r", action: "DELETE", resource: "Report #887", detail: "Deleted draft report", level: "warning" },
  { time: "10:15 AM", user: "system", action: "ALERT", resource: "Sensor T-304", detail: "Temperature exceeded threshold (85°C)", level: "error" },
  { time: "09:50 AM", user: "mike.s", action: "CREATE", resource: "Work Order #2201", detail: "New maintenance request created", level: "info" },
  { time: "09:30 AM", user: "karen.l", action: "LOGIN", resource: "Auth", detail: "Successful login from 192.168.1.45", level: "info" },
];

function AuditLogDemo() {
  return (
    <div className="font-mono text-xs">
      <div className="grid grid-cols-[70px_80px_60px_120px_1fr] gap-2 p-2 bg-muted/50 rounded-t-md border-b font-sans font-medium text-muted-foreground">
        <span>Time</span><span>User</span><span>Action</span><span>Resource</span><span>Detail</span>
      </div>
      {auditEntries.map((e, i) => (
        <div key={i} className={`grid grid-cols-[70px_80px_60px_120px_1fr] gap-2 p-2 border-b last:border-0 items-center ${
          e.level === "error" ? "bg-destructive/5" : e.level === "warning" ? "bg-yellow-50" : ""
        }`}>
          <span className="text-muted-foreground">{e.time}</span>
          <span>{e.user}</span>
          <Badge variant={e.action === "DELETE" ? "destructive" : e.action === "ALERT" ? "destructive" : "outline"} className="text-[10px] px-1.5 py-0 justify-center">
            {e.action}
          </Badge>
          <span className="text-secondary truncate">{e.resource}</span>
          <span className="text-muted-foreground truncate">{e.detail}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Page Header ─── */
function PageHeaderDemo() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Home className="h-3.5 w-3.5" />
        <ChevronRight className="h-3 w-3" />
        <span>Assets</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">Motor-XR200</span>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Motor-XR200</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Serial: SN-20260315-042 · Line 4 · Building A</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Export</Button>
          <Button size="sm">Edit Asset</Button>
        </div>
      </div>
      <Separator />
    </div>
  );
}

/* ─── Notification Center ─── */
const notifications = [
  { type: "alert", icon: AlertTriangle, color: "text-destructive", title: "Vibration threshold exceeded", desc: "Motor-XR200 on Line 4", time: "2 min ago", unread: true },
  { type: "info", icon: Info, color: "text-secondary", title: "Scheduled maintenance reminder", desc: "Pump-A100 due for inspection", time: "1 hour ago", unread: true },
  { type: "success", icon: CheckCircle2, color: "text-success", title: "Report generated", desc: "Q4 Reliability Report is ready", time: "3 hours ago", unread: false },
  { type: "message", icon: Mail, color: "text-muted-foreground", title: "New comment from Alice Rivera", desc: "Re: Gearbox-G50 alignment issue", time: "5 hours ago", unread: false },
  { type: "system", icon: Zap, color: "text-secondary", title: "System update completed", desc: "Platform v2.4.1 deployed successfully", time: "1 day ago", unread: false },
];

function NotificationCenterDemo() {
  return (
    <div className="max-w-sm mx-auto border rounded-lg shadow-lg overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b bg-muted/30">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4" />
          <span className="text-sm font-semibold">Notifications</span>
          <Badge className="bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0">2</Badge>
        </div>
        <button className="text-xs text-secondary hover:underline">Mark all read</button>
      </div>
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full rounded-none border-b h-9 bg-transparent">
          <TabsTrigger value="all" className="text-xs flex-1">All</TabsTrigger>
          <TabsTrigger value="alerts" className="text-xs flex-1">Alerts</TabsTrigger>
          <TabsTrigger value="messages" className="text-xs flex-1">Messages</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-0">
          <div className="max-h-[280px] overflow-y-auto">
            {notifications.map((n, i) => (
              <div key={i} className={`flex gap-3 p-3 border-b last:border-0 hover:bg-muted/30 cursor-pointer ${n.unread ? "bg-secondary/5" : ""}`}>
                <n.icon className={`h-4 w-4 shrink-0 mt-0.5 ${n.color}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${n.unread ? "font-semibold" : ""}`}>{n.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{n.desc}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                </div>
                {n.unread && <div className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5" />}
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="alerts" className="mt-0 p-4 text-center text-xs text-muted-foreground">Filtered alert view</TabsContent>
        <TabsContent value="messages" className="mt-0 p-4 text-center text-xs text-muted-foreground">Filtered message view</TabsContent>
      </Tabs>
    </div>
  );
}

/* ─── Master-Detail Layout ─── */
const detailItems = [
  { id: "AST-001", name: "Motor-XR200", status: "Active", type: "Motor" },
  { id: "AST-002", name: "Pump-A100", status: "Warning", type: "Pump" },
  { id: "AST-003", name: "Conveyor-C1", status: "Active", type: "Conveyor" },
  { id: "AST-004", name: "Gearbox-G50", status: "Critical", type: "Gearbox" },
];

function MasterDetailDemo() {
  return (
    <div className="flex border rounded-lg overflow-hidden h-[280px]">
      {/* Master list */}
      <div className="w-[200px] border-r bg-muted/20 overflow-y-auto shrink-0">
        <div className="p-2 border-b">
          <Input placeholder="Filter..." className="h-7 text-xs" />
        </div>
        {detailItems.map((item, i) => (
          <div key={item.id} className={`p-3 border-b cursor-pointer hover:bg-muted/40 ${i === 0 ? "bg-secondary/10 border-l-2 border-l-secondary" : ""}`}>
            <p className="text-sm font-medium">{item.name}</p>
            <p className="text-[10px] text-muted-foreground">{item.id} · {item.type}</p>
          </div>
        ))}
      </div>
      {/* Detail pane */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold">Motor-XR200</h3>
            <p className="text-xs text-muted-foreground">AST-001 · Motor · Line 4</p>
          </div>
          <Badge className="bg-success text-success-foreground">Active</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div><span className="text-xs text-muted-foreground block">Serial Number</span><span className="font-medium">SN-20260315-042</span></div>
          <div><span className="text-xs text-muted-foreground block">Location</span><span className="font-medium">Building A, Line 4</span></div>
          <div><span className="text-xs text-muted-foreground block">Last Maintenance</span><span className="font-medium">Mar 10, 2026</span></div>
          <div><span className="text-xs text-muted-foreground block">Health Score</span><span className="font-medium text-success">92%</span></div>
        </div>
        <Separator className="my-4" />
        <div className="text-xs text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Recent Activity</p>
          <p>• Vibration check passed — 2 hours ago</p>
          <p>• Temperature reading: 62°C — 4 hours ago</p>
          <p>• Lubrication completed — 2 days ago</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Split Panel ─── */
function SplitPanelDemo() {
  return (
    <div className="flex border rounded-lg overflow-hidden h-[200px]">
      <div className="flex-1 p-4 bg-muted/10">
        <p className="text-xs text-muted-foreground mb-2 font-medium">Panel A — Configuration</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Threshold</span><span className="font-mono">4.5 mm/s</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Interval</span><span className="font-mono">15 min</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Alert Level</span><span className="font-mono">Warning</span></div>
        </div>
      </div>
      <div className="w-px bg-border relative flex items-center justify-center">
        <div className="absolute z-10 flex h-6 w-4 items-center justify-center rounded-sm border bg-muted">
          <GripVertical className="h-3 w-3 text-muted-foreground" />
        </div>
      </div>
      <div className="flex-1 p-4 bg-muted/10">
        <p className="text-xs text-muted-foreground mb-2 font-medium">Panel B — Live Preview</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Current</span><span className="font-mono text-success">3.2 mm/s</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Peak</span><span className="font-mono text-destructive">5.1 mm/s</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Status</span><Badge variant="outline" className="text-[10px] h-5">Normal</Badge></div>
        </div>
      </div>
    </div>
  );
}

/* ─── Settings Panel ─── */
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function SettingsPanelDemo() {
  return (
    <div className="space-y-6">
      {/* Section 1 */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold">General</h4>
          <p className="text-xs text-muted-foreground">Basic platform settings</p>
        </div>
        <Separator />
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="sp-name">Platform Name</Label>
            <Input id="sp-name" defaultValue="Perceptiv IIoT" className="h-9" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sp-tz">Timezone</Label>
            <Select defaultValue="utc">
              <SelectTrigger id="sp-tz" className="h-9"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="utc">UTC</SelectItem>
                <SelectItem value="est">EST</SelectItem>
                <SelectItem value="pst">PST</SelectItem>
                <SelectItem value="cet">CET</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold">Notifications</h4>
          <p className="text-xs text-muted-foreground">Configure alert preferences</p>
        </div>
        <Separator />
        <div className="space-y-3">
          {[
            { id: "email-alerts", label: "Email alerts", desc: "Receive critical alerts via email", defaultChecked: true },
            { id: "push-notif", label: "Push notifications", desc: "Browser push for real-time updates", defaultChecked: true },
            { id: "weekly-digest", label: "Weekly digest", desc: "Summary report every Monday", defaultChecked: false },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between py-1">
              <div>
                <Label htmlFor={item.id} className="text-sm">{item.label}</Label>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch id={item.id} defaultChecked={item.defaultChecked} />
            </div>
          ))}
        </div>
      </div>

      {/* Section 3 */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold">Advanced</h4>
          <p className="text-xs text-muted-foreground">System-level configuration</p>
        </div>
        <Separator />
        <div className="space-y-1.5">
          <Label htmlFor="sp-webhook">Webhook URL</Label>
          <Input id="sp-webhook" placeholder="https://api.example.com/webhook" className="h-9 font-mono text-xs" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="sp-notes">Notes</Label>
          <Textarea id="sp-notes" placeholder="Internal notes..." rows={3} />
        </div>
      </div>

      {/* Actions */}
      <Separator />
      <div className="flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}

/* ─── Role / Permission Matrix ─── */
const roles = ["Admin", "Manager", "Operator", "Viewer"];
const permissions = [
  { group: "Assets", perms: ["View assets", "Create assets", "Edit assets", "Delete assets"] },
  { group: "Reports", perms: ["View reports", "Generate reports", "Export data"] },
  { group: "Users", perms: ["View users", "Invite users", "Manage roles"] },
  { group: "Settings", perms: ["View settings", "Edit settings"] },
];

const defaultMatrix: Record<string, Record<string, boolean>> = {
  Admin: { "View assets": true, "Create assets": true, "Edit assets": true, "Delete assets": true, "View reports": true, "Generate reports": true, "Export data": true, "View users": true, "Invite users": true, "Manage roles": true, "View settings": true, "Edit settings": true },
  Manager: { "View assets": true, "Create assets": true, "Edit assets": true, "Delete assets": false, "View reports": true, "Generate reports": true, "Export data": true, "View users": true, "Invite users": true, "Manage roles": false, "View settings": true, "Edit settings": false },
  Operator: { "View assets": true, "Create assets": true, "Edit assets": true, "Delete assets": false, "View reports": true, "Generate reports": false, "Export data": false, "View users": false, "Invite users": false, "Manage roles": false, "View settings": false, "Edit settings": false },
  Viewer: { "View assets": true, "Create assets": false, "Edit assets": false, "Delete assets": false, "View reports": true, "Generate reports": false, "Export data": false, "View users": false, "Invite users": false, "Manage roles": false, "View settings": false, "Edit settings": false },
};

function RolePermissionMatrixDemo() {
  const [matrix, setMatrix] = useState(defaultMatrix);

  const toggle = (role: string, perm: string) => {
    setMatrix((m) => ({
      ...m,
      [role]: { ...m[role], [perm]: !m[role][perm] },
    }));
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2 pr-4 text-xs font-medium text-muted-foreground w-40">Permission</th>
            {roles.map((r) => (
              <th key={r} className="text-center py-2 px-3 text-xs font-semibold">{r}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {permissions.map((group) => (
            <>
              <tr key={group.group}>
                <td colSpan={roles.length + 1} className="pt-4 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{group.group}</td>
              </tr>
              {group.perms.map((perm) => (
                <tr key={perm} className="border-b border-muted/50 hover:bg-muted/20">
                  <td className="py-2 pr-4 text-sm">{perm}</td>
                  {roles.map((role) => (
                    <td key={role} className="text-center py-2 px-3">
                      <Checkbox
                        checked={matrix[role]?.[perm] ?? false}
                        onCheckedChange={() => toggle(role, perm)}
                        disabled={role === "Admin"}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted-foreground mt-3">Admin permissions are locked. Manager, Operator, and Viewer roles are editable.</p>
    </div>
  );
}

/* ─── Main Page ─── */
export default function EnterpriseComponentsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Enterprise Components</h1>
      <p className="rrds-page-subtitle">
        Productivity patterns for data-heavy enterprise applications — filter bars, bulk actions, command palette, activity feeds, and audit logs.
      </p>

      <Section title="Filter Bar" desc="Combines dropdowns, search, and active filter chips. Used above data tables.">
        <FilterBarDemo />
      </Section>

      <Section title="Bulk Action Bar" desc="Appears when items are selected. Provides contextual batch operations.">
        <BulkActionBarDemo />
      </Section>

      <Section title="Command Palette" desc="⌘K-style search and navigation. Provides quick access to actions and pages.">
        <CommandPaletteDemo />
      </Section>

      <Section title="Activity Feed" desc="Chronological stream of user actions. Used in dashboards and detail pages.">
        <ActivityFeedDemo />
      </Section>

      <Section title="Timeline" desc="Vertical timeline for asset history, incident tracking, or workflow progression.">
        <TimelineDemo />
      </Section>

      <Section title="Audit Log" desc="Structured event log for compliance and security monitoring.">
        <AuditLogDemo />
      </Section>

      <Section title="Page Header" desc="Standardized header with title, breadcrumb, description, and actions. Used at the top of every page.">
        <PageHeaderDemo />
      </Section>

      <Section title="Notification Center" desc="Bell-triggered dropdown showing categorized alerts, messages, and system notifications.">
        <NotificationCenterDemo />
      </Section>

      <Section title="Master-Detail Layout" desc="List on the left, detail pane on the right. Used for records, messages, and asset views.">
        <MasterDetailDemo />
      </Section>

      <Section title="Split Panel" desc="Two resizable side-by-side panels. Used for code editors, comparison views, and config pages.">
        <SplitPanelDemo />
      </Section>

      <Section title="Settings Panel" desc="Sectioned form layout with save/cancel. Used for app configuration and preferences.">
        <SettingsPanelDemo />
      </Section>

      <Section title="Role / Permission Matrix" desc="Checkbox grid mapping roles to permissions. Used in RBAC admin panels.">
        <RolePermissionMatrixDemo />
      </Section>

      {/* Accessibility */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Accessibility Notes</h2>
      <div className="rrds-card">
        <ul className="text-sm space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Filter Bar:</strong> All filter controls must be keyboard-accessible. Active filters should be announced via <code className="text-xs bg-muted px-1 rounded">aria-live</code>.</li>
          <li><strong className="text-foreground">Bulk Actions:</strong> Selection count must be announced. Destructive actions require confirmation.</li>
          <li><strong className="text-foreground">Command Palette:</strong> Must trap focus, support arrow key navigation, and close on Escape.</li>
          <li><strong className="text-foreground">Activity Feed:</strong> Use semantic list markup. Timestamps should use <code className="text-xs bg-muted px-1 rounded">&lt;time&gt;</code> elements.</li>
          <li><strong className="text-foreground">Page Header:</strong> Use semantic <code className="text-xs bg-muted px-1 rounded">&lt;header&gt;</code> and heading hierarchy.</li>
          <li><strong className="text-foreground">Notification Center:</strong> New notifications should be announced via <code className="text-xs bg-muted px-1 rounded">aria-live="polite"</code>.</li>
          <li><strong className="text-foreground">Master-Detail:</strong> Focus must move to detail pane when an item is selected.</li>
          <li><strong className="text-foreground">Split Panel:</strong> Resize handle must be keyboard-accessible with arrow keys.</li>
          <li><strong className="text-foreground">Settings Panel:</strong> Group related controls with <code className="text-xs bg-muted px-1 rounded">fieldset</code> and <code className="text-xs bg-muted px-1 rounded">legend</code>.</li>
          <li><strong className="text-foreground">Role Matrix:</strong> Use <code className="text-xs bg-muted px-1 rounded">role="grid"</code> with proper row/column headers for screen readers.</li>
        </ul>
      </div>
    </div>
  );
}

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-1">{title}</h2>
      <p className="text-sm text-muted-foreground mb-4">{desc}</p>
      <div className="rrds-card">{children}</div>
    </div>
  );
}

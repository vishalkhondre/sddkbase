import { useState, useCallback, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowUpDown, ArrowUp, ArrowDown, TrendingUp, TrendingDown, Activity, Zap, ChevronRight, ChevronDown, ChevronLeft, Folder, FileText, GripVertical, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const tableData = [
  { id: "AST-001", name: "Bearing Assembly #12", type: "Motor", status: "Operational", health: 92 },
  { id: "AST-002", name: "Conveyor Belt Unit A", type: "Conveyor", status: "Warning", health: 67 },
  { id: "AST-003", name: "Hydraulic Pump C3", type: "Pump", status: "Critical", health: 23 },
  { id: "AST-004", name: "Gearbox Module G7", type: "Gearbox", status: "Operational", health: 88 },
  { id: "AST-005", name: "Cooling Fan System", type: "Motor", status: "Maintenance", health: 45 },
];

const statusVariant = (s: string) => {
  switch (s) {
    case "Operational": return "default" as const;
    case "Warning": return "secondary" as const;
    case "Critical": return "destructive" as const;
    default: return "outline" as const;
  }
};

export default function DataDisplayPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Data Display</h1>
      <p className="rrds-page-subtitle">Components for presenting data in tables, cards, KPIs, and lists.</p>

      <Section title="KPI Stat Widgets">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Assets", value: "2,847", change: "+12%", icon: Activity, up: true },
            { label: "Uptime", value: "99.2%", change: "+0.3%", icon: Zap, up: true },
            { label: "Open Incidents", value: "23", change: "-8%", icon: TrendingDown, up: false },
            { label: "Efficiency", value: "87.4%", change: "+2.1%", icon: TrendingUp, up: true },
          ].map((kpi) => (
            <div key={kpi.label} className="rrds-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">{kpi.label}</span>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
              <span className={`text-xs font-medium ${kpi.up ? "text-success" : "text-destructive"}`}>
                {kpi.change} from last month
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Data Table">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">ID</TableHead>
                <TableHead>Name <ArrowUpDown className="inline h-3 w-3 ml-1" /></TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-32">Health</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs">{row.id}</TableCell>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={row.health} className="h-2 flex-1" />
                      <span className="text-xs text-muted-foreground w-8">{row.health}%</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section title="Advanced Data Table">
        <p className="text-sm text-muted-foreground mb-4">Sortable columns, type filter, search, row selection, and pagination.</p>
        <AdvancedDataTableDemo />
      </Section>

      <Section title="Badges / Tags">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Critical</Badge>
          <Badge className="bg-success text-success-foreground hover:bg-success/90">Success</Badge>
          <Badge className="bg-warning text-warning-foreground hover:bg-warning/90">Warning</Badge>
        </div>
      </Section>

      <Section title="Avatar">
        <div className="flex items-center gap-3">
          {["JD", "AR", "MS", "KL"].map((initials) => (
            <Avatar key={initials}>
              <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-medium">
                {initials}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
      </Section>

      <Section title="Empty State">
        <div className="text-center py-12">
          <Activity className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
          <h3 className="font-semibold mb-1">No data available</h3>
          <p className="text-sm text-muted-foreground">
            When there are no records to display, show this empty state pattern.
          </p>
        </div>
      </Section>

      <Section title="Description List">
        <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
          {[
            { term: "Asset ID", detail: "AST-001" },
            { term: "Asset Name", detail: "Bearing Assembly #12" },
            { term: "Type", detail: "Motor" },
            { term: "Location", detail: "Building A, Line 4" },
            { term: "Installed", detail: "March 15, 2026" },
            { term: "Last Maintenance", detail: "September 5, 2026" },
            { term: "Serial Number", detail: "SN-20260315-042" },
            { term: "Manufacturer", detail: "Regal Rexnord" },
          ].map((item) => (
            <div key={item.term} className="border-b pb-2">
              <dt className="text-xs text-muted-foreground font-medium">{item.term}</dt>
              <dd className="text-sm font-medium mt-0.5">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="List Group">
        <div className="divide-y rounded-lg border overflow-hidden">
          {[
            { title: "Motor-XR200", subtitle: "Line 4 · Building A", badge: "Active", variant: "default" as const },
            { title: "Pump-A100", subtitle: "Line 2 · Building B", badge: "Warning", variant: "secondary" as const },
            { title: "Conveyor-C1", subtitle: "Line 1 · Building A", badge: "Active", variant: "default" as const },
            { title: "Gearbox-G50", subtitle: "Line 3 · Building C", badge: "Critical", variant: "destructive" as const },
            { title: "Cooling Fan F2", subtitle: "Line 4 · Building A", badge: "Maintenance", variant: "outline" as const },
          ].map((item) => (
            <div key={item.title} className="flex items-center justify-between px-4 py-3 hover:bg-muted/30 cursor-pointer">
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.subtitle}</p>
              </div>
              <Badge variant={item.variant}>{item.badge}</Badge>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Avatar Showcase">
        <div className="space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-2 font-medium">Sizes</p>
            <div className="flex items-end gap-3">
              {[
                { size: "h-6 w-6", text: "text-[10px]", initials: "SM" },
                { size: "h-8 w-8", text: "text-xs", initials: "MD" },
                { size: "h-10 w-10", text: "text-sm", initials: "LG" },
                { size: "h-12 w-12", text: "text-base", initials: "XL" },
              ].map((a) => (
                <Avatar key={a.initials} className={a.size}>
                  <AvatarFallback className={`bg-secondary text-secondary-foreground ${a.text} font-medium`}>{a.initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-2 font-medium">Stacked Group</p>
            <div className="flex -space-x-2">
              {["JD", "AR", "MS", "KL", "BC"].map((initials) => (
                <Avatar key={initials} className="h-8 w-8 border-2 border-card">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-xs font-medium">{initials}</AvatarFallback>
                </Avatar>
              ))}
              <div className="h-8 w-8 rounded-full bg-muted border-2 border-card flex items-center justify-center text-xs text-muted-foreground font-medium">+3</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Tree View">
        <TreeViewDemo />
      </Section>

      <Section title="Drag & Drop List">
        <p className="text-sm text-muted-foreground mb-4">Reorderable list — drag items by the grip handle to reposition.</p>
        <DragDropListDemo />
      </Section>
    </div>
  );
}

/* ─── Advanced Data Table ─── */
const advTableData = [
  { id: "AST-001", name: "Bearing Assembly #12", type: "Motor", status: "Operational", health: 92, location: "Building A" },
  { id: "AST-002", name: "Conveyor Belt Unit A", type: "Conveyor", status: "Warning", health: 67, location: "Building B" },
  { id: "AST-003", name: "Hydraulic Pump C3", type: "Pump", status: "Critical", health: 23, location: "Building A" },
  { id: "AST-004", name: "Gearbox Module G7", type: "Gearbox", status: "Operational", health: 88, location: "Building C" },
  { id: "AST-005", name: "Cooling Fan System", type: "Motor", status: "Maintenance", health: 45, location: "Building A" },
  { id: "AST-006", name: "Drive Shaft Unit D1", type: "Motor", status: "Operational", health: 95, location: "Building B" },
  { id: "AST-007", name: "Valve Controller V2", type: "Pump", status: "Warning", health: 58, location: "Building C" },
  { id: "AST-008", name: "Belt Tensioner BT4", type: "Conveyor", status: "Operational", health: 81, location: "Building A" },
];

type SortDir = "asc" | "desc" | null;

function AdvancedDataTableDemo() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(0);
  const perPage = 5;

  const filtered = useMemo(() => {
    let data = advTableData;
    if (typeFilter !== "all") data = data.filter((r) => r.type === typeFilter);
    if (search) data = data.filter((r) => r.name.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase()));
    if (sortCol && sortDir) {
      data = [...data].sort((a, b) => {
        const av = a[sortCol as keyof typeof a];
        const bv = b[sortCol as keyof typeof b];
        const cmp = typeof av === "number" ? (av as number) - (bv as number) : String(av).localeCompare(String(bv));
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return data;
  }, [search, typeFilter, sortCol, sortDir]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice(page * perPage, (page + 1) * perPage);

  const toggleSort = (col: string) => {
    if (sortCol === col) {
      setSortDir(sortDir === "asc" ? "desc" : sortDir === "desc" ? null : "asc");
      if (sortDir === "desc") setSortCol(null);
    } else {
      setSortCol(col);
      setSortDir("asc");
    }
  };

  const toggleSelect = (id: string) => {
    const s = new Set(selected);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelected(s);
  };

  const toggleAll = () => {
    if (selected.size === paged.length) setSelected(new Set());
    else setSelected(new Set(paged.map((r) => r.id)));
  };

  const SortIcon = ({ col }: { col: string }) => {
    if (sortCol !== col) return <ArrowUpDown className="inline h-3 w-3 ml-1 opacity-40" />;
    return sortDir === "asc" ? <ArrowUp className="inline h-3 w-3 ml-1" /> : <ArrowDown className="inline h-3 w-3 ml-1" />;
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search by name or ID..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} className="h-8 pl-8 text-xs" />
        </div>
        <Select value={typeFilter} onValueChange={(v) => { setTypeFilter(v); setPage(0); }}>
          <SelectTrigger className="w-[130px] h-8 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Motor">Motor</SelectItem>
            <SelectItem value="Pump">Pump</SelectItem>
            <SelectItem value="Conveyor">Conveyor</SelectItem>
            <SelectItem value="Gearbox">Gearbox</SelectItem>
          </SelectContent>
        </Select>
        {selected.size > 0 && (
          <span className="text-xs text-muted-foreground">{selected.size} selected</span>
        )}
      </div>
      <div className="overflow-x-auto border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox checked={paged.length > 0 && selected.size === paged.length} onCheckedChange={toggleAll} />
              </TableHead>
              <TableHead className="w-24 cursor-pointer select-none" onClick={() => toggleSort("id")}>ID <SortIcon col="id" /></TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("name")}>Name <SortIcon col="name" /></TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-24 cursor-pointer select-none" onClick={() => toggleSort("health")}>Health <SortIcon col="health" /></TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((row) => (
              <TableRow key={row.id} className={cn(selected.has(row.id) && "bg-secondary/5")}>
                <TableCell><Checkbox checked={selected.has(row.id)} onCheckedChange={() => toggleSelect(row.id)} /></TableCell>
                <TableCell className="font-mono text-xs">{row.id}</TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-muted-foreground text-xs">{row.type}</TableCell>
                <TableCell><Badge variant={statusVariant(row.status)} className="text-[10px]">{row.status}</Badge></TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Progress value={row.health} className="h-1.5 w-12" />
                    <span className="text-xs text-muted-foreground">{row.health}%</span>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{row.location}</TableCell>
              </TableRow>
            ))}
            {paged.length === 0 && (
              <TableRow><TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-8">No matching records</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" className="h-7 w-7 p-0" disabled={page === 0} onClick={() => setPage(page - 1)}>
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => (
            <Button key={i} variant={page === i ? "default" : "outline"} size="sm" className="h-7 w-7 p-0 text-xs" onClick={() => setPage(i)}>
              {i + 1}
            </Button>
          ))}
          <Button variant="outline" size="sm" className="h-7 w-7 p-0" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ─── Tree View ─── */
type TreeNode = { id: string; label: string; icon: "folder" | "file"; children?: TreeNode[] };

const treeData: TreeNode[] = [
  {
    id: "1", label: "Building A", icon: "folder", children: [
      { id: "1.1", label: "Line 1", icon: "folder", children: [
        { id: "1.1.1", label: "Motor-XR200", icon: "file" },
        { id: "1.1.2", label: "Pump-A100", icon: "file" },
      ]},
      { id: "1.2", label: "Line 2", icon: "folder", children: [
        { id: "1.2.1", label: "Conveyor-C1", icon: "file" },
      ]},
    ],
  },
  {
    id: "2", label: "Building B", icon: "folder", children: [
      { id: "2.1", label: "Line 3", icon: "folder", children: [
        { id: "2.1.1", label: "Gearbox-G50", icon: "file" },
        { id: "2.1.2", label: "Cooling Fan F2", icon: "file" },
      ]},
    ],
  },
];

function TreeItem({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const [open, setOpen] = useState(depth === 0);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <button
        onClick={() => hasChildren && setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 w-full px-2 py-1.5 text-sm rounded hover:bg-muted text-left",
          !hasChildren && "cursor-default"
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {hasChildren ? (
          open ? <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" /> : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        ) : (
          <span className="w-3.5 shrink-0" />
        )}
        {node.icon === "folder" ? <Folder className="h-4 w-4 text-primary shrink-0" /> : <FileText className="h-4 w-4 text-muted-foreground shrink-0" />}
        <span className={cn(hasChildren && "font-medium")}>{node.label}</span>
      </button>
      {open && node.children?.map((child) => <TreeItem key={child.id} node={child} depth={depth + 1} />)}
    </div>
  );
}

function TreeViewDemo() {
  return (
    <div className="border rounded-lg p-2 max-w-sm">
      {treeData.map((node) => <TreeItem key={node.id} node={node} />)}
    </div>
  );
}

/* ─── Drag & Drop List ─── */
const initialItems = [
  { id: "1", label: "Motor-XR200", status: "Operational" },
  { id: "2", label: "Pump-A100", status: "Warning" },
  { id: "3", label: "Conveyor-C1", status: "Operational" },
  { id: "4", label: "Gearbox-G50", status: "Critical" },
  { id: "5", label: "Cooling Fan F2", status: "Maintenance" },
];

function DragDropListDemo() {
  const [items, setItems] = useState(initialItems);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);

  const handleDragStart = (idx: number) => setDragIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => { e.preventDefault(); setOverIdx(idx); };
  const handleDrop = useCallback((dropIdx: number) => {
    if (dragIdx === null || dragIdx === dropIdx) return;
    const updated = [...items];
    const [moved] = updated.splice(dragIdx, 1);
    updated.splice(dropIdx, 0, moved);
    setItems(updated);
    setDragIdx(null);
    setOverIdx(null);
  }, [dragIdx, items]);

  const statusColor = (s: string) => {
    switch (s) {
      case "Operational": return "default" as const;
      case "Warning": return "secondary" as const;
      case "Critical": return "destructive" as const;
      default: return "outline" as const;
    }
  };

  return (
    <div className="max-w-md space-y-1">
      {items.map((item, idx) => (
        <div
          key={item.id}
          draggable
          onDragStart={() => handleDragStart(idx)}
          onDragOver={(e) => handleDragOver(e, idx)}
          onDrop={() => handleDrop(idx)}
          onDragEnd={() => { setDragIdx(null); setOverIdx(null); }}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-md border bg-card cursor-grab active:cursor-grabbing transition-all",
            dragIdx === idx && "opacity-50",
            overIdx === idx && dragIdx !== idx && "border-primary border-dashed"
          )}
        >
          <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="text-sm font-medium flex-1">{item.label}</span>
          <Badge variant={statusColor(item.status)}>{item.status}</Badge>
        </div>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="rrds-card">{children}</div>
    </div>
  );
}

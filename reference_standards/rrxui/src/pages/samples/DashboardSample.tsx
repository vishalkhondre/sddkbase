import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Activity, TrendingUp, TrendingDown, Zap, AlertTriangle,
  Bell, BarChart3, Settings, Search, Filter,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const kpis = [
  { label: "Total Assets", value: "2,847", change: "+12%", icon: Activity, up: true },
  { label: "Avg Uptime", value: "99.2%", change: "+0.3%", icon: Zap, up: true },
  { label: "Open Alerts", value: "23", change: "-8", icon: AlertTriangle, up: false },
  { label: "Efficiency Score", value: "87.4%", change: "+2.1%", icon: TrendingUp, up: true },
];

const barData = [
  { month: "Jan", value: 420 }, { month: "Feb", value: 380 },
  { month: "Mar", value: 510 }, { month: "Apr", value: 470 },
  { month: "May", value: 620 }, { month: "Jun", value: 580 },
];

const lineData = [
  { day: "Mon", uptime: 99.1 }, { day: "Tue", uptime: 99.4 },
  { day: "Wed", uptime: 98.8 }, { day: "Thu", uptime: 99.6 },
  { day: "Fri", uptime: 99.2 }, { day: "Sat", uptime: 99.7 },
  { day: "Sun", uptime: 99.5 },
];

const pieData = [
  { name: "Operational", value: 72, color: "hsl(88, 72%, 43%)" },
  { name: "Warning", value: 18, color: "hsl(38, 92%, 50%)" },
  { name: "Critical", value: 6, color: "hsl(0, 72%, 51%)" },
  { name: "Maintenance", value: 4, color: "hsl(218, 11%, 45%)" },
];

const recentAlerts = [
  { id: "INC-421", asset: "Pump C3", severity: "Critical", time: "2 min ago" },
  { id: "INC-420", asset: "Conveyor A", severity: "Warning", time: "15 min ago" },
  { id: "INC-419", asset: "Motor #7", severity: "Warning", time: "1 hr ago" },
  { id: "INC-418", asset: "Gearbox G2", severity: "Info", time: "3 hr ago" },
];

export default function DashboardSample() {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="border-b px-6 py-4 flex items-center justify-between bg-card">
        <div>
          <h1 className="text-xl font-bold">Operations Dashboard</h1>
          <p className="text-sm text-muted-foreground">Perceptiv Industrial Intelligence Platform</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon"><Bell className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><Settings className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="rrds-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">{kpi.label}</span>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
              <span className={`text-xs font-medium ${kpi.up ? "text-success" : "text-destructive"}`}>
                {kpi.change} from last period
              </span>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="rrds-card lg:col-span-2">
            <h3 className="font-semibold text-sm mb-4">Asset Performance</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <RechartsTooltip />
                <Bar dataKey="value" fill="hsl(210, 100%, 36%)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rrds-card">
            <h3 className="font-semibold text-sm mb-4">Asset Status</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value">
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-[10px] text-muted-foreground">{d.name} ({d.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Line chart + Alerts */}
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="rrds-card">
            <h3 className="font-semibold text-sm mb-4">Uptime Trend (7 days)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis domain={[98, 100]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <RechartsTooltip />
                <Line type="monotone" dataKey="uptime" stroke="hsl(88, 72%, 43%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="rrds-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">Recent Alerts</h3>
              <Button variant="ghost" size="sm" className="text-xs">View All</Button>
            </div>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="text-sm font-medium">{alert.asset}</p>
                    <p className="text-xs text-muted-foreground">{alert.id} · {alert.time}</p>
                  </div>
                  <Badge variant={alert.severity === "Critical" ? "destructive" : alert.severity === "Warning" ? "secondary" : "outline"}>
                    {alert.severity}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

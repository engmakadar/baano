import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Filter,
  BarChart3,
  TrendingUp,
  Hospital,
  UserCog,
  Pill,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { DashboardSection, StatCard } from "@/components/DashboardWidgets";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

const casesData = [
  { month: "Sep", accepted: 2800, served: 2650 },
  { month: "Oct", accepted: 3100, served: 2920 },
  { month: "Nov", accepted: 3400, served: 3210 },
  { month: "Dec", accepted: 3150, served: 2980 },
  { month: "Jan", accepted: 3600, served: 3420 },
  { month: "Feb", accepted: 3847, served: 3650 },
];

const staffWorkload = [
  { facility: "Banadir", doctors: 45, nurses: 120, midwives: 30, other: 50 },
  { facility: "Digfer", doctors: 52, nurses: 140, midwives: 35, other: 85 },
  { facility: "Medina", doctors: 28, nurses: 60, midwives: 15, other: 25 },
  { facility: "Keysaney", doctors: 32, nurses: 75, midwives: 20, other: 29 },
  { facility: "SOS", doctors: 20, nurses: 48, midwives: 12, other: 18 },
];

const medUsageTrend = [
  { month: "Sep", usage: 12400 },
  { month: "Oct", usage: 14200 },
  { month: "Nov", usage: 15800 },
  { month: "Dec", usage: 13900 },
  { month: "Jan", usage: 16500 },
  { month: "Feb", usage: 17200 },
];

const facilityPerformance = [
  { name: "Banadir Hospital", cases: 3420, staff: 245, medsUsed: 4200, satisfaction: 94 },
  { name: "Digfer Hospital", cases: 4100, staff: 312, medsUsed: 5100, satisfaction: 92 },
  { name: "Medina Hospital", cases: 1890, staff: 128, medsUsed: 2100, satisfaction: 88 },
  { name: "Hodan MCH Center", cases: 2340, staff: 42, medsUsed: 1800, satisfaction: 96 },
  { name: "Keysaney Hospital", cases: 1560, staff: 156, medsUsed: 1900, satisfaction: 90 },
  { name: "SOS Hospital", cases: 980, staff: 98, medsUsed: 1100, satisfaction: 91 },
];

const GovReports = () => {
  const [filterPeriod, setFilterPeriod] = useState("monthly");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Reporting & Analytics</h2>
          <p className="text-muted-foreground text-sm mt-1">Cases, facility performance, staff workload, and medication usage reports.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" /> Export Excel</Button>
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" /> Export PDF</Button>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
          <Filter className="w-4 h-4" /> Filters:
        </div>
        <Select value={filterPeriod} onValueChange={setFilterPeriod}>
          <SelectTrigger className="w-full sm:w-36"><SelectValue placeholder="Period" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-2 items-center">
          <Input type="date" className="w-36" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          <span className="text-xs text-muted-foreground">to</span>
          <Input type="date" className="w-36" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BarChart3} label="Cases Accepted" value="19,897" change="+12%" positive />
        <StatCard icon={TrendingUp} label="Cases Served" value="18,830" change="+10%" positive />
        <StatCard icon={UserCog} label="Avg Staff per Facility" value="163" />
        <StatCard icon={Pill} label="Medications Distributed" value="89,200" change="+8%" positive />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <DashboardSection title="Cases Accepted vs. Served">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={casesData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="accepted" name="Accepted" fill="hsl(195, 70%, 50%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="served" name="Served" fill="hsl(330, 55%, 65%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        <DashboardSection title="Staff Distribution by Facility">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staffWorkload} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="facility" tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="doctors" name="Doctors" fill="hsl(195, 70%, 45%)" radius={[2, 2, 0, 0]} stackId="a" />
                <Bar dataKey="nurses" name="Nurses" fill="hsl(195, 70%, 65%)" radius={[2, 2, 0, 0]} stackId="a" />
                <Bar dataKey="midwives" name="Midwives" fill="hsl(330, 55%, 65%)" radius={[2, 2, 0, 0]} stackId="a" />
                <Bar dataKey="other" name="Other" fill="hsl(0, 0%, 75%)" radius={[2, 2, 0, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        <DashboardSection title="Medication Usage Trend">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={medUsageTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="usage" name="Units Used" stroke="hsl(195, 70%, 50%)" fill="hsl(195, 70%, 50%)" fillOpacity={0.15} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        <DashboardSection title="Facility Performance">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Facility</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Cases</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Staff</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Meds Used</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Satisfaction</th>
                </tr>
              </thead>
              <tbody>
                {facilityPerformance.map((f) => (
                  <tr key={f.name} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-2.5 px-3 text-xs font-medium text-foreground">{f.name}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{f.cases.toLocaleString()}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{f.staff}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{f.medsUsed.toLocaleString()}</td>
                    <td className="text-right py-2.5 px-3">
                      <Badge className={`text-[10px] ${f.satisfaction >= 93 ? "bg-primary/10 text-primary" : f.satisfaction >= 90 ? "bg-secondary/10 text-secondary-foreground" : "bg-destructive/10 text-destructive"}`}>
                        {f.satisfaction}%
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardSection>
      </div>
    </div>
  );
};

export default GovReports;

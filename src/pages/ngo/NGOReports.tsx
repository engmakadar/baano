import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Filter,
  BarChart3,
  TrendingUp,
  Hospital,
  ClipboardList,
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

const utilizationData = [
  { program: "Vaccination", capacity: 500, enrolled: 342, utilization: 68 },
  { program: "Nutrition", capacity: 300, enrolled: 198, utilization: 66 },
  { program: "Treatment", capacity: 200, enrolled: 85, utilization: 43 },
  { program: "Prenatal", capacity: 400, enrolled: 267, utilization: 67 },
  { program: "Child Health", capacity: 450, enrolled: 412, utilization: 92 },
];

const completionTrend = [
  { month: "Sep", rate: 72 },
  { month: "Oct", rate: 76 },
  { month: "Nov", rate: 79 },
  { month: "Dec", rate: 82 },
  { month: "Jan", rate: 85 },
  { month: "Feb", rate: 87 },
];

const facilityPerformance = [
  { name: "Banadir Hospital", delivered: 1240, pending: 45, completion: 96 },
  { name: "MCH Mogadishu", delivered: 890, pending: 23, completion: 97 },
  { name: "Medina Hospital", delivered: 420, pending: 67, completion: 86 },
  { name: "Hodan MCH", delivered: 1050, pending: 31, completion: 97 },
  { name: "SOS Hospital", delivered: 670, pending: 18, completion: 97 },
  { name: "Keysaney Hospital", delivered: 310, pending: 52, completion: 86 },
];

const beneficiaryGrowth = [
  { month: "Sep", count: 1420 },
  { month: "Oct", count: 1680 },
  { month: "Nov", count: 1950 },
  { month: "Dec", count: 2210 },
  { month: "Jan", count: 2540 },
  { month: "Feb", count: 2847 },
];

const NGOReports = () => {
  const [filterProgram, setFilterProgram] = useState("all");
  const [filterFacility, setFilterFacility] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Reports & Analytics</h2>
          <p className="text-muted-foreground text-sm mt-1">Program utilization, service completion, and facility performance insights.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" /> Export Excel
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
          <Filter className="w-4 h-4" /> Filters:
        </div>
        <Select value={filterProgram} onValueChange={setFilterProgram}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Programs" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Programs</SelectItem>
            <SelectItem value="vaccination">Vaccination</SelectItem>
            <SelectItem value="nutrition">Nutrition</SelectItem>
            <SelectItem value="treatment">Treatment</SelectItem>
            <SelectItem value="maternal">Maternal Care</SelectItem>
            <SelectItem value="child_health">Child Health</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterFacility} onValueChange={setFilterFacility}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Facilities" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Facilities</SelectItem>
            <SelectItem value="banadir">Banadir Hospital</SelectItem>
            <SelectItem value="mch">MCH Mogadishu</SelectItem>
            <SelectItem value="medina">Medina Hospital</SelectItem>
            <SelectItem value="hodan">Hodan MCH</SelectItem>
            <SelectItem value="sos">SOS Hospital</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-2 items-center">
          <Input type="date" className="w-36" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          <span className="text-xs text-muted-foreground">to</span>
          <Input type="date" className="w-36" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={ClipboardList} label="Avg. Utilization Rate" value="67%" change="+4%" positive />
        <StatCard icon={TrendingUp} label="Service Completion" value="87%" change="+3%" positive />
        <StatCard icon={Hospital} label="Top Facility" value="Hodan MCH" />
        <StatCard icon={BarChart3} label="Beneficiary Growth" value="+12%" change="MoM" positive />
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Program Utilization */}
        <DashboardSection title="Program Utilization Rates">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={utilizationData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="program" tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 10 }} className="fill-muted-foreground" unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`${value}%`, "Utilization"]}
                />
                <Bar dataKey="utilization" fill="hsl(195, 70%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* Service Completion Trend */}
        <DashboardSection title="Service Completion Trend">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={completionTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" unit="%" domain={[60, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`${value}%`, "Completion Rate"]}
                />
                <Line type="monotone" dataKey="rate" stroke="hsl(195, 70%, 50%)" strokeWidth={2} dot={{ fill: "hsl(195, 70%, 50%)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* Beneficiary Growth */}
        <DashboardSection title="Beneficiary Growth Over Time">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={beneficiaryGrowth} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="count" name="Beneficiaries" stroke="hsl(330, 55%, 65%)" fill="hsl(330, 55%, 65%)" fillOpacity={0.15} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* Facility Performance */}
        <DashboardSection title="Facility Performance">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Facility</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Delivered</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Pending</th>
                  <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Completion</th>
                </tr>
              </thead>
              <tbody>
                {facilityPerformance.map((f) => (
                  <tr key={f.name} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-2.5 px-3 text-xs font-medium text-foreground">{f.name}</td>
                    <td className="text-right py-2.5 px-3 text-xs text-primary font-medium">{f.delivered.toLocaleString()}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{f.pending}</td>
                    <td className="text-right py-2.5 px-3">
                      <Badge className={`text-[10px] ${f.completion >= 95 ? "bg-primary/10 text-primary" : f.completion >= 85 ? "bg-secondary/10 text-secondary-foreground" : "bg-destructive/10 text-destructive"}`}>
                        {f.completion}%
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

export default NGOReports;

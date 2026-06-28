import { motion } from "framer-motion";
import {
  Eye,
  Users,
  Hospital,
  Activity,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const patientVolumes = [
  { facility: "Banadir", daily: 142, weekly: 980, monthly: 3420 },
  { facility: "Digfer", daily: 168, weekly: 1150, monthly: 4100 },
  { facility: "Medina", daily: 78, weekly: 540, monthly: 1890 },
  { facility: "Hodan MCH", daily: 95, weekly: 660, monthly: 2340 },
  { facility: "Keysaney", daily: 65, weekly: 445, monthly: 1560 },
  { facility: "SOS", daily: 42, weekly: 280, monthly: 980 },
];

const coverageData = [
  { name: "Covered", value: 72, color: "hsl(195, 70%, 50%)" },
  { name: "Partially Covered", value: 18, color: "hsl(195, 70%, 75%)" },
  { name: "Uncovered", value: 10, color: "hsl(330, 55%, 65%)" },
];

const capacityTrend = [
  { month: "Sep", utilization: 68 },
  { month: "Oct", utilization: 72 },
  { month: "Nov", utilization: 76 },
  { month: "Dec", utilization: 74 },
  { month: "Jan", utilization: 79 },
  { month: "Feb", utilization: 82 },
];

interface GapItem {
  area: string;
  issue: string;
  severity: "high" | "medium" | "low";
  recommendation: string;
}

const gaps: GapItem[] = [
  { area: "Wadajir District", issue: "No operational MCH center", severity: "high", recommendation: "Reopen Wadajir MCH or deploy mobile clinic" },
  { area: "Keysaney Hospital", issue: "ECG Monitor out of service for 3+ months", severity: "medium", recommendation: "Procure replacement or repair unit" },
  { area: "Medina Hospital", issue: "Iron + Folic Acid stock critical (120 units)", severity: "high", recommendation: "Emergency resupply from central warehouse" },
  { area: "Northern Mogadishu", issue: "Only 1 hospital serving 400k population", severity: "medium", recommendation: "Expand Keysaney capacity or add satellite clinic" },
  { area: "SOS Hospital", issue: "DPT vaccine stock low (80 doses)", severity: "medium", recommendation: "Coordinate with UNICEF for vaccine shipment" },
  { area: "Rural Banadir", issue: "No mobile vaccination outreach active", severity: "low", recommendation: "Schedule quarterly mobile vaccination campaigns" },
];

const severityColors: Record<string, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-secondary/10 text-secondary-foreground",
  low: "bg-muted text-muted-foreground",
};

const GovMonitoring = () => {
  const totalDailyPatients = patientVolumes.reduce((s, f) => s + f.daily, 0);
  const avgCapacity = capacityTrend[capacityTrend.length - 1].utilization;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Monitoring & Evaluation</h2>
        <p className="text-muted-foreground text-sm mt-1">Real-time visibility of patient volumes, service coverage, and facility capacity.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Daily Patients" value={totalDailyPatients.toLocaleString()} change="+6%" positive />
        <StatCard icon={Hospital} label="Facility Utilization" value={`${avgCapacity}%`} change="+3%" positive />
        <StatCard icon={Eye} label="Service Coverage" value="72%" />
        <StatCard icon={AlertTriangle} label="Active Gaps" value={gaps.filter(g => g.severity === "high").length.toString()} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Patient Volumes */}
        <DashboardSection title="Daily Patient Volumes by Facility">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientVolumes} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="facility" tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="daily" name="Daily Patients" fill="hsl(195, 70%, 50%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* Service Coverage */}
        <DashboardSection title="Service Coverage Distribution">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={coverageData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={{ strokeWidth: 1 }}
                  fontSize={10}
                >
                  {coverageData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>
      </div>

      {/* Capacity Trend */}
      <DashboardSection title="Facility Capacity Utilization Trend">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={capacityTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" unit="%" domain={[50, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} formatter={(value: number) => [`${value}%`, "Utilization"]} />
              <Line type="monotone" dataKey="utilization" stroke="hsl(195, 70%, 50%)" strokeWidth={2} dot={{ fill: "hsl(195, 70%, 50%)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </DashboardSection>

      {/* Gaps & Recommendations */}
      <DashboardSection title="Identified Gaps & Recommendations">
        <div className="space-y-3">
          {gaps.map((gap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-start gap-3 p-4 rounded-lg border border-border hover:shadow-soft transition-shadow"
            >
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">{gap.area}</span>
                  <Badge className={`text-[10px] ${severityColors[gap.severity]}`}>{gap.severity}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{gap.issue}</p>
                <p className="text-xs text-primary mt-1">→ {gap.recommendation}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </DashboardSection>
    </div>
  );
};

export default GovMonitoring;

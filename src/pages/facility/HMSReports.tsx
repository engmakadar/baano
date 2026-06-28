import { motion } from "framer-motion";
import { FileText, Download, TrendingUp, Users, Activity } from "lucide-react";
import { DashboardSection, StatCard } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const weeklyData = [
  { day: "Mon", admitted: 12, discharged: 8, outpatient: 24 },
  { day: "Tue", admitted: 15, discharged: 10, outpatient: 30 },
  { day: "Wed", admitted: 10, discharged: 12, outpatient: 22 },
  { day: "Thu", admitted: 18, discharged: 14, outpatient: 28 },
  { day: "Fri", admitted: 14, discharged: 11, outpatient: 35 },
  { day: "Sat", admitted: 8, discharged: 6, outpatient: 18 },
  { day: "Sun", admitted: 5, discharged: 4, outpatient: 12 },
];

const monthlyTrend = [
  { month: "Jul", patients: 320 },
  { month: "Aug", patients: 380 },
  { month: "Sep", patients: 410 },
  { month: "Oct", patients: 390 },
  { month: "Nov", patients: 450 },
  { month: "Dec", patients: 480 },
];

const HMSReports = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Medical Reports</h2>
          <p className="text-muted-foreground text-sm mt-1">Hospital performance analytics and medical service reports.</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="weekly">
            <SelectTrigger className="w-32 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="w-4 h-4" /> Export PDF
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Patients (Month)" value="480" change="+6.7%" positive />
        <StatCard icon={Activity} label="Avg. Daily Visits" value="38" change="+4" positive />
        <StatCard icon={TrendingUp} label="Discharge Rate" value="87%" change="+2%" positive />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <DashboardSection title="Weekly Patient Flow">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="admitted" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="discharged" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outpatient" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        <DashboardSection title="Monthly Patient Trend">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>
      </div>

      <DashboardSection title="Report Categories">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Patient Census Report", desc: "Daily admissions, discharges, and bed occupancy", period: "Daily" },
            { title: "Service Utilization Report", desc: "Services provided by department and type", period: "Weekly" },
            { title: "USSD Booking Report", desc: "USSD-booked vs walk-in patient analysis", period: "Weekly" },
            { title: "Staff Performance Report", desc: "Doctor/nurse patient load and outcomes", period: "Monthly" },
            { title: "Disease Surveillance Report", desc: "Common diagnoses and disease patterns", period: "Monthly" },
            { title: "Financial Summary", desc: "Revenue, costs, and resource utilization", period: "Monthly" },
          ].map((report) => (
            <div key={report.title} className="p-4 rounded-lg border border-border hover:shadow-soft transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{report.period}</span>
              </div>
              <div className="text-sm font-semibold text-foreground mb-1">{report.title}</div>
              <div className="text-xs text-muted-foreground mb-3">{report.desc}</div>
              <Button variant="outline" size="sm" className="w-full text-xs">Generate Report</Button>
            </div>
          ))}
        </div>
      </DashboardSection>
    </div>
  );
};

export default HMSReports;

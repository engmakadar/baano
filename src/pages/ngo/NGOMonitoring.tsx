import { motion } from "framer-motion";
import {
  Users,
  Phone,
  CheckCircle2,
  Clock,
  Activity,
  TrendingUp,
} from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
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
  Legend,
} from "recharts";

const programEnrollment = [
  { name: "Vaccination Drive", enrolled: 342, booked: 289, served: 256, pending: 86 },
  { name: "Nutrition Support", enrolled: 198, booked: 165, served: 148, pending: 50 },
  { name: "Emergency Treatment", enrolled: 85, booked: 42, served: 30, pending: 55 },
  { name: "Prenatal Care", enrolled: 267, booked: 231, served: 210, pending: 57 },
  { name: "Child Outreach", enrolled: 412, booked: 398, served: 392, pending: 20 },
];

const serviceStatusData = [
  { name: "Served", value: 1036, color: "hsl(195, 70%, 50%)" },
  { name: "Booked (Pending)", value: 268, color: "hsl(195, 70%, 75%)" },
  { name: "Not Booked", value: 268, color: "hsl(330, 55%, 65%)" },
  { name: "Inactive", value: 120, color: "hsl(0, 0%, 75%)" },
];

const ussdBookingTrend = [
  { week: "Week 1", bookings: 45 },
  { week: "Week 2", bookings: 72 },
  { week: "Week 3", bookings: 98 },
  { week: "Week 4", bookings: 134 },
  { week: "Week 5", bookings: 112 },
  { week: "Week 6", bookings: 156 },
];

const NGOMonitoring = () => {
  const totalEnrolled = programEnrollment.reduce((s, p) => s + p.enrolled, 0);
  const totalBooked = programEnrollment.reduce((s, p) => s + p.booked, 0);
  const totalServed = programEnrollment.reduce((s, p) => s + p.served, 0);
  const totalPending = programEnrollment.reduce((s, p) => s + p.pending, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Monitoring & Service Tracking</h2>
        <p className="text-muted-foreground text-sm mt-1">Real-time overview of program performance and service delivery.</p>
      </motion.div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Enrolled" value={totalEnrolled.toLocaleString()} />
        <StatCard icon={Phone} label="USSD Bookings" value={totalBooked.toLocaleString()} change="+22%" positive />
        <StatCard icon={CheckCircle2} label="Services Received" value={totalServed.toLocaleString()} change="+8%" positive />
        <StatCard icon={Clock} label="Pending / Unserved" value={totalPending.toLocaleString()} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Enrollment vs Served by Program */}
        <DashboardSection title="Enrollment vs. Services by Program">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={programEnrollment} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="enrolled" name="Enrolled" fill="hsl(195, 70%, 50%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="booked" name="USSD Booked" fill="hsl(195, 70%, 70%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="served" name="Served" fill="hsl(330, 55%, 65%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* Service Status Pie */}
        <DashboardSection title="Beneficiary Service Status">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={{ strokeWidth: 1 }}
                  fontSize={10}
                >
                  {serviceStatusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>
      </div>

      {/* USSD Booking Trend */}
      <DashboardSection title="USSD Booking Trend (Last 6 Weeks)">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ussdBookingTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="bookings" name="USSD Bookings" fill="hsl(195, 70%, 50%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </DashboardSection>

      {/* Program Performance Table */}
      <DashboardSection title="Program Performance Summary">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Program</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Enrolled</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Booked</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Served</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Pending</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground">Completion</th>
              </tr>
            </thead>
            <tbody>
              {programEnrollment.map((p) => {
                const completion = p.enrolled > 0 ? Math.round((p.served / p.enrolled) * 100) : 0;
                return (
                  <tr key={p.name} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-2.5 px-3 font-medium text-foreground text-xs">{p.name}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{p.enrolled}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{p.booked}</td>
                    <td className="text-right py-2.5 px-3 text-xs text-primary font-medium">{p.served}</td>
                    <td className="text-right py-2.5 px-3 text-xs">{p.pending}</td>
                    <td className="text-right py-2.5 px-3">
                      <span className={`text-xs font-semibold ${completion >= 80 ? "text-primary" : completion >= 50 ? "text-secondary-foreground" : "text-destructive"}`}>
                        {completion}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </DashboardSection>
    </div>
  );
};

export default NGOMonitoring;

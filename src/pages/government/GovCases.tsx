import { useState } from "react";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Search,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Users,
  Syringe,
  Heart,
  Baby,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const casesByWeek = [
  { week: "Week 1", accepted: 340, served: 312 },
  { week: "Week 2", accepted: 405, served: 378 },
  { week: "Week 3", accepted: 389, served: 364 },
  { week: "Week 4", accepted: 452, served: 421 },
];

interface HealthCase {
  id: string;
  patient: string;
  category: string;
  facility: string;
  date: string;
  status: "accepted" | "served" | "pending" | "follow_up";
  doctor: string;
}

const statusColors: Record<string, string> = {
  accepted: "bg-primary/10 text-primary",
  served: "bg-primary/15 text-primary",
  pending: "bg-secondary/10 text-secondary-foreground",
  follow_up: "bg-accent text-accent-foreground",
};

const mockCases: HealthCase[] = [
  { id: "CS-4521", patient: "Amina Hassan", category: "Outpatient", facility: "Banadir Hospital", date: "2026-02-07", status: "served", doctor: "Dr. Abdi Mohamed" },
  { id: "CS-4520", patient: "Mohamed Ali", category: "Vaccination", facility: "Hodan MCH Center", date: "2026-02-07", status: "served", doctor: "Halima Omar" },
  { id: "CS-4519", patient: "Fatima Omar", category: "Maternal Care", facility: "Hodan MCH Center", date: "2026-02-07", status: "accepted", doctor: "Sahra Ibrahim" },
  { id: "CS-4518", patient: "Yusuf Ibrahim", category: "Child Healthcare", facility: "SOS Hospital", date: "2026-02-06", status: "follow_up", doctor: "Dr. Fatima Ali" },
  { id: "CS-4517", patient: "Halima Abdi", category: "Outpatient", facility: "Medina Hospital", date: "2026-02-06", status: "pending", doctor: "Dr. Noor Abdi" },
  { id: "CS-4516", patient: "Ahmed Nur", category: "Vaccination", facility: "Banadir Hospital", date: "2026-02-06", status: "served", doctor: "Dr. Abdi Mohamed" },
  { id: "CS-4515", patient: "Sahra Jama", category: "Maternal Care", facility: "Wadajir MCH Center", date: "2026-02-05", status: "served", doctor: "Sahra Ibrahim" },
  { id: "CS-4514", patient: "Abdirahman Osman", category: "Outpatient", facility: "Keysaney Hospital", date: "2026-02-05", status: "accepted", doctor: "Amina Nur" },
];

const GovCases = () => {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = mockCases.filter((c) => {
    const matchesSearch = c.patient.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === "all" || c.category.toLowerCase().includes(filterCategory.toLowerCase());
    const matchesStatus = filterStatus === "all" || c.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Case & Service Management</h2>
        <p className="text-muted-foreground text-sm mt-1">Monitor healthcare cases handled by public facilities.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Stethoscope} label="Cases Today" value="87" change="+12" positive />
        <StatCard icon={CheckCircle2} label="Served This Week" value="1,475" change="+8%" positive />
        <StatCard icon={Clock} label="Pending Cases" value="34" />
        <StatCard icon={AlertTriangle} label="Follow-ups Needed" value="18" change="-3" positive />
      </div>

      {/* Weekly Chart */}
      <DashboardSection title="Cases Accepted vs. Served (Last 4 Weeks)">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={casesByWeek} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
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
              <Bar dataKey="accepted" name="Accepted" fill="hsl(195, 70%, 50%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="served" name="Served" fill="hsl(330, 55%, 65%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </DashboardSection>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search cases by patient or ID..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Categories" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="outpatient">Outpatient</SelectItem>
            <SelectItem value="vaccination">Vaccination</SelectItem>
            <SelectItem value="maternal">Maternal Care</SelectItem>
            <SelectItem value="child">Child Healthcare</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="All Statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="accepted">Accepted</SelectItem>
            <SelectItem value="served">Served</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="follow_up">Follow-up</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Cases Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-semibold">Case ID</TableHead>
                <TableHead className="text-xs font-semibold">Patient</TableHead>
                <TableHead className="text-xs font-semibold">Category</TableHead>
                <TableHead className="text-xs font-semibold">Facility</TableHead>
                <TableHead className="text-xs font-semibold">Doctor / Nurse</TableHead>
                <TableHead className="text-xs font-semibold">Date</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="text-xs font-mono text-muted-foreground">{c.id}</TableCell>
                  <TableCell className="text-sm font-medium text-foreground">{c.patient}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">{c.category}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{c.facility}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{c.doctor}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{c.date}</span>
                  </TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${statusColors[c.status]}`}>
                      {c.status === "follow_up" ? "Follow-up" : c.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Stethoscope className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No cases found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GovCases;

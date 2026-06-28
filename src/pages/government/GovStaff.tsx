import { useState } from "react";
import { motion } from "framer-motion";
import {
  UserCog,
  Plus,
  Search,
  Hospital,
  Calendar,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Staff {
  id: string;
  name: string;
  role: "doctor" | "nurse" | "midwife" | "pharmacist" | "support";
  department: string;
  facility: string;
  phone: string;
  email: string;
  status: "active" | "on_leave" | "inactive";
  hireDate: string;
  schedule: string;
}

const roleLabels: Record<string, string> = {
  doctor: "Doctor",
  nurse: "Nurse",
  midwife: "Midwife",
  pharmacist: "Pharmacist",
  support: "Support Staff",
};

const statusColors: Record<string, string> = {
  active: "bg-primary/10 text-primary",
  on_leave: "bg-secondary/10 text-secondary-foreground",
  inactive: "bg-muted text-muted-foreground",
};

const mockStaff: Staff[] = [
  { id: "STF-001", name: "Dr. Abdi Mohamed Hassan", role: "doctor", department: "Emergency", facility: "Banadir Hospital", phone: "+252 61 234 5678", email: "abdi.h@gov.so", status: "active", hireDate: "2022-03-15", schedule: "Mon–Fri, 8AM–4PM" },
  { id: "STF-002", name: "Halima Omar Farah", role: "nurse", department: "Maternity", facility: "Hodan MCH Center", phone: "+252 61 345 6789", email: "halima.f@gov.so", status: "active", hireDate: "2023-01-10", schedule: "Mon–Sat, 7AM–3PM" },
  { id: "STF-003", name: "Dr. Fatima Ali Noor", role: "doctor", department: "Pediatrics", facility: "SOS Hospital", phone: "+252 62 456 7890", email: "fatima.n@gov.so", status: "active", hireDate: "2021-07-20", schedule: "Mon–Fri, 8AM–4PM" },
  { id: "STF-004", name: "Sahra Ibrahim Ahmed", role: "midwife", department: "MCH", facility: "Hodan MCH Center", phone: "+252 61 567 8901", email: "sahra.a@gov.so", status: "active", hireDate: "2023-06-01", schedule: "Mon–Fri, 8AM–4PM" },
  { id: "STF-005", name: "Mohamed Yusuf Ali", role: "pharmacist", department: "Pharmacy", facility: "Medina Hospital", phone: "+252 63 678 9012", email: "mohamed.a@gov.so", status: "on_leave", hireDate: "2022-09-15", schedule: "Mon–Sat, 9AM–5PM" },
  { id: "STF-006", name: "Amina Nur Hassan", role: "nurse", department: "Outpatient", facility: "Keysaney Hospital", phone: "+252 61 789 0123", email: "amina.h@gov.so", status: "active", hireDate: "2024-02-01", schedule: "Shifts (Rotating)" },
  { id: "STF-007", name: "Ahmed Jama Osman", role: "support", department: "Admin", facility: "Digfer Hospital", phone: "+252 61 890 1234", email: "ahmed.o@gov.so", status: "inactive", hireDate: "2020-11-01", schedule: "—" },
  { id: "STF-008", name: "Dr. Noor Abdi Warsame", role: "doctor", department: "Surgery", facility: "Digfer Hospital", phone: "+252 62 901 2345", email: "noor.w@gov.so", status: "active", hireDate: "2019-04-10", schedule: "Mon–Fri, 8AM–4PM" },
];

const GovStaff = () => {
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = mockStaff.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.facility.toLowerCase().includes(search.toLowerCase());
    const matchesRole = filterRole === "all" || s.role === filterRole;
    const matchesStatus = filterStatus === "all" || s.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Healthcare Staff Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Hire, assign, and manage healthcare professionals across facilities.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-gold text-secondary-foreground hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" /> Hire Staff
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Add Healthcare Staff</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="e.g. Dr. Abdi Mohamed" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="doctor">Doctor</SelectItem>
                      <SelectItem value="nurse">Nurse</SelectItem>
                      <SelectItem value="midwife">Midwife</SelectItem>
                      <SelectItem value="pharmacist">Pharmacist</SelectItem>
                      <SelectItem value="support">Support Staff</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input placeholder="e.g. Emergency" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Assigned Facility</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select facility" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="banadir">Banadir Hospital</SelectItem>
                    <SelectItem value="hodan">Hodan MCH Center</SelectItem>
                    <SelectItem value="medina">Medina Hospital</SelectItem>
                    <SelectItem value="keysaney">Keysaney Hospital</SelectItem>
                    <SelectItem value="sos">SOS Hospital</SelectItem>
                    <SelectItem value="digfer">Digfer Hospital</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input placeholder="+252 6X XXX XXXX" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="name@gov.so" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Hire Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Duty Schedule</Label>
                  <Input placeholder="e.g. Mon–Fri, 8AM–4PM" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button className="bg-gradient-gold text-secondary-foreground hover:opacity-90" onClick={() => setDialogOpen(false)}>Add Staff</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search staff or facility..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filterRole} onValueChange={setFilterRole}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Roles" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="doctor">Doctor</SelectItem>
            <SelectItem value="nurse">Nurse</SelectItem>
            <SelectItem value="midwife">Midwife</SelectItem>
            <SelectItem value="pharmacist">Pharmacist</SelectItem>
            <SelectItem value="support">Support Staff</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="All Statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="on_leave">On Leave</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-foreground">{mockStaff.length}</div>
          <div className="text-xs text-muted-foreground">Total Staff</div>
        </div>
        {Object.entries(roleLabels).map(([key, label]) => (
          <div key={key} className="bg-card border border-border rounded-lg p-3 text-center">
            <div className="text-xl font-display font-bold text-primary">{mockStaff.filter(s => s.role === key).length}</div>
            <div className="text-xs text-muted-foreground">{label}s</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-semibold">ID</TableHead>
                <TableHead className="text-xs font-semibold">Name</TableHead>
                <TableHead className="text-xs font-semibold">Role</TableHead>
                <TableHead className="text-xs font-semibold">Department</TableHead>
                <TableHead className="text-xs font-semibold">Facility</TableHead>
                <TableHead className="text-xs font-semibold">Schedule</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id} className="cursor-pointer">
                  <TableCell className="text-xs font-mono text-muted-foreground">{s.id}</TableCell>
                  <TableCell>
                    <div className="text-sm font-medium text-foreground">{s.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="flex items-center gap-0.5"><Phone className="w-3 h-3" />{s.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">{roleLabels[s.role]}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{s.department}</TableCell>
                  <TableCell className="text-xs">
                    <span className="flex items-center gap-1"><Hospital className="w-3 h-3 text-muted-foreground" />{s.facility}</span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{s.schedule}</span>
                  </TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${statusColors[s.status]}`}>
                      {s.status === "on_leave" ? "On Leave" : s.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <UserCog className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No staff found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GovStaff;

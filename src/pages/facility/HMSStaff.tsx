import { useState } from "react";
import { motion } from "framer-motion";
import { Stethoscope, Plus, Search } from "lucide-react";
import { DashboardSection, StatCard } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const staffMembers = [
  { id: "STF-101", name: "Dr. Abdirahman Hassan", role: "Doctor", department: "General Medicine", shift: "Morning", status: "on-duty", patients: 12 },
  { id: "STF-102", name: "Dr. Hawa Mohamed", role: "Doctor", department: "Obstetrics", shift: "Morning", status: "on-duty", patients: 8 },
  { id: "STF-103", name: "Nurse Sahra Ali", role: "Nurse", department: "Pediatrics", shift: "Afternoon", status: "off-duty", patients: 0 },
  { id: "STF-104", name: "Nurse Khadija Omar", role: "Nurse", department: "Vaccination", shift: "Morning", status: "on-duty", patients: 15 },
  { id: "STF-105", name: "Dr. Mohamed Farah", role: "Doctor", department: "Emergency", shift: "Night", status: "on-duty", patients: 6 },
  { id: "STF-106", name: "Midwife Asha Ibrahim", role: "Midwife", department: "MCH", shift: "Morning", status: "on-duty", patients: 10 },
];

const statusColors: Record<string, string> = {
  "on-duty": "bg-primary/10 text-primary",
  "off-duty": "bg-muted text-muted-foreground",
  "on-leave": "bg-secondary/20 text-secondary-foreground",
};

const HMSStaff = () => {
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  const filtered = staffMembers.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "all" || s.role.toLowerCase() === filterRole;
    return matchSearch && matchRole;
  });

  const onDuty = staffMembers.filter((s) => s.status === "on-duty").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Staff & Doctor Management</h2>
        <p className="text-muted-foreground text-sm mt-1">Manage healthcare staff, duty schedules, and department assignments.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Stethoscope} label="Total Staff" value={String(staffMembers.length)} />
        <StatCard icon={Stethoscope} label="On Duty" value={String(onDuty)} change={`${Math.round((onDuty / staffMembers.length) * 100)}%`} positive />
        <StatCard icon={Stethoscope} label="Active Patients" value={String(staffMembers.reduce((s, m) => s + m.patients, 0))} />
      </div>

      <DashboardSection
        title="Staff Directory"
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5"><Plus className="w-4 h-4" /> Add Staff</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Staff Member</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Enter full name" />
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
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Department</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Medicine</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                        <SelectItem value="obstetrics">Obstetrics</SelectItem>
                        <SelectItem value="pediatrics">Pediatrics</SelectItem>
                        <SelectItem value="mch">MCH</SelectItem>
                        <SelectItem value="pharmacy">Pharmacy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Shift</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select shift" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning</SelectItem>
                      <SelectItem value="afternoon">Afternoon</SelectItem>
                      <SelectItem value="night">Night</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">Add Staff Member</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search staff..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="doctor">Doctors</SelectItem>
              <SelectItem value="nurse">Nurses</SelectItem>
              <SelectItem value="midwife">Midwives</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Name</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Role</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Department</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Shift</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Patients</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{s.id}</td>
                  <td className="py-3 px-3 font-medium text-foreground">{s.name}</td>
                  <td className="py-3 px-3 text-muted-foreground">{s.role}</td>
                  <td className="py-3 px-3 text-muted-foreground">{s.department}</td>
                  <td className="py-3 px-3 text-muted-foreground">{s.shift}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[s.status]}`}>{s.status}</span>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground">{s.patients}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardSection>
    </div>
  );
};

export default HMSStaff;

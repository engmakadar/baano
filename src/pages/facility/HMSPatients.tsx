import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Search, Plus, Eye } from "lucide-react";
import { DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const patients = [
  { id: "PT-1001", name: "Hassan Mohamed", age: 34, gender: "Male", phone: "+252 61 234 5678", status: "admitted", ward: "Ward A", regDate: "2025-12-01" },
  { id: "PT-1002", name: "Amina Abdi", age: 28, gender: "Female", phone: "+252 61 345 6789", status: "outpatient", ward: "—", regDate: "2025-12-05" },
  { id: "PT-1003", name: "Yusuf Ali", age: 45, gender: "Male", phone: "+252 61 456 7890", status: "admitted", ward: "Ward C", regDate: "2025-11-20" },
  { id: "PT-1004", name: "Fatima Omar", age: 22, gender: "Female", phone: "+252 61 567 8901", status: "discharged", ward: "—", regDate: "2025-11-15" },
  { id: "PT-1005", name: "Ahmed Ibrahim", age: 55, gender: "Male", phone: "+252 61 678 9012", status: "admitted", ward: "Ward B", regDate: "2025-12-08" },
  { id: "PT-1006", name: "Halima Farah", age: 31, gender: "Female", phone: "+252 61 789 0123", status: "outpatient", ward: "—", regDate: "2025-12-10" },
];

const statusColors: Record<string, string> = {
  admitted: "bg-primary/10 text-primary",
  outpatient: "bg-secondary/20 text-secondary-foreground",
  discharged: "bg-muted text-muted-foreground",
};

const HMSPatients = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = patients.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Patient Registration & Records</h2>
        <p className="text-muted-foreground text-sm mt-1">Manage patient registration, medical records, and admissions.</p>
      </motion.div>

      <DashboardSection
        title="Patient Registry"
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="w-4 h-4" /> Register Patient
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Register New Patient</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="Enter full name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="+252 XX XXX XXXX" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Age</Label>
                    <Input type="number" placeholder="Age" />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admitted">Admitted</SelectItem>
                        <SelectItem value="outpatient">Outpatient</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Ward (if admitted)</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select ward" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ward-a">Ward A</SelectItem>
                      <SelectItem value="ward-b">Ward B</SelectItem>
                      <SelectItem value="ward-c">Ward C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">Register Patient</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search patients..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="admitted">Admitted</SelectItem>
              <SelectItem value="outpatient">Outpatient</SelectItem>
              <SelectItem value="discharged">Discharged</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Name</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Age</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Gender</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Phone</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Ward</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Registered</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                  <td className="py-3 px-3 font-medium text-foreground">{p.name}</td>
                  <td className="py-3 px-3 text-muted-foreground">{p.age}</td>
                  <td className="py-3 px-3 text-muted-foreground">{p.gender}</td>
                  <td className="py-3 px-3 text-muted-foreground">{p.phone}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[p.status]}`}>{p.status}</span>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground">{p.ward}</td>
                  <td className="py-3 px-3 text-xs text-muted-foreground">{p.regDate}</td>
                  <td className="py-3 px-3">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardSection>
    </div>
  );
};

export default HMSPatients;

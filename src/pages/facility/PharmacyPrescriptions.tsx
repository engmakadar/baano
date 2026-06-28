import { useState } from "react";
import { motion } from "framer-motion";
import { Syringe, Search, Plus, Eye } from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const prescriptions = [
  { id: "RX-5001", patient: "Hassan Mohamed", patientId: "PT-1001", doctor: "Dr. Abdirahman", medication: "Amoxicillin 500mg", dosage: "3x daily, 7 days", date: "2025-12-10", status: "pending", source: "HMS" },
  { id: "RX-5002", patient: "Amina Abdi", patientId: "PT-1002", doctor: "Dr. Hawa", medication: "Ferrous Sulfate + Folic Acid", dosage: "1x daily, 30 days", date: "2025-12-10", status: "dispensed", source: "MCH" },
  { id: "RX-5003", patient: "Yusuf Ali", patientId: "PT-1003", doctor: "Dr. Abdirahman", medication: "Artemether-Lumefantrine (ACT)", dosage: "2x daily, 3 days", date: "2025-12-09", status: "dispensed", source: "HMS" },
  { id: "RX-5004", patient: "Fatima Omar", patientId: "PT-1004", doctor: "Nurse Sahra", medication: "Plumpy'nut (RUTF)", dosage: "2 sachets daily", date: "2025-12-09", status: "pending", source: "MCH" },
  { id: "RX-5005", patient: "Ahmed Ibrahim", patientId: "PT-1005", doctor: "Dr. Mohamed", medication: "Amlodipine 5mg", dosage: "1x daily, ongoing", date: "2025-12-08", status: "dispensed", source: "HMS" },
  { id: "RX-5006", patient: "Halima Farah", patientId: "PT-1006", doctor: "Nurse Khadija", medication: "Paracetamol 250mg (Syrup)", dosage: "3x daily, 5 days", date: "2025-12-10", status: "pending", source: "MCH" },
];

const statusColors: Record<string, string> = {
  pending: "bg-secondary/20 text-secondary-foreground",
  dispensed: "bg-primary/10 text-primary",
  cancelled: "bg-destructive/10 text-destructive",
};

const sourceColors: Record<string, string> = {
  HMS: "bg-primary/10 text-primary",
  MCH: "bg-secondary/20 text-secondary-foreground",
};

const PharmacyPrescriptions = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = prescriptions.filter((p) => {
    const matchSearch = p.patient.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const pendingCount = prescriptions.filter((p) => p.status === "pending").length;
  const dispensedToday = prescriptions.filter((p) => p.status === "dispensed" && p.date === "2025-12-10").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Prescription Management</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Manage prescriptions from Hospital and MCH patient records.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Syringe} label="Total Prescriptions" value={String(prescriptions.length)} />
        <StatCard icon={Syringe} label="Pending Dispensing" value={String(pendingCount)} />
        <StatCard icon={Syringe} label="Dispensed Today" value={String(dispensedToday)} change="+3" positive />
      </div>

      <DashboardSection
        title="Prescriptions"
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5"><Plus className="w-4 h-4" /> New Prescription</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Prescription</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Patient ID</Label>
                    <Input placeholder="PT-XXXX" />
                  </div>
                  <div className="space-y-2">
                    <Label>Source</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hms">Hospital (HMS)</SelectItem>
                        <SelectItem value="mch">MCH Portal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Medication</Label>
                  <Input placeholder="Medicine name and strength" />
                </div>
                <div className="space-y-2">
                  <Label>Dosage Instructions</Label>
                  <Textarea placeholder="e.g. 3x daily, 7 days" className="h-20" />
                </div>
                <Button className="w-full">Create Prescription</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search prescriptions..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="dispensed">Dispensed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">RX ID</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Prescribed By</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Medication</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Dosage</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Source</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{p.patient}</div>
                    <div className="text-xs text-muted-foreground">{p.patientId}</div>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground">{p.doctor}</td>
                  <td className="py-3 px-3 text-foreground font-medium">{p.medication}</td>
                  <td className="py-3 px-3 text-xs text-muted-foreground">{p.dosage}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${sourceColors[p.source]}`}>{p.source}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[p.status]}`}>{p.status}</span>
                  </td>
                  <td className="py-3 px-3">
                    {p.status === "pending" && (
                      <Button size="sm" className="h-7 text-xs">Dispense</Button>
                    )}
                    {p.status === "dispensed" && (
                      <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="w-4 h-4" /></Button>
                    )}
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

export default PharmacyPrescriptions;

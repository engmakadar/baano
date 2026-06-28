import { useState } from "react";
import { motion } from "framer-motion";
import {
  Hospital,
  Plus,
  Search,
  MapPin,
  Activity,
  Users,
  Stethoscope,
  CheckCircle2,
  XCircle,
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Facility {
  id: string;
  name: string;
  type: "hospital" | "mch";
  location: string;
  catchmentArea: string;
  services: string[];
  status: "operational" | "under_maintenance" | "closed";
  staff: number;
  patients: number;
  programs: number;
}

const mockFacilities: Facility[] = [
  { id: "FAC-001", name: "Banadir Hospital", type: "hospital", location: "Mogadishu", catchmentArea: "Banadir Region", services: ["Emergency", "Surgery", "Maternity", "Pharmacy"], status: "operational", staff: 245, patients: 1280, programs: 8 },
  { id: "FAC-002", name: "Hodan MCH Center", type: "mch", location: "Hodan, Mogadishu", catchmentArea: "Hodan District", services: ["Prenatal Care", "Postnatal Care", "Child Health", "Vaccination"], status: "operational", staff: 42, patients: 640, programs: 5 },
  { id: "FAC-003", name: "Medina Hospital", type: "hospital", location: "Medina, Mogadishu", catchmentArea: "Medina District", services: ["Outpatient", "Emergency", "Lab", "Pharmacy"], status: "operational", staff: 128, patients: 890, programs: 6 },
  { id: "FAC-004", name: "Wadajir MCH Center", type: "mch", location: "Wadajir, Mogadishu", catchmentArea: "Wadajir District", services: ["Prenatal Care", "Vaccination", "Nutrition"], status: "under_maintenance", staff: 28, patients: 310, programs: 3 },
  { id: "FAC-005", name: "Keysaney Hospital", type: "hospital", location: "Karaan, Mogadishu", catchmentArea: "Northern Mogadishu", services: ["Surgery", "Emergency", "Maternity", "Lab"], status: "operational", staff: 156, patients: 720, programs: 5 },
  { id: "FAC-006", name: "SOS Hospital", type: "hospital", location: "Dharkenley, Mogadishu", catchmentArea: "Southern Mogadishu", services: ["Pediatrics", "Outpatient", "Pharmacy"], status: "operational", staff: 98, patients: 540, programs: 4 },
  { id: "FAC-007", name: "Yaqshid MCH Center", type: "mch", location: "Yaqshid, Mogadishu", catchmentArea: "Yaqshid District", services: ["Prenatal Care", "Child Health"], status: "closed", staff: 0, patients: 0, programs: 0 },
  { id: "FAC-008", name: "Digfer Hospital", type: "hospital", location: "Waberi, Mogadishu", catchmentArea: "Central Mogadishu", services: ["Emergency", "Surgery", "ICU", "Lab", "Pharmacy"], status: "operational", staff: 312, patients: 1450, programs: 10 },
];

const statusConfig: Record<string, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  operational: { label: "Operational", className: "bg-primary/10 text-primary", icon: CheckCircle2 },
  under_maintenance: { label: "Maintenance", className: "bg-secondary/10 text-secondary-foreground", icon: Activity },
  closed: { label: "Closed", className: "bg-destructive/10 text-destructive", icon: XCircle },
};

const GovFacilities = () => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = mockFacilities.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || f.type === filterType;
    const matchesStatus = filterStatus === "all" || f.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Facility Management</h2>
          <p className="text-muted-foreground text-sm mt-1">Register and manage public hospitals and MCH centers.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-gold text-secondary-foreground hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" /> Register Facility
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Register New Facility</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Facility Name</Label>
                <Input placeholder="e.g. Banadir Hospital" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Facility Type</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hospital">Hospital</SelectItem>
                      <SelectItem value="mch">MCH Center</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Operational Status</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="operational">Operational</SelectItem>
                      <SelectItem value="under_maintenance">Under Maintenance</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input placeholder="e.g. Hodan, Mogadishu" />
                </div>
                <div className="space-y-2">
                  <Label>Catchment Area</Label>
                  <Input placeholder="e.g. Hodan District" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Available Services</Label>
                <Textarea placeholder="Emergency, Surgery, Maternity, Pharmacy..." rows={2} />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button className="bg-gradient-gold text-secondary-foreground hover:opacity-90" onClick={() => setDialogOpen(false)}>Register Facility</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search facilities..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="All Types" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="hospital">Hospital</SelectItem>
            <SelectItem value="mch">MCH Center</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="operational">Operational</SelectItem>
            <SelectItem value="under_maintenance">Under Maintenance</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-foreground">{mockFacilities.length}</div>
          <div className="text-xs text-muted-foreground">Total Facilities</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-primary">{mockFacilities.filter(f => f.type === "hospital").length}</div>
          <div className="text-xs text-muted-foreground">Hospitals</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-foreground">{mockFacilities.filter(f => f.type === "mch").length}</div>
          <div className="text-xs text-muted-foreground">MCH Centers</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 text-center">
          <div className="text-xl font-display font-bold text-primary">{mockFacilities.filter(f => f.status === "operational").length}</div>
          <div className="text-xs text-muted-foreground">Operational</div>
        </div>
      </div>

      {/* Facility Cards */}
      <div className="grid gap-4">
        {filtered.map((facility, i) => {
          const sc = statusConfig[facility.status];
          const StatusIcon = sc.icon;
          return (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-card border border-border rounded-xl p-5 hover:shadow-card transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                  <Hospital className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{facility.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {facility.location} · Catchment: {facility.catchmentArea}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">{facility.type === "hospital" ? "Hospital" : "MCH"}</Badge>
                      <Badge className={`text-xs ${sc.className}`}>
                        <StatusIcon className="w-3 h-3 mr-1" /> {sc.label}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{facility.staff} Staff</span>
                    <span className="flex items-center gap-1"><Stethoscope className="w-3.5 h-3.5" />{facility.patients.toLocaleString()} Patients</span>
                    <span className="flex items-center gap-1"><Activity className="w-3.5 h-3.5" />{facility.programs} Programs</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {facility.services.map((s) => (
                      <Badge key={s} variant="outline" className="text-[10px] font-normal">{s}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Hospital className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No facilities found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GovFacilities;

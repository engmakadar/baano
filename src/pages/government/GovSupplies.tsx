import { useState } from "react";
import { motion } from "framer-motion";
import {
  Pill,
  Search,
  Plus,
  AlertTriangle,
  Package,
  Wrench,
  Hospital,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";

interface Medication {
  id: string;
  name: string;
  category: string;
  facility: string;
  stockLevel: number;
  unit: string;
  expiry: string;
  status: "adequate" | "low" | "critical" | "expired";
}

interface Equipment {
  id: string;
  name: string;
  type: string;
  facility: string;
  status: "operational" | "maintenance" | "out_of_service";
  lastMaintenance: string;
  nextMaintenance: string;
}

const stockColors: Record<string, string> = {
  adequate: "bg-primary/10 text-primary",
  low: "bg-secondary/10 text-secondary-foreground",
  critical: "bg-destructive/10 text-destructive",
  expired: "bg-muted text-muted-foreground",
};

const equipmentColors: Record<string, string> = {
  operational: "bg-primary/10 text-primary",
  maintenance: "bg-secondary/10 text-secondary-foreground",
  out_of_service: "bg-destructive/10 text-destructive",
};

const mockMedications: Medication[] = [
  { id: "MED-001", name: "Amoxicillin 500mg", category: "Antibiotic", facility: "Banadir Hospital", stockLevel: 2400, unit: "tablets", expiry: "2027-03-15", status: "adequate" },
  { id: "MED-002", name: "Artemether/Lumefantrine", category: "Antimalarial", facility: "Medina Hospital", stockLevel: 350, unit: "packs", expiry: "2026-08-20", status: "low" },
  { id: "MED-003", name: "Oral Rehydration Salts", category: "ORS", facility: "Hodan MCH Center", stockLevel: 1800, unit: "sachets", expiry: "2027-01-10", status: "adequate" },
  { id: "MED-004", name: "Paracetamol 500mg", category: "Analgesic", facility: "Digfer Hospital", stockLevel: 5000, unit: "tablets", expiry: "2027-06-30", status: "adequate" },
  { id: "MED-005", name: "Iron + Folic Acid", category: "Supplement", facility: "Hodan MCH Center", stockLevel: 120, unit: "bottles", expiry: "2026-04-15", status: "critical" },
  { id: "MED-006", name: "Polio Vaccine (OPV)", category: "Vaccine", facility: "Banadir Hospital", stockLevel: 3200, unit: "doses", expiry: "2026-09-01", status: "adequate" },
  { id: "MED-007", name: "Metformin 850mg", category: "Antidiabetic", facility: "Keysaney Hospital", stockLevel: 0, unit: "tablets", expiry: "2025-12-31", status: "expired" },
  { id: "MED-008", name: "DPT Vaccine", category: "Vaccine", facility: "SOS Hospital", stockLevel: 80, unit: "doses", expiry: "2026-05-15", status: "low" },
];

const mockEquipment: Equipment[] = [
  { id: "EQP-001", name: "Ultrasound Machine", type: "Diagnostic", facility: "Hodan MCH Center", status: "operational", lastMaintenance: "2026-01-10", nextMaintenance: "2026-04-10" },
  { id: "EQP-002", name: "X-Ray Machine", type: "Diagnostic", facility: "Banadir Hospital", status: "operational", lastMaintenance: "2025-12-20", nextMaintenance: "2026-03-20" },
  { id: "EQP-003", name: "Ventilator", type: "ICU", facility: "Digfer Hospital", status: "operational", lastMaintenance: "2026-01-05", nextMaintenance: "2026-04-05" },
  { id: "EQP-004", name: "Autoclave Sterilizer", type: "Sterilization", facility: "Medina Hospital", status: "maintenance", lastMaintenance: "2026-02-01", nextMaintenance: "2026-02-15" },
  { id: "EQP-005", name: "ECG Monitor", type: "Monitoring", facility: "Keysaney Hospital", status: "out_of_service", lastMaintenance: "2025-11-01", nextMaintenance: "—" },
  { id: "EQP-006", name: "Delivery Bed", type: "Maternity", facility: "Wadajir MCH Center", status: "operational", lastMaintenance: "2025-10-15", nextMaintenance: "2026-04-15" },
  { id: "EQP-007", name: "Vaccine Refrigerator", type: "Cold Chain", facility: "SOS Hospital", status: "operational", lastMaintenance: "2026-01-20", nextMaintenance: "2026-07-20" },
];

const GovSupplies = () => {
  const [medSearch, setMedSearch] = useState("");
  const [eqSearch, setEqSearch] = useState("");
  const [filterStock, setFilterStock] = useState("all");
  const [filterEqStatus, setFilterEqStatus] = useState("all");
  const [addMedOpen, setAddMedOpen] = useState(false);

  const filteredMeds = mockMedications.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(medSearch.toLowerCase()) || m.facility.toLowerCase().includes(medSearch.toLowerCase());
    const matchesStock = filterStock === "all" || m.status === filterStock;
    return matchesSearch && matchesStock;
  });

  const filteredEquipment = mockEquipment.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(eqSearch.toLowerCase()) || e.facility.toLowerCase().includes(eqSearch.toLowerCase());
    const matchesStatus = filterEqStatus === "all" || e.status === filterEqStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Medication & Equipment Support</h2>
        <p className="text-muted-foreground text-sm mt-1">Manage medication distribution, stock levels, and medical equipment across facilities.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Pill} label="Active Medications" value="156" />
        <StatCard icon={AlertTriangle} label="Low / Critical Stock" value="14" change="+3" />
        <StatCard icon={Package} label="Equipment Items" value="89" />
        <StatCard icon={Wrench} label="Under Maintenance" value="5" />
      </div>

      <Tabs defaultValue="medications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="medications">Medications</TabsTrigger>
          <TabsTrigger value="equipment">Equipment</TabsTrigger>
        </TabsList>

        {/* MEDICATIONS TAB */}
        <TabsContent value="medications" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search medications or facilities..." className="pl-9" value={medSearch} onChange={(e) => setMedSearch(e.target.value)} />
            </div>
            <Select value={filterStock} onValueChange={setFilterStock}>
              <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Levels" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="adequate">Adequate</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
            <Dialog open={addMedOpen} onOpenChange={setAddMedOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-secondary-foreground hover:opacity-90">
                  <Plus className="w-4 h-4 mr-2" /> Add Medication
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-display">Register Medication</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label>Medication Name</Label>
                    <Input placeholder="e.g. Amoxicillin 500mg" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Input placeholder="e.g. Antibiotic" />
                    </div>
                    <div className="space-y-2">
                      <Label>Unit</Label>
                      <Input placeholder="e.g. tablets, doses" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Stock Level</Label>
                      <Input type="number" placeholder="e.g. 2400" />
                    </div>
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Facility</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select facility" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="banadir">Banadir Hospital</SelectItem>
                        <SelectItem value="hodan">Hodan MCH Center</SelectItem>
                        <SelectItem value="medina">Medina Hospital</SelectItem>
                        <SelectItem value="digfer">Digfer Hospital</SelectItem>
                        <SelectItem value="sos">SOS Hospital</SelectItem>
                        <SelectItem value="keysaney">Keysaney Hospital</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <Button variant="outline" onClick={() => setAddMedOpen(false)}>Cancel</Button>
                    <Button className="bg-gradient-gold text-secondary-foreground hover:opacity-90" onClick={() => setAddMedOpen(false)}>Add Medication</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-semibold">ID</TableHead>
                    <TableHead className="text-xs font-semibold">Medication</TableHead>
                    <TableHead className="text-xs font-semibold">Category</TableHead>
                    <TableHead className="text-xs font-semibold">Facility</TableHead>
                    <TableHead className="text-xs font-semibold">Stock</TableHead>
                    <TableHead className="text-xs font-semibold">Expiry</TableHead>
                    <TableHead className="text-xs font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMeds.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="text-xs font-mono text-muted-foreground">{m.id}</TableCell>
                      <TableCell className="text-sm font-medium text-foreground">{m.name}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{m.category}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{m.facility}</TableCell>
                      <TableCell className="text-xs font-medium">{m.stockLevel.toLocaleString()} {m.unit}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{m.expiry}</span>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${stockColors[m.status]}`}>{m.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>

        {/* EQUIPMENT TAB */}
        <TabsContent value="equipment" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search equipment or facilities..." className="pl-9" value={eqSearch} onChange={(e) => setEqSearch(e.target.value)} />
            </div>
            <Select value={filterEqStatus} onValueChange={setFilterEqStatus}>
              <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="All Statuses" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="out_of_service">Out of Service</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-semibold">ID</TableHead>
                    <TableHead className="text-xs font-semibold">Equipment</TableHead>
                    <TableHead className="text-xs font-semibold">Type</TableHead>
                    <TableHead className="text-xs font-semibold">Facility</TableHead>
                    <TableHead className="text-xs font-semibold">Last Maintenance</TableHead>
                    <TableHead className="text-xs font-semibold">Next Maintenance</TableHead>
                    <TableHead className="text-xs font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEquipment.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="text-xs font-mono text-muted-foreground">{e.id}</TableCell>
                      <TableCell className="text-sm font-medium text-foreground">{e.name}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{e.type}</Badge></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{e.facility}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{e.lastMaintenance}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{e.nextMaintenance}</TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${equipmentColors[e.status]}`}>
                          {e.status === "out_of_service" ? "Out of Service" : e.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GovSupplies;

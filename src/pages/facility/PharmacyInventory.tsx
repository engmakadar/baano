import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Search, Plus, AlertTriangle } from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const medicines = [
  { id: "MED-001", name: "Amoxicillin 500mg", category: "Antibiotic", stock: 1200, unit: "Capsules", reorderLevel: 200, expiry: "2026-06-15", status: "in-stock" },
  { id: "MED-002", name: "Artemether-Lumefantrine (ACT)", category: "Antimalarial", stock: 450, unit: "Tablets", reorderLevel: 100, expiry: "2026-03-20", status: "in-stock" },
  { id: "MED-003", name: "Ferrous Sulfate 200mg", category: "Supplement", stock: 80, unit: "Tablets", reorderLevel: 150, expiry: "2026-08-10", status: "low-stock" },
  { id: "MED-004", name: "Paracetamol 500mg", category: "Analgesic", stock: 2500, unit: "Tablets", reorderLevel: 500, expiry: "2026-12-01", status: "in-stock" },
  { id: "MED-005", name: "ORS Sachets", category: "Rehydration", stock: 30, unit: "Sachets", reorderLevel: 100, expiry: "2025-12-30", status: "critical" },
  { id: "MED-006", name: "Plumpy'nut (RUTF)", category: "Nutrition", stock: 150, unit: "Sachets", reorderLevel: 50, expiry: "2026-01-15", status: "in-stock" },
  { id: "MED-007", name: "Amlodipine 5mg", category: "Cardiovascular", stock: 350, unit: "Tablets", reorderLevel: 100, expiry: "2026-09-20", status: "in-stock" },
  { id: "MED-008", name: "Measles Vaccine", category: "Vaccine", stock: 60, unit: "Vials", reorderLevel: 50, expiry: "2025-12-20", status: "low-stock" },
];

const stockStatusColors: Record<string, string> = {
  "in-stock": "bg-primary/10 text-primary",
  "low-stock": "bg-secondary/20 text-secondary-foreground",
  critical: "bg-destructive/10 text-destructive",
};

const PharmacyInventory = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = medicines.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || m.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const lowStockCount = medicines.filter((m) => m.status === "low-stock" || m.status === "critical").length;
  const totalItems = medicines.length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Medicine Stock</h2>
        <p className="text-muted-foreground text-sm mt-1">Track medicine availability, stock levels, and expiry dates.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Package} label="Total Medicines" value={String(totalItems)} />
        <StatCard icon={AlertTriangle} label="Low/Critical Stock" value={String(lowStockCount)} />
        <StatCard icon={Package} label="Total Stock Units" value={medicines.reduce((s, m) => s + m.stock, 0).toLocaleString()} />
      </div>

      <DashboardSection
        title="Medicine Inventory"
        action={
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5"><Plus className="w-4 h-4" /> Add Medicine</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Medicine</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Medicine Name</Label>
                  <Input placeholder="Enter medicine name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="antibiotic">Antibiotic</SelectItem>
                        <SelectItem value="antimalarial">Antimalarial</SelectItem>
                        <SelectItem value="analgesic">Analgesic</SelectItem>
                        <SelectItem value="supplement">Supplement</SelectItem>
                        <SelectItem value="vaccine">Vaccine</SelectItem>
                        <SelectItem value="nutrition">Nutrition</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Unit</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tablets">Tablets</SelectItem>
                        <SelectItem value="capsules">Capsules</SelectItem>
                        <SelectItem value="vials">Vials</SelectItem>
                        <SelectItem value="sachets">Sachets</SelectItem>
                        <SelectItem value="bottles">Bottles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Initial Stock</Label>
                    <Input type="number" placeholder="Quantity" />
                  </div>
                  <div className="space-y-2">
                    <Label>Reorder Level</Label>
                    <Input type="number" placeholder="Min stock" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Expiry Date</Label>
                  <Input type="date" />
                </div>
                <Button className="w-full">Add Medicine</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search medicines..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="in-stock">In Stock</SelectItem>
              <SelectItem value="low-stock">Low Stock</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Medicine</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Category</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Stock</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Reorder At</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Expiry</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{m.id}</td>
                  <td className="py-3 px-3 font-medium text-foreground">{m.name}</td>
                  <td className="py-3 px-3 text-muted-foreground">{m.category}</td>
                  <td className="py-3 px-3 text-foreground font-medium">{m.stock.toLocaleString()} {m.unit}</td>
                  <td className="py-3 px-3 text-muted-foreground">{m.reorderLevel}</td>
                  <td className="py-3 px-3 text-xs text-muted-foreground">{m.expiry}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${stockStatusColors[m.status]}`}>{m.status}</span>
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

export default PharmacyInventory;

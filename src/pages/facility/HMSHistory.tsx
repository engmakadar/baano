import { useState } from "react";
import { motion } from "framer-motion";
import { ClipboardList, Search, Download } from "lucide-react";
import { DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const servedPatients = [
  { id: "SRV-2001", patient: "Hassan Mohamed", patientId: "PT-1001", service: "Vaccination — DPT3", doctor: "Dr. Abdirahman", date: "2025-12-10", diagnosis: "Routine vaccination", outcome: "completed" },
  { id: "SRV-2002", patient: "Amina Abdi", patientId: "PT-1002", service: "Prenatal Checkup", doctor: "Dr. Hawa", date: "2025-12-10", diagnosis: "Normal pregnancy — 24 weeks", outcome: "follow-up" },
  { id: "SRV-2003", patient: "Yusuf Ali", patientId: "PT-1003", service: "Malaria Treatment", doctor: "Dr. Abdirahman", date: "2025-12-09", diagnosis: "Plasmodium falciparum", outcome: "completed" },
  { id: "SRV-2004", patient: "Fatima Omar", patientId: "PT-1004", service: "Nutrition Assessment", doctor: "Nurse Sahra", date: "2025-12-09", diagnosis: "Moderate acute malnutrition", outcome: "referred" },
  { id: "SRV-2005", patient: "Ahmed Ibrahim", patientId: "PT-1005", service: "General Checkup", doctor: "Dr. Mohamed", date: "2025-12-08", diagnosis: "Hypertension management", outcome: "completed" },
  { id: "SRV-2006", patient: "Halima Farah", patientId: "PT-1006", service: "Child Immunization", doctor: "Nurse Khadija", date: "2025-12-08", diagnosis: "Routine child immunization", outcome: "completed" },
];

const outcomeColors: Record<string, string> = {
  completed: "bg-primary/10 text-primary",
  "follow-up": "bg-secondary/20 text-secondary-foreground",
  referred: "bg-destructive/10 text-destructive",
};

const HMSHistory = () => {
  const [search, setSearch] = useState("");
  const [filterOutcome, setFilterOutcome] = useState("all");

  const filtered = servedPatients.filter((p) => {
    const matchSearch = p.patient.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    const matchOutcome = filterOutcome === "all" || p.outcome === filterOutcome;
    return matchSearch && matchOutcome;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Served Patient History</h2>
        <p className="text-muted-foreground text-sm mt-1">Complete record of patients who have received medical services.</p>
      </motion.div>

      <DashboardSection
        title="Service History"
        action={
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="w-4 h-4" /> Export
          </Button>
        }
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name or ID..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={filterOutcome} onValueChange={setFilterOutcome}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Outcomes</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="follow-up">Follow-up</SelectItem>
              <SelectItem value="referred">Referred</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service ID</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Patient</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Doctor/Nurse</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Diagnosis</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Date</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Outcome</th>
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
                  <td className="py-3 px-3 text-muted-foreground">{p.service}</td>
                  <td className="py-3 px-3 text-muted-foreground">{p.doctor}</td>
                  <td className="py-3 px-3 text-muted-foreground text-xs">{p.diagnosis}</td>
                  <td className="py-3 px-3 text-xs text-muted-foreground">{p.date}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${outcomeColors[p.outcome]}`}>{p.outcome}</span>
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

export default HMSHistory;

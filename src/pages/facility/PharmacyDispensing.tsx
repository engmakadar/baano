import { useState } from "react";
import { motion } from "framer-motion";
import { Pill, Search, CheckCircle, Clock, Package } from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const dispensingLog = [
  { id: "DSP-401", rxId: "RX-5002", patient: "Amina Abdi", medication: "Ferrous Sulfate + Folic Acid", qty: "30 Tablets", dispensedBy: "Pharmacist Ahmed", time: "09:15 AM", source: "MCH" },
  { id: "DSP-402", rxId: "RX-5003", patient: "Yusuf Ali", medication: "Artemether-Lumefantrine (ACT)", qty: "12 Tablets", dispensedBy: "Pharmacist Ahmed", time: "09:45 AM", source: "HMS" },
  { id: "DSP-403", rxId: "RX-5005", patient: "Ahmed Ibrahim", medication: "Amlodipine 5mg", qty: "30 Tablets", dispensedBy: "Pharmacist Sahra", time: "10:20 AM", source: "HMS" },
];

const pendingDispensing = [
  { id: "RX-5001", patient: "Hassan Mohamed", medication: "Amoxicillin 500mg", dosage: "3x daily, 7 days", doctor: "Dr. Abdirahman", source: "HMS", waitTime: "25 min" },
  { id: "RX-5004", patient: "Fatima Omar", medication: "Plumpy'nut (RUTF)", dosage: "2 sachets daily", doctor: "Nurse Sahra", source: "MCH", waitTime: "40 min" },
  { id: "RX-5006", patient: "Halima Farah", medication: "Paracetamol 250mg (Syrup)", dosage: "3x daily, 5 days", doctor: "Nurse Khadija", source: "MCH", waitTime: "15 min" },
];

const weeklyDispensing = [
  { day: "Mon", hms: 18, mch: 12 },
  { day: "Tue", hms: 22, mch: 15 },
  { day: "Wed", hms: 16, mch: 10 },
  { day: "Thu", hms: 25, mch: 18 },
  { day: "Fri", hms: 20, mch: 14 },
  { day: "Sat", hms: 10, mch: 8 },
  { day: "Sun", hms: 5, mch: 4 },
];

const PharmacyDispensing = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Dispensing</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Dispense medications and track dispensing activity across HMS and MCH.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={CheckCircle} label="Dispensed Today" value={String(dispensingLog.length)} change="+3" positive />
        <StatCard icon={Clock} label="Pending" value={String(pendingDispensing.length)} />
        <StatCard icon={Package} label="Weekly Total" value={weeklyDispensing.reduce((s, d) => s + d.hms + d.mch, 0).toLocaleString()} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Pending dispensing */}
          <DashboardSection title="Pending Dispensing">
            <div className="space-y-3">
              {pendingDispensing.map((p) => (
                <div key={p.id} className="flex items-center gap-4 p-4 rounded-lg border border-border hover:shadow-soft transition-shadow">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-muted-foreground">{p.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.source === "HMS" ? "bg-primary/10 text-primary" : "bg-secondary/20 text-secondary-foreground"}`}>{p.source}</span>
                      <span className="text-xs text-muted-foreground ml-auto">Wait: {p.waitTime}</span>
                    </div>
                    <div className="text-sm font-semibold text-foreground">{p.patient}</div>
                    <div className="text-xs text-muted-foreground">{p.medication} — {p.dosage}</div>
                    <div className="text-xs text-muted-foreground mt-1">Prescribed by {p.doctor}</div>
                  </div>
                  <Button size="sm" className="shrink-0">Dispense</Button>
                </div>
              ))}
            </div>
          </DashboardSection>

          {/* Dispensed log */}
          <DashboardSection title="Today's Dispensing Log">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Patient</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Medication</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Qty</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Dispensed By</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Source</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {dispensingLog.map((d) => (
                    <tr key={d.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{d.id}</td>
                      <td className="py-3 px-3 font-medium text-foreground">{d.patient}</td>
                      <td className="py-3 px-3 text-muted-foreground">{d.medication}</td>
                      <td className="py-3 px-3 text-muted-foreground">{d.qty}</td>
                      <td className="py-3 px-3 text-muted-foreground">{d.dispensedBy}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${d.source === "HMS" ? "bg-primary/10 text-primary" : "bg-secondary/20 text-secondary-foreground"}`}>{d.source}</span>
                      </td>
                      <td className="py-3 px-3 text-xs text-muted-foreground">{d.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardSection>
        </div>

        <div>
          <DashboardSection title="Weekly Dispensing">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyDispensing}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="hms" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="HMS" stackId="a" />
                  <Bar dataKey="mch" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="MCH" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardSection>
        </div>
      </div>
    </div>
  );
};

export default PharmacyDispensing;

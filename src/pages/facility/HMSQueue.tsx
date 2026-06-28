import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { StatCard, DashboardSection } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const queueItems = [
  { id: "Q-301", beneficiary: "Hassan Mohamed", phone: "+252 61 234 5678", service: "Vaccination — DPT3", bookedVia: "USSD", priority: "normal", time: "08:15 AM", status: "waiting" },
  { id: "Q-302", beneficiary: "Amina Abdi", phone: "+252 61 345 6789", service: "Prenatal Checkup", bookedVia: "USSD", priority: "high", time: "08:22 AM", status: "waiting" },
  { id: "Q-303", beneficiary: "Yusuf Ali", phone: "+252 61 456 7890", service: "Malaria Treatment", bookedVia: "USSD", priority: "urgent", time: "08:30 AM", status: "in-progress" },
  { id: "Q-304", beneficiary: "Fatima Omar", phone: "+252 61 567 8901", service: "Nutrition Assessment", bookedVia: "USSD", priority: "normal", time: "08:45 AM", status: "waiting" },
  { id: "Q-305", beneficiary: "Ahmed Ibrahim", phone: "+252 61 678 9012", service: "General Checkup", bookedVia: "Walk-in", priority: "normal", time: "09:00 AM", status: "served" },
  { id: "Q-306", beneficiary: "Halima Farah", phone: "+252 61 789 0123", service: "Child Immunization", bookedVia: "USSD", priority: "high", time: "09:10 AM", status: "waiting" },
];

const priorityColors: Record<string, string> = {
  urgent: "bg-destructive/10 text-destructive",
  high: "bg-secondary/20 text-secondary-foreground",
  normal: "bg-muted text-muted-foreground",
};

const queueStatusColors: Record<string, string> = {
  waiting: "bg-secondary/20 text-secondary-foreground",
  "in-progress": "bg-primary/10 text-primary",
  served: "bg-muted text-muted-foreground",
};

const HMSQueue = () => {
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = queueItems.filter((q) => filterStatus === "all" || q.status === filterStatus);
  const waiting = queueItems.filter((q) => q.status === "waiting").length;
  const inProgress = queueItems.filter((q) => q.status === "in-progress").length;
  const served = queueItems.filter((q) => q.status === "served").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">USSD Queue Management</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Manage patients booked via USSD shortcode (*700#). Process queue in priority order.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Clock} label="Waiting" value={String(waiting)} />
        <StatCard icon={AlertCircle} label="In Progress" value={String(inProgress)} />
        <StatCard icon={CheckCircle} label="Served Today" value={String(served)} />
      </div>

      <DashboardSection
        title="Patient Queue"
        action={
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-36 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="waiting">Waiting</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="served">Served</SelectItem>
            </SelectContent>
          </Select>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Queue #</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Beneficiary</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Booked Via</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Priority</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Time</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q) => (
                <tr key={q.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{q.id}</td>
                  <td className="py-3 px-3">
                    <div className="font-medium text-foreground">{q.beneficiary}</div>
                    <div className="text-xs text-muted-foreground">{q.phone}</div>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground">{q.service}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${q.bookedVia === "USSD" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                      {q.bookedVia}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColors[q.priority]}`}>{q.priority}</span>
                  </td>
                  <td className="py-3 px-3 text-xs text-muted-foreground">{q.time}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${queueStatusColors[q.status]}`}>{q.status}</span>
                  </td>
                  <td className="py-3 px-3">
                    {q.status === "waiting" && (
                      <Button size="sm" variant="outline" className="h-7 text-xs">Start</Button>
                    )}
                    {q.status === "in-progress" && (
                      <Button size="sm" className="h-7 text-xs">Mark Served</Button>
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

export default HMSQueue;

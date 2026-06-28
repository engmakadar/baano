import { motion } from "framer-motion";
import {
  BedDouble,
  Phone,
  Baby,
  Pill,
  Hospital,
  Syringe,
  HeartPulse,
  Stethoscope,
} from "lucide-react";
import { StatCard, ActivityItem, DashboardSection } from "@/components/DashboardWidgets";

const ussdRequests = [
  { id: "USR-1042", beneficiary: "Hassan Mohamed", service: "Vaccination — DPT3", status: "pending", time: "5m ago" },
  { id: "USR-1041", beneficiary: "Amina Abdi", service: "Prenatal Checkup", status: "in-progress", time: "20m ago" },
  { id: "USR-1040", beneficiary: "Yusuf Ali", service: "Malaria Treatment", status: "completed", time: "45m ago" },
  { id: "USR-1039", beneficiary: "Fatima Omar", service: "Nutrition Assessment", status: "pending", time: "1h ago" },
  { id: "USR-1038", beneficiary: "Ahmed Ibrahim", service: "General Checkup", status: "completed", time: "2h ago" },
];

const statusColors: Record<string, string> = {
  pending: "bg-secondary/20 text-secondary-foreground",
  "in-progress": "bg-primary/10 text-primary",
  completed: "bg-muted text-muted-foreground",
};

const FacilityDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Facility Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Integrated hospital management, MCH, and pharmacy operations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BedDouble} label="Active Patients" value="186" change="+8" positive />
        <StatCard icon={Phone} label="USSD Requests Today" value="43" change="+22%" positive />
        <StatCard icon={Baby} label="MCH Visits (Month)" value="312" />
        <StatCard icon={Pill} label="Prescriptions Filled" value="1,247" change="+11%" positive />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardSection title="Incoming USSD Requests">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">ID</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Beneficiary</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Service</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {ussdRequests.map((req) => (
                    <tr key={req.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{req.id}</td>
                      <td className="py-3 px-3 font-medium text-foreground">{req.beneficiary}</td>
                      <td className="py-3 px-3 text-muted-foreground">{req.service}</td>
                      <td className="py-3 px-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[req.status]}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-muted-foreground">{req.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardSection>
        </div>

        <div className="space-y-6">
          <DashboardSection title="Sub-Portals">
            <div className="space-y-3">
              {[
                { icon: Hospital, label: "Hospital Management", desc: "Patient records, admissions, wards", color: "bg-primary" },
                { icon: Baby, label: "MCH Portal", desc: "Maternal care, child tracking", color: "bg-secondary" },
                { icon: Pill, label: "Pharmacy", desc: "Dispensing, stock, prescriptions", color: "bg-accent" },
              ].map((portal) => (
                <button
                  key={portal.label}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:shadow-soft transition-all hover:border-primary/20 text-left"
                >
                  <div className={`w-10 h-10 rounded-lg ${portal.color} flex items-center justify-center shrink-0`}>
                    <portal.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{portal.label}</div>
                    <div className="text-xs text-muted-foreground">{portal.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </DashboardSection>

          <DashboardSection title="Recent Activity">
            <div className="space-y-1">
              <ActivityItem icon={Syringe} title="Vaccination Administered" description="OPV — Child ID: BN-3421" time="10m ago" />
              <ActivityItem icon={HeartPulse} title="Patient Discharged" description="Ward B — Bed 12" time="30m ago" />
              <ActivityItem icon={Stethoscope} title="New Admission" description="Emergency — Trauma case" time="1h ago" />
            </div>
          </DashboardSection>
        </div>
      </div>
    </div>
  );
};

export default FacilityDashboard;
